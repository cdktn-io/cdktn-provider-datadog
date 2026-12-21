# `integrationOpenaiUsageAndCostsAccount` Submodule <a name="`integrationOpenaiUsageAndCostsAccount` Submodule" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### IntegrationOpenaiUsageAndCostsAccount <a name="IntegrationOpenaiUsageAndCostsAccount" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount"></a>

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account datadog_integration_openai_usage_and_costs_account}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer"></a>

```typescript
import { integrationOpenaiUsageAndCostsAccount } from '@cdktn/provider-datadog'

new integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount(scope: Construct, id: string, config: IntegrationOpenaiUsageAndCostsAccountConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig">IntegrationOpenaiUsageAndCostsAccountConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig">IntegrationOpenaiUsageAndCostsAccountConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.putAuthentication">putAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.putDataflows">putDataflows</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.putSettings">putSettings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.resetDataflows">resetDataflows</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.addMoveTarget"></a>

```typescript
public addMoveTarget(moveTarget: string): void
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.hasResourceMove"></a>

```typescript
public hasResourceMove(): TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.importFrom"></a>

```typescript
public importFrom(id: string, provider?: TerraformProvider): void
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.importFrom.parameter.id"></a>

- *Type:* string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.moveFromId"></a>

```typescript
public moveFromId(id: string): void
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.moveTo"></a>

```typescript
public moveTo(moveTarget: string, index?: string | number): void
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.moveTo.parameter.index"></a>

- *Type:* string | number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.moveToId"></a>

```typescript
public moveToId(id: string): void
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putAuthentication` <a name="putAuthentication" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.putAuthentication"></a>

```typescript
public putAuthentication(value: IntegrationOpenaiUsageAndCostsAccountAuthentication): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.putAuthentication.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthentication">IntegrationOpenaiUsageAndCostsAccountAuthentication</a>

---

##### `putDataflows` <a name="putDataflows" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.putDataflows"></a>

```typescript
public putDataflows(value: IntegrationOpenaiUsageAndCostsAccountDataflows): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.putDataflows.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflows">IntegrationOpenaiUsageAndCostsAccountDataflows</a>

---

##### `putSettings` <a name="putSettings" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.putSettings"></a>

```typescript
public putSettings(value: IntegrationOpenaiUsageAndCostsAccountSettings): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.putSettings.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettings">IntegrationOpenaiUsageAndCostsAccountSettings</a>

---

##### `resetDataflows` <a name="resetDataflows" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.resetDataflows"></a>

```typescript
public resetDataflows(): void
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a IntegrationOpenaiUsageAndCostsAccount resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.isConstruct"></a>

```typescript
import { integrationOpenaiUsageAndCostsAccount } from '@cdktn/provider-datadog'

integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.isTerraformElement"></a>

```typescript
import { integrationOpenaiUsageAndCostsAccount } from '@cdktn/provider-datadog'

integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.isTerraformResource"></a>

```typescript
import { integrationOpenaiUsageAndCostsAccount } from '@cdktn/provider-datadog'

integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.isTerraformResource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.isTerraformResource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.generateConfigForImport"></a>

```typescript
import { integrationOpenaiUsageAndCostsAccount } from '@cdktn/provider-datadog'

integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a IntegrationOpenaiUsageAndCostsAccount resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the IntegrationOpenaiUsageAndCostsAccount to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing IntegrationOpenaiUsageAndCostsAccount that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#import import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the IntegrationOpenaiUsageAndCostsAccount to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference">IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.dataflows">dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference">IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference">IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.authenticationInput">authenticationInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthentication">IntegrationOpenaiUsageAndCostsAccountAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.dataflowsInput">dataflowsInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflows">IntegrationOpenaiUsageAndCostsAccountDataflows</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.nameInput">nameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.settingsInput">settingsInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettings">IntegrationOpenaiUsageAndCostsAccountSettings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.name">name</a></code> | <code>string</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.authentication"></a>

