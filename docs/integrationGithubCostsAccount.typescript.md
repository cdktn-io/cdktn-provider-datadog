# `integrationGithubCostsAccount` Submodule <a name="`integrationGithubCostsAccount` Submodule" id="@cdktn/provider-datadog.integrationGithubCostsAccount"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### IntegrationGithubCostsAccount <a name="IntegrationGithubCostsAccount" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_github_costs_account | datadog_integration_github_costs_account}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.Initializer"></a>

```typescript
import { integrationGithubCostsAccount } from '@cdktn/provider-datadog'

new integrationGithubCostsAccount.IntegrationGithubCostsAccount(scope: Construct, id: string, config: IntegrationGithubCostsAccountConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig">IntegrationGithubCostsAccountConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig">IntegrationGithubCostsAccountConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.putAuthentication">putAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.putSettings">putSettings</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.addMoveTarget"></a>

```typescript
public addMoveTarget(moveTarget: string): void
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.hasResourceMove"></a>

```typescript
public hasResourceMove(): TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.importFrom"></a>

```typescript
public importFrom(id: string, provider?: TerraformProvider): void
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.importFrom.parameter.id"></a>

- *Type:* string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.moveFromId"></a>

```typescript
public moveFromId(id: string): void
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.moveTo"></a>

```typescript
public moveTo(moveTarget: string, index?: string | number): void
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.moveTo.parameter.index"></a>

- *Type:* string | number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.moveToId"></a>

```typescript
public moveToId(id: string): void
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putAuthentication` <a name="putAuthentication" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.putAuthentication"></a>

```typescript
public putAuthentication(value: IntegrationGithubCostsAccountAuthentication): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.putAuthentication.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthentication">IntegrationGithubCostsAccountAuthentication</a>

---

##### `putSettings` <a name="putSettings" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.putSettings"></a>

```typescript
public putSettings(value: IntegrationGithubCostsAccountSettings): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.putSettings.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettings">IntegrationGithubCostsAccountSettings</a>

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a IntegrationGithubCostsAccount resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.isConstruct"></a>

```typescript
import { integrationGithubCostsAccount } from '@cdktn/provider-datadog'

integrationGithubCostsAccount.IntegrationGithubCostsAccount.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.isTerraformElement"></a>

```typescript
import { integrationGithubCostsAccount } from '@cdktn/provider-datadog'

integrationGithubCostsAccount.IntegrationGithubCostsAccount.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.isTerraformResource"></a>

```typescript
import { integrationGithubCostsAccount } from '@cdktn/provider-datadog'

integrationGithubCostsAccount.IntegrationGithubCostsAccount.isTerraformResource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.isTerraformResource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.generateConfigForImport"></a>

```typescript
import { integrationGithubCostsAccount } from '@cdktn/provider-datadog'

integrationGithubCostsAccount.IntegrationGithubCostsAccount.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a IntegrationGithubCostsAccount resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the IntegrationGithubCostsAccount to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing IntegrationGithubCostsAccount that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_github_costs_account#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the IntegrationGithubCostsAccount to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference">IntegrationGithubCostsAccountAuthenticationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.dataflows">dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference">IntegrationGithubCostsAccountDataflowsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference">IntegrationGithubCostsAccountSettingsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.authenticationInput">authenticationInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthentication">IntegrationGithubCostsAccountAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.nameInput">nameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.settingsInput">settingsInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettings">IntegrationGithubCostsAccountSettings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.name">name</a></code> | <code>string</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.authentication"></a>

```typescript
public readonly authentication: IntegrationGithubCostsAccountAuthenticationOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference">IntegrationGithubCostsAccountAuthenticationOutputReference</a>

---

##### `dataflows`<sup>Required</sup> <a name="dataflows" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.dataflows"></a>

```typescript
public readonly dataflows: IntegrationGithubCostsAccountDataflowsOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference">IntegrationGithubCostsAccountDataflowsOutputReference</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.settings"></a>

