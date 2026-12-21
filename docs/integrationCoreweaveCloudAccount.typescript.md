# `integrationCoreweaveCloudAccount` Submodule <a name="`integrationCoreweaveCloudAccount` Submodule" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### IntegrationCoreweaveCloudAccount <a name="IntegrationCoreweaveCloudAccount" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount"></a>

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account datadog_integration_coreweave_cloud_account}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer"></a>

```typescript
import { integrationCoreweaveCloudAccount } from '@cdktn/provider-datadog'

new integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount(scope: Construct, id: string, config: IntegrationCoreweaveCloudAccountConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig">IntegrationCoreweaveCloudAccountConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig">IntegrationCoreweaveCloudAccountConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.putAuthentication">putAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.putDataflows">putDataflows</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.putSettings">putSettings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.resetDataflows">resetDataflows</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.addMoveTarget"></a>

```typescript
public addMoveTarget(moveTarget: string): void
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.hasResourceMove"></a>

```typescript
public hasResourceMove(): TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.importFrom"></a>

```typescript
public importFrom(id: string, provider?: TerraformProvider): void
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.importFrom.parameter.id"></a>

- *Type:* string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.moveFromId"></a>

```typescript
public moveFromId(id: string): void
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.moveTo"></a>

```typescript
public moveTo(moveTarget: string, index?: string | number): void
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.moveTo.parameter.index"></a>

- *Type:* string | number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.moveToId"></a>

```typescript
public moveToId(id: string): void
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putAuthentication` <a name="putAuthentication" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.putAuthentication"></a>

```typescript
public putAuthentication(value: IntegrationCoreweaveCloudAccountAuthentication): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.putAuthentication.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthentication">IntegrationCoreweaveCloudAccountAuthentication</a>

---

##### `putDataflows` <a name="putDataflows" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.putDataflows"></a>

```typescript
public putDataflows(value: IntegrationCoreweaveCloudAccountDataflows): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.putDataflows.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflows">IntegrationCoreweaveCloudAccountDataflows</a>

---

##### `putSettings` <a name="putSettings" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.putSettings"></a>

```typescript
public putSettings(value: IntegrationCoreweaveCloudAccountSettings): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.putSettings.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettings">IntegrationCoreweaveCloudAccountSettings</a>

---

##### `resetDataflows` <a name="resetDataflows" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.resetDataflows"></a>

```typescript
public resetDataflows(): void
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a IntegrationCoreweaveCloudAccount resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.isConstruct"></a>

```typescript
import { integrationCoreweaveCloudAccount } from '@cdktn/provider-datadog'

integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.isTerraformElement"></a>

```typescript
import { integrationCoreweaveCloudAccount } from '@cdktn/provider-datadog'

integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.isTerraformResource"></a>

```typescript
import { integrationCoreweaveCloudAccount } from '@cdktn/provider-datadog'

integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.isTerraformResource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.isTerraformResource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.generateConfigForImport"></a>

```typescript
import { integrationCoreweaveCloudAccount } from '@cdktn/provider-datadog'

integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a IntegrationCoreweaveCloudAccount resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the IntegrationCoreweaveCloudAccount to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing IntegrationCoreweaveCloudAccount that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#import import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the IntegrationCoreweaveCloudAccount to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference">IntegrationCoreweaveCloudAccountAuthenticationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.dataflows">dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference">IntegrationCoreweaveCloudAccountDataflowsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference">IntegrationCoreweaveCloudAccountSettingsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.authenticationInput">authenticationInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthentication">IntegrationCoreweaveCloudAccountAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.dataflowsInput">dataflowsInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflows">IntegrationCoreweaveCloudAccountDataflows</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.nameInput">nameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.settingsInput">settingsInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettings">IntegrationCoreweaveCloudAccountSettings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.name">name</a></code> | <code>string</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.authentication"></a>

