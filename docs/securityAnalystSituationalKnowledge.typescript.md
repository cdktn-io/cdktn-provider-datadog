# `securityAnalystSituationalKnowledge` Submodule <a name="`securityAnalystSituationalKnowledge` Submodule" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### SecurityAnalystSituationalKnowledge <a name="SecurityAnalystSituationalKnowledge" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_analyst_situational_knowledge | datadog_security_analyst_situational_knowledge}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.Initializer"></a>

```typescript
import { securityAnalystSituationalKnowledge } from '@cdktn/provider-datadog'

new securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge(scope: Construct, id: string, config: SecurityAnalystSituationalKnowledgeConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig">SecurityAnalystSituationalKnowledgeConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig">SecurityAnalystSituationalKnowledgeConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.resetApplicableDatasource">resetApplicableDatasource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.resetExpirationTime">resetExpirationTime</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.resetTags">resetTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.resetTitle">resetTitle</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.addMoveTarget"></a>

```typescript
public addMoveTarget(moveTarget: string): void
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.hasResourceMove"></a>

```typescript
public hasResourceMove(): TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.importFrom"></a>

```typescript
public importFrom(id: string, provider?: TerraformProvider): void
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.importFrom.parameter.id"></a>

- *Type:* string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.moveFromId"></a>

```typescript
public moveFromId(id: string): void
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.moveTo"></a>

```typescript
public moveTo(moveTarget: string, index?: string | number): void
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.moveTo.parameter.index"></a>

- *Type:* string | number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.moveToId"></a>

```typescript
public moveToId(id: string): void
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `resetApplicableDatasource` <a name="resetApplicableDatasource" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.resetApplicableDatasource"></a>

```typescript
public resetApplicableDatasource(): void
```

##### `resetExpirationTime` <a name="resetExpirationTime" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.resetExpirationTime"></a>

```typescript
public resetExpirationTime(): void
```

##### `resetTags` <a name="resetTags" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.resetTags"></a>

```typescript
public resetTags(): void
```

##### `resetTitle` <a name="resetTitle" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.resetTitle"></a>

```typescript
public resetTitle(): void
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a SecurityAnalystSituationalKnowledge resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.isConstruct"></a>

```typescript
import { securityAnalystSituationalKnowledge } from '@cdktn/provider-datadog'

securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.isConstruct(x: any)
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

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.isTerraformElement"></a>

```typescript
import { securityAnalystSituationalKnowledge } from '@cdktn/provider-datadog'

securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.isTerraformResource"></a>

```typescript
import { securityAnalystSituationalKnowledge } from '@cdktn/provider-datadog'

securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.isTerraformResource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.isTerraformResource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.generateConfigForImport"></a>

```typescript
import { securityAnalystSituationalKnowledge } from '@cdktn/provider-datadog'

securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a SecurityAnalystSituationalKnowledge resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the SecurityAnalystSituationalKnowledge to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing SecurityAnalystSituationalKnowledge that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_analyst_situational_knowledge#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the SecurityAnalystSituationalKnowledge to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.authorUuid">authorUuid</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.version">version</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.applicableDatasourceInput">applicableDatasourceInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.contentInput">contentInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.expirationTimeInput">expirationTimeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.statusInput">statusInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.tagsInput">tagsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.titleInput">titleInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.applicableDatasource">applicableDatasource</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.content">content</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.expirationTime">expirationTime</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.status">status</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.tags">tags</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.title">title</a></code> | <code>string</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `authorUuid`<sup>Required</sup> <a name="authorUuid" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.authorUuid"></a>

```typescript
public readonly authorUuid: string;
```

- *Type:* string

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

##### `version`<sup>Required</sup> <a name="version" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.version"></a>

```typescript
public readonly version: number;
```

- *Type:* number

---

##### `applicableDatasourceInput`<sup>Optional</sup> <a name="applicableDatasourceInput" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.applicableDatasourceInput"></a>

```typescript
public readonly applicableDatasourceInput: string;
```

- *Type:* string

---

##### `contentInput`<sup>Optional</sup> <a name="contentInput" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.contentInput"></a>

```typescript
public readonly contentInput: string;
```

- *Type:* string

---

##### `expirationTimeInput`<sup>Optional</sup> <a name="expirationTimeInput" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.expirationTimeInput"></a>