```typescript
public readonly settings: IntegrationGithubCostsAccountSettingsOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference">IntegrationGithubCostsAccountSettingsOutputReference</a>

---

##### `authenticationInput`<sup>Optional</sup> <a name="authenticationInput" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.authenticationInput"></a>

```typescript
public readonly authenticationInput: IResolvable | IntegrationGithubCostsAccountAuthentication;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthentication">IntegrationGithubCostsAccountAuthentication</a>

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.nameInput"></a>

```typescript
public readonly nameInput: string;
```

- *Type:* string

---

##### `settingsInput`<sup>Optional</sup> <a name="settingsInput" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.settingsInput"></a>

```typescript
public readonly settingsInput: IResolvable | IntegrationGithubCostsAccountSettings;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettings">IntegrationGithubCostsAccountSettings</a>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### IntegrationGithubCostsAccountAuthentication <a name="IntegrationGithubCostsAccountAuthentication" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthentication"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthentication.Initializer"></a>

```typescript
import { integrationGithubCostsAccount } from '@cdktn/provider-datadog'

const integrationGithubCostsAccountAuthentication: integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthentication = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthentication.property.gitHubCostsIntegrationAccountBearerTokenAuth">gitHubCostsIntegrationAccountBearerTokenAuth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth">IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth</a></code> | The bearer token authentication method configured on the account. |

---

##### `gitHubCostsIntegrationAccountBearerTokenAuth`<sup>Optional</sup> <a name="gitHubCostsIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthentication.property.gitHubCostsIntegrationAccountBearerTokenAuth"></a>

```typescript
public readonly gitHubCostsIntegrationAccountBearerTokenAuth: IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth">IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth</a>

The bearer token authentication method configured on the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_github_costs_account#git_hub_costs_integration_account_bearer_token_auth | IntegrationGithubCostsAccount#git_hub_costs_integration_account_bearer_token_auth}

---

### IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth <a name="IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth.Initializer"></a>

```typescript
import { integrationGithubCostsAccount } from '@cdktn/provider-datadog'

const integrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth: integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth.property.authType">authType</a></code> | <code>string</code> | The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth.property.token">token</a></code> | <code>string</code> | For an enterprise, a personal access token (classic) from an Enterprise Admin user with the `manage_billing:enterprise` and `read:org` scopes. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth.property.tokenWo">tokenWo</a></code> | <code>string</code> | For an enterprise, a personal access token (classic) from an Enterprise Admin user with the `manage_billing:enterprise` and `read:org` scopes. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth.property.tokenWoVersion">tokenWoVersion</a></code> | <code>string</code> | Version trigger for token_wo rotation. String length must be at least 1. |

---

##### `authType`<sup>Optional</sup> <a name="authType" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth.property.authType"></a>

```typescript
public readonly authType: string;
```

- *Type:* string

The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_github_costs_account#auth_type | IntegrationGithubCostsAccount#auth_type}

---

##### `token`<sup>Optional</sup> <a name="token" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth.property.token"></a>

```typescript
public readonly token: string;
```

- *Type:* string

For an enterprise, a personal access token (classic) from an Enterprise Admin user with the `manage_billing:enterprise` and `read:org` scopes.

For an organization, a fine-grained personal access token owned by that organization and created by an organization owner, with the `Administration` organization permission set to read-only. Exactly one of `token` or `token_wo` must be set. Prefer `token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_github_costs_account#token | IntegrationGithubCostsAccount#token}

---

##### `tokenWo`<sup>Optional</sup> <a name="tokenWo" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth.property.tokenWo"></a>

```typescript
public readonly tokenWo: string;
```

- *Type:* string

For an enterprise, a personal access token (classic) from an Enterprise Admin user with the `manage_billing:enterprise` and `read:org` scopes.

For an organization, a fine-grained personal access token owned by that organization and created by an organization owner, with the `Administration` organization permission set to read-only. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_github_costs_account#token_wo | IntegrationGithubCostsAccount#token_wo}

---

##### `tokenWoVersion`<sup>Optional</sup> <a name="tokenWoVersion" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth.property.tokenWoVersion"></a>

```typescript
public readonly tokenWoVersion: string;
```

- *Type:* string

Version trigger for token_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_github_costs_account#token_wo_version | IntegrationGithubCostsAccount#token_wo_version}

---

### IntegrationGithubCostsAccountConfig <a name="IntegrationGithubCostsAccountConfig" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.Initializer"></a>

```typescript
import { integrationGithubCostsAccount } from '@cdktn/provider-datadog'

