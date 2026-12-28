# `oidcProvider` Submodule <a name="`oidcProvider` Submodule" id="@cdktn/provider-datadog.oidcProvider"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### OidcProvider <a name="OidcProvider" id="@cdktn/provider-datadog.oidcProvider.OidcProvider"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_provider | datadog_oidc_provider}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.Initializer"></a>

```typescript
import { oidcProvider } from '@cdktn/provider-datadog'

new oidcProvider.OidcProvider(scope: Construct, id: string, config: OidcProviderConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderConfig">OidcProviderConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderConfig">OidcProviderConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.putRequiredClaims">putRequiredClaims</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.resetIdentityClaimName">resetIdentityClaimName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.resetJwksUrl">resetJwksUrl</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.resetOrgUuidClaimName">resetOrgUuidClaimName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.resetOrgUuidSource">resetOrgUuidSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.resetRequiredClaims">resetRequiredClaims</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.addMoveTarget"></a>

```typescript
public addMoveTarget(moveTarget: string): void
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.hasResourceMove"></a>

```typescript
public hasResourceMove(): TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.importFrom"></a>

```typescript
public importFrom(id: string, provider?: TerraformProvider): void
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.importFrom.parameter.id"></a>

- *Type:* string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.moveFromId"></a>

```typescript
public moveFromId(id: string): void
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.moveTo"></a>

```typescript
public moveTo(moveTarget: string, index?: string | number): void
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.moveTo.parameter.index"></a>

- *Type:* string | number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.moveToId"></a>

```typescript
public moveToId(id: string): void
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putRequiredClaims` <a name="putRequiredClaims" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.putRequiredClaims"></a>

```typescript
public putRequiredClaims(value: IResolvable | OidcProviderRequiredClaims[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.putRequiredClaims.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaims">OidcProviderRequiredClaims</a>[]

---

##### `resetIdentityClaimName` <a name="resetIdentityClaimName" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.resetIdentityClaimName"></a>

```typescript
public resetIdentityClaimName(): void
```

##### `resetJwksUrl` <a name="resetJwksUrl" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.resetJwksUrl"></a>

```typescript
public resetJwksUrl(): void
```

##### `resetOrgUuidClaimName` <a name="resetOrgUuidClaimName" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.resetOrgUuidClaimName"></a>

```typescript
public resetOrgUuidClaimName(): void
```

##### `resetOrgUuidSource` <a name="resetOrgUuidSource" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.resetOrgUuidSource"></a>

```typescript
public resetOrgUuidSource(): void
```

##### `resetRequiredClaims` <a name="resetRequiredClaims" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.resetRequiredClaims"></a>

```typescript
public resetRequiredClaims(): void
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a OidcProvider resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.isConstruct"></a>

```typescript
import { oidcProvider } from '@cdktn/provider-datadog'

oidcProvider.OidcProvider.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.isTerraformElement"></a>

```typescript
import { oidcProvider } from '@cdktn/provider-datadog'

oidcProvider.OidcProvider.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.isTerraformResource"></a>

```typescript
import { oidcProvider } from '@cdktn/provider-datadog'

oidcProvider.OidcProvider.isTerraformResource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.isTerraformResource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.generateConfigForImport"></a>

```typescript
import { oidcProvider } from '@cdktn/provider-datadog'

oidcProvider.OidcProvider.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a OidcProvider resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the OidcProvider to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing OidcProvider that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_provider#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the OidcProvider to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.createdAt">createdAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.createdBy">createdBy</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.requiredClaims">requiredClaims</a></code> | <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsList">OidcProviderRequiredClaimsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.updatedAt">updatedAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.updatedBy">updatedBy</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.audiencesInput">audiencesInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.discoveryTypeInput">discoveryTypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.identityClaimNameInput">identityClaimNameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.issuerUrlInput">issuerUrlInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.jwksUrlInput">jwksUrlInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.orgUuidClaimNameInput">orgUuidClaimNameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.orgUuidSourceInput">orgUuidSourceInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.providerNameInput">providerNameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.requiredClaimsInput">requiredClaimsInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaims">OidcProviderRequiredClaims</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.audiences">audiences</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.discoveryType">discoveryType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.identityClaimName">identityClaimName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.issuerUrl">issuerUrl</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.jwksUrl">jwksUrl</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.orgUuidClaimName">orgUuidClaimName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.orgUuidSource">orgUuidSource</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.providerName">providerName</a></code> | <code>string</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `createdAt`<sup>Required</sup> <a name="createdAt" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.createdAt"></a>