```typescript
public readonly authentication: IntegrationCoreweaveCloudAccountAuthenticationOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference">IntegrationCoreweaveCloudAccountAuthenticationOutputReference</a>

---

##### `dataflows`<sup>Required</sup> <a name="dataflows" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.dataflows"></a>

```typescript
public readonly dataflows: IntegrationCoreweaveCloudAccountDataflowsOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference">IntegrationCoreweaveCloudAccountDataflowsOutputReference</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.settings"></a>

```typescript
public readonly settings: IntegrationCoreweaveCloudAccountSettingsOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference">IntegrationCoreweaveCloudAccountSettingsOutputReference</a>

---

##### `authenticationInput`<sup>Optional</sup> <a name="authenticationInput" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.authenticationInput"></a>

```typescript
public readonly authenticationInput: IResolvable | IntegrationCoreweaveCloudAccountAuthentication;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthentication">IntegrationCoreweaveCloudAccountAuthentication</a>

---

##### `dataflowsInput`<sup>Optional</sup> <a name="dataflowsInput" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.dataflowsInput"></a>

```typescript
public readonly dataflowsInput: IResolvable | IntegrationCoreweaveCloudAccountDataflows;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflows">IntegrationCoreweaveCloudAccountDataflows</a>

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.nameInput"></a>

```typescript
public readonly nameInput: string;
```

- *Type:* string

---

##### `settingsInput`<sup>Optional</sup> <a name="settingsInput" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.settingsInput"></a>

```typescript
public readonly settingsInput: IResolvable | IntegrationCoreweaveCloudAccountSettings;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettings">IntegrationCoreweaveCloudAccountSettings</a>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### IntegrationCoreweaveCloudAccountAuthentication <a name="IntegrationCoreweaveCloudAccountAuthentication" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthentication"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthentication.Initializer"></a>

```typescript
import { integrationCoreweaveCloudAccount } from '@cdktn/provider-datadog'

const integrationCoreweaveCloudAccountAuthentication: integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthentication = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthentication.property.coreWeaveCloudIntegrationAccountApiTokenAuth">coreWeaveCloudIntegrationAccountApiTokenAuth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth">IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth</a></code> | The API token authentication method configured on the account. |

---

##### `coreWeaveCloudIntegrationAccountApiTokenAuth`<sup>Optional</sup> <a name="coreWeaveCloudIntegrationAccountApiTokenAuth" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthentication.property.coreWeaveCloudIntegrationAccountApiTokenAuth"></a>

```typescript
public readonly coreWeaveCloudIntegrationAccountApiTokenAuth: IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth">IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth</a>

The API token authentication method configured on the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#core_weave_cloud_integration_account_api_token_auth IntegrationCoreweaveCloudAccount#core_weave_cloud_integration_account_api_token_auth}

---

### IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth <a name="IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth.Initializer"></a>

```typescript
import { integrationCoreweaveCloudAccount } from '@cdktn/provider-datadog'

const integrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth: integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth.property.apiToken">apiToken</a></code> | <code>string</code> | Secret CoreWeave API access token used to authenticate with CoreWeave. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth.property.apiTokenWo">apiTokenWo</a></code> | <code>string</code> | Secret CoreWeave API access token used to authenticate with CoreWeave. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth.property.apiTokenWoVersion">apiTokenWoVersion</a></code> | <code>string</code> | Version trigger for api_token_wo rotation. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth.property.authType">authType</a></code> | <code>string</code> | The authentication method type. Valid values are `coreweave_api_token`. Defaults to `"coreweave_api_token"`. |

---

##### `apiToken`<sup>Optional</sup> <a name="apiToken" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth.property.apiToken"></a>

```typescript
public readonly apiToken: string;
```

- *Type:* string

Secret CoreWeave API access token used to authenticate with CoreWeave.

Values that do not start with `CW-SECRET-` are rejected with a `422` response. Exactly one of `api_token` or `api_token_wo` must be set. Prefer `api_token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#api_token IntegrationCoreweaveCloudAccount#api_token}

---