const integrationGithubCostsAccountConfig: integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthentication">IntegrationGithubCostsAccountAuthentication</a></code> | Authentication configured on the GitHub Costs integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.property.name">name</a></code> | <code>string</code> | Human-readable name of the GitHub Costs integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.property.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettings">IntegrationGithubCostsAccountSettings</a></code> | Settings configured on the GitHub Costs integration account. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.property.authentication"></a>

```typescript
public readonly authentication: IntegrationGithubCostsAccountAuthentication;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthentication">IntegrationGithubCostsAccountAuthentication</a>

Authentication configured on the GitHub Costs integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_github_costs_account#authentication | IntegrationGithubCostsAccount#authentication}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

Human-readable name of the GitHub Costs integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_github_costs_account#name | IntegrationGithubCostsAccount#name}

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.property.settings"></a>

```typescript
public readonly settings: IntegrationGithubCostsAccountSettings;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettings">IntegrationGithubCostsAccountSettings</a>

Settings configured on the GitHub Costs integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_github_costs_account#settings | IntegrationGithubCostsAccount#settings}

---

### IntegrationGithubCostsAccountDataflows <a name="IntegrationGithubCostsAccountDataflows" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflows"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflows.Initializer"></a>

```typescript
import { integrationGithubCostsAccount } from '@cdktn/provider-datadog'

const integrationGithubCostsAccountDataflows: integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflows = { ... }
```


### IntegrationGithubCostsAccountDataflowsGithubCloudCostMetrics <a name="IntegrationGithubCostsAccountDataflowsGithubCloudCostMetrics" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetrics"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetrics.Initializer"></a>

```typescript
import { integrationGithubCostsAccount } from '@cdktn/provider-datadog'

const integrationGithubCostsAccountDataflowsGithubCloudCostMetrics: integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetrics = { ... }
```


### IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatus <a name="IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatus" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatus.Initializer"></a>

```typescript
import { integrationGithubCostsAccount } from '@cdktn/provider-datadog'

const integrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatus: integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatus = { ... }
```


### IntegrationGithubCostsAccountSettings <a name="IntegrationGithubCostsAccountSettings" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettings"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettings.Initializer"></a>

```typescript
import { integrationGithubCostsAccount } from '@cdktn/provider-datadog'

const integrationGithubCostsAccountSettings: integrationGithubCostsAccount.IntegrationGithubCostsAccountSettings = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettings.property.enterpriseName">enterpriseName</a></code> | <code>string</code> | Slug of the GitHub enterprise, as in `https://github.com/enterprises/<enterprise-name>`, or login of a GitHub organization, as in `https://github.com/<organization-name>`. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettings.property.tags">tags</a></code> | <code>string</code> | Comma-separated list of custom tags for this GitHub Costs account. |

---

##### `enterpriseName`<sup>Required</sup> <a name="enterpriseName" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettings.property.enterpriseName"></a>

```typescript
public readonly enterpriseName: string;
```

- *Type:* string

Slug of the GitHub enterprise, as in `https://github.com/enterprises/<enterprise-name>`, or login of a GitHub organization, as in `https://github.com/<organization-name>`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_github_costs_account#enterprise_name | IntegrationGithubCostsAccount#enterprise_name}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettings.property.tags"></a>

```typescript
public readonly tags: string;
```

- *Type:* string

Comma-separated list of custom tags for this GitHub Costs account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_github_costs_account#tags | IntegrationGithubCostsAccount#tags}

---

## Classes <a name="Classes" id="Classes"></a>

### IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference <a name="IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.Initializer"></a>