```typescript
public readonly createdAt: string;
```

- *Type:* string

---

##### `createdBy`<sup>Required</sup> <a name="createdBy" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.createdBy"></a>

```typescript
public readonly createdBy: string;
```

- *Type:* string

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

##### `requiredClaims`<sup>Required</sup> <a name="requiredClaims" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.requiredClaims"></a>

```typescript
public readonly requiredClaims: OidcProviderRequiredClaimsList;
```

- *Type:* <a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsList">OidcProviderRequiredClaimsList</a>

---

##### `updatedAt`<sup>Required</sup> <a name="updatedAt" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.updatedAt"></a>

```typescript
public readonly updatedAt: string;
```

- *Type:* string

---

##### `updatedBy`<sup>Required</sup> <a name="updatedBy" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.updatedBy"></a>

```typescript
public readonly updatedBy: string;
```

- *Type:* string

---

##### `audiencesInput`<sup>Optional</sup> <a name="audiencesInput" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.audiencesInput"></a>

```typescript
public readonly audiencesInput: string[];
```

- *Type:* string[]

---

##### `discoveryTypeInput`<sup>Optional</sup> <a name="discoveryTypeInput" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.discoveryTypeInput"></a>

```typescript
public readonly discoveryTypeInput: string;
```

- *Type:* string

---

##### `identityClaimNameInput`<sup>Optional</sup> <a name="identityClaimNameInput" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.identityClaimNameInput"></a>

```typescript
public readonly identityClaimNameInput: string;
```

- *Type:* string

---

##### `issuerUrlInput`<sup>Optional</sup> <a name="issuerUrlInput" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.issuerUrlInput"></a>

```typescript
public readonly issuerUrlInput: string;
```

- *Type:* string

---

##### `jwksUrlInput`<sup>Optional</sup> <a name="jwksUrlInput" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.jwksUrlInput"></a>

```typescript
public readonly jwksUrlInput: string;
```

- *Type:* string

---

##### `orgUuidClaimNameInput`<sup>Optional</sup> <a name="orgUuidClaimNameInput" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.orgUuidClaimNameInput"></a>

```typescript
public readonly orgUuidClaimNameInput: string;
```

- *Type:* string

---

##### `orgUuidSourceInput`<sup>Optional</sup> <a name="orgUuidSourceInput" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.orgUuidSourceInput"></a>

```typescript
public readonly orgUuidSourceInput: string;
```

- *Type:* string

---

##### `providerNameInput`<sup>Optional</sup> <a name="providerNameInput" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.providerNameInput"></a>

```typescript
public readonly providerNameInput: string;
```

- *Type:* string

---

##### `requiredClaimsInput`<sup>Optional</sup> <a name="requiredClaimsInput" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.requiredClaimsInput"></a>

```typescript
public readonly requiredClaimsInput: IResolvable | OidcProviderRequiredClaims[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaims">OidcProviderRequiredClaims</a>[]

---

##### `audiences`<sup>Required</sup> <a name="audiences" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.audiences"></a>

```typescript
public readonly audiences: string[];
```

- *Type:* string[]

---

##### `discoveryType`<sup>Required</sup> <a name="discoveryType" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.discoveryType"></a>

```typescript
public readonly discoveryType: string;
```

- *Type:* string

---

##### `identityClaimName`<sup>Required</sup> <a name="identityClaimName" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.identityClaimName"></a>

```typescript
public readonly identityClaimName: string;
```

- *Type:* string

---

##### `issuerUrl`<sup>Required</sup> <a name="issuerUrl" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.issuerUrl"></a>

```typescript
public readonly issuerUrl: string;
```

- *Type:* string

---

##### `jwksUrl`<sup>Required</sup> <a name="jwksUrl" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.jwksUrl"></a>

```typescript
public readonly jwksUrl: string;
```

- *Type:* string

---

##### `orgUuidClaimName`<sup>Required</sup> <a name="orgUuidClaimName" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.orgUuidClaimName"></a>

```typescript
public readonly orgUuidClaimName: string;
```

- *Type:* string

---

##### `orgUuidSource`<sup>Required</sup> <a name="orgUuidSource" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.orgUuidSource"></a>

```typescript
public readonly orgUuidSource: string;
```

- *Type:* string

---

##### `providerName`<sup>Required</sup> <a name="providerName" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.providerName"></a>

```typescript
public readonly providerName: string;
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProvider.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.oidcProvider.OidcProvider.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### OidcProviderConfig <a name="OidcProviderConfig" id="@cdktn/provider-datadog.oidcProvider.OidcProviderConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.Initializer"></a>

