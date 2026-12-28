# `gcpUcConfig` Submodule <a name="`gcpUcConfig` Submodule" id="@cdktn/provider-datadog.gcpUcConfig"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### GcpUcConfig <a name="GcpUcConfig" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config | datadog_gcp_uc_config}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer"></a>

```typescript
import { gcpUcConfig } from '@cdktn/provider-datadog'

new gcpUcConfig.GcpUcConfig(scope: Construct, id: string, config: GcpUcConfigConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig">GcpUcConfigConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig">GcpUcConfigConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.putCudMetadataConfig">putCudMetadataConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.resetCudMetadataConfig">resetCudMetadataConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.resetExportPrefix">resetExportPrefix</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.addMoveTarget"></a>

```typescript
public addMoveTarget(moveTarget: string): void
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.hasResourceMove"></a>

```typescript
public hasResourceMove(): TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.importFrom"></a>

```typescript
public importFrom(id: string, provider?: TerraformProvider): void
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.importFrom.parameter.id"></a>

- *Type:* string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.moveFromId"></a>

```typescript
public moveFromId(id: string): void
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.moveTo"></a>

```typescript
public moveTo(moveTarget: string, index?: string | number): void
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.moveTo.parameter.index"></a>

- *Type:* string | number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.moveToId"></a>

```typescript
public moveToId(id: string): void
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putCudMetadataConfig` <a name="putCudMetadataConfig" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.putCudMetadataConfig"></a>

```typescript
public putCudMetadataConfig(value: GcpUcConfigCudMetadataConfig): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.putCudMetadataConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfig">GcpUcConfigCudMetadataConfig</a>

---

##### `resetCudMetadataConfig` <a name="resetCudMetadataConfig" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.resetCudMetadataConfig"></a>

```typescript
public resetCudMetadataConfig(): void
```

##### `resetExportPrefix` <a name="resetExportPrefix" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.resetExportPrefix"></a>

```typescript
public resetExportPrefix(): void
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a GcpUcConfig resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.isConstruct"></a>

```typescript
import { gcpUcConfig } from '@cdktn/provider-datadog'

gcpUcConfig.GcpUcConfig.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.isTerraformElement"></a>

```typescript
import { gcpUcConfig } from '@cdktn/provider-datadog'

gcpUcConfig.GcpUcConfig.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.isTerraformResource"></a>

```typescript
import { gcpUcConfig } from '@cdktn/provider-datadog'

gcpUcConfig.GcpUcConfig.isTerraformResource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.isTerraformResource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.generateConfigForImport"></a>

```typescript
import { gcpUcConfig } from '@cdktn/provider-datadog'