```typescript
public readonly authentication: IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference">IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference</a>

---

##### `dataflows`<sup>Required</sup> <a name="dataflows" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.dataflows"></a>

```typescript
public readonly dataflows: IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference">IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.settings"></a>

```typescript
public readonly settings: IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference">IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference</a>

---

##### `authenticationInput`<sup>Optional</sup> <a name="authenticationInput" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.authenticationInput"></a>

```typescript
public readonly authenticationInput: IResolvable | IntegrationOpenaiUsageAndCostsAccountAuthentication;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthentication">IntegrationOpenaiUsageAndCostsAccountAuthentication</a>

---

##### `dataflowsInput`<sup>Optional</sup> <a name="dataflowsInput" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.dataflowsInput"></a>

```typescript
public readonly dataflowsInput: IResolvable | IntegrationOpenaiUsageAndCostsAccountDataflows;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflows">IntegrationOpenaiUsageAndCostsAccountDataflows</a>

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.nameInput"></a>

```typescript
public readonly nameInput: string;
```

- *Type:* string

---

##### `settingsInput`<sup>Optional</sup> <a name="settingsInput" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.settingsInput"></a>

```typescript
public readonly settingsInput: IResolvable | IntegrationOpenaiUsageAndCostsAccountSettings;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettings">IntegrationOpenaiUsageAndCostsAccountSettings</a>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### IntegrationOpenaiUsageAndCostsAccountAuthentication <a name="IntegrationOpenaiUsageAndCostsAccountAuthentication" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthentication"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthentication.Initializer"></a>

```typescript
import { integrationOpenaiUsageAndCostsAccount } from '@cdktn/provider-datadog'

const integrationOpenaiUsageAndCostsAccountAuthentication: integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthentication = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthentication.property.openAiUsageAndCostsIntegrationAccountBearerTokenAuth">openAiUsageAndCostsIntegrationAccountBearerTokenAuth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth">IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth</a></code> | The bearer token authentication method configured on the account. |

---

##### `openAiUsageAndCostsIntegrationAccountBearerTokenAuth`<sup>Optional</sup> <a name="openAiUsageAndCostsIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthentication.property.openAiUsageAndCostsIntegrationAccountBearerTokenAuth"></a>

```typescript
public readonly openAiUsageAndCostsIntegrationAccountBearerTokenAuth: IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth">IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth</a>

The bearer token authentication method configured on the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#open_ai_usage_and_costs_integration_account_bearer_token_auth IntegrationOpenaiUsageAndCostsAccount#open_ai_usage_and_costs_integration_account_bearer_token_auth}

---

### IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth <a name="IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth.Initializer"></a>

```typescript
import { integrationOpenaiUsageAndCostsAccount } from '@cdktn/provider-datadog'

const integrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth: integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth.property.authType">authType</a></code> | <code>string</code> | The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth.property.token">token</a></code> | <code>string</code> | An admin-scoped OpenAI API key. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth.property.tokenWo">tokenWo</a></code> | <code>string</code> | An admin-scoped OpenAI API key. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth.property.tokenWoVersion">tokenWoVersion</a></code> | <code>string</code> | Version trigger for token_wo rotation. String length must be at least 1. |

---

##### `authType`<sup>Optional</sup> <a name="authType" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth.property.authType"></a>

```typescript
public readonly authType: string;
```

- *Type:* string

The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#auth_type IntegrationOpenaiUsageAndCostsAccount#auth_type}

---

##### `token`<sup>Optional</sup> <a name="token" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth.property.token"></a>

```typescript
public readonly token: string;
```

- *Type:* string

An admin-scoped OpenAI API key.

Create it on the [Admin keys page](https://platform.openai.com/settings/organization/admin-keys) of your OpenAI organization settings. Project-scoped and standard keys cannot read organization usage or costs. Admin keys cannot call model endpoints; to run evaluations in LLM Observability, use the OpenAI Model Inference integration. Exactly one of `token` or `token_wo` must be set. Prefer `token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#token IntegrationOpenaiUsageAndCostsAccount#token}

---

