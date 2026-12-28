# `eventPipeline` Submodule <a name="`eventPipeline` Submodule" id="@cdktn/provider-datadog.eventPipeline"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### EventPipeline <a name="EventPipeline" id="@cdktn/provider-datadog.eventPipeline.EventPipeline"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline | datadog_event_pipeline}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer"></a>

```typescript
import { eventPipeline } from '@cdktn/provider-datadog'

new eventPipeline.EventPipeline(scope: Construct, id: string, config: EventPipelineConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineConfig">EventPipelineConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineConfig">EventPipelineConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.putFilter">putFilter</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.putProcessors">putProcessors</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.resetDescription">resetDescription</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.resetFilter">resetFilter</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.resetIsEnabled">resetIsEnabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.resetProcessors">resetProcessors</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.resetTags">resetTags</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.addMoveTarget"></a>

```typescript
public addMoveTarget(moveTarget: string): void
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.hasResourceMove"></a>

```typescript
public hasResourceMove(): TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.importFrom"></a>

```typescript
public importFrom(id: string, provider?: TerraformProvider): void
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.importFrom.parameter.id"></a>

- *Type:* string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.moveFromId"></a>

```typescript
public moveFromId(id: string): void
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.moveTo"></a>

```typescript
public moveTo(moveTarget: string, index?: string | number): void
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.moveTo.parameter.index"></a>

- *Type:* string | number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.moveToId"></a>

```typescript
public moveToId(id: string): void
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putFilter` <a name="putFilter" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.putFilter"></a>

