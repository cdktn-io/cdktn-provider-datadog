# `integrationOpenaiCodexAccount` Submodule <a name="`integrationOpenaiCodexAccount` Submodule" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### IntegrationOpenaiCodexAccount <a name="IntegrationOpenaiCodexAccount" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount"></a>

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account datadog_integration_openai_codex_account}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer"></a>

```typescript
import { integrationOpenaiCodexAccount } from '@cdktn/provider-datadog'

new integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount(scope: Construct, id: string, config: IntegrationOpenaiCodexAccountConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig">IntegrationOpenaiCodexAccountConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig">IntegrationOpenaiCodexAccountConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.putAuthentication">putAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.putDataflows">putDataflows</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.putSettings">putSettings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.resetDataflows">resetDataflows</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.addMoveTarget"></a>

```typescript
public addMoveTarget(moveTarget: string): void
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.hasResourceMove"></a>

```typescript
public hasResourceMove(): TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.importFrom"></a>

```typescript
public importFrom(id: string, provider?: TerraformProvider): void
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.importFrom.parameter.id"></a>

- *Type:* string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.moveFromId"></a>

```typescript
public moveFromId(id: string): void
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.moveTo"></a>

```typescript
public moveTo(moveTarget: string, index?: string | number): void
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.moveTo.parameter.index"></a>

- *Type:* string | number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.moveToId"></a>

```typescript
public moveToId(id: string): void
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putAuthentication` <a name="putAuthentication" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.putAuthentication"></a>

```typescript
public putAuthentication(value: IntegrationOpenaiCodexAccountAuthentication): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.putAuthentication.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthentication">IntegrationOpenaiCodexAccountAuthentication</a>

---

##### `putDataflows` <a name="putDataflows" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.putDataflows"></a>

```typescript
public putDataflows(value: IntegrationOpenaiCodexAccountDataflows): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.putDataflows.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflows">IntegrationOpenaiCodexAccountDataflows</a>

---

##### `putSettings` <a name="putSettings" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.putSettings"></a>

```typescript
public putSettings(value: IntegrationOpenaiCodexAccountSettings): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.putSettings.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettings">IntegrationOpenaiCodexAccountSettings</a>

---

##### `resetDataflows` <a name="resetDataflows" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.resetDataflows"></a>

```typescript
public resetDataflows(): void
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a IntegrationOpenaiCodexAccount resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.isConstruct"></a>

```typescript
import { integrationOpenaiCodexAccount } from '@cdktn/provider-datadog'

integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.isTerraformElement"></a>

```typescript
import { integrationOpenaiCodexAccount } from '@cdktn/provider-datadog'

integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.isTerraformResource"></a>

```typescript
import { integrationOpenaiCodexAccount } from '@cdktn/provider-datadog'

integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.isTerraformResource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.isTerraformResource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.generateConfigForImport"></a>

```typescript
import { integrationOpenaiCodexAccount } from '@cdktn/provider-datadog'

integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a IntegrationOpenaiCodexAccount resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the IntegrationOpenaiCodexAccount to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing IntegrationOpenaiCodexAccount that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#import import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the IntegrationOpenaiCodexAccount to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference">IntegrationOpenaiCodexAccountAuthenticationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.dataflows">dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference">IntegrationOpenaiCodexAccountDataflowsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference">IntegrationOpenaiCodexAccountSettingsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.authenticationInput">authenticationInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthentication">IntegrationOpenaiCodexAccountAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.dataflowsInput">dataflowsInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflows">IntegrationOpenaiCodexAccountDataflows</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.nameInput">nameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.settingsInput">settingsInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettings">IntegrationOpenaiCodexAccountSettings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.name">name</a></code> | <code>string</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.authentication"></a>

```typescript
public readonly authentication: IntegrationOpenaiCodexAccountAuthenticationOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference">IntegrationOpenaiCodexAccountAuthenticationOutputReference</a>

---

##### `dataflows`<sup>Required</sup> <a name="dataflows" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.dataflows"></a>

```typescript
public readonly dataflows: IntegrationOpenaiCodexAccountDataflowsOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference">IntegrationOpenaiCodexAccountDataflowsOutputReference</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.settings"></a>

