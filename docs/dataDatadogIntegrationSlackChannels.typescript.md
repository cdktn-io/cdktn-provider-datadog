# `dataDatadogIntegrationSlackChannels` Submodule <a name="`dataDatadogIntegrationSlackChannels` Submodule" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataDatadogIntegrationSlackChannels <a name="DataDatadogIntegrationSlackChannels" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/data-sources/integration_slack_channels | datadog_integration_slack_channels}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.Initializer"></a>

```typescript
import { dataDatadogIntegrationSlackChannels } from '@cdktn/provider-datadog'

new dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels(scope: Construct, id: string, config: DataDatadogIntegrationSlackChannelsConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsConfig">DataDatadogIntegrationSlackChannelsConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsConfig">DataDatadogIntegrationSlackChannelsConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.toHclTerraform">toHclTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.instanceFqn">instanceFqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.isTerraformDataSource">isTerraformDataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a DataDatadogIntegrationSlackChannels resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.isConstruct"></a>

```typescript
import { dataDatadogIntegrationSlackChannels } from '@cdktn/provider-datadog'

dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.isTerraformElement"></a>

```typescript
import { dataDatadogIntegrationSlackChannels } from '@cdktn/provider-datadog'

dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformDataSource` <a name="isTerraformDataSource" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.isTerraformDataSource"></a>

```typescript
import { dataDatadogIntegrationSlackChannels } from '@cdktn/provider-datadog'

dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.isTerraformDataSource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.isTerraformDataSource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.generateConfigForImport"></a>

```typescript
import { dataDatadogIntegrationSlackChannels } from '@cdktn/provider-datadog'

dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a DataDatadogIntegrationSlackChannels resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the DataDatadogIntegrationSlackChannels to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing DataDatadogIntegrationSlackChannels that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/data-sources/integration_slack_channels#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the DataDatadogIntegrationSlackChannels to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.channels">channels</a></code> | <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsList">DataDatadogIntegrationSlackChannelsChannelsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.accountNameInput">accountNameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.accountName">accountName</a></code> | <code>string</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `channels`<sup>Required</sup> <a name="channels" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.channels"></a>

```typescript
public readonly channels: DataDatadogIntegrationSlackChannelsChannelsList;
```

- *Type:* <a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsList">DataDatadogIntegrationSlackChannelsChannelsList</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

##### `accountNameInput`<sup>Optional</sup> <a name="accountNameInput" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.accountNameInput"></a>

```typescript
public readonly accountNameInput: string;
```

- *Type:* string

---

##### `accountName`<sup>Required</sup> <a name="accountName" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.accountName"></a>

```typescript
public readonly accountName: string;
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannels.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### DataDatadogIntegrationSlackChannelsChannels <a name="DataDatadogIntegrationSlackChannelsChannels" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannels"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannels.Initializer"></a>

```typescript
import { dataDatadogIntegrationSlackChannels } from '@cdktn/provider-datadog'

const dataDatadogIntegrationSlackChannelsChannels: dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannels = { ... }
```


### DataDatadogIntegrationSlackChannelsChannelsDisplay <a name="DataDatadogIntegrationSlackChannelsChannelsDisplay" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplay"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplay.Initializer"></a>

```typescript
import { dataDatadogIntegrationSlackChannels } from '@cdktn/provider-datadog'

const dataDatadogIntegrationSlackChannelsChannelsDisplay: dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplay = { ... }
```


### DataDatadogIntegrationSlackChannelsConfig <a name="DataDatadogIntegrationSlackChannelsConfig" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsConfig.Initializer"></a>

```typescript
import { dataDatadogIntegrationSlackChannels } from '@cdktn/provider-datadog'

const dataDatadogIntegrationSlackChannelsConfig: dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsConfig.property.accountName">accountName</a></code> | <code>string</code> | Slack account name. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `accountName`<sup>Required</sup> <a name="accountName" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsConfig.property.accountName"></a>

```typescript
public readonly accountName: string;
```

- *Type:* string

Slack account name.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/data-sources/integration_slack_channels#account_name | DataDatadogIntegrationSlackChannels#account_name}

---

## Classes <a name="Classes" id="Classes"></a>

### DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference <a name="DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.Initializer"></a>

```typescript
import { dataDatadogIntegrationSlackChannels } from '@cdktn/provider-datadog'

new dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.property.message">message</a></code> | <code>cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.property.muteButtons">muteButtons</a></code> | <code>cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.property.notified">notified</a></code> | <code>cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.property.snapshot">snapshot</a></code> | <code>cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.property.tags">tags</a></code> | <code>cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplay">DataDatadogIntegrationSlackChannelsChannelsDisplay</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `message`<sup>Required</sup> <a name="message" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.property.message"></a>

```typescript
public readonly message: IResolvable;
```

- *Type:* cdktn.IResolvable

---

##### `muteButtons`<sup>Required</sup> <a name="muteButtons" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.property.muteButtons"></a>

```typescript
public readonly muteButtons: IResolvable;
```

- *Type:* cdktn.IResolvable

---

##### `notified`<sup>Required</sup> <a name="notified" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.property.notified"></a>

```typescript
public readonly notified: IResolvable;
```

- *Type:* cdktn.IResolvable

---

##### `snapshot`<sup>Required</sup> <a name="snapshot" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.property.snapshot"></a>

```typescript
public readonly snapshot: IResolvable;
```

- *Type:* cdktn.IResolvable

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.property.tags"></a>

```typescript
public readonly tags: IResolvable;
```

- *Type:* cdktn.IResolvable

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataDatadogIntegrationSlackChannelsChannelsDisplay;
```

- *Type:* <a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplay">DataDatadogIntegrationSlackChannelsChannelsDisplay</a>

---


### DataDatadogIntegrationSlackChannelsChannelsList <a name="DataDatadogIntegrationSlackChannelsChannelsList" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsList.Initializer"></a>

```typescript
import { dataDatadogIntegrationSlackChannels } from '@cdktn/provider-datadog'

new dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsList.get"></a>

```typescript
public get(index: number): DataDatadogIntegrationSlackChannelsChannelsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---


### DataDatadogIntegrationSlackChannelsChannelsOutputReference <a name="DataDatadogIntegrationSlackChannelsChannelsOutputReference" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.Initializer"></a>

```typescript
import { dataDatadogIntegrationSlackChannels } from '@cdktn/provider-datadog'

new dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.property.display">display</a></code> | <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference">DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.property.name">name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannels">DataDatadogIntegrationSlackChannelsChannels</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `display`<sup>Required</sup> <a name="display" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.property.display"></a>

```typescript
public readonly display: DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference">DataDatadogIntegrationSlackChannelsChannelsDisplayOutputReference</a>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannelsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataDatadogIntegrationSlackChannelsChannels;
```

- *Type:* <a href="#@cdktn/provider-datadog.dataDatadogIntegrationSlackChannels.DataDatadogIntegrationSlackChannelsChannels">DataDatadogIntegrationSlackChannelsChannels</a>

---



