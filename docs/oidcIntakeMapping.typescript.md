# `oidcIntakeMapping` Submodule <a name="`oidcIntakeMapping` Submodule" id="@cdktn/provider-datadog.oidcIntakeMapping"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### OidcIntakeMapping <a name="OidcIntakeMapping" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_intake_mapping | datadog_oidc_intake_mapping}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.Initializer"></a>

```typescript
import { oidcIntakeMapping } from '@cdktn/provider-datadog'

new oidcIntakeMapping.OidcIntakeMapping(scope: Construct, id: string, config: OidcIntakeMappingConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingConfig">OidcIntakeMappingConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingConfig">OidcIntakeMappingConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.putClaimMatchers">putClaimMatchers</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.resetCapabilities">resetCapabilities</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.resetClaimMatchers">resetClaimMatchers</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.resetIdentityPattern">resetIdentityPattern</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.addMoveTarget"></a>

```typescript
public addMoveTarget(moveTarget: string): void
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.hasResourceMove"></a>

```typescript
public hasResourceMove(): TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.importFrom"></a>

```typescript
public importFrom(id: string, provider?: TerraformProvider): void
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.importFrom.parameter.id"></a>

- *Type:* string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.moveFromId"></a>

```typescript
public moveFromId(id: string): void
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.moveTo"></a>

```typescript
public moveTo(moveTarget: string, index?: string | number): void
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.moveTo.parameter.index"></a>

- *Type:* string | number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.moveToId"></a>

```typescript
public moveToId(id: string): void
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putClaimMatchers` <a name="putClaimMatchers" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.putClaimMatchers"></a>

```typescript
public putClaimMatchers(value: IResolvable | OidcIntakeMappingClaimMatchers[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.putClaimMatchers.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchers">OidcIntakeMappingClaimMatchers</a>[]

---

##### `resetCapabilities` <a name="resetCapabilities" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.resetCapabilities"></a>

```typescript
public resetCapabilities(): void
```

##### `resetClaimMatchers` <a name="resetClaimMatchers" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.resetClaimMatchers"></a>

```typescript
public resetClaimMatchers(): void
```

##### `resetIdentityPattern` <a name="resetIdentityPattern" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.resetIdentityPattern"></a>

```typescript
public resetIdentityPattern(): void
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a OidcIntakeMapping resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.isConstruct"></a>

```typescript
import { oidcIntakeMapping } from '@cdktn/provider-datadog'

oidcIntakeMapping.OidcIntakeMapping.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.isTerraformElement"></a>

```typescript
import { oidcIntakeMapping } from '@cdktn/provider-datadog'

oidcIntakeMapping.OidcIntakeMapping.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.isTerraformResource"></a>

```typescript
import { oidcIntakeMapping } from '@cdktn/provider-datadog'

oidcIntakeMapping.OidcIntakeMapping.isTerraformResource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.isTerraformResource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.generateConfigForImport"></a>

```typescript
import { oidcIntakeMapping } from '@cdktn/provider-datadog'

oidcIntakeMapping.OidcIntakeMapping.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a OidcIntakeMapping resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the OidcIntakeMapping to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing OidcIntakeMapping that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_intake_mapping#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the OidcIntakeMapping to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.property.claimMatchers">claimMatchers</a></code> | <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersList">OidcIntakeMappingClaimMatchersList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.property.createdAt">createdAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.property.createdBy">createdBy</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.property.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.property.updatedAt">updatedAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.property.updatedBy">updatedBy</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.property.capabilitiesInput">capabilitiesInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.property.claimMatchersInput">claimMatchersInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchers">OidcIntakeMappingClaimMatchers</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.property.identityPatternInput">identityPatternInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.property.providerIdInput">providerIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.property.capabilities">capabilities</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.property.identityPattern">identityPattern</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.property.providerId">providerId</a></code> | <code>string</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `claimMatchers`<sup>Required</sup> <a name="claimMatchers" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.property.claimMatchers"></a>

```typescript
public readonly claimMatchers: OidcIntakeMappingClaimMatchersList;
```

- *Type:* <a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersList">OidcIntakeMappingClaimMatchersList</a>

---

##### `createdAt`<sup>Required</sup> <a name="createdAt" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.property.createdAt"></a>

```typescript
public readonly createdAt: string;
```

- *Type:* string

---

##### `createdBy`<sup>Required</sup> <a name="createdBy" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.property.createdBy"></a>

```typescript
public readonly createdBy: string;
```

- *Type:* string

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

