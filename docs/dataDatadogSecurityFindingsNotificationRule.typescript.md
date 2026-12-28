# `dataDatadogSecurityFindingsNotificationRule` Submodule <a name="`dataDatadogSecurityFindingsNotificationRule` Submodule" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataDatadogSecurityFindingsNotificationRule <a name="DataDatadogSecurityFindingsNotificationRule" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/data-sources/security_findings_notification_rule | datadog_security_findings_notification_rule}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.Initializer"></a>

```typescript
import { dataDatadogSecurityFindingsNotificationRule } from '@cdktn/provider-datadog'

new dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule(scope: Construct, id: string, config?: DataDatadogSecurityFindingsNotificationRuleConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig">DataDatadogSecurityFindingsNotificationRuleConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Optional</sup> <a name="config" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig">DataDatadogSecurityFindingsNotificationRuleConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.toHclTerraform">toHclTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.instanceFqn">instanceFqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.resetId">resetId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.resetName">resetName</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `resetId` <a name="resetId" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.resetId"></a>

```typescript
public resetId(): void
```

##### `resetName` <a name="resetName" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.resetName"></a>

```typescript
public resetName(): void
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.isTerraformDataSource">isTerraformDataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a DataDatadogSecurityFindingsNotificationRule resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.isConstruct"></a>

```typescript
import { dataDatadogSecurityFindingsNotificationRule } from '@cdktn/provider-datadog'

dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.isTerraformElement"></a>

```typescript
import { dataDatadogSecurityFindingsNotificationRule } from '@cdktn/provider-datadog'

dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformDataSource` <a name="isTerraformDataSource" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.isTerraformDataSource"></a>

```typescript
import { dataDatadogSecurityFindingsNotificationRule } from '@cdktn/provider-datadog'

dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.isTerraformDataSource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.isTerraformDataSource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.generateConfigForImport"></a>

```typescript
import { dataDatadogSecurityFindingsNotificationRule } from '@cdktn/provider-datadog'

dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a DataDatadogSecurityFindingsNotificationRule resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the DataDatadogSecurityFindingsNotificationRule to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing DataDatadogSecurityFindingsNotificationRule that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/data-sources/security_findings_notification_rule#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the DataDatadogSecurityFindingsNotificationRule to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.aggregation">aggregation</a></code> | <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference">DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.createdAt">createdAt</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.createdBy">createdBy</a></code> | <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference">DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.enabled">enabled</a></code> | <code>cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.modifiedAt">modifiedAt</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.modifiedBy">modifiedBy</a></code> | <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference">DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.routing">routing</a></code> | <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference">DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.rule">rule</a></code> | <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference">DataDatadogSecurityFindingsNotificationRuleRuleOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.idInput">idInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.nameInput">nameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.name">name</a></code> | <code>string</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `aggregation`<sup>Required</sup> <a name="aggregation" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.aggregation"></a>

```typescript
public readonly aggregation: DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference">DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference</a>

---

##### `createdAt`<sup>Required</sup> <a name="createdAt" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.createdAt"></a>

```typescript
public readonly createdAt: number;
```

- *Type:* number

---

##### `createdBy`<sup>Required</sup> <a name="createdBy" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.createdBy"></a>

```typescript
public readonly createdBy: DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference">DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference</a>

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.enabled"></a>

```typescript
public readonly enabled: IResolvable;
```

- *Type:* cdktn.IResolvable

---

##### `modifiedAt`<sup>Required</sup> <a name="modifiedAt" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.modifiedAt"></a>

```typescript
public readonly modifiedAt: number;
```

- *Type:* number

---

##### `modifiedBy`<sup>Required</sup> <a name="modifiedBy" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.modifiedBy"></a>

```typescript
public readonly modifiedBy: DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference">DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference</a>

---

##### `routing`<sup>Required</sup> <a name="routing" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.routing"></a>

```typescript
public readonly routing: DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference">DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference</a>

---

##### `rule`<sup>Required</sup> <a name="rule" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.rule"></a>

```typescript
public readonly rule: DataDatadogSecurityFindingsNotificationRuleRuleOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference">DataDatadogSecurityFindingsNotificationRuleRuleOutputReference</a>

---

##### `idInput`<sup>Optional</sup> <a name="idInput" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.idInput"></a>

```typescript
public readonly idInput: string;
```

- *Type:* string

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.nameInput"></a>

```typescript
public readonly nameInput: string;
```

- *Type:* string

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### DataDatadogSecurityFindingsNotificationRuleAggregation <a name="DataDatadogSecurityFindingsNotificationRuleAggregation" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregation"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregation.Initializer"></a>

```typescript
import { dataDatadogSecurityFindingsNotificationRule } from '@cdktn/provider-datadog'

const dataDatadogSecurityFindingsNotificationRuleAggregation: dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregation = { ... }
```


### DataDatadogSecurityFindingsNotificationRuleConfig <a name="DataDatadogSecurityFindingsNotificationRuleConfig" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig.Initializer"></a>