##### `apiTokenWo`<sup>Optional</sup> <a name="apiTokenWo" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth.property.apiTokenWo"></a>

```typescript
public readonly apiTokenWo: string;
```

- *Type:* string

Secret CoreWeave API access token used to authenticate with CoreWeave.

Values that do not start with `CW-SECRET-` are rejected with a `422` response. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#api_token_wo IntegrationCoreweaveCloudAccount#api_token_wo}

---

##### `apiTokenWoVersion`<sup>Optional</sup> <a name="apiTokenWoVersion" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth.property.apiTokenWoVersion"></a>

```typescript
public readonly apiTokenWoVersion: string;
```

- *Type:* string

Version trigger for api_token_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#api_token_wo_version IntegrationCoreweaveCloudAccount#api_token_wo_version}

---

##### `authType`<sup>Optional</sup> <a name="authType" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth.property.authType"></a>

```typescript
public readonly authType: string;
```

- *Type:* string

The authentication method type. Valid values are `coreweave_api_token`. Defaults to `"coreweave_api_token"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#auth_type IntegrationCoreweaveCloudAccount#auth_type}

---

### IntegrationCoreweaveCloudAccountConfig <a name="IntegrationCoreweaveCloudAccountConfig" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.Initializer"></a>

```typescript
import { integrationCoreweaveCloudAccount } from '@cdktn/provider-datadog'

const integrationCoreweaveCloudAccountConfig: integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthentication">IntegrationCoreweaveCloudAccountAuthentication</a></code> | Authentication configured on the CoreWeave integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.name">name</a></code> | <code>string</code> | Human-readable name of the CoreWeave integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettings">IntegrationCoreweaveCloudAccountSettings</a></code> | Settings configured on the CoreWeave integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.dataflows">dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflows">IntegrationCoreweaveCloudAccountDataflows</a></code> | Data Datadog collects from CoreWeave, keyed by dataflow id. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.authentication"></a>

```typescript
public readonly authentication: IntegrationCoreweaveCloudAccountAuthentication;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthentication">IntegrationCoreweaveCloudAccountAuthentication</a>

Authentication configured on the CoreWeave integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#authentication IntegrationCoreweaveCloudAccount#authentication}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

Human-readable name of the CoreWeave integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#name IntegrationCoreweaveCloudAccount#name}

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.settings"></a>

```typescript
public readonly settings: IntegrationCoreweaveCloudAccountSettings;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettings">IntegrationCoreweaveCloudAccountSettings</a>

Settings configured on the CoreWeave integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#settings IntegrationCoreweaveCloudAccount#settings}

---

##### `dataflows`<sup>Optional</sup> <a name="dataflows" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.dataflows"></a>

```typescript
public readonly dataflows: IntegrationCoreweaveCloudAccountDataflows;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflows">IntegrationCoreweaveCloudAccountDataflows</a>

Data Datadog collects from CoreWeave, keyed by dataflow id.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#dataflows IntegrationCoreweaveCloudAccount#dataflows}

---

### IntegrationCoreweaveCloudAccountDataflows <a name="IntegrationCoreweaveCloudAccountDataflows" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflows"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflows.Initializer"></a>

```typescript
import { integrationCoreweaveCloudAccount } from '@cdktn/provider-datadog'

const integrationCoreweaveCloudAccountDataflows: integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflows = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflows.property.coreweaveCloudLogs">coreweaveCloudLogs</a></code> | <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs</a></code> | Service logs for CoreWeave-managed components in each CoreWeave region: the CKS control plane (such as `kube-apiserver` and `etcd`), CoreWeave add-on services in the `cw-*` and `kube-system` namespaces, SUNK, and node system logs such as `kubelet` and `containerd`. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflows.property.coreweaveCloudMetrics">coreweaveCloudMetrics</a></code> | <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics</a></code> | Metrics from your CoreWeave organization: CoreWeave service metrics collected through its PromQL-compatible Prometheus endpoint, plus the `coreweave.*` namespaces from CoreWeave products such as Kubernetes, Database, Distributed File Storage, Inference, and Object Storage. Compute metrics (`coreweave.bare_metal`, `coreweave.gpu`, `coreweave.nccl`, and `coreweave.node`) are in Preview. Container metrics are not collected; install the Datadog Agent on your clusters for those. |