##### `tokenWo`<sup>Optional</sup> <a name="tokenWo" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth.property.tokenWo"></a>

```typescript
public readonly tokenWo: string;
```

- *Type:* string

An admin-scoped OpenAI API key.

Create it on the [Admin keys page](https://platform.openai.com/settings/organization/admin-keys) of your OpenAI organization settings. Project-scoped and standard keys cannot read organization usage or costs. Admin keys cannot call model endpoints; to run evaluations in LLM Observability, use the OpenAI Model Inference integration. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#token_wo IntegrationOpenaiUsageAndCostsAccount#token_wo}

---

##### `tokenWoVersion`<sup>Optional</sup> <a name="tokenWoVersion" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth.property.tokenWoVersion"></a>

```typescript
public readonly tokenWoVersion: string;
```

- *Type:* string

Version trigger for token_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#token_wo_version IntegrationOpenaiUsageAndCostsAccount#token_wo_version}

---

### IntegrationOpenaiUsageAndCostsAccountConfig <a name="IntegrationOpenaiUsageAndCostsAccountConfig" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.Initializer"></a>

```typescript
import { integrationOpenaiUsageAndCostsAccount } from '@cdktn/provider-datadog'

const integrationOpenaiUsageAndCostsAccountConfig: integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthentication">IntegrationOpenaiUsageAndCostsAccountAuthentication</a></code> | Authentication configured on the OpenAI Usage and Costs integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.name">name</a></code> | <code>string</code> | Human-readable name of the OpenAI Usage and Costs integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettings">IntegrationOpenaiUsageAndCostsAccountSettings</a></code> | Settings configured on the OpenAI Usage and Costs integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.dataflows">dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflows">IntegrationOpenaiUsageAndCostsAccountDataflows</a></code> | Data Datadog collects from OpenAI Usage and Costs, keyed by dataflow ID. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.authentication"></a>

```typescript
public readonly authentication: IntegrationOpenaiUsageAndCostsAccountAuthentication;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthentication">IntegrationOpenaiUsageAndCostsAccountAuthentication</a>

Authentication configured on the OpenAI Usage and Costs integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#authentication IntegrationOpenaiUsageAndCostsAccount#authentication}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

Human-readable name of the OpenAI Usage and Costs integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#name IntegrationOpenaiUsageAndCostsAccount#name}

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.settings"></a>

```typescript
public readonly settings: IntegrationOpenaiUsageAndCostsAccountSettings;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettings">IntegrationOpenaiUsageAndCostsAccountSettings</a>

Settings configured on the OpenAI Usage and Costs integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#settings IntegrationOpenaiUsageAndCostsAccount#settings}

---

##### `dataflows`<sup>Optional</sup> <a name="dataflows" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.dataflows"></a>

```typescript
public readonly dataflows: IntegrationOpenaiUsageAndCostsAccountDataflows;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflows">IntegrationOpenaiUsageAndCostsAccountDataflows</a>

Data Datadog collects from OpenAI Usage and Costs, keyed by dataflow ID.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#dataflows IntegrationOpenaiUsageAndCostsAccount#dataflows}

---

### IntegrationOpenaiUsageAndCostsAccountDataflows <a name="IntegrationOpenaiUsageAndCostsAccountDataflows" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflows"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflows.Initializer"></a>

```typescript
import { integrationOpenaiUsageAndCostsAccount } from '@cdktn/provider-datadog'

const integrationOpenaiUsageAndCostsAccountDataflows: integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflows = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflows.property.openaiCloudCostData">openaiCloudCostData</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData</a></code> | OpenAI organization costs, which you can analyze in [Cloud Cost Management](https://docs.datadoghq.com/cloud_cost_management/). See [collected data](https://docs.datadoghq.com/cloud_cost_management/saas_costs/?tab=openai#data-collected) for what is included. |

---

##### `openaiCloudCostData`<sup>Optional</sup> <a name="openaiCloudCostData" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflows.property.openaiCloudCostData"></a>

```typescript
public readonly openaiCloudCostData: IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData</a>

OpenAI organization costs, which you can analyze in [Cloud Cost Management](https://docs.datadoghq.com/cloud_cost_management/). See [collected data](https://docs.datadoghq.com/cloud_cost_management/saas_costs/?tab=openai#data-collected) for what is included.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#openai_cloud_cost_data IntegrationOpenaiUsageAndCostsAccount#openai_cloud_cost_data}

---

### IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData <a name="IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData.Initializer"></a>

```typescript
import { integrationOpenaiUsageAndCostsAccount } from '@cdktn/provider-datadog'

const integrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData: integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData.property.enabled">enabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData.property.enabled"></a>

```typescript
public readonly enabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#enabled IntegrationOpenaiUsageAndCostsAccount#enabled}

---

### IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatus <a name="IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatus" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatus.Initializer"></a>

```typescript
import { integrationOpenaiUsageAndCostsAccount } from '@cdktn/provider-datadog'

const integrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatus: integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatus = { ... }
```


### IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetrics <a name="IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetrics" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetrics"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetrics.Initializer"></a>

```typescript
import { integrationOpenaiUsageAndCostsAccount } from '@cdktn/provider-datadog'

const integrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetrics: integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetrics = { ... }
```


### IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatus <a name="IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatus" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatus.Initializer"></a>

```typescript
import { integrationOpenaiUsageAndCostsAccount } from '@cdktn/provider-datadog'

const integrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatus: integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatus = { ... }
```


### IntegrationOpenaiUsageAndCostsAccountSettings <a name="IntegrationOpenaiUsageAndCostsAccountSettings" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettings"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettings.Initializer"></a>

```typescript
import { integrationOpenaiUsageAndCostsAccount } from '@cdktn/provider-datadog'

const integrationOpenaiUsageAndCostsAccountSettings: integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettings = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettings.property.customTags">customTags</a></code> | <code>string</code> | Comma-separated list of custom tags applied to the data collected for this account, for example `team:ai,env:prod`. |

---

##### `customTags`<sup>Optional</sup> <a name="customTags" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettings.property.customTags"></a>

```typescript
public readonly customTags: string;
```

- *Type:* string

Comma-separated list of custom tags applied to the data collected for this account, for example `team:ai,env:prod`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#custom_tags IntegrationOpenaiUsageAndCostsAccount#custom_tags}

---

## Classes <a name="Classes" id="Classes"></a>

### IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference <a name="IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.Initializer"></a>

```typescript
import { integrationOpenaiUsageAndCostsAccount } from '@cdktn/provider-datadog'

new integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetAuthType">resetAuthType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetToken">resetToken</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo">resetTokenWo</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion">resetTokenWoVersion</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetAuthType` <a name="resetAuthType" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetAuthType"></a>

```typescript
public resetAuthType(): void
```

##### `resetToken` <a name="resetToken" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetToken"></a>

```typescript
public resetToken(): void
```

##### `resetTokenWo` <a name="resetTokenWo" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo"></a>

```typescript
public resetTokenWo(): void
```

##### `resetTokenWoVersion` <a name="resetTokenWoVersion" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion"></a>

```typescript
public resetTokenWoVersion(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput">authTypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput">tokenInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput">tokenWoInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput">tokenWoVersionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.authType">authType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.token">token</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo">tokenWo</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion">tokenWoVersion</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth">IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `authTypeInput`<sup>Optional</sup> <a name="authTypeInput" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput"></a>

```typescript
public readonly authTypeInput: string;
```

- *Type:* string

---

##### `tokenInput`<sup>Optional</sup> <a name="tokenInput" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput"></a>

```typescript
public readonly tokenInput: string;
```

- *Type:* string

---

##### `tokenWoInput`<sup>Optional</sup> <a name="tokenWoInput" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput"></a>

```typescript
public readonly tokenWoInput: string;
```

- *Type:* string

---

##### `tokenWoVersionInput`<sup>Optional</sup> <a name="tokenWoVersionInput" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput"></a>

```typescript
public readonly tokenWoVersionInput: string;
```

- *Type:* string

---

##### `authType`<sup>Required</sup> <a name="authType" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.authType"></a>

```typescript
public readonly authType: string;
```

- *Type:* string

---

##### `token`<sup>Required</sup> <a name="token" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.token"></a>

```typescript
public readonly token: string;
```

- *Type:* string

---

##### ~~`tokenWo`~~<sup>Required</sup> <a name="tokenWo" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo"></a>

- *Deprecated:* Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.

```typescript
public readonly tokenWo: string;
```

- *Type:* string

---

##### `tokenWoVersion`<sup>Required</sup> <a name="tokenWoVersion" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion"></a>

```typescript
public readonly tokenWoVersion: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth">IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth</a>

---


### IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference <a name="IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.Initializer"></a>

```typescript
import { integrationOpenaiUsageAndCostsAccount } from '@cdktn/provider-datadog'

new integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.putOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth">putOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.resetOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth">resetOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth` <a name="putOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.putOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth"></a>

```typescript
public putOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth(value: IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.putOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth">IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth</a>

---

##### `resetOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth` <a name="resetOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.resetOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth"></a>

```typescript
public resetOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.property.openAiUsageAndCostsIntegrationAccountBearerTokenAuth">openAiUsageAndCostsIntegrationAccountBearerTokenAuth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference">IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.property.openAiUsageAndCostsIntegrationAccountBearerTokenAuthInput">openAiUsageAndCostsIntegrationAccountBearerTokenAuthInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth">IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthentication">IntegrationOpenaiUsageAndCostsAccountAuthentication</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `openAiUsageAndCostsIntegrationAccountBearerTokenAuth`<sup>Required</sup> <a name="openAiUsageAndCostsIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.property.openAiUsageAndCostsIntegrationAccountBearerTokenAuth"></a>

```typescript
public readonly openAiUsageAndCostsIntegrationAccountBearerTokenAuth: IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference">IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference</a>

---

##### `openAiUsageAndCostsIntegrationAccountBearerTokenAuthInput`<sup>Optional</sup> <a name="openAiUsageAndCostsIntegrationAccountBearerTokenAuthInput" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.property.openAiUsageAndCostsIntegrationAccountBearerTokenAuthInput"></a>

```typescript
public readonly openAiUsageAndCostsIntegrationAccountBearerTokenAuthInput: IResolvable | IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth">IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | IntegrationOpenaiUsageAndCostsAccountAuthentication;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthentication">IntegrationOpenaiUsageAndCostsAccountAuthentication</a>

---


### IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference <a name="IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.Initializer"></a>

```typescript
import { integrationOpenaiUsageAndCostsAccount } from '@cdktn/provider-datadog'

new integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.resetEnabled">resetEnabled</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetEnabled` <a name="resetEnabled" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.resetEnabled"></a>

```typescript
public resetEnabled(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.property.status">status</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.property.enabledInput">enabledInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.property.enabled">enabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.property.status"></a>

```typescript
public readonly status: IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference</a>

---

##### `enabledInput`<sup>Optional</sup> <a name="enabledInput" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.property.enabledInput"></a>

```typescript
public readonly enabledInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.property.enabled"></a>

```typescript
public readonly enabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData</a>

---


### IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference <a name="IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.Initializer"></a>

```typescript
import { integrationOpenaiUsageAndCostsAccount } from '@cdktn/provider-datadog'

new integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.property.health">health</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.property.message">message</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.property.updatedAt">updatedAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatus">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatus</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `health`<sup>Required</sup> <a name="health" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.property.health"></a>

```typescript
public readonly health: string;
```

- *Type:* string

---

##### `message`<sup>Required</sup> <a name="message" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.property.message"></a>

```typescript
public readonly message: string;
```

- *Type:* string

---

##### `updatedAt`<sup>Required</sup> <a name="updatedAt" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.property.updatedAt"></a>

```typescript
public readonly updatedAt: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatus;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatus">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatus</a>

---


### IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference <a name="IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.Initializer"></a>

```typescript
import { integrationOpenaiUsageAndCostsAccount } from '@cdktn/provider-datadog'

new integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.property.enabled">enabled</a></code> | <code>cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.property.status">status</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetrics">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetrics</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.property.enabled"></a>

```typescript
public readonly enabled: IResolvable;
```

- *Type:* cdktn.IResolvable

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.property.status"></a>

```typescript
public readonly status: IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetrics;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetrics">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetrics</a>

---


### IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference <a name="IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.Initializer"></a>

```typescript
import { integrationOpenaiUsageAndCostsAccount } from '@cdktn/provider-datadog'

new integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.property.health">health</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.property.message">message</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.property.updatedAt">updatedAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatus">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatus</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `health`<sup>Required</sup> <a name="health" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.property.health"></a>

```typescript
public readonly health: string;
```

- *Type:* string

---

##### `message`<sup>Required</sup> <a name="message" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.property.message"></a>

```typescript
public readonly message: string;
```

- *Type:* string

---

##### `updatedAt`<sup>Required</sup> <a name="updatedAt" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.property.updatedAt"></a>

```typescript
public readonly updatedAt: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatus;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatus">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatus</a>

---


### IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference <a name="IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.Initializer"></a>

```typescript
import { integrationOpenaiUsageAndCostsAccount } from '@cdktn/provider-datadog'

new integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.putOpenaiCloudCostData">putOpenaiCloudCostData</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.resetOpenaiCloudCostData">resetOpenaiCloudCostData</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putOpenaiCloudCostData` <a name="putOpenaiCloudCostData" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.putOpenaiCloudCostData"></a>

```typescript
public putOpenaiCloudCostData(value: IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.putOpenaiCloudCostData.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData</a>

---

##### `resetOpenaiCloudCostData` <a name="resetOpenaiCloudCostData" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.resetOpenaiCloudCostData"></a>

```typescript
public resetOpenaiCloudCostData(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.property.openaiCloudCostData">openaiCloudCostData</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.property.openaiUsageMetrics">openaiUsageMetrics</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.property.openaiCloudCostDataInput">openaiCloudCostDataInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflows">IntegrationOpenaiUsageAndCostsAccountDataflows</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `openaiCloudCostData`<sup>Required</sup> <a name="openaiCloudCostData" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.property.openaiCloudCostData"></a>

```typescript
public readonly openaiCloudCostData: IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference</a>

---

##### `openaiUsageMetrics`<sup>Required</sup> <a name="openaiUsageMetrics" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.property.openaiUsageMetrics"></a>

```typescript
public readonly openaiUsageMetrics: IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference</a>

---

##### `openaiCloudCostDataInput`<sup>Optional</sup> <a name="openaiCloudCostDataInput" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.property.openaiCloudCostDataInput"></a>

```typescript
public readonly openaiCloudCostDataInput: IResolvable | IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | IntegrationOpenaiUsageAndCostsAccountDataflows;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflows">IntegrationOpenaiUsageAndCostsAccountDataflows</a>

---


### IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference <a name="IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.Initializer"></a>

```typescript
import { integrationOpenaiUsageAndCostsAccount } from '@cdktn/provider-datadog'

new integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.resetCustomTags">resetCustomTags</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetCustomTags` <a name="resetCustomTags" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.resetCustomTags"></a>

```typescript
public resetCustomTags(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.property.customTagsInput">customTagsInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.property.customTags">customTags</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettings">IntegrationOpenaiUsageAndCostsAccountSettings</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `customTagsInput`<sup>Optional</sup> <a name="customTagsInput" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.property.customTagsInput"></a>

```typescript
public readonly customTagsInput: string;
```

- *Type:* string

---

##### `customTags`<sup>Required</sup> <a name="customTags" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.property.customTags"></a>

```typescript
public readonly customTags: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | IntegrationOpenaiUsageAndCostsAccountSettings;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettings">IntegrationOpenaiUsageAndCostsAccountSettings</a>

---