```typescript
public readonly settings: IntegrationOpenaiCodexAccountSettingsOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference">IntegrationOpenaiCodexAccountSettingsOutputReference</a>

---

##### `authenticationInput`<sup>Optional</sup> <a name="authenticationInput" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.authenticationInput"></a>

```typescript
public readonly authenticationInput: IResolvable | IntegrationOpenaiCodexAccountAuthentication;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthentication">IntegrationOpenaiCodexAccountAuthentication</a>

---

##### `dataflowsInput`<sup>Optional</sup> <a name="dataflowsInput" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.dataflowsInput"></a>

```typescript
public readonly dataflowsInput: IResolvable | IntegrationOpenaiCodexAccountDataflows;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflows">IntegrationOpenaiCodexAccountDataflows</a>

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.nameInput"></a>

```typescript
public readonly nameInput: string;
```

- *Type:* string

---

##### `settingsInput`<sup>Optional</sup> <a name="settingsInput" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.settingsInput"></a>

```typescript
public readonly settingsInput: IResolvable | IntegrationOpenaiCodexAccountSettings;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettings">IntegrationOpenaiCodexAccountSettings</a>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### IntegrationOpenaiCodexAccountAuthentication <a name="IntegrationOpenaiCodexAccountAuthentication" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthentication"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthentication.Initializer"></a>

```typescript
import { integrationOpenaiCodexAccount } from '@cdktn/provider-datadog'

const integrationOpenaiCodexAccountAuthentication: integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthentication = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthentication.property.openAiCodexIntegrationAccountBearerTokenAuth">openAiCodexIntegrationAccountBearerTokenAuth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth">IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth</a></code> | The bearer token authentication method configured on the account. |

---

##### `openAiCodexIntegrationAccountBearerTokenAuth`<sup>Optional</sup> <a name="openAiCodexIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthentication.property.openAiCodexIntegrationAccountBearerTokenAuth"></a>

```typescript
public readonly openAiCodexIntegrationAccountBearerTokenAuth: IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth">IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth</a>

The bearer token authentication method configured on the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#open_ai_codex_integration_account_bearer_token_auth IntegrationOpenaiCodexAccount#open_ai_codex_integration_account_bearer_token_auth}

---

### IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth <a name="IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth.Initializer"></a>

```typescript
import { integrationOpenaiCodexAccount } from '@cdktn/provider-datadog'

const integrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth: integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth.property.authType">authType</a></code> | <code>string</code> | The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth.property.token">token</a></code> | <code>string</code> | Workspace-scoped OpenAI Admin key with the `codex.enterprise.analytics.read` scope. To collect turn metrics, also grant `chatgpt.enterprise.compliance_logs_platform.workspace_analytics.read` to the same key. Exactly one of `token` or `token_wo` must be set. Prefer `token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth.property.tokenWo">tokenWo</a></code> | <code>string</code> | Workspace-scoped OpenAI Admin key with the `codex.enterprise.analytics.read` scope. To collect turn metrics, also grant `chatgpt.enterprise.compliance_logs_platform.workspace_analytics.read` to the same key. This write-only value is not stored in Terraform state. Requires Terraform 1.11+. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth.property.tokenWoVersion">tokenWoVersion</a></code> | <code>string</code> | Version trigger for token_wo rotation. String length must be at least 1. |

---

##### `authType`<sup>Optional</sup> <a name="authType" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth.property.authType"></a>

```typescript
public readonly authType: string;
```

- *Type:* string

The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#auth_type IntegrationOpenaiCodexAccount#auth_type}

---

##### `token`<sup>Optional</sup> <a name="token" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth.property.token"></a>

```typescript
public readonly token: string;
```

- *Type:* string