```typescript
import { integrationGithubCostsAccount } from '@cdktn/provider-datadog'

new integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.resetAuthType">resetAuthType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.resetToken">resetToken</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo">resetTokenWo</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion">resetTokenWoVersion</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetAuthType` <a name="resetAuthType" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.resetAuthType"></a>

```typescript
public resetAuthType(): void
```

##### `resetToken` <a name="resetToken" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.resetToken"></a>

```typescript
public resetToken(): void
```

##### `resetTokenWo` <a name="resetTokenWo" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo"></a>

```typescript
public resetTokenWo(): void
```

##### `resetTokenWoVersion` <a name="resetTokenWoVersion" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion"></a>

```typescript
public resetTokenWoVersion(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput">authTypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput">tokenInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput">tokenWoInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput">tokenWoVersionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.authType">authType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.token">token</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo">tokenWo</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion">tokenWoVersion</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth">IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `authTypeInput`<sup>Optional</sup> <a name="authTypeInput" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput"></a>

```typescript
public readonly authTypeInput: string;
```

- *Type:* string

---

##### `tokenInput`<sup>Optional</sup> <a name="tokenInput" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput"></a>

```typescript
public readonly tokenInput: string;
```

- *Type:* string

---

##### `tokenWoInput`<sup>Optional</sup> <a name="tokenWoInput" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput"></a>

```typescript
public readonly tokenWoInput: string;
```

- *Type:* string

---

##### `tokenWoVersionInput`<sup>Optional</sup> <a name="tokenWoVersionInput" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput"></a>

```typescript
public readonly tokenWoVersionInput: string;
```

- *Type:* string

---

##### `authType`<sup>Required</sup> <a name="authType" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.authType"></a>

```typescript
public readonly authType: string;
```

- *Type:* string

---

##### `token`<sup>Required</sup> <a name="token" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.token"></a>

```typescript
public readonly token: string;
```

- *Type:* string

---

##### ~~`tokenWo`~~<sup>Required</sup> <a name="tokenWo" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo"></a>

- *Deprecated:* Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.

```typescript
public readonly tokenWo: string;
```

- *Type:* string

---

##### `tokenWoVersion`<sup>Required</sup> <a name="tokenWoVersion" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion"></a>

```typescript
public readonly tokenWoVersion: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth">IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth</a>

---


### IntegrationGithubCostsAccountAuthenticationOutputReference <a name="IntegrationGithubCostsAccountAuthenticationOutputReference" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.Initializer"></a>

```typescript
import { integrationGithubCostsAccount } from '@cdktn/provider-datadog'

new integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.putGitHubCostsIntegrationAccountBearerTokenAuth">putGitHubCostsIntegrationAccountBearerTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.resetGitHubCostsIntegrationAccountBearerTokenAuth">resetGitHubCostsIntegrationAccountBearerTokenAuth</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putGitHubCostsIntegrationAccountBearerTokenAuth` <a name="putGitHubCostsIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.putGitHubCostsIntegrationAccountBearerTokenAuth"></a>