```typescript
public putFilter(value: EventPipelineFilter): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.putFilter.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilter">EventPipelineFilter</a>

---

##### `putProcessors` <a name="putProcessors" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.putProcessors"></a>

```typescript
public putProcessors(value: IResolvable | EventPipelineProcessors[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.putProcessors.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors">EventPipelineProcessors</a>[]

---

##### `resetDescription` <a name="resetDescription" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.resetDescription"></a>

```typescript
public resetDescription(): void
```

##### `resetFilter` <a name="resetFilter" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.resetFilter"></a>

```typescript
public resetFilter(): void
```

##### `resetIsEnabled` <a name="resetIsEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.resetIsEnabled"></a>

```typescript
public resetIsEnabled(): void
```

##### `resetProcessors` <a name="resetProcessors" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.resetProcessors"></a>

```typescript
public resetProcessors(): void
```

##### `resetTags` <a name="resetTags" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.resetTags"></a>

```typescript
public resetTags(): void
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a EventPipeline resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.isConstruct"></a>

```typescript
import { eventPipeline } from '@cdktn/provider-datadog'

eventPipeline.EventPipeline.isConstruct(x: any)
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

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.isTerraformElement"></a>

```typescript
import { eventPipeline } from '@cdktn/provider-datadog'

eventPipeline.EventPipeline.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.isTerraformResource"></a>

```typescript
import { eventPipeline } from '@cdktn/provider-datadog'

eventPipeline.EventPipeline.isTerraformResource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.isTerraformResource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.generateConfigForImport"></a>

```typescript
import { eventPipeline } from '@cdktn/provider-datadog'

eventPipeline.EventPipeline.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a EventPipeline resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the EventPipeline to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing EventPipeline that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the EventPipeline to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.filter">filter</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference">EventPipelineFilterOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.isReadOnly">isReadOnly</a></code> | <code>cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.processors">processors</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList">EventPipelineProcessorsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.descriptionInput">descriptionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.filterInput">filterInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilter">EventPipelineFilter</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.isEnabledInput">isEnabledInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.nameInput">nameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.processorsInput">processorsInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors">EventPipelineProcessors</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.tagsInput">tagsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.description">description</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.isEnabled">isEnabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.name">name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.tags">tags</a></code> | <code>string[]</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `filter`<sup>Required</sup> <a name="filter" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.filter"></a>

```typescript
public readonly filter: EventPipelineFilterOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference">EventPipelineFilterOutputReference</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

##### `isReadOnly`<sup>Required</sup> <a name="isReadOnly" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.isReadOnly"></a>

```typescript
public readonly isReadOnly: IResolvable;
```

- *Type:* cdktn.IResolvable

---

##### `processors`<sup>Required</sup> <a name="processors" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.processors"></a>

```typescript
public readonly processors: EventPipelineProcessorsList;
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList">EventPipelineProcessorsList</a>

---

##### `descriptionInput`<sup>Optional</sup> <a name="descriptionInput" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.descriptionInput"></a>

```typescript
public readonly descriptionInput: string;
```

- *Type:* string

---

##### `filterInput`<sup>Optional</sup> <a name="filterInput" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.filterInput"></a>

```typescript
public readonly filterInput: IResolvable | EventPipelineFilter;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilter">EventPipelineFilter</a>

---

##### `isEnabledInput`<sup>Optional</sup> <a name="isEnabledInput" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.isEnabledInput"></a>

```typescript
public readonly isEnabledInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.nameInput"></a>

```typescript
public readonly nameInput: string;
```

- *Type:* string

---

##### `processorsInput`<sup>Optional</sup> <a name="processorsInput" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.processorsInput"></a>

```typescript
public readonly processorsInput: IResolvable | EventPipelineProcessors[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors">EventPipelineProcessors</a>[]

---

##### `tagsInput`<sup>Optional</sup> <a name="tagsInput" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.tagsInput"></a>

```typescript
public readonly tagsInput: string[];
```

- *Type:* string[]

---

##### `description`<sup>Required</sup> <a name="description" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.description"></a>

```typescript
public readonly description: string;
```

- *Type:* string

---

##### `isEnabled`<sup>Required</sup> <a name="isEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.isEnabled"></a>

```typescript
public readonly isEnabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.tags"></a>

```typescript
public readonly tags: string[];
```

- *Type:* string[]

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### EventPipelineConfig <a name="EventPipelineConfig" id="@cdktn/provider-datadog.eventPipeline.EventPipelineConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.Initializer"></a>

```typescript
import { eventPipeline } from '@cdktn/provider-datadog'

const eventPipelineConfig: eventPipeline.EventPipelineConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.name">name</a></code> | <code>string</code> | The name of the event pipeline. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.description">description</a></code> | <code>string</code> | A description of the event pipeline. Omit it for no description; an empty string isn't accepted. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.filter">filter</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilter">EventPipelineFilter</a></code> | The filter that selects which events the pipeline processes. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.isEnabled">isEnabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | Whether the event pipeline is enabled. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.processors">processors</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors">EventPipelineProcessors</a>[]</code> | The ordered list of processors applied to events that match the pipeline filter. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.tags">tags</a></code> | <code>string[]</code> | A list of tags associated with the event pipeline. Omit it for no tags; an empty list isn't accepted. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

The name of the event pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

##### `description`<sup>Optional</sup> <a name="description" id="@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.description"></a>

```typescript
public readonly description: string;
```

- *Type:* string

A description of the event pipeline. Omit it for no description; an empty string isn't accepted.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#description | EventPipeline#description}

---

##### `filter`<sup>Optional</sup> <a name="filter" id="@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.filter"></a>

```typescript
public readonly filter: EventPipelineFilter;
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilter">EventPipelineFilter</a>

The filter that selects which events the pipeline processes.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#filter | EventPipeline#filter}

---

##### `isEnabled`<sup>Optional</sup> <a name="isEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.isEnabled"></a>

```typescript
public readonly isEnabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Whether the event pipeline is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

##### `processors`<sup>Optional</sup> <a name="processors" id="@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.processors"></a>

```typescript
public readonly processors: IResolvable | EventPipelineProcessors[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors">EventPipelineProcessors</a>[]

The ordered list of processors applied to events that match the pipeline filter.

Each entry must set exactly one processor type. Omit it for a pipeline without processors; an empty list isn't accepted.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#processors | EventPipeline#processors}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.tags"></a>

```typescript
public readonly tags: string[];
```

- *Type:* string[]

A list of tags associated with the event pipeline. Omit it for no tags; an empty list isn't accepted.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#tags | EventPipeline#tags}

---

### EventPipelineFilter <a name="EventPipelineFilter" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilter"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilter.Initializer"></a>

```typescript
import { eventPipeline } from '@cdktn/provider-datadog'

const eventPipelineFilter: eventPipeline.EventPipelineFilter = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilter.property.query">query</a></code> | <code>string</code> | The event search query that selects which events the pipeline processes. Omit `filter` instead of setting an empty query. |

---

##### `query`<sup>Required</sup> <a name="query" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilter.property.query"></a>

```typescript
public readonly query: string;
```

- *Type:* string

The event search query that selects which events the pipeline processes. Omit `filter` instead of setting an empty query.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#query | EventPipeline#query}

---

### EventPipelineProcessors <a name="EventPipelineProcessors" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.Initializer"></a>

```typescript
import { eventPipeline } from '@cdktn/provider-datadog'

const eventPipelineProcessors: eventPipeline.EventPipelineProcessors = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.aggregationKeyProcessor">aggregationKeyProcessor</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor">EventPipelineProcessorsAggregationKeyProcessor</a></code> | Aggregation key processor, which computes the event aggregation key from the values of event attributes and tags. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.arithmeticProcessor">arithmeticProcessor</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor">EventPipelineProcessorsArithmeticProcessor</a></code> | Arithmetic processor, which stores the result of a formula over event attributes in a target attribute. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.attributeRemapper">attributeRemapper</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper">EventPipelineProcessorsAttributeRemapper</a></code> | Attribute remapper, which remaps one or more source attributes or tags to a target attribute or tag. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.categoryProcessor">categoryProcessor</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor">EventPipelineProcessorsCategoryProcessor</a></code> | Category processor, which assigns a value to the target attribute based on the first category whose filter matches the event. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.dateRemapper">dateRemapper</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapper">EventPipelineProcessorsDateRemapper</a></code> | Date remapper, which defines the event timestamp from one of the source attributes. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.grokParser">grokParser</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser">EventPipelineProcessorsGrokParser</a></code> | Grok parser, which extracts attributes from a semi-structured text attribute using grok rules. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.lookupProcessor">lookupProcessor</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor">EventPipelineProcessorsLookupProcessor</a></code> | Lookup processor, which maps the value of a source attribute to a target attribute using a static mapping table. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.referenceTableLookupProcessor">referenceTableLookupProcessor</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor">EventPipelineProcessorsReferenceTableLookupProcessor</a></code> | Reference table lookup processor, which maps the value of a source attribute to a target attribute using a Reference Table. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.serviceRemapper">serviceRemapper</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsServiceRemapper">EventPipelineProcessorsServiceRemapper</a></code> | Service remapper, which defines the event service from one of the source attributes. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.statusRemapper">statusRemapper</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStatusRemapper">EventPipelineProcessorsStatusRemapper</a></code> | Status remapper, which defines the event status from one of the source attributes. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.stringBuilderProcessor">stringBuilderProcessor</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor">EventPipelineProcessorsStringBuilderProcessor</a></code> | String builder processor, which stores the result of a template over event attributes and raw text in a target attribute. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.vrlProcessor">vrlProcessor</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessor">EventPipelineProcessorsVrlProcessor</a></code> | VRL processor, which transforms events with a [Vector Remap Language (VRL)](https://vector.dev/docs/reference/vrl/) program. Available only to organizations that have it enabled; for other organizations, the API rejects pipelines that contain it. The script is compiled when the pipeline is saved, and the API rejects scripts that don't compile or that write to or delete reserved event fields. |

---

##### `aggregationKeyProcessor`<sup>Optional</sup> <a name="aggregationKeyProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.aggregationKeyProcessor"></a>

```typescript
public readonly aggregationKeyProcessor: EventPipelineProcessorsAggregationKeyProcessor;
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor">EventPipelineProcessorsAggregationKeyProcessor</a>

Aggregation key processor, which computes the event aggregation key from the values of event attributes and tags.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#aggregation_key_processor | EventPipeline#aggregation_key_processor}

---

##### `arithmeticProcessor`<sup>Optional</sup> <a name="arithmeticProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.arithmeticProcessor"></a>

```typescript
public readonly arithmeticProcessor: EventPipelineProcessorsArithmeticProcessor;
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor">EventPipelineProcessorsArithmeticProcessor</a>

Arithmetic processor, which stores the result of a formula over event attributes in a target attribute.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#arithmetic_processor | EventPipeline#arithmetic_processor}

---

##### `attributeRemapper`<sup>Optional</sup> <a name="attributeRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.attributeRemapper"></a>

```typescript
public readonly attributeRemapper: EventPipelineProcessorsAttributeRemapper;
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper">EventPipelineProcessorsAttributeRemapper</a>

Attribute remapper, which remaps one or more source attributes or tags to a target attribute or tag.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#attribute_remapper | EventPipeline#attribute_remapper}

---

##### `categoryProcessor`<sup>Optional</sup> <a name="categoryProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.categoryProcessor"></a>

```typescript
public readonly categoryProcessor: EventPipelineProcessorsCategoryProcessor;
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor">EventPipelineProcessorsCategoryProcessor</a>

Category processor, which assigns a value to the target attribute based on the first category whose filter matches the event.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#category_processor | EventPipeline#category_processor}

---

##### `dateRemapper`<sup>Optional</sup> <a name="dateRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.dateRemapper"></a>

```typescript
public readonly dateRemapper: EventPipelineProcessorsDateRemapper;
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapper">EventPipelineProcessorsDateRemapper</a>

Date remapper, which defines the event timestamp from one of the source attributes.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#date_remapper | EventPipeline#date_remapper}

---

##### `grokParser`<sup>Optional</sup> <a name="grokParser" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.grokParser"></a>

```typescript
public readonly grokParser: EventPipelineProcessorsGrokParser;
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser">EventPipelineProcessorsGrokParser</a>

Grok parser, which extracts attributes from a semi-structured text attribute using grok rules.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#grok_parser | EventPipeline#grok_parser}

---

##### `lookupProcessor`<sup>Optional</sup> <a name="lookupProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.lookupProcessor"></a>

```typescript
public readonly lookupProcessor: EventPipelineProcessorsLookupProcessor;
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor">EventPipelineProcessorsLookupProcessor</a>

Lookup processor, which maps the value of a source attribute to a target attribute using a static mapping table.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#lookup_processor | EventPipeline#lookup_processor}

---

##### `referenceTableLookupProcessor`<sup>Optional</sup> <a name="referenceTableLookupProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.referenceTableLookupProcessor"></a>

```typescript
public readonly referenceTableLookupProcessor: EventPipelineProcessorsReferenceTableLookupProcessor;
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor">EventPipelineProcessorsReferenceTableLookupProcessor</a>

Reference table lookup processor, which maps the value of a source attribute to a target attribute using a Reference Table.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#reference_table_lookup_processor | EventPipeline#reference_table_lookup_processor}

---

##### `serviceRemapper`<sup>Optional</sup> <a name="serviceRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.serviceRemapper"></a>

```typescript
public readonly serviceRemapper: EventPipelineProcessorsServiceRemapper;
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsServiceRemapper">EventPipelineProcessorsServiceRemapper</a>

Service remapper, which defines the event service from one of the source attributes.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#service_remapper | EventPipeline#service_remapper}

---

##### `statusRemapper`<sup>Optional</sup> <a name="statusRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.statusRemapper"></a>

```typescript
public readonly statusRemapper: EventPipelineProcessorsStatusRemapper;
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStatusRemapper">EventPipelineProcessorsStatusRemapper</a>

Status remapper, which defines the event status from one of the source attributes.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#status_remapper | EventPipeline#status_remapper}

---

##### `stringBuilderProcessor`<sup>Optional</sup> <a name="stringBuilderProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.stringBuilderProcessor"></a>

```typescript
public readonly stringBuilderProcessor: EventPipelineProcessorsStringBuilderProcessor;
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor">EventPipelineProcessorsStringBuilderProcessor</a>

String builder processor, which stores the result of a template over event attributes and raw text in a target attribute.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#string_builder_processor | EventPipeline#string_builder_processor}

---

##### `vrlProcessor`<sup>Optional</sup> <a name="vrlProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.vrlProcessor"></a>

```typescript
public readonly vrlProcessor: EventPipelineProcessorsVrlProcessor;
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessor">EventPipelineProcessorsVrlProcessor</a>

VRL processor, which transforms events with a [Vector Remap Language (VRL)](https://vector.dev/docs/reference/vrl/) program. Available only to organizations that have it enabled; for other organizations, the API rejects pipelines that contain it. The script is compiled when the pipeline is saved, and the API rejects scripts that don't compile or that write to or delete reserved event fields.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#vrl_processor | EventPipeline#vrl_processor}

---

### EventPipelineProcessorsAggregationKeyProcessor <a name="EventPipelineProcessorsAggregationKeyProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor.Initializer"></a>

```typescript
import { eventPipeline } from '@cdktn/provider-datadog'

const eventPipelineProcessorsAggregationKeyProcessor: eventPipeline.EventPipelineProcessorsAggregationKeyProcessor = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor.property.sources">sources</a></code> | <code>string[]</code> | Event attributes and tags whose values are hashed into the aggregation key. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor.property.isEnabled">isEnabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | Whether the processor is enabled. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor.property.name">name</a></code> | <code>string</code> | Name of the processor. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor.property.overwriteExisting">overwriteExisting</a></code> | <code>boolean \| cdktn.IResolvable</code> | Whether to replace an aggregation key the event already has. |

---

##### `sources`<sup>Required</sup> <a name="sources" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor.property.sources"></a>

```typescript
public readonly sources: string[];
```

- *Type:* string[]

Event attributes and tags whose values are hashed into the aggregation key.

Prefix a value with `@` to use an event attribute (for example `@check.name`); any other value is a tag key (for example `host`). Between 1 and 5 sources.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#sources | EventPipeline#sources}

---

##### `isEnabled`<sup>Optional</sup> <a name="isEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor.property.isEnabled"></a>

```typescript
public readonly isEnabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Whether the processor is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

Name of the processor.

Omit it for no name; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

##### `overwriteExisting`<sup>Optional</sup> <a name="overwriteExisting" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor.property.overwriteExisting"></a>

```typescript
public readonly overwriteExisting: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Whether to replace an aggregation key the event already has.

If `false`, events that already have an aggregation key are left unchanged. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#overwrite_existing | EventPipeline#overwrite_existing}

---

### EventPipelineProcessorsArithmeticProcessor <a name="EventPipelineProcessorsArithmeticProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor.Initializer"></a>

```typescript
import { eventPipeline } from '@cdktn/provider-datadog'

const eventPipelineProcessorsArithmeticProcessor: eventPipeline.EventPipelineProcessorsArithmeticProcessor = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor.property.expression">expression</a></code> | <code>string</code> | Arithmetic operation between one or more event attributes. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor.property.target">target</a></code> | <code>string</code> | Name of the attribute that contains the result of the arithmetic operation. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor.property.isEnabled">isEnabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | Whether the processor is enabled. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor.property.isReplaceMissing">isReplaceMissing</a></code> | <code>boolean \| cdktn.IResolvable</code> | If `true`, replaces all missing attributes in `expression` with `0`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor.property.name">name</a></code> | <code>string</code> | Name of the processor. |

---

##### `expression`<sup>Required</sup> <a name="expression" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor.property.expression"></a>

```typescript
public readonly expression: string;
```

- *Type:* string

Arithmetic operation between one or more event attributes.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#expression | EventPipeline#expression}

---

##### `target`<sup>Required</sup> <a name="target" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor.property.target"></a>

```typescript
public readonly target: string;
```

- *Type:* string

Name of the attribute that contains the result of the arithmetic operation.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#target | EventPipeline#target}

---

##### `isEnabled`<sup>Optional</sup> <a name="isEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor.property.isEnabled"></a>

```typescript
public readonly isEnabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Whether the processor is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

##### `isReplaceMissing`<sup>Optional</sup> <a name="isReplaceMissing" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor.property.isReplaceMissing"></a>

```typescript
public readonly isReplaceMissing: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

If `true`, replaces all missing attributes in `expression` with `0`.

If `false`, skips the operation when an attribute is missing. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_replace_missing | EventPipeline#is_replace_missing}

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

Name of the processor.

Omit it for no name; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

### EventPipelineProcessorsAttributeRemapper <a name="EventPipelineProcessorsAttributeRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.Initializer"></a>

```typescript
import { eventPipeline } from '@cdktn/provider-datadog'

const eventPipelineProcessorsAttributeRemapper: eventPipeline.EventPipelineProcessorsAttributeRemapper = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.sources">sources</a></code> | <code>string[]</code> | List of source attributes or tags. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.target">target</a></code> | <code>string</code> | Final attribute or tag name to remap the sources to. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.isEnabled">isEnabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | Whether the processor is enabled. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.name">name</a></code> | <code>string</code> | Name of the processor. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.overrideOnConflict">overrideOnConflict</a></code> | <code>boolean \| cdktn.IResolvable</code> | Whether to override the target element if it is already set. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.preserveSource">preserveSource</a></code> | <code>boolean \| cdktn.IResolvable</code> | Whether to preserve the remapped source element instead of removing it. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.sourceType">sourceType</a></code> | <code>string</code> | Defines whether the sources are event `attribute`s or `tag`s. Defaults to `"attribute"`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.targetFormat">targetFormat</a></code> | <code>string</code> | If the `target_type` is `attribute`, try to cast the value to this type. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.targetType">targetType</a></code> | <code>string</code> | Defines whether the target is an event `attribute` or `tag`. Defaults to `"attribute"`. |

---

##### `sources`<sup>Required</sup> <a name="sources" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.sources"></a>

```typescript
public readonly sources: string[];
```

- *Type:* string[]

List of source attributes or tags.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#sources | EventPipeline#sources}

---

##### `target`<sup>Required</sup> <a name="target" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.target"></a>

```typescript
public readonly target: string;
```

- *Type:* string

Final attribute or tag name to remap the sources to.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#target | EventPipeline#target}

---

##### `isEnabled`<sup>Optional</sup> <a name="isEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.isEnabled"></a>

```typescript
public readonly isEnabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Whether the processor is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

Name of the processor.

Omit it for no name; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

##### `overrideOnConflict`<sup>Optional</sup> <a name="overrideOnConflict" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.overrideOnConflict"></a>

```typescript
public readonly overrideOnConflict: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Whether to override the target element if it is already set. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#override_on_conflict | EventPipeline#override_on_conflict}

---

##### `preserveSource`<sup>Optional</sup> <a name="preserveSource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.preserveSource"></a>

```typescript
public readonly preserveSource: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Whether to preserve the remapped source element instead of removing it. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#preserve_source | EventPipeline#preserve_source}

---

##### `sourceType`<sup>Optional</sup> <a name="sourceType" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.sourceType"></a>

```typescript
public readonly sourceType: string;
```

- *Type:* string

Defines whether the sources are event `attribute`s or `tag`s. Defaults to `"attribute"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#source_type | EventPipeline#source_type}

---

##### `targetFormat`<sup>Optional</sup> <a name="targetFormat" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.targetFormat"></a>

```typescript
public readonly targetFormat: string;
```

- *Type:* string

If the `target_type` is `attribute`, try to cast the value to this type.

If the cast is not possible, the original type is kept. Must not be set when `target_type` is `tag`. Valid values are `auto`, `string`, `integer`, `double`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#target_format | EventPipeline#target_format}

---

##### `targetType`<sup>Optional</sup> <a name="targetType" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.targetType"></a>

```typescript
public readonly targetType: string;
```

- *Type:* string

Defines whether the target is an event `attribute` or `tag`. Defaults to `"attribute"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#target_type | EventPipeline#target_type}

---

### EventPipelineProcessorsCategoryProcessor <a name="EventPipelineProcessorsCategoryProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor.Initializer"></a>

```typescript
import { eventPipeline } from '@cdktn/provider-datadog'

const eventPipelineProcessorsCategoryProcessor: eventPipeline.EventPipelineProcessorsCategoryProcessor = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor.property.categories">categories</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategories">EventPipelineProcessorsCategoryProcessorCategories</a>[]</code> | List of categories, each with a filter and the value to assign to events that match it. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor.property.target">target</a></code> | <code>string</code> | Name of the target attribute whose value is defined by the matching category. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor.property.isEnabled">isEnabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | Whether the processor is enabled. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor.property.name">name</a></code> | <code>string</code> | Name of the processor. |

---

##### `categories`<sup>Required</sup> <a name="categories" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor.property.categories"></a>

```typescript
public readonly categories: IResolvable | EventPipelineProcessorsCategoryProcessorCategories[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategories">EventPipelineProcessorsCategoryProcessorCategories</a>[]

List of categories, each with a filter and the value to assign to events that match it.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#categories | EventPipeline#categories}

---

##### `target`<sup>Required</sup> <a name="target" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor.property.target"></a>

```typescript
public readonly target: string;
```

- *Type:* string

Name of the target attribute whose value is defined by the matching category.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#target | EventPipeline#target}

---

##### `isEnabled`<sup>Optional</sup> <a name="isEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor.property.isEnabled"></a>

```typescript
public readonly isEnabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Whether the processor is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

Name of the processor.

Omit it for no name; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

### EventPipelineProcessorsCategoryProcessorCategories <a name="EventPipelineProcessorsCategoryProcessorCategories" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategories"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategories.Initializer"></a>

```typescript
import { eventPipeline } from '@cdktn/provider-datadog'

const eventPipelineProcessorsCategoryProcessorCategories: eventPipeline.EventPipelineProcessorsCategoryProcessorCategories = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategories.property.filter">filter</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesFilter">EventPipelineProcessorsCategoryProcessorCategoriesFilter</a></code> | Filter that selects the events that belong to the category. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategories.property.name">name</a></code> | <code>string</code> | Value to assign to the target attribute when the category filter matches. |

---

##### `filter`<sup>Optional</sup> <a name="filter" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategories.property.filter"></a>

```typescript
public readonly filter: EventPipelineProcessorsCategoryProcessorCategoriesFilter;
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesFilter">EventPipelineProcessorsCategoryProcessorCategoriesFilter</a>

Filter that selects the events that belong to the category.

Omit it for no filter; the API stores an omitted filter as an empty query.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#filter | EventPipeline#filter}

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategories.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

Value to assign to the target attribute when the category filter matches.

Omit it for no value; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

### EventPipelineProcessorsCategoryProcessorCategoriesFilter <a name="EventPipelineProcessorsCategoryProcessorCategoriesFilter" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesFilter"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesFilter.Initializer"></a>

```typescript
import { eventPipeline } from '@cdktn/provider-datadog'

const eventPipelineProcessorsCategoryProcessorCategoriesFilter: eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesFilter = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesFilter.property.query">query</a></code> | <code>string</code> | The event search query that selects the events that belong to the category. |

---

##### `query`<sup>Required</sup> <a name="query" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesFilter.property.query"></a>

```typescript
public readonly query: string;
```

- *Type:* string

The event search query that selects the events that belong to the category.

An empty query isn't accepted; omit `filter` instead.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#query | EventPipeline#query}

---

### EventPipelineProcessorsDateRemapper <a name="EventPipelineProcessorsDateRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapper"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapper.Initializer"></a>

```typescript
import { eventPipeline } from '@cdktn/provider-datadog'

const eventPipelineProcessorsDateRemapper: eventPipeline.EventPipelineProcessorsDateRemapper = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapper.property.sources">sources</a></code> | <code>string[]</code> | List of source attributes, in order of precedence. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapper.property.isEnabled">isEnabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | Whether the processor is enabled. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapper.property.name">name</a></code> | <code>string</code> | Name of the processor. |

---

##### `sources`<sup>Required</sup> <a name="sources" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapper.property.sources"></a>

```typescript
public readonly sources: string[];
```

- *Type:* string[]

List of source attributes, in order of precedence.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#sources | EventPipeline#sources}

---

##### `isEnabled`<sup>Optional</sup> <a name="isEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapper.property.isEnabled"></a>

```typescript
public readonly isEnabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Whether the processor is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapper.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

Name of the processor.

Omit it for no name; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

### EventPipelineProcessorsGrokParser <a name="EventPipelineProcessorsGrokParser" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser.Initializer"></a>

```typescript
import { eventPipeline } from '@cdktn/provider-datadog'

const eventPipelineProcessorsGrokParser: eventPipeline.EventPipelineProcessorsGrokParser = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser.property.grok">grok</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrok">EventPipelineProcessorsGrokParserGrok</a></code> | The grok rules of the parser. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser.property.isEnabled">isEnabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | Whether the processor is enabled. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser.property.name">name</a></code> | <code>string</code> | Name of the processor. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser.property.samples">samples</a></code> | <code>string[]</code> | List of sample events used to test the grok parser. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser.property.source">source</a></code> | <code>string</code> | Name of the event attribute to parse. Defaults to `"message"`. |

---

##### `grok`<sup>Required</sup> <a name="grok" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser.property.grok"></a>

```typescript
public readonly grok: EventPipelineProcessorsGrokParserGrok;
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrok">EventPipelineProcessorsGrokParserGrok</a>

The grok rules of the parser.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#grok | EventPipeline#grok}

---

##### `isEnabled`<sup>Optional</sup> <a name="isEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser.property.isEnabled"></a>

```typescript
public readonly isEnabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Whether the processor is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

Name of the processor.

Omit it for no name; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

##### `samples`<sup>Optional</sup> <a name="samples" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser.property.samples"></a>

```typescript
public readonly samples: string[];
```

- *Type:* string[]

List of sample events used to test the grok parser.

At most 5 samples. Omit it for no samples; an empty list isn't accepted.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#samples | EventPipeline#samples}

---

##### `source`<sup>Optional</sup> <a name="source" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser.property.source"></a>

```typescript
public readonly source: string;
```

- *Type:* string

Name of the event attribute to parse. Defaults to `"message"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#source | EventPipeline#source}

---

### EventPipelineProcessorsGrokParserGrok <a name="EventPipelineProcessorsGrokParserGrok" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrok"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrok.Initializer"></a>

```typescript
import { eventPipeline } from '@cdktn/provider-datadog'

const eventPipelineProcessorsGrokParserGrok: eventPipeline.EventPipelineProcessorsGrokParserGrok = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrok.property.matchRules">matchRules</a></code> | <code>string</code> | Match rules for the grok parser, separated by a new line. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrok.property.supportRules">supportRules</a></code> | <code>string</code> | Support rules for the grok parser, separated by a new line. Defaults to `""`. |

---

##### `matchRules`<sup>Required</sup> <a name="matchRules" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrok.property.matchRules"></a>

```typescript
public readonly matchRules: string;
```

- *Type:* string

Match rules for the grok parser, separated by a new line.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#match_rules | EventPipeline#match_rules}

---

##### `supportRules`<sup>Optional</sup> <a name="supportRules" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrok.property.supportRules"></a>

```typescript
public readonly supportRules: string;
```

- *Type:* string

Support rules for the grok parser, separated by a new line. Defaults to `""`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#support_rules | EventPipeline#support_rules}

---

### EventPipelineProcessorsLookupProcessor <a name="EventPipelineProcessorsLookupProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor.Initializer"></a>

```typescript
import { eventPipeline } from '@cdktn/provider-datadog'

const eventPipelineProcessorsLookupProcessor: eventPipeline.EventPipelineProcessorsLookupProcessor = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor.property.lookupTable">lookupTable</a></code> | <code>string[]</code> | Mapping table of source values and their associated target values, formatted as `["source_key1,target_value1", "source_key2,target_value2"]`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor.property.source">source</a></code> | <code>string</code> | Source attribute used to perform the lookup. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor.property.target">target</a></code> | <code>string</code> | Name of the attribute that contains the corresponding value in the mapping table, or `default_lookup` if the value is not found. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor.property.defaultLookup">defaultLookup</a></code> | <code>string</code> | Value to set the target attribute to if the source value is not found in the mapping table. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor.property.isEnabled">isEnabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | Whether the processor is enabled. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor.property.name">name</a></code> | <code>string</code> | Name of the processor. |

---

##### `lookupTable`<sup>Required</sup> <a name="lookupTable" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor.property.lookupTable"></a>

```typescript
public readonly lookupTable: string[];
```

- *Type:* string[]

Mapping table of source values and their associated target values, formatted as `["source_key1,target_value1", "source_key2,target_value2"]`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#lookup_table | EventPipeline#lookup_table}

---

##### `source`<sup>Required</sup> <a name="source" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor.property.source"></a>

```typescript
public readonly source: string;
```

- *Type:* string

Source attribute used to perform the lookup.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#source | EventPipeline#source}

---

##### `target`<sup>Required</sup> <a name="target" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor.property.target"></a>

```typescript
public readonly target: string;
```

- *Type:* string

Name of the attribute that contains the corresponding value in the mapping table, or `default_lookup` if the value is not found.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#target | EventPipeline#target}

---

##### `defaultLookup`<sup>Optional</sup> <a name="defaultLookup" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor.property.defaultLookup"></a>

```typescript
public readonly defaultLookup: string;
```

- *Type:* string

Value to set the target attribute to if the source value is not found in the mapping table.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#default_lookup | EventPipeline#default_lookup}

---

##### `isEnabled`<sup>Optional</sup> <a name="isEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor.property.isEnabled"></a>

```typescript
public readonly isEnabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Whether the processor is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

Name of the processor.

Omit it for no name; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

### EventPipelineProcessorsReferenceTableLookupProcessor <a name="EventPipelineProcessorsReferenceTableLookupProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor.Initializer"></a>

```typescript
import { eventPipeline } from '@cdktn/provider-datadog'

const eventPipelineProcessorsReferenceTableLookupProcessor: eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor.property.lookupEnrichmentTable">lookupEnrichmentTable</a></code> | <code>string</code> | Name of the Reference Table that maps source values to target values. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor.property.source">source</a></code> | <code>string</code> | Source attribute used to perform the lookup. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor.property.target">target</a></code> | <code>string</code> | Name of the attribute that contains the corresponding value from the Reference Table. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor.property.isEnabled">isEnabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | Whether the processor is enabled. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor.property.name">name</a></code> | <code>string</code> | Name of the processor. |

---

##### `lookupEnrichmentTable`<sup>Required</sup> <a name="lookupEnrichmentTable" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor.property.lookupEnrichmentTable"></a>

```typescript
public readonly lookupEnrichmentTable: string;
```

- *Type:* string

Name of the Reference Table that maps source values to target values.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#lookup_enrichment_table | EventPipeline#lookup_enrichment_table}

---

##### `source`<sup>Required</sup> <a name="source" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor.property.source"></a>

```typescript
public readonly source: string;
```

- *Type:* string

Source attribute used to perform the lookup.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#source | EventPipeline#source}

---

##### `target`<sup>Required</sup> <a name="target" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor.property.target"></a>

```typescript
public readonly target: string;
```

- *Type:* string

Name of the attribute that contains the corresponding value from the Reference Table.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#target | EventPipeline#target}

---

##### `isEnabled`<sup>Optional</sup> <a name="isEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor.property.isEnabled"></a>

```typescript
public readonly isEnabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Whether the processor is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

Name of the processor.

Omit it for no name; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

### EventPipelineProcessorsServiceRemapper <a name="EventPipelineProcessorsServiceRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsServiceRemapper"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsServiceRemapper.Initializer"></a>

```typescript
import { eventPipeline } from '@cdktn/provider-datadog'

const eventPipelineProcessorsServiceRemapper: eventPipeline.EventPipelineProcessorsServiceRemapper = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsServiceRemapper.property.sources">sources</a></code> | <code>string[]</code> | List of source attributes, in order of precedence. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsServiceRemapper.property.isEnabled">isEnabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | Whether the processor is enabled. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsServiceRemapper.property.name">name</a></code> | <code>string</code> | Name of the processor. |

---

##### `sources`<sup>Required</sup> <a name="sources" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsServiceRemapper.property.sources"></a>

```typescript
public readonly sources: string[];
```

- *Type:* string[]

List of source attributes, in order of precedence.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#sources | EventPipeline#sources}

---

##### `isEnabled`<sup>Optional</sup> <a name="isEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsServiceRemapper.property.isEnabled"></a>

```typescript
public readonly isEnabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Whether the processor is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsServiceRemapper.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

Name of the processor.

Omit it for no name; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

### EventPipelineProcessorsStatusRemapper <a name="EventPipelineProcessorsStatusRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStatusRemapper"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStatusRemapper.Initializer"></a>

```typescript
import { eventPipeline } from '@cdktn/provider-datadog'

const eventPipelineProcessorsStatusRemapper: eventPipeline.EventPipelineProcessorsStatusRemapper = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStatusRemapper.property.sources">sources</a></code> | <code>string[]</code> | List of source attributes, in order of precedence. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStatusRemapper.property.isEnabled">isEnabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | Whether the processor is enabled. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStatusRemapper.property.name">name</a></code> | <code>string</code> | Name of the processor. |

---

##### `sources`<sup>Required</sup> <a name="sources" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStatusRemapper.property.sources"></a>

```typescript
public readonly sources: string[];
```

- *Type:* string[]

List of source attributes, in order of precedence.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#sources | EventPipeline#sources}

---

##### `isEnabled`<sup>Optional</sup> <a name="isEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStatusRemapper.property.isEnabled"></a>

```typescript
public readonly isEnabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Whether the processor is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStatusRemapper.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

Name of the processor.

Omit it for no name; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

### EventPipelineProcessorsStringBuilderProcessor <a name="EventPipelineProcessorsStringBuilderProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor.Initializer"></a>

```typescript
import { eventPipeline } from '@cdktn/provider-datadog'

const eventPipelineProcessorsStringBuilderProcessor: eventPipeline.EventPipelineProcessorsStringBuilderProcessor = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor.property.target">target</a></code> | <code>string</code> | Name of the attribute that contains the result of the template. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor.property.template">template</a></code> | <code>string</code> | A formula with one or more attributes and raw text. At most 256 characters. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor.property.isEnabled">isEnabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | Whether the processor is enabled. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor.property.isReplaceMissing">isReplaceMissing</a></code> | <code>boolean \| cdktn.IResolvable</code> | If `true`, replaces all missing attributes in `template` with an empty string. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor.property.name">name</a></code> | <code>string</code> | Name of the processor. |

---

##### `target`<sup>Required</sup> <a name="target" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor.property.target"></a>

```typescript
public readonly target: string;
```

- *Type:* string

Name of the attribute that contains the result of the template.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#target | EventPipeline#target}

---

##### `template`<sup>Required</sup> <a name="template" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor.property.template"></a>

```typescript
public readonly template: string;
```

- *Type:* string

A formula with one or more attributes and raw text. At most 256 characters.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#template | EventPipeline#template}

---

##### `isEnabled`<sup>Optional</sup> <a name="isEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor.property.isEnabled"></a>

```typescript
public readonly isEnabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Whether the processor is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

##### `isReplaceMissing`<sup>Optional</sup> <a name="isReplaceMissing" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor.property.isReplaceMissing"></a>

```typescript
public readonly isReplaceMissing: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

If `true`, replaces all missing attributes in `template` with an empty string.

If `false`, skips the operation when an attribute is missing. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_replace_missing | EventPipeline#is_replace_missing}

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

Name of the processor.

Omit it for no name; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

### EventPipelineProcessorsVrlProcessor <a name="EventPipelineProcessorsVrlProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessor"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessor.Initializer"></a>

```typescript
import { eventPipeline } from '@cdktn/provider-datadog'

const eventPipelineProcessorsVrlProcessor: eventPipeline.EventPipelineProcessorsVrlProcessor = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessor.property.script">script</a></code> | <code>string</code> | The VRL program to run against each matching event. At most 9997 bytes. Must contain a non-blank character. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessor.property.isEnabled">isEnabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | Whether the processor is enabled. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessor.property.name">name</a></code> | <code>string</code> | Name of the processor. |

---

##### `script`<sup>Required</sup> <a name="script" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessor.property.script"></a>

```typescript
public readonly script: string;
```

- *Type:* string

The VRL program to run against each matching event. At most 9997 bytes. Must contain a non-blank character.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#script | EventPipeline#script}

---

##### `isEnabled`<sup>Optional</sup> <a name="isEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessor.property.isEnabled"></a>

```typescript
public readonly isEnabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Whether the processor is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessor.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

Name of the processor.

Omit it for no name; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

## Classes <a name="Classes" id="Classes"></a>

### EventPipelineFilterOutputReference <a name="EventPipelineFilterOutputReference" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.Initializer"></a>

```typescript
import { eventPipeline } from '@cdktn/provider-datadog'

new eventPipeline.EventPipelineFilterOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.property.queryInput">queryInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.property.query">query</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilter">EventPipelineFilter</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `queryInput`<sup>Optional</sup> <a name="queryInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.property.queryInput"></a>

```typescript
public readonly queryInput: string;
```

- *Type:* string

---

##### `query`<sup>Required</sup> <a name="query" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.property.query"></a>

```typescript
public readonly query: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | EventPipelineFilter;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilter">EventPipelineFilter</a>

---


### EventPipelineProcessorsAggregationKeyProcessorOutputReference <a name="EventPipelineProcessorsAggregationKeyProcessorOutputReference" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.Initializer"></a>

```typescript
import { eventPipeline } from '@cdktn/provider-datadog'

new eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.resetIsEnabled">resetIsEnabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.resetName">resetName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.resetOverwriteExisting">resetOverwriteExisting</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetIsEnabled` <a name="resetIsEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.resetIsEnabled"></a>

```typescript
public resetIsEnabled(): void
```

##### `resetName` <a name="resetName" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.resetName"></a>

```typescript
public resetName(): void
```

##### `resetOverwriteExisting` <a name="resetOverwriteExisting" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.resetOverwriteExisting"></a>

```typescript
public resetOverwriteExisting(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.isEnabledInput">isEnabledInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.nameInput">nameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.overwriteExistingInput">overwriteExistingInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.sourcesInput">sourcesInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.isEnabled">isEnabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.name">name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.overwriteExisting">overwriteExisting</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.sources">sources</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor">EventPipelineProcessorsAggregationKeyProcessor</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `isEnabledInput`<sup>Optional</sup> <a name="isEnabledInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.isEnabledInput"></a>

```typescript
public readonly isEnabledInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.nameInput"></a>

```typescript
public readonly nameInput: string;
```

- *Type:* string

---

##### `overwriteExistingInput`<sup>Optional</sup> <a name="overwriteExistingInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.overwriteExistingInput"></a>

```typescript
public readonly overwriteExistingInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `sourcesInput`<sup>Optional</sup> <a name="sourcesInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.sourcesInput"></a>

```typescript
public readonly sourcesInput: string[];
```

- *Type:* string[]

---

##### `isEnabled`<sup>Required</sup> <a name="isEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.isEnabled"></a>

```typescript
public readonly isEnabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

##### `overwriteExisting`<sup>Required</sup> <a name="overwriteExisting" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.overwriteExisting"></a>

```typescript
public readonly overwriteExisting: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `sources`<sup>Required</sup> <a name="sources" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.sources"></a>

```typescript
public readonly sources: string[];
```

- *Type:* string[]

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | EventPipelineProcessorsAggregationKeyProcessor;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor">EventPipelineProcessorsAggregationKeyProcessor</a>

---


### EventPipelineProcessorsArithmeticProcessorOutputReference <a name="EventPipelineProcessorsArithmeticProcessorOutputReference" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.Initializer"></a>

```typescript
import { eventPipeline } from '@cdktn/provider-datadog'

new eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.resetIsEnabled">resetIsEnabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.resetIsReplaceMissing">resetIsReplaceMissing</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.resetName">resetName</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetIsEnabled` <a name="resetIsEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.resetIsEnabled"></a>

```typescript
public resetIsEnabled(): void
```

##### `resetIsReplaceMissing` <a name="resetIsReplaceMissing" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.resetIsReplaceMissing"></a>

```typescript
public resetIsReplaceMissing(): void
```

##### `resetName` <a name="resetName" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.resetName"></a>

```typescript
public resetName(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.expressionInput">expressionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.isEnabledInput">isEnabledInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.isReplaceMissingInput">isReplaceMissingInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.nameInput">nameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.targetInput">targetInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.expression">expression</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.isEnabled">isEnabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.isReplaceMissing">isReplaceMissing</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.name">name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.target">target</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor">EventPipelineProcessorsArithmeticProcessor</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `expressionInput`<sup>Optional</sup> <a name="expressionInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.expressionInput"></a>

```typescript
public readonly expressionInput: string;
```

- *Type:* string

---

##### `isEnabledInput`<sup>Optional</sup> <a name="isEnabledInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.isEnabledInput"></a>

```typescript
public readonly isEnabledInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `isReplaceMissingInput`<sup>Optional</sup> <a name="isReplaceMissingInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.isReplaceMissingInput"></a>

```typescript
public readonly isReplaceMissingInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.nameInput"></a>

```typescript
public readonly nameInput: string;
```

- *Type:* string

---

##### `targetInput`<sup>Optional</sup> <a name="targetInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.targetInput"></a>

```typescript
public readonly targetInput: string;
```

- *Type:* string

---

##### `expression`<sup>Required</sup> <a name="expression" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.expression"></a>

```typescript
public readonly expression: string;
```

- *Type:* string

---

##### `isEnabled`<sup>Required</sup> <a name="isEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.isEnabled"></a>

```typescript
public readonly isEnabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `isReplaceMissing`<sup>Required</sup> <a name="isReplaceMissing" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.isReplaceMissing"></a>

```typescript
public readonly isReplaceMissing: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

##### `target`<sup>Required</sup> <a name="target" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.target"></a>

```typescript
public readonly target: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | EventPipelineProcessorsArithmeticProcessor;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor">EventPipelineProcessorsArithmeticProcessor</a>

---


### EventPipelineProcessorsAttributeRemapperOutputReference <a name="EventPipelineProcessorsAttributeRemapperOutputReference" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.Initializer"></a>

```typescript
import { eventPipeline } from '@cdktn/provider-datadog'

new eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resetIsEnabled">resetIsEnabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resetName">resetName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resetOverrideOnConflict">resetOverrideOnConflict</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resetPreserveSource">resetPreserveSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resetSourceType">resetSourceType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resetTargetFormat">resetTargetFormat</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resetTargetType">resetTargetType</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetIsEnabled` <a name="resetIsEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resetIsEnabled"></a>

```typescript
public resetIsEnabled(): void
```

##### `resetName` <a name="resetName" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resetName"></a>

```typescript
public resetName(): void
```

##### `resetOverrideOnConflict` <a name="resetOverrideOnConflict" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resetOverrideOnConflict"></a>

```typescript
public resetOverrideOnConflict(): void
```

##### `resetPreserveSource` <a name="resetPreserveSource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resetPreserveSource"></a>

```typescript
public resetPreserveSource(): void
```

##### `resetSourceType` <a name="resetSourceType" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resetSourceType"></a>

```typescript
public resetSourceType(): void
```

##### `resetTargetFormat` <a name="resetTargetFormat" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resetTargetFormat"></a>

```typescript
public resetTargetFormat(): void
```

##### `resetTargetType` <a name="resetTargetType" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resetTargetType"></a>

```typescript
public resetTargetType(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.isEnabledInput">isEnabledInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.nameInput">nameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.overrideOnConflictInput">overrideOnConflictInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.preserveSourceInput">preserveSourceInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.sourcesInput">sourcesInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.sourceTypeInput">sourceTypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.targetFormatInput">targetFormatInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.targetInput">targetInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.targetTypeInput">targetTypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.isEnabled">isEnabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.name">name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.overrideOnConflict">overrideOnConflict</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.preserveSource">preserveSource</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.sources">sources</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.sourceType">sourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.target">target</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.targetFormat">targetFormat</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.targetType">targetType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper">EventPipelineProcessorsAttributeRemapper</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `isEnabledInput`<sup>Optional</sup> <a name="isEnabledInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.isEnabledInput"></a>

```typescript
public readonly isEnabledInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.nameInput"></a>

```typescript
public readonly nameInput: string;
```

- *Type:* string

---

##### `overrideOnConflictInput`<sup>Optional</sup> <a name="overrideOnConflictInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.overrideOnConflictInput"></a>

```typescript
public readonly overrideOnConflictInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `preserveSourceInput`<sup>Optional</sup> <a name="preserveSourceInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.preserveSourceInput"></a>

```typescript
public readonly preserveSourceInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `sourcesInput`<sup>Optional</sup> <a name="sourcesInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.sourcesInput"></a>

```typescript
public readonly sourcesInput: string[];
```

- *Type:* string[]

---

##### `sourceTypeInput`<sup>Optional</sup> <a name="sourceTypeInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.sourceTypeInput"></a>

```typescript
public readonly sourceTypeInput: string;
```

- *Type:* string

---

##### `targetFormatInput`<sup>Optional</sup> <a name="targetFormatInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.targetFormatInput"></a>

```typescript
public readonly targetFormatInput: string;
```

- *Type:* string

---

##### `targetInput`<sup>Optional</sup> <a name="targetInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.targetInput"></a>

```typescript
public readonly targetInput: string;
```

- *Type:* string

---

##### `targetTypeInput`<sup>Optional</sup> <a name="targetTypeInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.targetTypeInput"></a>

```typescript
public readonly targetTypeInput: string;
```

- *Type:* string

---

##### `isEnabled`<sup>Required</sup> <a name="isEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.isEnabled"></a>

```typescript
public readonly isEnabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

##### `overrideOnConflict`<sup>Required</sup> <a name="overrideOnConflict" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.overrideOnConflict"></a>

```typescript
public readonly overrideOnConflict: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `preserveSource`<sup>Required</sup> <a name="preserveSource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.preserveSource"></a>

```typescript
public readonly preserveSource: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `sources`<sup>Required</sup> <a name="sources" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.sources"></a>

```typescript
public readonly sources: string[];
```

- *Type:* string[]

---

##### `sourceType`<sup>Required</sup> <a name="sourceType" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.sourceType"></a>

```typescript
public readonly sourceType: string;
```

- *Type:* string

---

##### `target`<sup>Required</sup> <a name="target" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.target"></a>

```typescript
public readonly target: string;
```

- *Type:* string

---

##### `targetFormat`<sup>Required</sup> <a name="targetFormat" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.targetFormat"></a>

```typescript
public readonly targetFormat: string;
```

- *Type:* string

---

##### `targetType`<sup>Required</sup> <a name="targetType" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.targetType"></a>

```typescript
public readonly targetType: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | EventPipelineProcessorsAttributeRemapper;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper">EventPipelineProcessorsAttributeRemapper</a>

---


### EventPipelineProcessorsCategoryProcessorCategoriesList <a name="EventPipelineProcessorsCategoryProcessorCategoriesList" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.Initializer"></a>

```typescript
import { eventPipeline } from '@cdktn/provider-datadog'

new eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.get"></a>

```typescript
public get(index: number): EventPipelineProcessorsCategoryProcessorCategoriesOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategories">EventPipelineProcessorsCategoryProcessorCategories</a>[]</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | EventPipelineProcessorsCategoryProcessorCategories[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategories">EventPipelineProcessorsCategoryProcessorCategories</a>[]

---


### EventPipelineProcessorsCategoryProcessorCategoriesOutputReference <a name="EventPipelineProcessorsCategoryProcessorCategoriesOutputReference" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.Initializer"></a>

```typescript
import { eventPipeline } from '@cdktn/provider-datadog'

new eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.putFilter">putFilter</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.resetFilter">resetFilter</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.resetName">resetName</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putFilter` <a name="putFilter" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.putFilter"></a>

```typescript
public putFilter(value: EventPipelineProcessorsCategoryProcessorCategoriesFilter): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.putFilter.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesFilter">EventPipelineProcessorsCategoryProcessorCategoriesFilter</a>

---

##### `resetFilter` <a name="resetFilter" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.resetFilter"></a>

```typescript
public resetFilter(): void
```

##### `resetName` <a name="resetName" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.resetName"></a>

```typescript
public resetName(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.property.filter">filter</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference">EventPipelineFilterOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.property.filterInput">filterInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesFilter">EventPipelineProcessorsCategoryProcessorCategoriesFilter</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.property.nameInput">nameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.property.name">name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategories">EventPipelineProcessorsCategoryProcessorCategories</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `filter`<sup>Required</sup> <a name="filter" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.property.filter"></a>

```typescript
public readonly filter: EventPipelineFilterOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference">EventPipelineFilterOutputReference</a>

---

##### `filterInput`<sup>Optional</sup> <a name="filterInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.property.filterInput"></a>

```typescript
public readonly filterInput: IResolvable | EventPipelineProcessorsCategoryProcessorCategoriesFilter;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesFilter">EventPipelineProcessorsCategoryProcessorCategoriesFilter</a>

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.property.nameInput"></a>

```typescript
public readonly nameInput: string;
```

- *Type:* string

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | EventPipelineProcessorsCategoryProcessorCategories;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategories">EventPipelineProcessorsCategoryProcessorCategories</a>

---


### EventPipelineProcessorsCategoryProcessorOutputReference <a name="EventPipelineProcessorsCategoryProcessorOutputReference" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.Initializer"></a>

```typescript
import { eventPipeline } from '@cdktn/provider-datadog'

new eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.putCategories">putCategories</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.resetIsEnabled">resetIsEnabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.resetName">resetName</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putCategories` <a name="putCategories" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.putCategories"></a>

```typescript
public putCategories(value: IResolvable | EventPipelineProcessorsCategoryProcessorCategories[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.putCategories.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategories">EventPipelineProcessorsCategoryProcessorCategories</a>[]

---

##### `resetIsEnabled` <a name="resetIsEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.resetIsEnabled"></a>

```typescript
public resetIsEnabled(): void
```

##### `resetName` <a name="resetName" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.resetName"></a>

```typescript
public resetName(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.categories">categories</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList">EventPipelineProcessorsCategoryProcessorCategoriesList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.categoriesInput">categoriesInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategories">EventPipelineProcessorsCategoryProcessorCategories</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.isEnabledInput">isEnabledInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.nameInput">nameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.targetInput">targetInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.isEnabled">isEnabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.name">name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.target">target</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor">EventPipelineProcessorsCategoryProcessor</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `categories`<sup>Required</sup> <a name="categories" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.categories"></a>

```typescript
public readonly categories: EventPipelineProcessorsCategoryProcessorCategoriesList;
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList">EventPipelineProcessorsCategoryProcessorCategoriesList</a>

---

##### `categoriesInput`<sup>Optional</sup> <a name="categoriesInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.categoriesInput"></a>

```typescript
public readonly categoriesInput: IResolvable | EventPipelineProcessorsCategoryProcessorCategories[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategories">EventPipelineProcessorsCategoryProcessorCategories</a>[]

---

##### `isEnabledInput`<sup>Optional</sup> <a name="isEnabledInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.isEnabledInput"></a>

```typescript
public readonly isEnabledInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.nameInput"></a>

```typescript
public readonly nameInput: string;
```

- *Type:* string

---

##### `targetInput`<sup>Optional</sup> <a name="targetInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.targetInput"></a>

```typescript
public readonly targetInput: string;
```

- *Type:* string

---

##### `isEnabled`<sup>Required</sup> <a name="isEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.isEnabled"></a>

```typescript
public readonly isEnabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

##### `target`<sup>Required</sup> <a name="target" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.target"></a>

```typescript
public readonly target: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | EventPipelineProcessorsCategoryProcessor;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor">EventPipelineProcessorsCategoryProcessor</a>

---


### EventPipelineProcessorsDateRemapperOutputReference <a name="EventPipelineProcessorsDateRemapperOutputReference" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.Initializer"></a>

```typescript
import { eventPipeline } from '@cdktn/provider-datadog'

new eventPipeline.EventPipelineProcessorsDateRemapperOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.resetIsEnabled">resetIsEnabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.resetName">resetName</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetIsEnabled` <a name="resetIsEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.resetIsEnabled"></a>

```typescript
public resetIsEnabled(): void
```

##### `resetName` <a name="resetName" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.resetName"></a>

```typescript
public resetName(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.isEnabledInput">isEnabledInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.nameInput">nameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.sourcesInput">sourcesInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.isEnabled">isEnabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.name">name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.sources">sources</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapper">EventPipelineProcessorsDateRemapper</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `isEnabledInput`<sup>Optional</sup> <a name="isEnabledInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.isEnabledInput"></a>

```typescript
public readonly isEnabledInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.nameInput"></a>

```typescript
public readonly nameInput: string;
```

- *Type:* string

---

##### `sourcesInput`<sup>Optional</sup> <a name="sourcesInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.sourcesInput"></a>

```typescript
public readonly sourcesInput: string[];
```

- *Type:* string[]

---

##### `isEnabled`<sup>Required</sup> <a name="isEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.isEnabled"></a>

```typescript
public readonly isEnabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

##### `sources`<sup>Required</sup> <a name="sources" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.sources"></a>

```typescript
public readonly sources: string[];
```

- *Type:* string[]

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | EventPipelineProcessorsDateRemapper;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapper">EventPipelineProcessorsDateRemapper</a>

---


### EventPipelineProcessorsGrokParserGrokOutputReference <a name="EventPipelineProcessorsGrokParserGrokOutputReference" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.Initializer"></a>

```typescript
import { eventPipeline } from '@cdktn/provider-datadog'

new eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.resetSupportRules">resetSupportRules</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetSupportRules` <a name="resetSupportRules" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.resetSupportRules"></a>

```typescript
public resetSupportRules(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.property.matchRulesInput">matchRulesInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.property.supportRulesInput">supportRulesInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.property.matchRules">matchRules</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.property.supportRules">supportRules</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrok">EventPipelineProcessorsGrokParserGrok</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `matchRulesInput`<sup>Optional</sup> <a name="matchRulesInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.property.matchRulesInput"></a>

```typescript
public readonly matchRulesInput: string;
```

- *Type:* string

---

##### `supportRulesInput`<sup>Optional</sup> <a name="supportRulesInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.property.supportRulesInput"></a>

```typescript
public readonly supportRulesInput: string;
```

- *Type:* string

---

##### `matchRules`<sup>Required</sup> <a name="matchRules" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.property.matchRules"></a>

```typescript
public readonly matchRules: string;
```

- *Type:* string

---

##### `supportRules`<sup>Required</sup> <a name="supportRules" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.property.supportRules"></a>

```typescript
public readonly supportRules: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | EventPipelineProcessorsGrokParserGrok;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrok">EventPipelineProcessorsGrokParserGrok</a>

---


### EventPipelineProcessorsGrokParserOutputReference <a name="EventPipelineProcessorsGrokParserOutputReference" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.Initializer"></a>

```typescript
import { eventPipeline } from '@cdktn/provider-datadog'

new eventPipeline.EventPipelineProcessorsGrokParserOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.putGrok">putGrok</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.resetIsEnabled">resetIsEnabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.resetName">resetName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.resetSamples">resetSamples</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.resetSource">resetSource</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putGrok` <a name="putGrok" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.putGrok"></a>

```typescript
public putGrok(value: EventPipelineProcessorsGrokParserGrok): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.putGrok.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrok">EventPipelineProcessorsGrokParserGrok</a>

---

##### `resetIsEnabled` <a name="resetIsEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.resetIsEnabled"></a>

```typescript
public resetIsEnabled(): void
```

##### `resetName` <a name="resetName" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.resetName"></a>

```typescript
public resetName(): void
```

##### `resetSamples` <a name="resetSamples" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.resetSamples"></a>

```typescript
public resetSamples(): void
```

##### `resetSource` <a name="resetSource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.resetSource"></a>

```typescript
public resetSource(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.grok">grok</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference">EventPipelineProcessorsGrokParserGrokOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.grokInput">grokInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrok">EventPipelineProcessorsGrokParserGrok</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.isEnabledInput">isEnabledInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.nameInput">nameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.samplesInput">samplesInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.sourceInput">sourceInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.isEnabled">isEnabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.name">name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.samples">samples</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.source">source</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser">EventPipelineProcessorsGrokParser</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `grok`<sup>Required</sup> <a name="grok" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.grok"></a>

```typescript
public readonly grok: EventPipelineProcessorsGrokParserGrokOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference">EventPipelineProcessorsGrokParserGrokOutputReference</a>

---

##### `grokInput`<sup>Optional</sup> <a name="grokInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.grokInput"></a>

```typescript
public readonly grokInput: IResolvable | EventPipelineProcessorsGrokParserGrok;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrok">EventPipelineProcessorsGrokParserGrok</a>

---

##### `isEnabledInput`<sup>Optional</sup> <a name="isEnabledInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.isEnabledInput"></a>

```typescript
public readonly isEnabledInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.nameInput"></a>

```typescript
public readonly nameInput: string;
```

- *Type:* string

---

##### `samplesInput`<sup>Optional</sup> <a name="samplesInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.samplesInput"></a>

```typescript
public readonly samplesInput: string[];
```

- *Type:* string[]

---

##### `sourceInput`<sup>Optional</sup> <a name="sourceInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.sourceInput"></a>

```typescript
public readonly sourceInput: string;
```

- *Type:* string

---

##### `isEnabled`<sup>Required</sup> <a name="isEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.isEnabled"></a>

```typescript
public readonly isEnabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

##### `samples`<sup>Required</sup> <a name="samples" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.samples"></a>

```typescript
public readonly samples: string[];
```

- *Type:* string[]

---

##### `source`<sup>Required</sup> <a name="source" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.source"></a>

```typescript
public readonly source: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | EventPipelineProcessorsGrokParser;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser">EventPipelineProcessorsGrokParser</a>

---


### EventPipelineProcessorsList <a name="EventPipelineProcessorsList" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.Initializer"></a>

```typescript
import { eventPipeline } from '@cdktn/provider-datadog'

new eventPipeline.EventPipelineProcessorsList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.get"></a>

```typescript
public get(index: number): EventPipelineProcessorsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors">EventPipelineProcessors</a>[]</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | EventPipelineProcessors[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors">EventPipelineProcessors</a>[]

---


### EventPipelineProcessorsLookupProcessorOutputReference <a name="EventPipelineProcessorsLookupProcessorOutputReference" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.Initializer"></a>

```typescript
import { eventPipeline } from '@cdktn/provider-datadog'

new eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.resetDefaultLookup">resetDefaultLookup</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.resetIsEnabled">resetIsEnabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.resetName">resetName</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetDefaultLookup` <a name="resetDefaultLookup" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.resetDefaultLookup"></a>

```typescript
public resetDefaultLookup(): void
```

##### `resetIsEnabled` <a name="resetIsEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.resetIsEnabled"></a>

```typescript
public resetIsEnabled(): void
```

##### `resetName` <a name="resetName" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.resetName"></a>

```typescript
public resetName(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.defaultLookupInput">defaultLookupInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.isEnabledInput">isEnabledInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.lookupTableInput">lookupTableInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.nameInput">nameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.sourceInput">sourceInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.targetInput">targetInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.defaultLookup">defaultLookup</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.isEnabled">isEnabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.lookupTable">lookupTable</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.name">name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.source">source</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.target">target</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor">EventPipelineProcessorsLookupProcessor</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `defaultLookupInput`<sup>Optional</sup> <a name="defaultLookupInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.defaultLookupInput"></a>

```typescript
public readonly defaultLookupInput: string;
```

- *Type:* string

---

##### `isEnabledInput`<sup>Optional</sup> <a name="isEnabledInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.isEnabledInput"></a>

```typescript
public readonly isEnabledInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `lookupTableInput`<sup>Optional</sup> <a name="lookupTableInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.lookupTableInput"></a>

```typescript
public readonly lookupTableInput: string[];
```

- *Type:* string[]

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.nameInput"></a>

```typescript
public readonly nameInput: string;
```

- *Type:* string

---

##### `sourceInput`<sup>Optional</sup> <a name="sourceInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.sourceInput"></a>

```typescript
public readonly sourceInput: string;
```

- *Type:* string

---

##### `targetInput`<sup>Optional</sup> <a name="targetInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.targetInput"></a>

```typescript
public readonly targetInput: string;
```

- *Type:* string

---

##### `defaultLookup`<sup>Required</sup> <a name="defaultLookup" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.defaultLookup"></a>

```typescript
public readonly defaultLookup: string;
```

- *Type:* string

---

##### `isEnabled`<sup>Required</sup> <a name="isEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.isEnabled"></a>

```typescript
public readonly isEnabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `lookupTable`<sup>Required</sup> <a name="lookupTable" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.lookupTable"></a>

```typescript
public readonly lookupTable: string[];
```

- *Type:* string[]

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

##### `source`<sup>Required</sup> <a name="source" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.source"></a>

```typescript
public readonly source: string;
```

- *Type:* string

---

##### `target`<sup>Required</sup> <a name="target" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.target"></a>

```typescript
public readonly target: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | EventPipelineProcessorsLookupProcessor;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor">EventPipelineProcessorsLookupProcessor</a>

---


### EventPipelineProcessorsOutputReference <a name="EventPipelineProcessorsOutputReference" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.Initializer"></a>

```typescript
import { eventPipeline } from '@cdktn/provider-datadog'

new eventPipeline.EventPipelineProcessorsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putAggregationKeyProcessor">putAggregationKeyProcessor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putArithmeticProcessor">putArithmeticProcessor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putAttributeRemapper">putAttributeRemapper</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putCategoryProcessor">putCategoryProcessor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putDateRemapper">putDateRemapper</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putGrokParser">putGrokParser</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putLookupProcessor">putLookupProcessor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putReferenceTableLookupProcessor">putReferenceTableLookupProcessor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putServiceRemapper">putServiceRemapper</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putStatusRemapper">putStatusRemapper</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putStringBuilderProcessor">putStringBuilderProcessor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putVrlProcessor">putVrlProcessor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetAggregationKeyProcessor">resetAggregationKeyProcessor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetArithmeticProcessor">resetArithmeticProcessor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetAttributeRemapper">resetAttributeRemapper</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetCategoryProcessor">resetCategoryProcessor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetDateRemapper">resetDateRemapper</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetGrokParser">resetGrokParser</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetLookupProcessor">resetLookupProcessor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetReferenceTableLookupProcessor">resetReferenceTableLookupProcessor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetServiceRemapper">resetServiceRemapper</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetStatusRemapper">resetStatusRemapper</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetStringBuilderProcessor">resetStringBuilderProcessor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetVrlProcessor">resetVrlProcessor</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putAggregationKeyProcessor` <a name="putAggregationKeyProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putAggregationKeyProcessor"></a>

```typescript
public putAggregationKeyProcessor(value: EventPipelineProcessorsAggregationKeyProcessor): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putAggregationKeyProcessor.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor">EventPipelineProcessorsAggregationKeyProcessor</a>

---

##### `putArithmeticProcessor` <a name="putArithmeticProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putArithmeticProcessor"></a>

```typescript
public putArithmeticProcessor(value: EventPipelineProcessorsArithmeticProcessor): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putArithmeticProcessor.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor">EventPipelineProcessorsArithmeticProcessor</a>

---

##### `putAttributeRemapper` <a name="putAttributeRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putAttributeRemapper"></a>

```typescript
public putAttributeRemapper(value: EventPipelineProcessorsAttributeRemapper): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putAttributeRemapper.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper">EventPipelineProcessorsAttributeRemapper</a>

---

##### `putCategoryProcessor` <a name="putCategoryProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putCategoryProcessor"></a>

```typescript
public putCategoryProcessor(value: EventPipelineProcessorsCategoryProcessor): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putCategoryProcessor.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor">EventPipelineProcessorsCategoryProcessor</a>

---

##### `putDateRemapper` <a name="putDateRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putDateRemapper"></a>

```typescript
public putDateRemapper(value: EventPipelineProcessorsDateRemapper): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putDateRemapper.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapper">EventPipelineProcessorsDateRemapper</a>

---

##### `putGrokParser` <a name="putGrokParser" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putGrokParser"></a>

```typescript
public putGrokParser(value: EventPipelineProcessorsGrokParser): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putGrokParser.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser">EventPipelineProcessorsGrokParser</a>

---

##### `putLookupProcessor` <a name="putLookupProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putLookupProcessor"></a>

```typescript
public putLookupProcessor(value: EventPipelineProcessorsLookupProcessor): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putLookupProcessor.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor">EventPipelineProcessorsLookupProcessor</a>

---

##### `putReferenceTableLookupProcessor` <a name="putReferenceTableLookupProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putReferenceTableLookupProcessor"></a>

```typescript
public putReferenceTableLookupProcessor(value: EventPipelineProcessorsReferenceTableLookupProcessor): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putReferenceTableLookupProcessor.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor">EventPipelineProcessorsReferenceTableLookupProcessor</a>

---

##### `putServiceRemapper` <a name="putServiceRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putServiceRemapper"></a>

```typescript
public putServiceRemapper(value: EventPipelineProcessorsServiceRemapper): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putServiceRemapper.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsServiceRemapper">EventPipelineProcessorsServiceRemapper</a>

---

##### `putStatusRemapper` <a name="putStatusRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putStatusRemapper"></a>

```typescript
public putStatusRemapper(value: EventPipelineProcessorsStatusRemapper): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putStatusRemapper.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStatusRemapper">EventPipelineProcessorsStatusRemapper</a>

---

##### `putStringBuilderProcessor` <a name="putStringBuilderProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putStringBuilderProcessor"></a>

```typescript
public putStringBuilderProcessor(value: EventPipelineProcessorsStringBuilderProcessor): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putStringBuilderProcessor.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor">EventPipelineProcessorsStringBuilderProcessor</a>

---

##### `putVrlProcessor` <a name="putVrlProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putVrlProcessor"></a>

```typescript
public putVrlProcessor(value: EventPipelineProcessorsVrlProcessor): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putVrlProcessor.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessor">EventPipelineProcessorsVrlProcessor</a>

---

##### `resetAggregationKeyProcessor` <a name="resetAggregationKeyProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetAggregationKeyProcessor"></a>

```typescript
public resetAggregationKeyProcessor(): void
```

##### `resetArithmeticProcessor` <a name="resetArithmeticProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetArithmeticProcessor"></a>

```typescript
public resetArithmeticProcessor(): void
```

##### `resetAttributeRemapper` <a name="resetAttributeRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetAttributeRemapper"></a>

```typescript
public resetAttributeRemapper(): void
```

##### `resetCategoryProcessor` <a name="resetCategoryProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetCategoryProcessor"></a>

```typescript
public resetCategoryProcessor(): void
```

##### `resetDateRemapper` <a name="resetDateRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetDateRemapper"></a>

```typescript
public resetDateRemapper(): void
```

##### `resetGrokParser` <a name="resetGrokParser" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetGrokParser"></a>

```typescript
public resetGrokParser(): void
```

##### `resetLookupProcessor` <a name="resetLookupProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetLookupProcessor"></a>

```typescript
public resetLookupProcessor(): void
```

##### `resetReferenceTableLookupProcessor` <a name="resetReferenceTableLookupProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetReferenceTableLookupProcessor"></a>

```typescript
public resetReferenceTableLookupProcessor(): void
```

##### `resetServiceRemapper` <a name="resetServiceRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetServiceRemapper"></a>

```typescript
public resetServiceRemapper(): void
```

##### `resetStatusRemapper` <a name="resetStatusRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetStatusRemapper"></a>

```typescript
public resetStatusRemapper(): void
```

##### `resetStringBuilderProcessor` <a name="resetStringBuilderProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetStringBuilderProcessor"></a>

```typescript
public resetStringBuilderProcessor(): void
```

##### `resetVrlProcessor` <a name="resetVrlProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetVrlProcessor"></a>

```typescript
public resetVrlProcessor(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.aggregationKeyProcessor">aggregationKeyProcessor</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference">EventPipelineProcessorsAggregationKeyProcessorOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.arithmeticProcessor">arithmeticProcessor</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference">EventPipelineProcessorsArithmeticProcessorOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.attributeRemapper">attributeRemapper</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference">EventPipelineProcessorsAttributeRemapperOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.categoryProcessor">categoryProcessor</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference">EventPipelineProcessorsCategoryProcessorOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.dateRemapper">dateRemapper</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference">EventPipelineProcessorsDateRemapperOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.grokParser">grokParser</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference">EventPipelineProcessorsGrokParserOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.lookupProcessor">lookupProcessor</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference">EventPipelineProcessorsLookupProcessorOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.referenceTableLookupProcessor">referenceTableLookupProcessor</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference">EventPipelineProcessorsReferenceTableLookupProcessorOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.serviceRemapper">serviceRemapper</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference">EventPipelineProcessorsDateRemapperOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.statusRemapper">statusRemapper</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference">EventPipelineProcessorsDateRemapperOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.stringBuilderProcessor">stringBuilderProcessor</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference">EventPipelineProcessorsStringBuilderProcessorOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.vrlProcessor">vrlProcessor</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference">EventPipelineProcessorsVrlProcessorOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.aggregationKeyProcessorInput">aggregationKeyProcessorInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor">EventPipelineProcessorsAggregationKeyProcessor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.arithmeticProcessorInput">arithmeticProcessorInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor">EventPipelineProcessorsArithmeticProcessor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.attributeRemapperInput">attributeRemapperInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper">EventPipelineProcessorsAttributeRemapper</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.categoryProcessorInput">categoryProcessorInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor">EventPipelineProcessorsCategoryProcessor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.dateRemapperInput">dateRemapperInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapper">EventPipelineProcessorsDateRemapper</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.grokParserInput">grokParserInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser">EventPipelineProcessorsGrokParser</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.lookupProcessorInput">lookupProcessorInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor">EventPipelineProcessorsLookupProcessor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.referenceTableLookupProcessorInput">referenceTableLookupProcessorInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor">EventPipelineProcessorsReferenceTableLookupProcessor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.serviceRemapperInput">serviceRemapperInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsServiceRemapper">EventPipelineProcessorsServiceRemapper</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.statusRemapperInput">statusRemapperInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStatusRemapper">EventPipelineProcessorsStatusRemapper</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.stringBuilderProcessorInput">stringBuilderProcessorInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor">EventPipelineProcessorsStringBuilderProcessor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.vrlProcessorInput">vrlProcessorInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessor">EventPipelineProcessorsVrlProcessor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors">EventPipelineProcessors</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `aggregationKeyProcessor`<sup>Required</sup> <a name="aggregationKeyProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.aggregationKeyProcessor"></a>

```typescript
public readonly aggregationKeyProcessor: EventPipelineProcessorsAggregationKeyProcessorOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference">EventPipelineProcessorsAggregationKeyProcessorOutputReference</a>

---

##### `arithmeticProcessor`<sup>Required</sup> <a name="arithmeticProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.arithmeticProcessor"></a>

```typescript
public readonly arithmeticProcessor: EventPipelineProcessorsArithmeticProcessorOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference">EventPipelineProcessorsArithmeticProcessorOutputReference</a>

---

##### `attributeRemapper`<sup>Required</sup> <a name="attributeRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.attributeRemapper"></a>

```typescript
public readonly attributeRemapper: EventPipelineProcessorsAttributeRemapperOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference">EventPipelineProcessorsAttributeRemapperOutputReference</a>

---

##### `categoryProcessor`<sup>Required</sup> <a name="categoryProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.categoryProcessor"></a>

```typescript
public readonly categoryProcessor: EventPipelineProcessorsCategoryProcessorOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference">EventPipelineProcessorsCategoryProcessorOutputReference</a>

---

##### `dateRemapper`<sup>Required</sup> <a name="dateRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.dateRemapper"></a>

```typescript
public readonly dateRemapper: EventPipelineProcessorsDateRemapperOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference">EventPipelineProcessorsDateRemapperOutputReference</a>

---

##### `grokParser`<sup>Required</sup> <a name="grokParser" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.grokParser"></a>

```typescript
public readonly grokParser: EventPipelineProcessorsGrokParserOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference">EventPipelineProcessorsGrokParserOutputReference</a>

---

##### `lookupProcessor`<sup>Required</sup> <a name="lookupProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.lookupProcessor"></a>

```typescript
public readonly lookupProcessor: EventPipelineProcessorsLookupProcessorOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference">EventPipelineProcessorsLookupProcessorOutputReference</a>

---

##### `referenceTableLookupProcessor`<sup>Required</sup> <a name="referenceTableLookupProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.referenceTableLookupProcessor"></a>

```typescript
public readonly referenceTableLookupProcessor: EventPipelineProcessorsReferenceTableLookupProcessorOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference">EventPipelineProcessorsReferenceTableLookupProcessorOutputReference</a>

---

##### `serviceRemapper`<sup>Required</sup> <a name="serviceRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.serviceRemapper"></a>

```typescript
public readonly serviceRemapper: EventPipelineProcessorsDateRemapperOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference">EventPipelineProcessorsDateRemapperOutputReference</a>

---

##### `statusRemapper`<sup>Required</sup> <a name="statusRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.statusRemapper"></a>

```typescript
public readonly statusRemapper: EventPipelineProcessorsDateRemapperOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference">EventPipelineProcessorsDateRemapperOutputReference</a>

---

##### `stringBuilderProcessor`<sup>Required</sup> <a name="stringBuilderProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.stringBuilderProcessor"></a>

```typescript
public readonly stringBuilderProcessor: EventPipelineProcessorsStringBuilderProcessorOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference">EventPipelineProcessorsStringBuilderProcessorOutputReference</a>

---

##### `vrlProcessor`<sup>Required</sup> <a name="vrlProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.vrlProcessor"></a>

```typescript
public readonly vrlProcessor: EventPipelineProcessorsVrlProcessorOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference">EventPipelineProcessorsVrlProcessorOutputReference</a>

---

##### `aggregationKeyProcessorInput`<sup>Optional</sup> <a name="aggregationKeyProcessorInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.aggregationKeyProcessorInput"></a>

```typescript
public readonly aggregationKeyProcessorInput: IResolvable | EventPipelineProcessorsAggregationKeyProcessor;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor">EventPipelineProcessorsAggregationKeyProcessor</a>

---

##### `arithmeticProcessorInput`<sup>Optional</sup> <a name="arithmeticProcessorInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.arithmeticProcessorInput"></a>

```typescript
public readonly arithmeticProcessorInput: IResolvable | EventPipelineProcessorsArithmeticProcessor;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor">EventPipelineProcessorsArithmeticProcessor</a>

---

##### `attributeRemapperInput`<sup>Optional</sup> <a name="attributeRemapperInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.attributeRemapperInput"></a>

```typescript
public readonly attributeRemapperInput: IResolvable | EventPipelineProcessorsAttributeRemapper;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper">EventPipelineProcessorsAttributeRemapper</a>

---

##### `categoryProcessorInput`<sup>Optional</sup> <a name="categoryProcessorInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.categoryProcessorInput"></a>

```typescript
public readonly categoryProcessorInput: IResolvable | EventPipelineProcessorsCategoryProcessor;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor">EventPipelineProcessorsCategoryProcessor</a>

---

##### `dateRemapperInput`<sup>Optional</sup> <a name="dateRemapperInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.dateRemapperInput"></a>

```typescript
public readonly dateRemapperInput: IResolvable | EventPipelineProcessorsDateRemapper;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapper">EventPipelineProcessorsDateRemapper</a>

---

##### `grokParserInput`<sup>Optional</sup> <a name="grokParserInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.grokParserInput"></a>

```typescript
public readonly grokParserInput: IResolvable | EventPipelineProcessorsGrokParser;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser">EventPipelineProcessorsGrokParser</a>

---

##### `lookupProcessorInput`<sup>Optional</sup> <a name="lookupProcessorInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.lookupProcessorInput"></a>

```typescript
public readonly lookupProcessorInput: IResolvable | EventPipelineProcessorsLookupProcessor;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor">EventPipelineProcessorsLookupProcessor</a>

---

##### `referenceTableLookupProcessorInput`<sup>Optional</sup> <a name="referenceTableLookupProcessorInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.referenceTableLookupProcessorInput"></a>

```typescript
public readonly referenceTableLookupProcessorInput: IResolvable | EventPipelineProcessorsReferenceTableLookupProcessor;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor">EventPipelineProcessorsReferenceTableLookupProcessor</a>

---

##### `serviceRemapperInput`<sup>Optional</sup> <a name="serviceRemapperInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.serviceRemapperInput"></a>

```typescript
public readonly serviceRemapperInput: IResolvable | EventPipelineProcessorsServiceRemapper;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsServiceRemapper">EventPipelineProcessorsServiceRemapper</a>

---

##### `statusRemapperInput`<sup>Optional</sup> <a name="statusRemapperInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.statusRemapperInput"></a>

```typescript
public readonly statusRemapperInput: IResolvable | EventPipelineProcessorsStatusRemapper;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStatusRemapper">EventPipelineProcessorsStatusRemapper</a>

---

##### `stringBuilderProcessorInput`<sup>Optional</sup> <a name="stringBuilderProcessorInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.stringBuilderProcessorInput"></a>

```typescript
public readonly stringBuilderProcessorInput: IResolvable | EventPipelineProcessorsStringBuilderProcessor;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor">EventPipelineProcessorsStringBuilderProcessor</a>

---

##### `vrlProcessorInput`<sup>Optional</sup> <a name="vrlProcessorInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.vrlProcessorInput"></a>

```typescript
public readonly vrlProcessorInput: IResolvable | EventPipelineProcessorsVrlProcessor;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessor">EventPipelineProcessorsVrlProcessor</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | EventPipelineProcessors;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors">EventPipelineProcessors</a>

---


### EventPipelineProcessorsReferenceTableLookupProcessorOutputReference <a name="EventPipelineProcessorsReferenceTableLookupProcessorOutputReference" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.Initializer"></a>

```typescript
import { eventPipeline } from '@cdktn/provider-datadog'

new eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.resetIsEnabled">resetIsEnabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.resetName">resetName</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetIsEnabled` <a name="resetIsEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.resetIsEnabled"></a>

```typescript
public resetIsEnabled(): void
```

##### `resetName` <a name="resetName" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.resetName"></a>

```typescript
public resetName(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.isEnabledInput">isEnabledInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.lookupEnrichmentTableInput">lookupEnrichmentTableInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.nameInput">nameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.sourceInput">sourceInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.targetInput">targetInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.isEnabled">isEnabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.lookupEnrichmentTable">lookupEnrichmentTable</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.name">name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.source">source</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.target">target</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor">EventPipelineProcessorsReferenceTableLookupProcessor</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `isEnabledInput`<sup>Optional</sup> <a name="isEnabledInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.isEnabledInput"></a>

```typescript
public readonly isEnabledInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `lookupEnrichmentTableInput`<sup>Optional</sup> <a name="lookupEnrichmentTableInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.lookupEnrichmentTableInput"></a>

```typescript
public readonly lookupEnrichmentTableInput: string;
```

- *Type:* string

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.nameInput"></a>

```typescript
public readonly nameInput: string;
```

- *Type:* string

---

##### `sourceInput`<sup>Optional</sup> <a name="sourceInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.sourceInput"></a>

```typescript
public readonly sourceInput: string;
```

- *Type:* string

---

##### `targetInput`<sup>Optional</sup> <a name="targetInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.targetInput"></a>

```typescript
public readonly targetInput: string;
```

- *Type:* string

---

##### `isEnabled`<sup>Required</sup> <a name="isEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.isEnabled"></a>

```typescript
public readonly isEnabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `lookupEnrichmentTable`<sup>Required</sup> <a name="lookupEnrichmentTable" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.lookupEnrichmentTable"></a>

```typescript
public readonly lookupEnrichmentTable: string;
```

- *Type:* string

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

##### `source`<sup>Required</sup> <a name="source" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.source"></a>

```typescript
public readonly source: string;
```

- *Type:* string

---

##### `target`<sup>Required</sup> <a name="target" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.target"></a>

```typescript
public readonly target: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | EventPipelineProcessorsReferenceTableLookupProcessor;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor">EventPipelineProcessorsReferenceTableLookupProcessor</a>

---


### EventPipelineProcessorsStringBuilderProcessorOutputReference <a name="EventPipelineProcessorsStringBuilderProcessorOutputReference" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.Initializer"></a>

```typescript
import { eventPipeline } from '@cdktn/provider-datadog'

new eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.resetIsEnabled">resetIsEnabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.resetIsReplaceMissing">resetIsReplaceMissing</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.resetName">resetName</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetIsEnabled` <a name="resetIsEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.resetIsEnabled"></a>

```typescript
public resetIsEnabled(): void
```

##### `resetIsReplaceMissing` <a name="resetIsReplaceMissing" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.resetIsReplaceMissing"></a>

```typescript
public resetIsReplaceMissing(): void
```

##### `resetName` <a name="resetName" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.resetName"></a>

```typescript
public resetName(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.isEnabledInput">isEnabledInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.isReplaceMissingInput">isReplaceMissingInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.nameInput">nameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.targetInput">targetInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.templateInput">templateInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.isEnabled">isEnabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.isReplaceMissing">isReplaceMissing</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.name">name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.target">target</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.template">template</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor">EventPipelineProcessorsStringBuilderProcessor</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `isEnabledInput`<sup>Optional</sup> <a name="isEnabledInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.isEnabledInput"></a>

```typescript
public readonly isEnabledInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `isReplaceMissingInput`<sup>Optional</sup> <a name="isReplaceMissingInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.isReplaceMissingInput"></a>

```typescript
public readonly isReplaceMissingInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.nameInput"></a>

```typescript
public readonly nameInput: string;
```

- *Type:* string

---

##### `targetInput`<sup>Optional</sup> <a name="targetInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.targetInput"></a>

```typescript
public readonly targetInput: string;
```

- *Type:* string

---

##### `templateInput`<sup>Optional</sup> <a name="templateInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.templateInput"></a>

```typescript
public readonly templateInput: string;
```

- *Type:* string

---

##### `isEnabled`<sup>Required</sup> <a name="isEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.isEnabled"></a>

```typescript
public readonly isEnabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `isReplaceMissing`<sup>Required</sup> <a name="isReplaceMissing" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.isReplaceMissing"></a>

```typescript
public readonly isReplaceMissing: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

##### `target`<sup>Required</sup> <a name="target" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.target"></a>

```typescript
public readonly target: string;
```

- *Type:* string

---

##### `template`<sup>Required</sup> <a name="template" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.template"></a>

```typescript
public readonly template: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | EventPipelineProcessorsStringBuilderProcessor;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor">EventPipelineProcessorsStringBuilderProcessor</a>

---


### EventPipelineProcessorsVrlProcessorOutputReference <a name="EventPipelineProcessorsVrlProcessorOutputReference" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.Initializer"></a>

```typescript
import { eventPipeline } from '@cdktn/provider-datadog'

new eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.resetIsEnabled">resetIsEnabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.resetName">resetName</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetIsEnabled` <a name="resetIsEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.resetIsEnabled"></a>

```typescript
public resetIsEnabled(): void
```

##### `resetName` <a name="resetName" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.resetName"></a>

```typescript
public resetName(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.isEnabledInput">isEnabledInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.nameInput">nameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.scriptInput">scriptInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.isEnabled">isEnabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.name">name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.script">script</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessor">EventPipelineProcessorsVrlProcessor</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `isEnabledInput`<sup>Optional</sup> <a name="isEnabledInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.isEnabledInput"></a>

```typescript
public readonly isEnabledInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.nameInput"></a>

```typescript
public readonly nameInput: string;
```

- *Type:* string

---

##### `scriptInput`<sup>Optional</sup> <a name="scriptInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.scriptInput"></a>

```typescript
public readonly scriptInput: string;
```

- *Type:* string

---

##### `isEnabled`<sup>Required</sup> <a name="isEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.isEnabled"></a>

```typescript
public readonly isEnabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

##### `script`<sup>Required</sup> <a name="script" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.script"></a>

```typescript
public readonly script: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | EventPipelineProcessorsVrlProcessor;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessor">EventPipelineProcessorsVrlProcessor</a>

---