##### `updatedAt`<sup>Required</sup> <a name="updatedAt" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.property.updatedAt"></a>

```typescript
public readonly updatedAt: string;
```

- *Type:* string

---

##### `updatedBy`<sup>Required</sup> <a name="updatedBy" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.property.updatedBy"></a>

```typescript
public readonly updatedBy: string;
```

- *Type:* string

---

##### `capabilitiesInput`<sup>Optional</sup> <a name="capabilitiesInput" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.property.capabilitiesInput"></a>

```typescript
public readonly capabilitiesInput: string[];
```

- *Type:* string[]

---

##### `claimMatchersInput`<sup>Optional</sup> <a name="claimMatchersInput" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.property.claimMatchersInput"></a>

```typescript
public readonly claimMatchersInput: IResolvable | OidcIntakeMappingClaimMatchers[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchers">OidcIntakeMappingClaimMatchers</a>[]

---

##### `identityPatternInput`<sup>Optional</sup> <a name="identityPatternInput" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.property.identityPatternInput"></a>

```typescript
public readonly identityPatternInput: string;
```

- *Type:* string

---

##### `providerIdInput`<sup>Optional</sup> <a name="providerIdInput" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.property.providerIdInput"></a>

```typescript
public readonly providerIdInput: string;
```

- *Type:* string

---

##### `capabilities`<sup>Required</sup> <a name="capabilities" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.property.capabilities"></a>

```typescript
public readonly capabilities: string[];
```

- *Type:* string[]

---

##### `identityPattern`<sup>Required</sup> <a name="identityPattern" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.property.identityPattern"></a>

```typescript
public readonly identityPattern: string;
```

- *Type:* string

---

##### `providerId`<sup>Required</sup> <a name="providerId" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.property.providerId"></a>

```typescript
public readonly providerId: string;
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMapping.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### OidcIntakeMappingClaimMatchers <a name="OidcIntakeMappingClaimMatchers" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchers"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchers.Initializer"></a>

```typescript
import { oidcIntakeMapping } from '@cdktn/provider-datadog'

const oidcIntakeMappingClaimMatchers: oidcIntakeMapping.OidcIntakeMappingClaimMatchers = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchers.property.claim">claim</a></code> | <code>string</code> | Name of the token claim. |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchers.property.values">values</a></code> | <code>string[]</code> | Accepted values for this claim. |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchers.property.mode">mode</a></code> | <code>string</code> | Case-sensitive matching mode. |

---

##### `claim`<sup>Required</sup> <a name="claim" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchers.property.claim"></a>

```typescript
public readonly claim: string;
```

- *Type:* string

Name of the token claim.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_intake_mapping#claim | OidcIntakeMapping#claim}

---

##### `values`<sup>Required</sup> <a name="values" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchers.property.values"></a>

```typescript
public readonly values: string[];
```

- *Type:* string[]

Accepted values for this claim.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_intake_mapping#values | OidcIntakeMapping#values}

---

##### `mode`<sup>Optional</sup> <a name="mode" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchers.property.mode"></a>

```typescript
public readonly mode: string;
```

- *Type:* string

Case-sensitive matching mode.

Exact compares strings. Glob matches the entire value: * matches any number of characters, including /, and ? matches one character. Other characters are literal; escaping is not supported. Valid values are `exact`, `glob`. Defaults to `"exact"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_intake_mapping#mode | OidcIntakeMapping#mode}

---

### OidcIntakeMappingConfig <a name="OidcIntakeMappingConfig" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingConfig.Initializer"></a>

