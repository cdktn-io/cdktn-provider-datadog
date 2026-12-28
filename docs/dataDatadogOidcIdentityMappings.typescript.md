# `dataDatadogOidcIdentityMappings` Submodule <a name="`dataDatadogOidcIdentityMappings` Submodule" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataDatadogOidcIdentityMappings <a name="DataDatadogOidcIdentityMappings" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/data-sources/oidc_identity_mappings | datadog_oidc_identity_mappings}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.Initializer"></a>

```typescript
import { dataDatadogOidcIdentityMappings } from '@cdktn/provider-datadog'

new dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings(scope: Construct, id: string, config?: DataDatadogOidcIdentityMappingsConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsConfig">DataDatadogOidcIdentityMappingsConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Optional</sup> <a name="config" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsConfig">DataDatadogOidcIdentityMappingsConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.toHclTerraform">toHclTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.instanceFqn">instanceFqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.isTerraformDataSource">isTerraformDataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a DataDatadogOidcIdentityMappings resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.isConstruct"></a>

```typescript
import { dataDatadogOidcIdentityMappings } from '@cdktn/provider-datadog'

dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.isTerraformElement"></a>

```typescript
import { dataDatadogOidcIdentityMappings } from '@cdktn/provider-datadog'

dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformDataSource` <a name="isTerraformDataSource" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.isTerraformDataSource"></a>

```typescript
import { dataDatadogOidcIdentityMappings } from '@cdktn/provider-datadog'

dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.isTerraformDataSource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.isTerraformDataSource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.generateConfigForImport"></a>

```typescript
import { dataDatadogOidcIdentityMappings } from '@cdktn/provider-datadog'

dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a DataDatadogOidcIdentityMappings resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the DataDatadogOidcIdentityMappings to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing DataDatadogOidcIdentityMappings that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/data-sources/oidc_identity_mappings#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the DataDatadogOidcIdentityMappings to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.property.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.property.oidcIdentityMappings">oidcIdentityMappings</a></code> | <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsList">DataDatadogOidcIdentityMappingsOidcIdentityMappingsList</a></code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

##### `oidcIdentityMappings`<sup>Required</sup> <a name="oidcIdentityMappings" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.property.oidcIdentityMappings"></a>

```typescript
public readonly oidcIdentityMappings: DataDatadogOidcIdentityMappingsOidcIdentityMappingsList;
```

- *Type:* <a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsList">DataDatadogOidcIdentityMappingsOidcIdentityMappingsList</a>

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappings.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### DataDatadogOidcIdentityMappingsConfig <a name="DataDatadogOidcIdentityMappingsConfig" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsConfig.Initializer"></a>

```typescript
import { dataDatadogOidcIdentityMappings } from '@cdktn/provider-datadog'

const dataDatadogOidcIdentityMappingsConfig: dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

### DataDatadogOidcIdentityMappingsOidcIdentityMappings <a name="DataDatadogOidcIdentityMappingsOidcIdentityMappings" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappings"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappings.Initializer"></a>

```typescript
import { dataDatadogOidcIdentityMappings } from '@cdktn/provider-datadog'

const dataDatadogOidcIdentityMappingsOidcIdentityMappings: dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappings = { ... }
```


### DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchers <a name="DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchers" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchers"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchers.Initializer"></a>

```typescript
import { dataDatadogOidcIdentityMappings } from '@cdktn/provider-datadog'

const dataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchers: dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchers = { ... }
```


## Classes <a name="Classes" id="Classes"></a>

### DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersList <a name="DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersList" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersList.Initializer"></a>

```typescript
import { dataDatadogOidcIdentityMappings } from '@cdktn/provider-datadog'

new dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersList.get"></a>

```typescript
public get(index: number): DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---


### DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference <a name="DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference.Initializer"></a>

```typescript
import { dataDatadogOidcIdentityMappings } from '@cdktn/provider-datadog'

new dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference.property.claim">claim</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference.property.mode">mode</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference.property.values">values</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchers">DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchers</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `claim`<sup>Required</sup> <a name="claim" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference.property.claim"></a>

```typescript
public readonly claim: string;
```

- *Type:* string

---

##### `mode`<sup>Required</sup> <a name="mode" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference.property.mode"></a>

```typescript
public readonly mode: string;
```

- *Type:* string

---

##### `values`<sup>Required</sup> <a name="values" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference.property.values"></a>

```typescript
public readonly values: string[];
```

- *Type:* string[]

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchers;
```

- *Type:* <a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchers">DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchers</a>

---


### DataDatadogOidcIdentityMappingsOidcIdentityMappingsList <a name="DataDatadogOidcIdentityMappingsOidcIdentityMappingsList" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsList.Initializer"></a>

```typescript
import { dataDatadogOidcIdentityMappings } from '@cdktn/provider-datadog'

new dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsList.get"></a>

```typescript
public get(index: number): DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---


### DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference <a name="DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.Initializer"></a>

```typescript
import { dataDatadogOidcIdentityMappings } from '@cdktn/provider-datadog'

new dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.property.accountIdentifier">accountIdentifier</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.property.accountUuid">accountUuid</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.property.claimMatchers">claimMatchers</a></code> | <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersList">DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.property.createdAt">createdAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.property.createdBy">createdBy</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.property.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.property.identityPattern">identityPattern</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.property.providerId">providerId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappings">DataDatadogOidcIdentityMappingsOidcIdentityMappings</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `accountIdentifier`<sup>Required</sup> <a name="accountIdentifier" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.property.accountIdentifier"></a>

```typescript
public readonly accountIdentifier: string;
```

- *Type:* string

---

##### `accountUuid`<sup>Required</sup> <a name="accountUuid" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.property.accountUuid"></a>

```typescript
public readonly accountUuid: string;
```

- *Type:* string

---

##### `claimMatchers`<sup>Required</sup> <a name="claimMatchers" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.property.claimMatchers"></a>

```typescript
public readonly claimMatchers: DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersList;
```

- *Type:* <a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersList">DataDatadogOidcIdentityMappingsOidcIdentityMappingsClaimMatchersList</a>

---

##### `createdAt`<sup>Required</sup> <a name="createdAt" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.property.createdAt"></a>

```typescript
public readonly createdAt: string;
```

- *Type:* string

---

##### `createdBy`<sup>Required</sup> <a name="createdBy" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.property.createdBy"></a>

```typescript
public readonly createdBy: string;
```

- *Type:* string

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

##### `identityPattern`<sup>Required</sup> <a name="identityPattern" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.property.identityPattern"></a>

```typescript
public readonly identityPattern: string;
```

- *Type:* string

---

##### `providerId`<sup>Required</sup> <a name="providerId" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.property.providerId"></a>

```typescript
public readonly providerId: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappingsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataDatadogOidcIdentityMappingsOidcIdentityMappings;
```

- *Type:* <a href="#@cdktn/provider-datadog.dataDatadogOidcIdentityMappings.DataDatadogOidcIdentityMappingsOidcIdentityMappings">DataDatadogOidcIdentityMappingsOidcIdentityMappings</a>

---