Workspace-scoped OpenAI Admin key with the `codex.enterprise.analytics.read` scope. To collect turn metrics, also grant `chatgpt.enterprise.compliance_logs_platform.workspace_analytics.read` to the same key. Exactly one of `token` or `token_wo` must be set. Prefer `token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#token IntegrationOpenaiCodexAccount#token}

---

##### `tokenWo`<sup>Optional</sup> <a name="tokenWo" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth.property.tokenWo"></a>

```typescript
public readonly tokenWo: string;
```

- *Type:* string

Workspace-scoped OpenAI Admin key with the `codex.enterprise.analytics.read` scope. To collect turn metrics, also grant `chatgpt.enterprise.compliance_logs_platform.workspace_analytics.read` to the same key. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#token_wo IntegrationOpenaiCodexAccount#token_wo}

---

##### `tokenWoVersion`<sup>Optional</sup> <a name="tokenWoVersion" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth.property.tokenWoVersion"></a>

```typescript
public readonly tokenWoVersion: string;
```

- *Type:* string

Version trigger for token_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#token_wo_version IntegrationOpenaiCodexAccount#token_wo_version}

---

### IntegrationOpenaiCodexAccountConfig <a name="IntegrationOpenaiCodexAccountConfig" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.Initializer"></a>

```typescript
import { integrationOpenaiCodexAccount } from '@cdktn/provider-datadog'

const integrationOpenaiCodexAccountConfig: integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthentication">IntegrationOpenaiCodexAccountAuthentication</a></code> | Authentication configured on the OpenAI Codex integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.name">name</a></code> | <code>string</code> | Human-readable name of the OpenAI Codex integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettings">IntegrationOpenaiCodexAccountSettings</a></code> | Settings configured on the OpenAI Codex integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.dataflows">dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflows">IntegrationOpenaiCodexAccountDataflows</a></code> | Data Datadog collects from OpenAI Codex, keyed by dataflow ID. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.authentication"></a>

```typescript
public readonly authentication: IntegrationOpenaiCodexAccountAuthentication;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthentication">IntegrationOpenaiCodexAccountAuthentication</a>

Authentication configured on the OpenAI Codex integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#authentication IntegrationOpenaiCodexAccount#authentication}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

Human-readable name of the OpenAI Codex integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#name IntegrationOpenaiCodexAccount#name}

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.settings"></a>

```typescript
public readonly settings: IntegrationOpenaiCodexAccountSettings;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettings">IntegrationOpenaiCodexAccountSettings</a>

Settings configured on the OpenAI Codex integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#settings IntegrationOpenaiCodexAccount#settings}

---

##### `dataflows`<sup>Optional</sup> <a name="dataflows" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.dataflows"></a>

```typescript
public readonly dataflows: IntegrationOpenaiCodexAccountDataflows;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflows">IntegrationOpenaiCodexAccountDataflows</a>

Data Datadog collects from OpenAI Codex, keyed by dataflow ID.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#dataflows IntegrationOpenaiCodexAccount#dataflows}

---

### IntegrationOpenaiCodexAccountDataflows <a name="IntegrationOpenaiCodexAccountDataflows" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflows"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflows.Initializer"></a>

```typescript
import { integrationOpenaiCodexAccount } from '@cdktn/provider-datadog'

const integrationOpenaiCodexAccountDataflows: integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflows = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflows.property.openaiCodexDora">openaiCodexDora</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora</a></code> | A daily per-engineer engagement signal that [AI Impact](https://docs.datadoghq.com/delivery_performance/ai_impact/) uses to attribute AI-assisted pull requests. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflows.property.openaiCodexTurnMetrics">openaiCodexTurnMetrics</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics</a></code> | Hourly turn-level metrics from the OpenAI Compliance Logs Platform, including turn and session identity, Work Insights classification, token usage, credits, estimated cost, duration, and activity for skills, plugins, and artifacts. |

---

##### `openaiCodexDora`<sup>Optional</sup> <a name="openaiCodexDora" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflows.property.openaiCodexDora"></a>

```typescript
public readonly openaiCodexDora: IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora</a>

A daily per-engineer engagement signal that [AI Impact](https://docs.datadoghq.com/delivery_performance/ai_impact/) uses to attribute AI-assisted pull requests.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#openai_codex_dora IntegrationOpenaiCodexAccount#openai_codex_dora}

---

##### `openaiCodexTurnMetrics`<sup>Optional</sup> <a name="openaiCodexTurnMetrics" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflows.property.openaiCodexTurnMetrics"></a>

```typescript
public readonly openaiCodexTurnMetrics: IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics</a>