```typescript
import { dataDatadogSecurityFindingsNotificationRule } from '@cdktn/provider-datadog'

const dataDatadogSecurityFindingsNotificationRuleConfig: dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig.property.id">id</a></code> | <code>string</code> | The ID of the security findings notification rule. Exactly one of `id` and `name` must be set. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig.property.name">name</a></code> | <code>string</code> | The name of the notification rule. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `id`<sup>Optional</sup> <a name="id" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

The ID of the security findings notification rule. Exactly one of `id` and `name` must be set.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/data-sources/security_findings_notification_rule#id | DataDatadogSecurityFindingsNotificationRule#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

The name of the notification rule.

Rule names are unique, so a lookup by name returns exactly one rule. Exactly one of `id` and `name` must be set.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/data-sources/security_findings_notification_rule#name | DataDatadogSecurityFindingsNotificationRule#name}

---

### DataDatadogSecurityFindingsNotificationRuleCreatedBy <a name="DataDatadogSecurityFindingsNotificationRuleCreatedBy" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedBy"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedBy.Initializer"></a>

```typescript
import { dataDatadogSecurityFindingsNotificationRule } from '@cdktn/provider-datadog'

const dataDatadogSecurityFindingsNotificationRuleCreatedBy: dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedBy = { ... }
```


### DataDatadogSecurityFindingsNotificationRuleModifiedBy <a name="DataDatadogSecurityFindingsNotificationRuleModifiedBy" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleModifiedBy"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleModifiedBy.Initializer"></a>

```typescript
import { dataDatadogSecurityFindingsNotificationRule } from '@cdktn/provider-datadog'

const dataDatadogSecurityFindingsNotificationRuleModifiedBy: dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleModifiedBy = { ... }
```


### DataDatadogSecurityFindingsNotificationRuleRouting <a name="DataDatadogSecurityFindingsNotificationRuleRouting" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRouting"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRouting.Initializer"></a>

```typescript
import { dataDatadogSecurityFindingsNotificationRule } from '@cdktn/provider-datadog'

const dataDatadogSecurityFindingsNotificationRuleRouting: dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRouting = { ... }
```


### DataDatadogSecurityFindingsNotificationRuleRule <a name="DataDatadogSecurityFindingsNotificationRuleRule" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRule"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRule.Initializer"></a>

```typescript
import { dataDatadogSecurityFindingsNotificationRule } from '@cdktn/provider-datadog'

const dataDatadogSecurityFindingsNotificationRuleRule: dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRule = { ... }
```


## Classes <a name="Classes" id="Classes"></a>

### DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference <a name="DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.Initializer"></a>

```typescript
import { dataDatadogSecurityFindingsNotificationRule } from '@cdktn/provider-datadog'

new dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.property.window">window</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregation">DataDatadogSecurityFindingsNotificationRuleAggregation</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `window`<sup>Required</sup> <a name="window" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.property.window"></a>

```typescript
public readonly window: number;
```

- *Type:* number

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataDatadogSecurityFindingsNotificationRuleAggregation;
```

- *Type:* <a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregation">DataDatadogSecurityFindingsNotificationRuleAggregation</a>

---


### DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference <a name="DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.Initializer"></a>

```typescript
import { dataDatadogSecurityFindingsNotificationRule } from '@cdktn/provider-datadog'

new dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.property.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.property.name">name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedBy">DataDatadogSecurityFindingsNotificationRuleCreatedBy</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataDatadogSecurityFindingsNotificationRuleCreatedBy;
```

- *Type:* <a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedBy">DataDatadogSecurityFindingsNotificationRuleCreatedBy</a>

---


### DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference <a name="DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.Initializer"></a>

```typescript
import { dataDatadogSecurityFindingsNotificationRule } from '@cdktn/provider-datadog'

new dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.property.fallback">fallback</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.property.mode">mode</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.property.targets">targets</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRouting">DataDatadogSecurityFindingsNotificationRuleRouting</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `fallback`<sup>Required</sup> <a name="fallback" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.property.fallback"></a>

```typescript
public readonly fallback: string;
```

- *Type:* string

---

##### `mode`<sup>Required</sup> <a name="mode" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.property.mode"></a>

```typescript
public readonly mode: string;
```

- *Type:* string

---

##### `targets`<sup>Required</sup> <a name="targets" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.property.targets"></a>

```typescript
public readonly targets: string[];
```

- *Type:* string[]

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataDatadogSecurityFindingsNotificationRuleRouting;
```

- *Type:* <a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRouting">DataDatadogSecurityFindingsNotificationRuleRouting</a>

---


### DataDatadogSecurityFindingsNotificationRuleRuleOutputReference <a name="DataDatadogSecurityFindingsNotificationRuleRuleOutputReference" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.Initializer"></a>

```typescript
import { dataDatadogSecurityFindingsNotificationRule } from '@cdktn/provider-datadog'

new dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.property.findingTypes">findingTypes</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.property.query">query</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRule">DataDatadogSecurityFindingsNotificationRuleRule</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `findingTypes`<sup>Required</sup> <a name="findingTypes" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.property.findingTypes"></a>

```typescript
public readonly findingTypes: string[];
```

- *Type:* string[]

---

##### `query`<sup>Required</sup> <a name="query" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.property.query"></a>

```typescript
public readonly query: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataDatadogSecurityFindingsNotificationRuleRule;
```

- *Type:* <a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRule">DataDatadogSecurityFindingsNotificationRuleRule</a>

---