```typescript
public readonly expirationTimeInput: string;
```

- *Type:* string

---

##### `statusInput`<sup>Optional</sup> <a name="statusInput" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.statusInput"></a>

```typescript
public readonly statusInput: string;
```

- *Type:* string

---

##### `tagsInput`<sup>Optional</sup> <a name="tagsInput" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.tagsInput"></a>

```typescript
public readonly tagsInput: string[];
```

- *Type:* string[]

---

##### `titleInput`<sup>Optional</sup> <a name="titleInput" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.titleInput"></a>

```typescript
public readonly titleInput: string;
```

- *Type:* string

---

##### `applicableDatasource`<sup>Required</sup> <a name="applicableDatasource" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.applicableDatasource"></a>

```typescript
public readonly applicableDatasource: string;
```

- *Type:* string

---

##### `content`<sup>Required</sup> <a name="content" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.content"></a>

```typescript
public readonly content: string;
```

- *Type:* string

---

##### `expirationTime`<sup>Required</sup> <a name="expirationTime" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.expirationTime"></a>

```typescript
public readonly expirationTime: string;
```

- *Type:* string

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.status"></a>

```typescript
public readonly status: string;
```

- *Type:* string

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.tags"></a>

```typescript
public readonly tags: string[];
```

- *Type:* string[]

---

##### `title`<sup>Required</sup> <a name="title" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.title"></a>

```typescript
public readonly title: string;
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### SecurityAnalystSituationalKnowledgeConfig <a name="SecurityAnalystSituationalKnowledgeConfig" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.Initializer"></a>

```typescript
import { securityAnalystSituationalKnowledge } from '@cdktn/provider-datadog'

const securityAnalystSituationalKnowledgeConfig: securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.content">content</a></code> | <code>string</code> | The note Bits Security Analyst reads. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.status">status</a></code> | <code>string</code> | The status of an entry. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.applicableDatasource">applicableDatasource</a></code> | <code>string</code> | The data source the entry is about. `null` when none is set. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.expirationTime">expirationTime</a></code> | <code>string</code> | When the entry expires. `null` when it never expires. Must have at most millisecond precision. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.tags">tags</a></code> | <code>string[]</code> | The tags of the entry. Empty when the entry has none. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.title">title</a></code> | <code>string</code> | The title of the entry. `null` when the entry has none. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `content`<sup>Required</sup> <a name="content" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.content"></a>

```typescript
public readonly content: string;
```

- *Type:* string

The note Bits Security Analyst reads.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_analyst_situational_knowledge#content | SecurityAnalystSituationalKnowledge#content}

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.status"></a>

```typescript
public readonly status: string;
```

- *Type:* string

The status of an entry.

Bits Security Analyst reads `enabled` entries only. These operations only ever
return `enabled` or `disabled`: entries awaiting review in Datadog never appear in them. An entry past its
`expiration_time` keeps its status, and Bits Security Analyst no longer reads it. Valid values are `disabled`, `enabled`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_analyst_situational_knowledge#status | SecurityAnalystSituationalKnowledge#status}

---

##### `applicableDatasource`<sup>Optional</sup> <a name="applicableDatasource" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.applicableDatasource"></a>

```typescript
public readonly applicableDatasource: string;
```

- *Type:* string

The data source the entry is about. `null` when none is set.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_analyst_situational_knowledge#applicable_datasource | SecurityAnalystSituationalKnowledge#applicable_datasource}

---

##### `expirationTime`<sup>Optional</sup> <a name="expirationTime" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.expirationTime"></a>

```typescript
public readonly expirationTime: string;
```

- *Type:* string

When the entry expires. `null` when it never expires. Must have at most millisecond precision.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_analyst_situational_knowledge#expiration_time | SecurityAnalystSituationalKnowledge#expiration_time}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.tags"></a>

```typescript
public readonly tags: string[];
```

- *Type:* string[]

The tags of the entry. Empty when the entry has none.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_analyst_situational_knowledge#tags | SecurityAnalystSituationalKnowledge#tags}

---

##### `title`<sup>Optional</sup> <a name="title" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.title"></a>

```typescript
public readonly title: string;
```

- *Type:* string

The title of the entry. `null` when the entry has none.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_analyst_situational_knowledge#title | SecurityAnalystSituationalKnowledge#title}

---