gcpUcConfig.GcpUcConfig.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a GcpUcConfig resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the GcpUcConfig to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing GcpUcConfig that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the GcpUcConfig to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.createdAt">createdAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.cudMetadataConfig">cudMetadataConfig</a></code> | <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference">GcpUcConfigCudMetadataConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.cudMetadataErrorCodes">cudMetadataErrorCodes</a></code> | <code>number[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.cudMetadataState">cudMetadataState</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.cudMetadataStatusUpdatedAt">cudMetadataStatusUpdatedAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.dataset">dataset</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.errorMessages">errorMessages</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.months">months</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.status">status</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.statusUpdatedAt">statusUpdatedAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.updatedAt">updatedAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.billingAccountIdInput">billingAccountIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.bucketNameInput">bucketNameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.cudMetadataConfigInput">cudMetadataConfigInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfig">GcpUcConfigCudMetadataConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.exportDatasetNameInput">exportDatasetNameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.exportPrefixInput">exportPrefixInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.exportProjectNameInput">exportProjectNameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.serviceAccountInput">serviceAccountInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.billingAccountId">billingAccountId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.bucketName">bucketName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.exportDatasetName">exportDatasetName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.exportPrefix">exportPrefix</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.exportProjectName">exportProjectName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.serviceAccount">serviceAccount</a></code> | <code>string</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `createdAt`<sup>Required</sup> <a name="createdAt" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.createdAt"></a>

```typescript
public readonly createdAt: string;
```

- *Type:* string

---

##### `cudMetadataConfig`<sup>Required</sup> <a name="cudMetadataConfig" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.cudMetadataConfig"></a>

```typescript
public readonly cudMetadataConfig: GcpUcConfigCudMetadataConfigOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference">GcpUcConfigCudMetadataConfigOutputReference</a>

---

##### `cudMetadataErrorCodes`<sup>Required</sup> <a name="cudMetadataErrorCodes" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.cudMetadataErrorCodes"></a>

```typescript
public readonly cudMetadataErrorCodes: number[];
```

- *Type:* number[]

---

##### `cudMetadataState`<sup>Required</sup> <a name="cudMetadataState" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.cudMetadataState"></a>

```typescript
public readonly cudMetadataState: string;
```

- *Type:* string

---

##### `cudMetadataStatusUpdatedAt`<sup>Required</sup> <a name="cudMetadataStatusUpdatedAt" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.cudMetadataStatusUpdatedAt"></a>

```typescript
public readonly cudMetadataStatusUpdatedAt: string;
```

- *Type:* string

---

##### `dataset`<sup>Required</sup> <a name="dataset" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.dataset"></a>

```typescript
public readonly dataset: string;
```

- *Type:* string

---

##### `errorMessages`<sup>Required</sup> <a name="errorMessages" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.errorMessages"></a>

```typescript
public readonly errorMessages: string[];
```

- *Type:* string[]

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

##### `months`<sup>Required</sup> <a name="months" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.months"></a>

```typescript
public readonly months: number;
```

- *Type:* number

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.status"></a>

```typescript
public readonly status: string;
```

- *Type:* string

---

##### `statusUpdatedAt`<sup>Required</sup> <a name="statusUpdatedAt" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.statusUpdatedAt"></a>

```typescript
public readonly statusUpdatedAt: string;
```

- *Type:* string

---

##### `updatedAt`<sup>Required</sup> <a name="updatedAt" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.updatedAt"></a>

```typescript
public readonly updatedAt: string;
```

- *Type:* string

---

##### `billingAccountIdInput`<sup>Optional</sup> <a name="billingAccountIdInput" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.billingAccountIdInput"></a>

```typescript
public readonly billingAccountIdInput: string;
```

- *Type:* string

---

##### `bucketNameInput`<sup>Optional</sup> <a name="bucketNameInput" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.bucketNameInput"></a>

```typescript
public readonly bucketNameInput: string;
```

- *Type:* string

---

##### `cudMetadataConfigInput`<sup>Optional</sup> <a name="cudMetadataConfigInput" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.cudMetadataConfigInput"></a>

```typescript
public readonly cudMetadataConfigInput: IResolvable | GcpUcConfigCudMetadataConfig;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfig">GcpUcConfigCudMetadataConfig</a>

---

##### `exportDatasetNameInput`<sup>Optional</sup> <a name="exportDatasetNameInput" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.exportDatasetNameInput"></a>

```typescript
public readonly exportDatasetNameInput: string;
```

- *Type:* string

---

##### `exportPrefixInput`<sup>Optional</sup> <a name="exportPrefixInput" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.exportPrefixInput"></a>

```typescript
public readonly exportPrefixInput: string;
```

- *Type:* string

---

##### `exportProjectNameInput`<sup>Optional</sup> <a name="exportProjectNameInput" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.exportProjectNameInput"></a>

```typescript
public readonly exportProjectNameInput: string;
```

- *Type:* string

---

##### `serviceAccountInput`<sup>Optional</sup> <a name="serviceAccountInput" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.serviceAccountInput"></a>

```typescript
public readonly serviceAccountInput: string;
```

- *Type:* string

---

##### `billingAccountId`<sup>Required</sup> <a name="billingAccountId" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.billingAccountId"></a>

```typescript
public readonly billingAccountId: string;
```

- *Type:* string

---

##### `bucketName`<sup>Required</sup> <a name="bucketName" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.bucketName"></a>

```typescript
public readonly bucketName: string;
```

- *Type:* string

---

##### `exportDatasetName`<sup>Required</sup> <a name="exportDatasetName" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.exportDatasetName"></a>

```typescript
public readonly exportDatasetName: string;
```

- *Type:* string

---

##### `exportPrefix`<sup>Required</sup> <a name="exportPrefix" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.exportPrefix"></a>

```typescript
public readonly exportPrefix: string;
```

- *Type:* string

---

##### `exportProjectName`<sup>Required</sup> <a name="exportProjectName" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.exportProjectName"></a>

```typescript
public readonly exportProjectName: string;
```

- *Type:* string

---

##### `serviceAccount`<sup>Required</sup> <a name="serviceAccount" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.serviceAccount"></a>

```typescript
public readonly serviceAccount: string;
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### GcpUcConfigConfig <a name="GcpUcConfigConfig" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.Initializer"></a>

```typescript
import { gcpUcConfig } from '@cdktn/provider-datadog'

const gcpUcConfigConfig: gcpUcConfig.GcpUcConfigConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.billingAccountId">billingAccountId</a></code> | <code>string</code> | The Google Cloud account ID. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.bucketName">bucketName</a></code> | <code>string</code> | The Google Cloud bucket name used to store the Usage Cost export. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.exportDatasetName">exportDatasetName</a></code> | <code>string</code> | The export dataset name used for the Google Cloud Usage Cost report. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.exportProjectName">exportProjectName</a></code> | <code>string</code> | The name of the Google Cloud Usage Cost report. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.serviceAccount">serviceAccount</a></code> | <code>string</code> | The unique Google Cloud service account email. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.cudMetadataConfig">cudMetadataConfig</a></code> | <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfig">GcpUcConfigCudMetadataConfig</a></code> | The BigQuery table Datadog reads the Google Cloud committed use discount (CUD) metadata export from. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.exportPrefix">exportPrefix</a></code> | <code>string</code> | The export prefix used for the Google Cloud Usage Cost report. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `billingAccountId`<sup>Required</sup> <a name="billingAccountId" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.billingAccountId"></a>

```typescript
public readonly billingAccountId: string;
```

- *Type:* string

The Google Cloud account ID.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#billing_account_id | GcpUcConfig#billing_account_id}

---

##### `bucketName`<sup>Required</sup> <a name="bucketName" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.bucketName"></a>

```typescript
public readonly bucketName: string;
```

- *Type:* string

The Google Cloud bucket name used to store the Usage Cost export.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#bucket_name | GcpUcConfig#bucket_name}

---

##### `exportDatasetName`<sup>Required</sup> <a name="exportDatasetName" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.exportDatasetName"></a>

```typescript
public readonly exportDatasetName: string;
```

- *Type:* string

The export dataset name used for the Google Cloud Usage Cost report.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#export_dataset_name | GcpUcConfig#export_dataset_name}

---

##### `exportProjectName`<sup>Required</sup> <a name="exportProjectName" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.exportProjectName"></a>

```typescript
public readonly exportProjectName: string;
```

- *Type:* string

The name of the Google Cloud Usage Cost report.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#export_project_name | GcpUcConfig#export_project_name}

---

##### `serviceAccount`<sup>Required</sup> <a name="serviceAccount" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.serviceAccount"></a>

```typescript
public readonly serviceAccount: string;
```

- *Type:* string

The unique Google Cloud service account email.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#service_account | GcpUcConfig#service_account}

---

##### `cudMetadataConfig`<sup>Optional</sup> <a name="cudMetadataConfig" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.cudMetadataConfig"></a>

```typescript
public readonly cudMetadataConfig: GcpUcConfigCudMetadataConfig;
```

- *Type:* <a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfig">GcpUcConfigCudMetadataConfig</a>

The BigQuery table Datadog reads the Google Cloud committed use discount (CUD) metadata export from.

Adding, changing, or removing it updates the account in place. Removing it turns the CUD metadata export off. A CUD metadata config set outside Terraform (for example in the Datadog UI) is ignored until it is declared here or the resource is imported. When the account is replaced, a CUD metadata config set outside Terraform is dropped unless it is declared here. Not available on the Government sites (US1-FED and US2-FED).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#cud_metadata_config | GcpUcConfig#cud_metadata_config}

---

##### `exportPrefix`<sup>Optional</sup> <a name="exportPrefix" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.exportPrefix"></a>

```typescript
public readonly exportPrefix: string;
```

- *Type:* string

The export prefix used for the Google Cloud Usage Cost report.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#export_prefix | GcpUcConfig#export_prefix}

---

### GcpUcConfigCudMetadataConfig <a name="GcpUcConfigCudMetadataConfig" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfig.Initializer"></a>

```typescript
import { gcpUcConfig } from '@cdktn/provider-datadog'

const gcpUcConfigCudMetadataConfig: gcpUcConfig.GcpUcConfigCudMetadataConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfig.property.datasetId">datasetId</a></code> | <code>string</code> | The BigQuery dataset ID of the CUD metadata export. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfig.property.projectId">projectId</a></code> | <code>string</code> | The Google Cloud project ID of the CUD metadata export. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfig.property.tableId">tableId</a></code> | <code>string</code> | The BigQuery table ID of the CUD metadata export. Google Cloud names it `cud_subscriptions_export`. Valid values are `cud_subscriptions_export`. |

---

##### `datasetId`<sup>Required</sup> <a name="datasetId" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfig.property.datasetId"></a>

```typescript
public readonly datasetId: string;
```

- *Type:* string

The BigQuery dataset ID of the CUD metadata export.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#dataset_id | GcpUcConfig#dataset_id}

---

##### `projectId`<sup>Required</sup> <a name="projectId" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfig.property.projectId"></a>

```typescript
public readonly projectId: string;
```

- *Type:* string

The Google Cloud project ID of the CUD metadata export.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#project_id | GcpUcConfig#project_id}

---

##### `tableId`<sup>Required</sup> <a name="tableId" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfig.property.tableId"></a>

```typescript
public readonly tableId: string;
```

- *Type:* string

The BigQuery table ID of the CUD metadata export. Google Cloud names it `cud_subscriptions_export`. Valid values are `cud_subscriptions_export`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#table_id | GcpUcConfig#table_id}

---

## Classes <a name="Classes" id="Classes"></a>

### GcpUcConfigCudMetadataConfigOutputReference <a name="GcpUcConfigCudMetadataConfigOutputReference" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.Initializer"></a>

```typescript
import { gcpUcConfig } from '@cdktn/provider-datadog'

new gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.datasetIdInput">datasetIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.projectIdInput">projectIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.tableIdInput">tableIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.datasetId">datasetId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.projectId">projectId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.tableId">tableId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfig">GcpUcConfigCudMetadataConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `datasetIdInput`<sup>Optional</sup> <a name="datasetIdInput" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.datasetIdInput"></a>

```typescript
public readonly datasetIdInput: string;
```

- *Type:* string

---

##### `projectIdInput`<sup>Optional</sup> <a name="projectIdInput" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.projectIdInput"></a>

```typescript
public readonly projectIdInput: string;
```

- *Type:* string

---

##### `tableIdInput`<sup>Optional</sup> <a name="tableIdInput" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.tableIdInput"></a>

```typescript
public readonly tableIdInput: string;
```

- *Type:* string

---

##### `datasetId`<sup>Required</sup> <a name="datasetId" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.datasetId"></a>

```typescript
public readonly datasetId: string;
```

- *Type:* string

---

##### `projectId`<sup>Required</sup> <a name="projectId" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.projectId"></a>

```typescript
public readonly projectId: string;
```

- *Type:* string

---

##### `tableId`<sup>Required</sup> <a name="tableId" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.tableId"></a>

```typescript
public readonly tableId: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | GcpUcConfigCudMetadataConfig;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfig">GcpUcConfigCudMetadataConfig</a>

---