```typescript
import { oidcProvider } from '@cdktn/provider-datadog'

const oidcProviderConfig: oidcProvider.OidcProviderConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.audiences">audiences</a></code> | <code>string[]</code> | Expected token audiences. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.discoveryType">discoveryType</a></code> | <code>string</code> | How the signing keys are discovered. Valid values are `direct_jwks`, `oidc_discovery`. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.issuerUrl">issuerUrl</a></code> | <code>string</code> | HTTPS issuer URL that must match the token issuer. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.providerName">providerName</a></code> | <code>string</code> | Name identifying the provider within the organization. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.identityClaimName">identityClaimName</a></code> | <code>string</code> | Claim used by legacy identity_pattern mappings and in identity logs. Defaults to `"sub"`. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.jwksUrl">jwksUrl</a></code> | <code>string</code> | HTTPS JSON Web Key Set URL. Required when `discovery_type` is `direct_jwks`. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.orgUuidClaimName">orgUuidClaimName</a></code> | <code>string</code> | Optional name of the token claim containing the Datadog organization UUID. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.orgUuidSource">orgUuidSource</a></code> | <code>string</code> | Source of the organization UUID in the signed token. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.requiredClaims">requiredClaims</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaims">OidcProviderRequiredClaims</a>[]</code> | Claim matchers required for every token from this provider, in addition to the persona mapping matchers. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `audiences`<sup>Required</sup> <a name="audiences" id="@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.audiences"></a>

```typescript
public readonly audiences: string[];
```

- *Type:* string[]

Expected token audiences.

At least one audience is required. When `org_uuid_source` is `aud`, include datadog/{org_uuid} for the organization creating the provider.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_provider#audiences | OidcProvider#audiences}

---

##### `discoveryType`<sup>Required</sup> <a name="discoveryType" id="@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.discoveryType"></a>

```typescript
public readonly discoveryType: string;
```

- *Type:* string

How the signing keys are discovered. Valid values are `direct_jwks`, `oidc_discovery`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_provider#discovery_type | OidcProvider#discovery_type}

---

##### `issuerUrl`<sup>Required</sup> <a name="issuerUrl" id="@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.issuerUrl"></a>

```typescript
public readonly issuerUrl: string;
```

- *Type:* string

HTTPS issuer URL that must match the token issuer.

For oidc_discovery, signing keys are located through the issuer discovery document.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_provider#issuer_url | OidcProvider#issuer_url}

---

##### `providerName`<sup>Required</sup> <a name="providerName" id="@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.providerName"></a>

```typescript
public readonly providerName: string;
```

- *Type:* string

Name identifying the provider within the organization.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_provider#provider_name | OidcProvider#provider_name}

---

##### `identityClaimName`<sup>Optional</sup> <a name="identityClaimName" id="@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.identityClaimName"></a>

```typescript
public readonly identityClaimName: string;
```

- *Type:* string

Claim used by legacy identity_pattern mappings and in identity logs. Defaults to `"sub"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_provider#identity_claim_name | OidcProvider#identity_claim_name}

---

##### `jwksUrl`<sup>Optional</sup> <a name="jwksUrl" id="@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.jwksUrl"></a>

```typescript
public readonly jwksUrl: string;
```

- *Type:* string

HTTPS JSON Web Key Set URL. Required when `discovery_type` is `direct_jwks`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_provider#jwks_url | OidcProvider#jwks_url}

---

##### `orgUuidClaimName`<sup>Optional</sup> <a name="orgUuidClaimName" id="@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.orgUuidClaimName"></a>

```typescript
public readonly orgUuidClaimName: string;
```

- *Type:* string

Optional name of the token claim containing the Datadog organization UUID.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_provider#org_uuid_claim_name | OidcProvider#org_uuid_claim_name}

---

##### `orgUuidSource`<sup>Optional</sup> <a name="orgUuidSource" id="@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.orgUuidSource"></a>

```typescript
public readonly orgUuidSource: string;
```

- *Type:* string

Source of the organization UUID in the signed token.