```typescript
import { oidcIntakeMapping } from '@cdktn/provider-datadog'

const oidcIntakeMappingConfig: oidcIntakeMapping.OidcIntakeMappingConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingConfig.property.providerId">providerId</a></code> | <code>string</code> | UUID of the registered Custom OIDC provider. |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingConfig.property.capabilities">capabilities</a></code> | <code>string[]</code> | Workload capabilities enabled on the intake mapping. |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingConfig.property.claimMatchers">claimMatchers</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchers">OidcIntakeMappingClaimMatchers</a>[]</code> | Claim conditions that a token must match. A mapping uses either `claim_matchers` or `identity_pattern`. |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingConfig.property.identityPattern">identityPattern</a></code> | <code>string</code> | Legacy glob pattern matched against the provider identity claim. A mapping uses either `identity_pattern` or `claim_matchers`. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `providerId`<sup>Required</sup> <a name="providerId" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingConfig.property.providerId"></a>

```typescript
public readonly providerId: string;
```

- *Type:* string

UUID of the registered Custom OIDC provider.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_intake_mapping#provider_id | OidcIntakeMapping#provider_id}

---

##### `capabilities`<sup>Optional</sup> <a name="capabilities" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingConfig.property.capabilities"></a>

```typescript
public readonly capabilities: string[];
```

- *Type:* string[]

Workload capabilities enabled on the intake mapping.

Supported values are `par_enrollment` (Private Action Runner enrollment; adding or removing it requires the `on_prem_runner_write` permission in addition to the permission to edit the mapping) and `remote_config` (ordinary Agent Remote Configuration, distinct from Remote Configuration Secrets; adding or removing it requires the permission to edit the mapping only). Private Action Runner requires Remote Configuration, so include `remote_config` when enabling `par_enrollment`. Removing a capability stops new workload token issuance for that capability once observed, while already-issued workload tokens for that capability remain valid until expiry (up to 5 minutes). If you omit this field when you create a mapping, no capabilities are enabled. The API rejects unknown and duplicate values.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_intake_mapping#capabilities | OidcIntakeMapping#capabilities}

---

##### `claimMatchers`<sup>Optional</sup> <a name="claimMatchers" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingConfig.property.claimMatchers"></a>

```typescript
public readonly claimMatchers: IResolvable | OidcIntakeMappingClaimMatchers[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchers">OidcIntakeMappingClaimMatchers</a>[]

Claim conditions that a token must match. A mapping uses either `claim_matchers` or `identity_pattern`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_intake_mapping#claim_matchers | OidcIntakeMapping#claim_matchers}

---

##### `identityPattern`<sup>Optional</sup> <a name="identityPattern" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingConfig.property.identityPattern"></a>

```typescript
public readonly identityPattern: string;
```

- *Type:* string

Legacy glob pattern matched against the provider identity claim. A mapping uses either `identity_pattern` or `claim_matchers`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_intake_mapping#identity_pattern | OidcIntakeMapping#identity_pattern}

---

## Classes <a name="Classes" id="Classes"></a>

### OidcIntakeMappingClaimMatchersList <a name="OidcIntakeMappingClaimMatchersList" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersList.Initializer"></a>

```typescript
import { oidcIntakeMapping } from '@cdktn/provider-datadog'

new oidcIntakeMapping.OidcIntakeMappingClaimMatchersList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersList.get"></a>

```typescript
public get(index: number): OidcIntakeMappingClaimMatchersOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersList.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchers">OidcIntakeMappingClaimMatchers</a>[]</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersList.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | OidcIntakeMappingClaimMatchers[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchers">OidcIntakeMappingClaimMatchers</a>[]

---


### OidcIntakeMappingClaimMatchersOutputReference <a name="OidcIntakeMappingClaimMatchersOutputReference" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.Initializer"></a>

```typescript
import { oidcIntakeMapping } from '@cdktn/provider-datadog'

new oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.resetMode">resetMode</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetMode` <a name="resetMode" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.resetMode"></a>

```typescript
public resetMode(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.property.claimInput">claimInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.property.modeInput">modeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.property.valuesInput">valuesInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.property.claim">claim</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.property.mode">mode</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.property.values">values</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchers">OidcIntakeMappingClaimMatchers</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `claimInput`<sup>Optional</sup> <a name="claimInput" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.property.claimInput"></a>

```typescript
public readonly claimInput: string;
```

- *Type:* string

---

##### `modeInput`<sup>Optional</sup> <a name="modeInput" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.property.modeInput"></a>

```typescript
public readonly modeInput: string;
```

- *Type:* string

---

##### `valuesInput`<sup>Optional</sup> <a name="valuesInput" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.property.valuesInput"></a>

```typescript
public readonly valuesInput: string[];
```

- *Type:* string[]

---

##### `claim`<sup>Required</sup> <a name="claim" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.property.claim"></a>

```typescript
public readonly claim: string;
```

- *Type:* string

---

##### `mode`<sup>Required</sup> <a name="mode" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.property.mode"></a>

```typescript
public readonly mode: string;
```

- *Type:* string

---

##### `values`<sup>Required</sup> <a name="values" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.property.values"></a>

```typescript
public readonly values: string[];
```

- *Type:* string[]

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchersOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | OidcIntakeMappingClaimMatchers;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.oidcIntakeMapping.OidcIntakeMappingClaimMatchers">OidcIntakeMappingClaimMatchers</a>

---