Hourly turn-level metrics from the OpenAI Compliance Logs Platform, including turn and session identity, Work Insights classification, token usage, credits, estimated cost, duration, and activity for skills, plugins, and artifacts.

Turn cost is a provider estimate and can differ from invoiced charges. Requires the `chatgpt.enterprise.compliance_logs_platform.workspace_analytics.read` scope on the key in `authentication`. Without this scope, the dataflow collects no data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#openai_codex_turn_metrics IntegrationOpenaiCodexAccount#openai_codex_turn_metrics}

---

### IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora <a name="IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora.Initializer"></a>

```typescript
import { integrationOpenaiCodexAccount } from '@cdktn/provider-datadog'

const integrationOpenaiCodexAccountDataflowsOpenaiCodexDora: integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora.property.enabled">enabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora.property.enabled"></a>

```typescript
public readonly enabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#enabled IntegrationOpenaiCodexAccount#enabled}

---

### IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatus <a name="IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatus" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatus.Initializer"></a>

```typescript
import { integrationOpenaiCodexAccount } from '@cdktn/provider-datadog'

const integrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatus: integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatus = { ... }
```


### IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetrics <a name="IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetrics" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetrics"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetrics.Initializer"></a>

```typescript
import { integrationOpenaiCodexAccount } from '@cdktn/provider-datadog'

const integrationOpenaiCodexAccountDataflowsOpenaiCodexMetrics: integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetrics = { ... }
```


### IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatus <a name="IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatus" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatus.Initializer"></a>

```typescript
import { integrationOpenaiCodexAccount } from '@cdktn/provider-datadog'

const integrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatus: integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatus = { ... }
```


### IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics <a name="IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics.Initializer"></a>

```typescript
import { integrationOpenaiCodexAccount } from '@cdktn/provider-datadog'

const integrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics: integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics.property.enabled">enabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics.property.enabled"></a>

```typescript
public readonly enabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#enabled IntegrationOpenaiCodexAccount#enabled}

---

### IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatus <a name="IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatus" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatus.Initializer"></a>

```typescript
import { integrationOpenaiCodexAccount } from '@cdktn/provider-datadog'

const integrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatus: integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatus = { ... }
```


### IntegrationOpenaiCodexAccountSettings <a name="IntegrationOpenaiCodexAccountSettings" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettings"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettings.Initializer"></a>

```typescript
import { integrationOpenaiCodexAccount } from '@cdktn/provider-datadog'

const integrationOpenaiCodexAccountSettings: integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettings = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettings.property.codexWorkspaceId">codexWorkspaceId</a></code> | <code>string</code> | ID of the Codex workspace to collect data from. |

---

##### `codexWorkspaceId`<sup>Required</sup> <a name="codexWorkspaceId" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettings.property.codexWorkspaceId"></a>

```typescript
public readonly codexWorkspaceId: string;
```

- *Type:* string

ID of the Codex workspace to collect data from.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#codex_workspace_id IntegrationOpenaiCodexAccount#codex_workspace_id}

---

## Classes <a name="Classes" id="Classes"></a>

### IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference <a name="IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.Initializer"></a>

```typescript
import { integrationOpenaiCodexAccount } from '@cdktn/provider-datadog'

new integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.resetAuthType">resetAuthType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.resetToken">resetToken</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo">resetTokenWo</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion">resetTokenWoVersion</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetAuthType` <a name="resetAuthType" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.resetAuthType"></a>

```typescript
public resetAuthType(): void
```

##### `resetToken` <a name="resetToken" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.resetToken"></a>

```typescript
public resetToken(): void
```

##### `resetTokenWo` <a name="resetTokenWo" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo"></a>

```typescript
public resetTokenWo(): void
```

##### `resetTokenWoVersion` <a name="resetTokenWoVersion" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion"></a>

```typescript
public resetTokenWoVersion(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput">authTypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput">tokenInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput">tokenWoInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput">tokenWoVersionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.authType">authType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.token">token</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo">tokenWo</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion">tokenWoVersion</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth">IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `authTypeInput`<sup>Optional</sup> <a name="authTypeInput" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput"></a>

```typescript
public readonly authTypeInput: string;
```

- *Type:* string

---

##### `tokenInput`<sup>Optional</sup> <a name="tokenInput" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput"></a>

```typescript
public readonly tokenInput: string;
```

- *Type:* string

---

##### `tokenWoInput`<sup>Optional</sup> <a name="tokenWoInput" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput"></a>

```typescript
public readonly tokenWoInput: string;
```

- *Type:* string

---

##### `tokenWoVersionInput`<sup>Optional</sup> <a name="tokenWoVersionInput" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput"></a>

```typescript
public readonly tokenWoVersionInput: string;
```

- *Type:* string

---

##### `authType`<sup>Required</sup> <a name="authType" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.authType"></a>

```typescript
public readonly authType: string;
```

- *Type:* string

---

##### `token`<sup>Required</sup> <a name="token" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.token"></a>

```typescript
public readonly token: string;
```

- *Type:* string

---

##### ~~`tokenWo`~~<sup>Required</sup> <a name="tokenWo" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo"></a>

- *Deprecated:* Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.

```typescript
public readonly tokenWo: string;
```

- *Type:* string

---

##### `tokenWoVersion`<sup>Required</sup> <a name="tokenWoVersion" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion"></a>

```typescript
public readonly tokenWoVersion: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth">IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth</a>

---


### IntegrationOpenaiCodexAccountAuthenticationOutputReference <a name="IntegrationOpenaiCodexAccountAuthenticationOutputReference" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.Initializer"></a>

```typescript
import { integrationOpenaiCodexAccount } from '@cdktn/provider-datadog'

new integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.putOpenAiCodexIntegrationAccountBearerTokenAuth">putOpenAiCodexIntegrationAccountBearerTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.resetOpenAiCodexIntegrationAccountBearerTokenAuth">resetOpenAiCodexIntegrationAccountBearerTokenAuth</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putOpenAiCodexIntegrationAccountBearerTokenAuth` <a name="putOpenAiCodexIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.putOpenAiCodexIntegrationAccountBearerTokenAuth"></a>

```typescript
public putOpenAiCodexIntegrationAccountBearerTokenAuth(value: IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.putOpenAiCodexIntegrationAccountBearerTokenAuth.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth">IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth</a>

---

##### `resetOpenAiCodexIntegrationAccountBearerTokenAuth` <a name="resetOpenAiCodexIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.resetOpenAiCodexIntegrationAccountBearerTokenAuth"></a>

```typescript
public resetOpenAiCodexIntegrationAccountBearerTokenAuth(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.property.openAiCodexIntegrationAccountBearerTokenAuth">openAiCodexIntegrationAccountBearerTokenAuth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference">IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.property.openAiCodexIntegrationAccountBearerTokenAuthInput">openAiCodexIntegrationAccountBearerTokenAuthInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth">IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthentication">IntegrationOpenaiCodexAccountAuthentication</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `openAiCodexIntegrationAccountBearerTokenAuth`<sup>Required</sup> <a name="openAiCodexIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.property.openAiCodexIntegrationAccountBearerTokenAuth"></a>

```typescript
public readonly openAiCodexIntegrationAccountBearerTokenAuth: IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference">IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference</a>

---

##### `openAiCodexIntegrationAccountBearerTokenAuthInput`<sup>Optional</sup> <a name="openAiCodexIntegrationAccountBearerTokenAuthInput" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.property.openAiCodexIntegrationAccountBearerTokenAuthInput"></a>

```typescript
public readonly openAiCodexIntegrationAccountBearerTokenAuthInput: IResolvable | IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth">IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | IntegrationOpenaiCodexAccountAuthentication;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthentication">IntegrationOpenaiCodexAccountAuthentication</a>

---


### IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference <a name="IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.Initializer"></a>

```typescript
import { integrationOpenaiCodexAccount } from '@cdktn/provider-datadog'

new integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.resetEnabled">resetEnabled</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetEnabled` <a name="resetEnabled" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.resetEnabled"></a>

```typescript
public resetEnabled(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.property.status">status</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.property.enabledInput">enabledInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.property.enabled">enabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.property.status"></a>

```typescript
public readonly status: IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference</a>

---

##### `enabledInput`<sup>Optional</sup> <a name="enabledInput" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.property.enabledInput"></a>

```typescript
public readonly enabledInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.property.enabled"></a>

```typescript
public readonly enabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora</a>

---


### IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference <a name="IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.Initializer"></a>

```typescript
import { integrationOpenaiCodexAccount } from '@cdktn/provider-datadog'

new integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.property.health">health</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.property.message">message</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.property.updatedAt">updatedAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatus">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatus</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `health`<sup>Required</sup> <a name="health" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.property.health"></a>

```typescript
public readonly health: string;
```

- *Type:* string

---

##### `message`<sup>Required</sup> <a name="message" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.property.message"></a>

```typescript
public readonly message: string;
```

- *Type:* string

---

##### `updatedAt`<sup>Required</sup> <a name="updatedAt" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.property.updatedAt"></a>

```typescript
public readonly updatedAt: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatus;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatus">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatus</a>

---


### IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference <a name="IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.Initializer"></a>

```typescript
import { integrationOpenaiCodexAccount } from '@cdktn/provider-datadog'

new integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.property.enabled">enabled</a></code> | <code>cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.property.status">status</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetrics">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetrics</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.property.enabled"></a>

```typescript
public readonly enabled: IResolvable;
```

- *Type:* cdktn.IResolvable

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.property.status"></a>

```typescript
public readonly status: IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetrics;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetrics">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetrics</a>

---


### IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference <a name="IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.Initializer"></a>

```typescript
import { integrationOpenaiCodexAccount } from '@cdktn/provider-datadog'

new integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.property.health">health</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.property.message">message</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.property.updatedAt">updatedAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatus">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatus</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `health`<sup>Required</sup> <a name="health" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.property.health"></a>

```typescript
public readonly health: string;
```

- *Type:* string

---

##### `message`<sup>Required</sup> <a name="message" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.property.message"></a>

```typescript
public readonly message: string;
```

- *Type:* string

---

##### `updatedAt`<sup>Required</sup> <a name="updatedAt" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.property.updatedAt"></a>

```typescript
public readonly updatedAt: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatus;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatus">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatus</a>

---


### IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference <a name="IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.Initializer"></a>

```typescript
import { integrationOpenaiCodexAccount } from '@cdktn/provider-datadog'

new integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.resetEnabled">resetEnabled</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetEnabled` <a name="resetEnabled" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.resetEnabled"></a>

```typescript
public resetEnabled(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.property.status">status</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.property.enabledInput">enabledInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.property.enabled">enabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.property.status"></a>

```typescript
public readonly status: IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference</a>

---

##### `enabledInput`<sup>Optional</sup> <a name="enabledInput" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.property.enabledInput"></a>

```typescript
public readonly enabledInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.property.enabled"></a>

```typescript
public readonly enabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics</a>

---


### IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference <a name="IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.Initializer"></a>

```typescript
import { integrationOpenaiCodexAccount } from '@cdktn/provider-datadog'

new integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.property.health">health</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.property.message">message</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.property.updatedAt">updatedAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatus">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatus</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `health`<sup>Required</sup> <a name="health" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.property.health"></a>

```typescript
public readonly health: string;
```

- *Type:* string

---

##### `message`<sup>Required</sup> <a name="message" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.property.message"></a>

```typescript
public readonly message: string;
```

- *Type:* string

---

##### `updatedAt`<sup>Required</sup> <a name="updatedAt" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.property.updatedAt"></a>

```typescript
public readonly updatedAt: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatus;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatus">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatus</a>

---


### IntegrationOpenaiCodexAccountDataflowsOutputReference <a name="IntegrationOpenaiCodexAccountDataflowsOutputReference" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.Initializer"></a>

```typescript
import { integrationOpenaiCodexAccount } from '@cdktn/provider-datadog'

new integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.putOpenaiCodexDora">putOpenaiCodexDora</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.putOpenaiCodexTurnMetrics">putOpenaiCodexTurnMetrics</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.resetOpenaiCodexDora">resetOpenaiCodexDora</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.resetOpenaiCodexTurnMetrics">resetOpenaiCodexTurnMetrics</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putOpenaiCodexDora` <a name="putOpenaiCodexDora" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.putOpenaiCodexDora"></a>

```typescript
public putOpenaiCodexDora(value: IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.putOpenaiCodexDora.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora</a>

---

##### `putOpenaiCodexTurnMetrics` <a name="putOpenaiCodexTurnMetrics" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.putOpenaiCodexTurnMetrics"></a>

```typescript
public putOpenaiCodexTurnMetrics(value: IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.putOpenaiCodexTurnMetrics.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics</a>

---

##### `resetOpenaiCodexDora` <a name="resetOpenaiCodexDora" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.resetOpenaiCodexDora"></a>

```typescript
public resetOpenaiCodexDora(): void
```

##### `resetOpenaiCodexTurnMetrics` <a name="resetOpenaiCodexTurnMetrics" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.resetOpenaiCodexTurnMetrics"></a>

```typescript
public resetOpenaiCodexTurnMetrics(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.openaiCodexDora">openaiCodexDora</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.openaiCodexMetrics">openaiCodexMetrics</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.openaiCodexTurnMetrics">openaiCodexTurnMetrics</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.openaiCodexDoraInput">openaiCodexDoraInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.openaiCodexTurnMetricsInput">openaiCodexTurnMetricsInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflows">IntegrationOpenaiCodexAccountDataflows</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `openaiCodexDora`<sup>Required</sup> <a name="openaiCodexDora" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.openaiCodexDora"></a>

```typescript
public readonly openaiCodexDora: IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference</a>

---

##### `openaiCodexMetrics`<sup>Required</sup> <a name="openaiCodexMetrics" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.openaiCodexMetrics"></a>

```typescript
public readonly openaiCodexMetrics: IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference</a>

---

##### `openaiCodexTurnMetrics`<sup>Required</sup> <a name="openaiCodexTurnMetrics" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.openaiCodexTurnMetrics"></a>

```typescript
public readonly openaiCodexTurnMetrics: IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference</a>

---

##### `openaiCodexDoraInput`<sup>Optional</sup> <a name="openaiCodexDoraInput" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.openaiCodexDoraInput"></a>

```typescript
public readonly openaiCodexDoraInput: IResolvable | IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora</a>

---

##### `openaiCodexTurnMetricsInput`<sup>Optional</sup> <a name="openaiCodexTurnMetricsInput" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.openaiCodexTurnMetricsInput"></a>

```typescript
public readonly openaiCodexTurnMetricsInput: IResolvable | IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | IntegrationOpenaiCodexAccountDataflows;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflows">IntegrationOpenaiCodexAccountDataflows</a>

---


### IntegrationOpenaiCodexAccountSettingsOutputReference <a name="IntegrationOpenaiCodexAccountSettingsOutputReference" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.Initializer"></a>

```typescript
import { integrationOpenaiCodexAccount } from '@cdktn/provider-datadog'

new integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.property.codexWorkspaceIdInput">codexWorkspaceIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.property.codexWorkspaceId">codexWorkspaceId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettings">IntegrationOpenaiCodexAccountSettings</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `codexWorkspaceIdInput`<sup>Optional</sup> <a name="codexWorkspaceIdInput" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.property.codexWorkspaceIdInput"></a>

```typescript
public readonly codexWorkspaceIdInput: string;
```

- *Type:* string

---

##### `codexWorkspaceId`<sup>Required</sup> <a name="codexWorkspaceId" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.property.codexWorkspaceId"></a>

```typescript
public readonly codexWorkspaceId: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | IntegrationOpenaiCodexAccountSettings;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettings">IntegrationOpenaiCodexAccountSettings</a>

---