The `aud` source accepts a datadog/{org_uuid} audience. Valid values are `aud`, `dd_org_uuid`. Defaults to `"dd_org_uuid"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_provider#org_uuid_source | OidcProvider#org_uuid_source}

---

##### `requiredClaims`<sup>Optional</sup> <a name="requiredClaims" id="@cdktn/provider-datadog.oidcProvider.OidcProviderConfig.property.requiredClaims"></a>

```typescript
public readonly requiredClaims: IResolvable | OidcProviderRequiredClaims[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaims">OidcProviderRequiredClaims</a>[]

Claim matchers required for every token from this provider, in addition to the persona mapping matchers.

Shared issuers can require an exact tenant claim.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_provider#required_claims | OidcProvider#required_claims}

---

### OidcProviderRequiredClaims <a name="OidcProviderRequiredClaims" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaims"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaims.Initializer"></a>

```typescript
import { oidcProvider } from '@cdktn/provider-datadog'

const oidcProviderRequiredClaims: oidcProvider.OidcProviderRequiredClaims = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaims.property.claim">claim</a></code> | <code>string</code> | Name of the token claim. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaims.property.values">values</a></code> | <code>string[]</code> | Accepted values for this claim. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaims.property.mode">mode</a></code> | <code>string</code> | Case-sensitive matching mode. |

---

##### `claim`<sup>Required</sup> <a name="claim" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaims.property.claim"></a>

```typescript
public readonly claim: string;
```

- *Type:* string

Name of the token claim.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_provider#claim | OidcProvider#claim}

---

##### `values`<sup>Required</sup> <a name="values" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaims.property.values"></a>

```typescript
public readonly values: string[];
```

- *Type:* string[]

Accepted values for this claim.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_provider#values | OidcProvider#values}

---

##### `mode`<sup>Optional</sup> <a name="mode" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaims.property.mode"></a>

```typescript
public readonly mode: string;
```

- *Type:* string

Case-sensitive matching mode.

Exact compares strings. Glob matches the entire value: * matches any number of characters, including /, and ? matches one character. Other characters are literal; escaping is not supported. Valid values are `exact`, `glob`. Defaults to `"exact"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_provider#mode | OidcProvider#mode}

---

## Classes <a name="Classes" id="Classes"></a>

### OidcProviderRequiredClaimsList <a name="OidcProviderRequiredClaimsList" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsList.Initializer"></a>

```typescript
import { oidcProvider } from '@cdktn/provider-datadog'

new oidcProvider.OidcProviderRequiredClaimsList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsList.get"></a>

```typescript
public get(index: number): OidcProviderRequiredClaimsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsList.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaims">OidcProviderRequiredClaims</a>[]</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsList.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | OidcProviderRequiredClaims[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaims">OidcProviderRequiredClaims</a>[]

---


### OidcProviderRequiredClaimsOutputReference <a name="OidcProviderRequiredClaimsOutputReference" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.Initializer"></a>

```typescript
import { oidcProvider } from '@cdktn/provider-datadog'

new oidcProvider.OidcProviderRequiredClaimsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.resetMode">resetMode</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetMode` <a name="resetMode" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.resetMode"></a>

```typescript
public resetMode(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.property.claimInput">claimInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.property.modeInput">modeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.property.valuesInput">valuesInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.property.claim">claim</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.property.mode">mode</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.property.values">values</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaims">OidcProviderRequiredClaims</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `claimInput`<sup>Optional</sup> <a name="claimInput" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.property.claimInput"></a>

```typescript
public readonly claimInput: string;
```

- *Type:* string

---

##### `modeInput`<sup>Optional</sup> <a name="modeInput" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.property.modeInput"></a>

```typescript
public readonly modeInput: string;
```

- *Type:* string

---

##### `valuesInput`<sup>Optional</sup> <a name="valuesInput" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.property.valuesInput"></a>

```typescript
public readonly valuesInput: string[];
```

- *Type:* string[]

---

##### `claim`<sup>Required</sup> <a name="claim" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.property.claim"></a>

```typescript
public readonly claim: string;
```

- *Type:* string

---

##### `mode`<sup>Required</sup> <a name="mode" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.property.mode"></a>

```typescript
public readonly mode: string;
```

- *Type:* string

---

##### `values`<sup>Required</sup> <a name="values" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.property.values"></a>

```typescript
public readonly values: string[];
```

- *Type:* string[]

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaimsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | OidcProviderRequiredClaims;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.oidcProvider.OidcProviderRequiredClaims">OidcProviderRequiredClaims</a>

---