---

##### `coreweaveCloudLogs`<sup>Optional</sup> <a name="coreweaveCloudLogs" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflows.property.coreweaveCloudLogs"></a>

```typescript
public readonly coreweaveCloudLogs: IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs</a>

Service logs for CoreWeave-managed components in each CoreWeave region: the CKS control plane (such as `kube-apiserver` and `etcd`), CoreWeave add-on services in the `cw-*` and `kube-system` namespaces, SUNK, and node system logs such as `kubelet` and `containerd`.

Logs from your own workloads and Kubernetes audit logs are not collected. Logs are sent with `source:coreweave`, with CoreWeave log labels such as `namespace`, `app`, and `systemd_unit` added as tags.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#coreweave_cloud_logs IntegrationCoreweaveCloudAccount#coreweave_cloud_logs}

---

##### `coreweaveCloudMetrics`<sup>Optional</sup> <a name="coreweaveCloudMetrics" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflows.property.coreweaveCloudMetrics"></a>

```typescript
public readonly coreweaveCloudMetrics: IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics</a>

Metrics from your CoreWeave organization: CoreWeave service metrics collected through its PromQL-compatible Prometheus endpoint, plus the `coreweave.*` namespaces from CoreWeave products such as Kubernetes, Database, Distributed File Storage, Inference, and Object Storage. Compute metrics (`coreweave.bare_metal`, `coreweave.gpu`, `coreweave.nccl`, and `coreweave.node`) are in Preview. Container metrics are not collected; install the Datadog Agent on your clusters for those.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#coreweave_cloud_metrics IntegrationCoreweaveCloudAccount#coreweave_cloud_metrics}

---

### IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs <a name="IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs.Initializer"></a>

```typescript
import { integrationCoreweaveCloudAccount } from '@cdktn/provider-datadog'

const integrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs: integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs.property.enabled">enabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs.property.enabled"></a>

```typescript
public readonly enabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Whether Datadog collects this data.

Absent when the dataflow has never been configured, in which case the documented default applies.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#enabled IntegrationCoreweaveCloudAccount#enabled}

---

### IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics <a name="IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics.Initializer"></a>

```typescript
import { integrationCoreweaveCloudAccount } from '@cdktn/provider-datadog'

const integrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics: integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics.property.enabled">enabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics.property.enabled"></a>

```typescript
public readonly enabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Whether Datadog collects this data.

Absent when the dataflow has never been configured, in which case the documented default applies.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#enabled IntegrationCoreweaveCloudAccount#enabled}

---

### IntegrationCoreweaveCloudAccountSettings <a name="IntegrationCoreweaveCloudAccountSettings" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettings"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettings.Initializer"></a>

```typescript
import { integrationCoreweaveCloudAccount } from '@cdktn/provider-datadog'

const integrationCoreweaveCloudAccountSettings: integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettings = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettings.property.accountTags">accountTags</a></code> | <code>string[]</code> | Tags added to all data collected from this CoreWeave account. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettings.property.clusterFilters">clusterFilters</a></code> | <code>string[]</code> | Tag-filter rules limiting metric collection to matching clusters. Absent when no filters are configured. |

---

##### `accountTags`<sup>Optional</sup> <a name="accountTags" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettings.property.accountTags"></a>

```typescript
public readonly accountTags: string[];
```

- *Type:* string[]

Tags added to all data collected from this CoreWeave account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#account_tags IntegrationCoreweaveCloudAccount#account_tags}

---

##### `clusterFilters`<sup>Optional</sup> <a name="clusterFilters" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettings.property.clusterFilters"></a>

```typescript
public readonly clusterFilters: string[];
```

- *Type:* string[]

Tag-filter rules limiting metric collection to matching clusters. Absent when no filters are configured.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#cluster_filters IntegrationCoreweaveCloudAccount#cluster_filters}

---

## Classes <a name="Classes" id="Classes"></a>

### IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference <a name="IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.Initializer"></a>

```typescript
import { integrationCoreweaveCloudAccount } from '@cdktn/provider-datadog'

new integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.resetApiToken">resetApiToken</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.resetApiTokenWo">resetApiTokenWo</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.resetApiTokenWoVersion">resetApiTokenWoVersion</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.resetAuthType">resetAuthType</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetApiToken` <a name="resetApiToken" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.resetApiToken"></a>

```typescript
public resetApiToken(): void
```

##### `resetApiTokenWo` <a name="resetApiTokenWo" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.resetApiTokenWo"></a>

```typescript
public resetApiTokenWo(): void
```

##### `resetApiTokenWoVersion` <a name="resetApiTokenWoVersion" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.resetApiTokenWoVersion"></a>

```typescript
public resetApiTokenWoVersion(): void
```

##### `resetAuthType` <a name="resetAuthType" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.resetAuthType"></a>

```typescript
public resetAuthType(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.apiTokenInput">apiTokenInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.apiTokenWoInput">apiTokenWoInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.apiTokenWoVersionInput">apiTokenWoVersionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.authTypeInput">authTypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.apiToken">apiToken</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.apiTokenWo">apiTokenWo</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.apiTokenWoVersion">apiTokenWoVersion</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.authType">authType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth">IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `apiTokenInput`<sup>Optional</sup> <a name="apiTokenInput" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.apiTokenInput"></a>

```typescript
public readonly apiTokenInput: string;
```

- *Type:* string

---

##### `apiTokenWoInput`<sup>Optional</sup> <a name="apiTokenWoInput" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.apiTokenWoInput"></a>

```typescript
public readonly apiTokenWoInput: string;
```

- *Type:* string

---

##### `apiTokenWoVersionInput`<sup>Optional</sup> <a name="apiTokenWoVersionInput" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.apiTokenWoVersionInput"></a>

```typescript
public readonly apiTokenWoVersionInput: string;
```

- *Type:* string

---

##### `authTypeInput`<sup>Optional</sup> <a name="authTypeInput" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.authTypeInput"></a>

```typescript
public readonly authTypeInput: string;
```

- *Type:* string

---

##### `apiToken`<sup>Required</sup> <a name="apiToken" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.apiToken"></a>

```typescript
public readonly apiToken: string;
```

- *Type:* string

---

##### ~~`apiTokenWo`~~<sup>Required</sup> <a name="apiTokenWo" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.apiTokenWo"></a>

- *Deprecated:* Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.

```typescript
public readonly apiTokenWo: string;
```

- *Type:* string

---

##### `apiTokenWoVersion`<sup>Required</sup> <a name="apiTokenWoVersion" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.apiTokenWoVersion"></a>

```typescript
public readonly apiTokenWoVersion: string;
```

- *Type:* string

---

##### `authType`<sup>Required</sup> <a name="authType" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.authType"></a>

```typescript
public readonly authType: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth">IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth</a>

---


### IntegrationCoreweaveCloudAccountAuthenticationOutputReference <a name="IntegrationCoreweaveCloudAccountAuthenticationOutputReference" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.Initializer"></a>

```typescript
import { integrationCoreweaveCloudAccount } from '@cdktn/provider-datadog'

new integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.putCoreWeaveCloudIntegrationAccountApiTokenAuth">putCoreWeaveCloudIntegrationAccountApiTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.resetCoreWeaveCloudIntegrationAccountApiTokenAuth">resetCoreWeaveCloudIntegrationAccountApiTokenAuth</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putCoreWeaveCloudIntegrationAccountApiTokenAuth` <a name="putCoreWeaveCloudIntegrationAccountApiTokenAuth" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.putCoreWeaveCloudIntegrationAccountApiTokenAuth"></a>

```typescript
public putCoreWeaveCloudIntegrationAccountApiTokenAuth(value: IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.putCoreWeaveCloudIntegrationAccountApiTokenAuth.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth">IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth</a>

---

##### `resetCoreWeaveCloudIntegrationAccountApiTokenAuth` <a name="resetCoreWeaveCloudIntegrationAccountApiTokenAuth" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.resetCoreWeaveCloudIntegrationAccountApiTokenAuth"></a>

```typescript
public resetCoreWeaveCloudIntegrationAccountApiTokenAuth(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.property.coreWeaveCloudIntegrationAccountApiTokenAuth">coreWeaveCloudIntegrationAccountApiTokenAuth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference">IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.property.coreWeaveCloudIntegrationAccountApiTokenAuthInput">coreWeaveCloudIntegrationAccountApiTokenAuthInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth">IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthentication">IntegrationCoreweaveCloudAccountAuthentication</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `coreWeaveCloudIntegrationAccountApiTokenAuth`<sup>Required</sup> <a name="coreWeaveCloudIntegrationAccountApiTokenAuth" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.property.coreWeaveCloudIntegrationAccountApiTokenAuth"></a>

```typescript
public readonly coreWeaveCloudIntegrationAccountApiTokenAuth: IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference">IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference</a>

---

##### `coreWeaveCloudIntegrationAccountApiTokenAuthInput`<sup>Optional</sup> <a name="coreWeaveCloudIntegrationAccountApiTokenAuthInput" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.property.coreWeaveCloudIntegrationAccountApiTokenAuthInput"></a>

```typescript
public readonly coreWeaveCloudIntegrationAccountApiTokenAuthInput: IResolvable | IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth">IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | IntegrationCoreweaveCloudAccountAuthentication;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthentication">IntegrationCoreweaveCloudAccountAuthentication</a>

---


### IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference <a name="IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.Initializer"></a>

```typescript
import { integrationCoreweaveCloudAccount } from '@cdktn/provider-datadog'

new integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.resetEnabled">resetEnabled</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetEnabled` <a name="resetEnabled" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.resetEnabled"></a>

```typescript
public resetEnabled(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.property.enabledInput">enabledInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.property.enabled">enabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `enabledInput`<sup>Optional</sup> <a name="enabledInput" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.property.enabledInput"></a>

```typescript
public readonly enabledInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.property.enabled"></a>

```typescript
public readonly enabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs</a>

---


### IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference <a name="IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.Initializer"></a>

```typescript
import { integrationCoreweaveCloudAccount } from '@cdktn/provider-datadog'

new integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.resetEnabled">resetEnabled</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetEnabled` <a name="resetEnabled" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.resetEnabled"></a>

```typescript
public resetEnabled(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.property.enabledInput">enabledInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.property.enabled">enabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `enabledInput`<sup>Optional</sup> <a name="enabledInput" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.property.enabledInput"></a>

```typescript
public readonly enabledInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.property.enabled"></a>

```typescript
public readonly enabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics</a>

---


### IntegrationCoreweaveCloudAccountDataflowsOutputReference <a name="IntegrationCoreweaveCloudAccountDataflowsOutputReference" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.Initializer"></a>

```typescript
import { integrationCoreweaveCloudAccount } from '@cdktn/provider-datadog'

new integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.putCoreweaveCloudLogs">putCoreweaveCloudLogs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.putCoreweaveCloudMetrics">putCoreweaveCloudMetrics</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.resetCoreweaveCloudLogs">resetCoreweaveCloudLogs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.resetCoreweaveCloudMetrics">resetCoreweaveCloudMetrics</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putCoreweaveCloudLogs` <a name="putCoreweaveCloudLogs" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.putCoreweaveCloudLogs"></a>

```typescript
public putCoreweaveCloudLogs(value: IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.putCoreweaveCloudLogs.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs</a>

---

##### `putCoreweaveCloudMetrics` <a name="putCoreweaveCloudMetrics" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.putCoreweaveCloudMetrics"></a>

```typescript
public putCoreweaveCloudMetrics(value: IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.putCoreweaveCloudMetrics.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics</a>

---

##### `resetCoreweaveCloudLogs` <a name="resetCoreweaveCloudLogs" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.resetCoreweaveCloudLogs"></a>

```typescript
public resetCoreweaveCloudLogs(): void
```

##### `resetCoreweaveCloudMetrics` <a name="resetCoreweaveCloudMetrics" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.resetCoreweaveCloudMetrics"></a>

```typescript
public resetCoreweaveCloudMetrics(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.property.coreweaveCloudLogs">coreweaveCloudLogs</a></code> | <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.property.coreweaveCloudMetrics">coreweaveCloudMetrics</a></code> | <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.property.coreweaveCloudLogsInput">coreweaveCloudLogsInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.property.coreweaveCloudMetricsInput">coreweaveCloudMetricsInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflows">IntegrationCoreweaveCloudAccountDataflows</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `coreweaveCloudLogs`<sup>Required</sup> <a name="coreweaveCloudLogs" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.property.coreweaveCloudLogs"></a>

```typescript
public readonly coreweaveCloudLogs: IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference</a>

---

##### `coreweaveCloudMetrics`<sup>Required</sup> <a name="coreweaveCloudMetrics" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.property.coreweaveCloudMetrics"></a>

```typescript
public readonly coreweaveCloudMetrics: IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference</a>

---

##### `coreweaveCloudLogsInput`<sup>Optional</sup> <a name="coreweaveCloudLogsInput" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.property.coreweaveCloudLogsInput"></a>

```typescript
public readonly coreweaveCloudLogsInput: IResolvable | IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs</a>

---

##### `coreweaveCloudMetricsInput`<sup>Optional</sup> <a name="coreweaveCloudMetricsInput" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.property.coreweaveCloudMetricsInput"></a>

```typescript
public readonly coreweaveCloudMetricsInput: IResolvable | IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | IntegrationCoreweaveCloudAccountDataflows;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflows">IntegrationCoreweaveCloudAccountDataflows</a>

---


### IntegrationCoreweaveCloudAccountSettingsOutputReference <a name="IntegrationCoreweaveCloudAccountSettingsOutputReference" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.Initializer"></a>

```typescript
import { integrationCoreweaveCloudAccount } from '@cdktn/provider-datadog'

new integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.resetAccountTags">resetAccountTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.resetClusterFilters">resetClusterFilters</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetAccountTags` <a name="resetAccountTags" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.resetAccountTags"></a>

```typescript
public resetAccountTags(): void
```

##### `resetClusterFilters` <a name="resetClusterFilters" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.resetClusterFilters"></a>

```typescript
public resetClusterFilters(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.property.accountTagsInput">accountTagsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.property.clusterFiltersInput">clusterFiltersInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.property.accountTags">accountTags</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.property.clusterFilters">clusterFilters</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettings">IntegrationCoreweaveCloudAccountSettings</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `accountTagsInput`<sup>Optional</sup> <a name="accountTagsInput" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.property.accountTagsInput"></a>

```typescript
public readonly accountTagsInput: string[];
```

- *Type:* string[]

---

##### `clusterFiltersInput`<sup>Optional</sup> <a name="clusterFiltersInput" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.property.clusterFiltersInput"></a>

```typescript
public readonly clusterFiltersInput: string[];
```

- *Type:* string[]

---

##### `accountTags`<sup>Required</sup> <a name="accountTags" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.property.accountTags"></a>

```typescript
public readonly accountTags: string[];
```

- *Type:* string[]

---

##### `clusterFilters`<sup>Required</sup> <a name="clusterFilters" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.property.clusterFilters"></a>

```typescript
public readonly clusterFilters: string[];
```

- *Type:* string[]

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | IntegrationCoreweaveCloudAccountSettings;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettings">IntegrationCoreweaveCloudAccountSettings</a>

---