```typescript
public putGitHubCostsIntegrationAccountBearerTokenAuth(value: IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.putGitHubCostsIntegrationAccountBearerTokenAuth.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth">IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth</a>

---

##### `resetGitHubCostsIntegrationAccountBearerTokenAuth` <a name="resetGitHubCostsIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.resetGitHubCostsIntegrationAccountBearerTokenAuth"></a>

```typescript
public resetGitHubCostsIntegrationAccountBearerTokenAuth(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.property.gitHubCostsIntegrationAccountBearerTokenAuth">gitHubCostsIntegrationAccountBearerTokenAuth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference">IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.property.gitHubCostsIntegrationAccountBearerTokenAuthInput">gitHubCostsIntegrationAccountBearerTokenAuthInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth">IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthentication">IntegrationGithubCostsAccountAuthentication</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `gitHubCostsIntegrationAccountBearerTokenAuth`<sup>Required</sup> <a name="gitHubCostsIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.property.gitHubCostsIntegrationAccountBearerTokenAuth"></a>

```typescript
public readonly gitHubCostsIntegrationAccountBearerTokenAuth: IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference">IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference</a>

---

##### `gitHubCostsIntegrationAccountBearerTokenAuthInput`<sup>Optional</sup> <a name="gitHubCostsIntegrationAccountBearerTokenAuthInput" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.property.gitHubCostsIntegrationAccountBearerTokenAuthInput"></a>

```typescript
public readonly gitHubCostsIntegrationAccountBearerTokenAuthInput: IResolvable | IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth">IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | IntegrationGithubCostsAccountAuthentication;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthentication">IntegrationGithubCostsAccountAuthentication</a>

---


### IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference <a name="IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.Initializer"></a>

```typescript
import { integrationGithubCostsAccount } from '@cdktn/provider-datadog'

new integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.property.enabled">enabled</a></code> | <code>cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.property.status">status</a></code> | <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference">IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetrics">IntegrationGithubCostsAccountDataflowsGithubCloudCostMetrics</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.property.enabled"></a>

```typescript
public readonly enabled: IResolvable;
```

- *Type:* cdktn.IResolvable

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.property.status"></a>

```typescript
public readonly status: IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference">IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IntegrationGithubCostsAccountDataflowsGithubCloudCostMetrics;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetrics">IntegrationGithubCostsAccountDataflowsGithubCloudCostMetrics</a>

---


### IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference <a name="IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.Initializer"></a>

```typescript
import { integrationGithubCostsAccount } from '@cdktn/provider-datadog'

new integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.property.health">health</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.property.message">message</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.property.updatedAt">updatedAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatus">IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatus</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `health`<sup>Required</sup> <a name="health" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.property.health"></a>

```typescript
public readonly health: string;
```

- *Type:* string

---

##### `message`<sup>Required</sup> <a name="message" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.property.message"></a>

```typescript
public readonly message: string;
```

- *Type:* string

---

##### `updatedAt`<sup>Required</sup> <a name="updatedAt" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.property.updatedAt"></a>

```typescript
public readonly updatedAt: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatus;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatus">IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatus</a>

---


### IntegrationGithubCostsAccountDataflowsOutputReference <a name="IntegrationGithubCostsAccountDataflowsOutputReference" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.Initializer"></a>

```typescript
import { integrationGithubCostsAccount } from '@cdktn/provider-datadog'

new integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.property.githubCloudCostMetrics">githubCloudCostMetrics</a></code> | <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference">IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflows">IntegrationGithubCostsAccountDataflows</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `githubCloudCostMetrics`<sup>Required</sup> <a name="githubCloudCostMetrics" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.property.githubCloudCostMetrics"></a>

```typescript
public readonly githubCloudCostMetrics: IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference">IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IntegrationGithubCostsAccountDataflows;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflows">IntegrationGithubCostsAccountDataflows</a>

---


### IntegrationGithubCostsAccountSettingsOutputReference <a name="IntegrationGithubCostsAccountSettingsOutputReference" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.Initializer"></a>

```typescript
import { integrationGithubCostsAccount } from '@cdktn/provider-datadog'

new integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.resetTags">resetTags</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetTags` <a name="resetTags" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.resetTags"></a>

```typescript
public resetTags(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.property.enterpriseNameInput">enterpriseNameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.property.tagsInput">tagsInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.property.enterpriseName">enterpriseName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.property.tags">tags</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettings">IntegrationGithubCostsAccountSettings</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `enterpriseNameInput`<sup>Optional</sup> <a name="enterpriseNameInput" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.property.enterpriseNameInput"></a>

```typescript
public readonly enterpriseNameInput: string;
```

- *Type:* string

---

##### `tagsInput`<sup>Optional</sup> <a name="tagsInput" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.property.tagsInput"></a>

```typescript
public readonly tagsInput: string;
```

- *Type:* string

---

##### `enterpriseName`<sup>Required</sup> <a name="enterpriseName" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.property.enterpriseName"></a>

```typescript
public readonly enterpriseName: string;
```

- *Type:* string

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.property.tags"></a>

```typescript
public readonly tags: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | IntegrationGithubCostsAccountSettings;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettings">IntegrationGithubCostsAccountSettings</a>

---



