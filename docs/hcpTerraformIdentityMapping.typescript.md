# `hcpTerraformIdentityMapping` Submodule <a name="`hcpTerraformIdentityMapping` Submodule" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### HcpTerraformIdentityMapping <a name="HcpTerraformIdentityMapping" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/hcp_terraform_identity_mapping | datadog_hcp_terraform_identity_mapping}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.Initializer"></a>

```typescript
import { hcpTerraformIdentityMapping } from '@cdktn/provider-datadog'

new hcpTerraformIdentityMapping.HcpTerraformIdentityMapping(scope: Construct, id: string, config: HcpTerraformIdentityMappingConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMappingConfig">HcpTerraformIdentityMappingConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMappingConfig">HcpTerraformIdentityMappingConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.addMoveTarget"></a>

```typescript
public addMoveTarget(moveTarget: string): void
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.hasResourceMove"></a>

```typescript
public hasResourceMove(): TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.importFrom"></a>

```typescript
public importFrom(id: string, provider?: TerraformProvider): void
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.importFrom.parameter.id"></a>

- *Type:* string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.moveFromId"></a>

```typescript
public moveFromId(id: string): void
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.moveTo"></a>

```typescript
public moveTo(moveTarget: string, index?: string | number): void
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.moveTo.parameter.index"></a>

- *Type:* string | number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.moveToId"></a>

```typescript
public moveToId(id: string): void
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a HcpTerraformIdentityMapping resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.isConstruct"></a>

```typescript
import { hcpTerraformIdentityMapping } from '@cdktn/provider-datadog'

hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.isTerraformElement"></a>

```typescript
import { hcpTerraformIdentityMapping } from '@cdktn/provider-datadog'

hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.isTerraformResource"></a>

```typescript
import { hcpTerraformIdentityMapping } from '@cdktn/provider-datadog'

hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.isTerraformResource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.isTerraformResource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.generateConfigForImport"></a>

```typescript
import { hcpTerraformIdentityMapping } from '@cdktn/provider-datadog'

hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a HcpTerraformIdentityMapping resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the HcpTerraformIdentityMapping to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing HcpTerraformIdentityMapping that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/hcp_terraform_identity_mapping#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the HcpTerraformIdentityMapping to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.property.accountUuid">accountUuid</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.property.audience">audience</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.property.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.property.accountIdentifierInput">accountIdentifierInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.property.issuerUrlInput">issuerUrlInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.property.subPatternInput">subPatternInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.property.accountIdentifier">accountIdentifier</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.property.issuerUrl">issuerUrl</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.property.subPattern">subPattern</a></code> | <code>string</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `accountUuid`<sup>Required</sup> <a name="accountUuid" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.property.accountUuid"></a>

```typescript
public readonly accountUuid: string;
```

- *Type:* string

---

##### `audience`<sup>Required</sup> <a name="audience" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.property.audience"></a>

```typescript
public readonly audience: string;
```

- *Type:* string

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

##### `accountIdentifierInput`<sup>Optional</sup> <a name="accountIdentifierInput" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.property.accountIdentifierInput"></a>

```typescript
public readonly accountIdentifierInput: string;
```

- *Type:* string

---

##### `issuerUrlInput`<sup>Optional</sup> <a name="issuerUrlInput" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.property.issuerUrlInput"></a>

```typescript
public readonly issuerUrlInput: string;
```

- *Type:* string

---

##### `subPatternInput`<sup>Optional</sup> <a name="subPatternInput" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.property.subPatternInput"></a>

```typescript
public readonly subPatternInput: string;
```

- *Type:* string

---

##### `accountIdentifier`<sup>Required</sup> <a name="accountIdentifier" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.property.accountIdentifier"></a>

```typescript
public readonly accountIdentifier: string;
```

- *Type:* string

---

##### `issuerUrl`<sup>Required</sup> <a name="issuerUrl" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.property.issuerUrl"></a>

```typescript
public readonly issuerUrl: string;
```

- *Type:* string

---

##### `subPattern`<sup>Required</sup> <a name="subPattern" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.property.subPattern"></a>

```typescript
public readonly subPattern: string;
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMapping.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### HcpTerraformIdentityMappingConfig <a name="HcpTerraformIdentityMappingConfig" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMappingConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMappingConfig.Initializer"></a>

```typescript
import { hcpTerraformIdentityMapping } from '@cdktn/provider-datadog'

const hcpTerraformIdentityMappingConfig: hcpTerraformIdentityMapping.HcpTerraformIdentityMappingConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMappingConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMappingConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMappingConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMappingConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMappingConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMappingConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMappingConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMappingConfig.property.accountIdentifier">accountIdentifier</a></code> | <code>string</code> | The email or handle of the Datadog user or service account that the HCP Terraform workload authenticates as. |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMappingConfig.property.issuerUrl">issuerUrl</a></code> | <code>string</code> | The HCP Terraform workload identity token issuer URL. |
| <code><a href="#@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMappingConfig.property.subPattern">subPattern</a></code> | <code>string</code> | The pattern matched against the `sub` claim of HCP Terraform workload identity tokens. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMappingConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMappingConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMappingConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMappingConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMappingConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMappingConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMappingConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `accountIdentifier`<sup>Required</sup> <a name="accountIdentifier" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMappingConfig.property.accountIdentifier"></a>

```typescript
public readonly accountIdentifier: string;
```

- *Type:* string

The email or handle of the Datadog user or service account that the HCP Terraform workload authenticates as.

For a Terraform-managed service account, prefer the stable UUID exported by `datadog_service_account.id`; Datadog accepts it as the service account identifier. Datadog normalizes an email to the account's handle, so the handle form is the only value that survives `terraform import` unchanged — importing a mapping configured by email produces a diff on this attribute, which forces replacement. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/hcp_terraform_identity_mapping#account_identifier | HcpTerraformIdentityMapping#account_identifier}

---

##### `issuerUrl`<sup>Required</sup> <a name="issuerUrl" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMappingConfig.property.issuerUrl"></a>

```typescript
public readonly issuerUrl: string;
```

- *Type:* string

The HCP Terraform workload identity token issuer URL.

Must be `https://app.terraform.io` for HCP Terraform US or `https://app.eu.terraform.io` for HCP Terraform EU. Valid values are `https://app.terraform.io`, `https://app.eu.terraform.io`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/hcp_terraform_identity_mapping#issuer_url | HcpTerraformIdentityMapping#issuer_url}

---

##### `subPattern`<sup>Required</sup> <a name="subPattern" id="@cdktn/provider-datadog.hcpTerraformIdentityMapping.HcpTerraformIdentityMappingConfig.property.subPattern"></a>

```typescript
public readonly subPattern: string;
```

- *Type:* string

The pattern matched against the `sub` claim of HCP Terraform workload identity tokens.

Use `organization:<org>:project:<project>:workspace:<workspace>:run_phase:<plan|apply>` for workspace runs, or `organization:<org>:module:<module>:operation:test_run` for module test runs. Segments are HCP Terraform names, not IDs; any segment except the organization may be `*`. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/hcp_terraform_identity_mapping#sub_pattern | HcpTerraformIdentityMapping#sub_pattern}

---



