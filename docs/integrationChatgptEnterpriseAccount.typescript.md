# `integrationChatgptEnterpriseAccount` Submodule <a name="`integrationChatgptEnterpriseAccount` Submodule" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### IntegrationChatgptEnterpriseAccount <a name="IntegrationChatgptEnterpriseAccount" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount"></a>

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account datadog_integration_chatgpt_enterprise_account}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.Initializer"></a>

```typescript
import { integrationChatgptEnterpriseAccount } from '@cdktn/provider-datadog'

new integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount(scope: Construct, id: string, config: IntegrationChatgptEnterpriseAccountConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig">IntegrationChatgptEnterpriseAccountConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig">IntegrationChatgptEnterpriseAccountConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.putAuthentication">putAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.putDataflows">putDataflows</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.putSettings">putSettings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.resetDataflows">resetDataflows</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.addMoveTarget"></a>

```typescript
public addMoveTarget(moveTarget: string): void
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.hasResourceMove"></a>

```typescript
public hasResourceMove(): TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.importFrom"></a>

```typescript
public importFrom(id: string, provider?: TerraformProvider): void
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.importFrom.parameter.id"></a>

- *Type:* string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.moveFromId"></a>

```typescript
public moveFromId(id: string): void
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.moveTo"></a>

```typescript
public moveTo(moveTarget: string, index?: string | number): void
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.moveTo.parameter.index"></a>

- *Type:* string | number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.moveToId"></a>

```typescript
public moveToId(id: string): void
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putAuthentication` <a name="putAuthentication" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.putAuthentication"></a>

```typescript
public putAuthentication(value: IntegrationChatgptEnterpriseAccountAuthentication): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.putAuthentication.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthentication">IntegrationChatgptEnterpriseAccountAuthentication</a>

---

##### `putDataflows` <a name="putDataflows" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.putDataflows"></a>

```typescript
public putDataflows(value: IntegrationChatgptEnterpriseAccountDataflows): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.putDataflows.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflows">IntegrationChatgptEnterpriseAccountDataflows</a>

---

##### `putSettings` <a name="putSettings" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.putSettings"></a>

```typescript
public putSettings(value: IntegrationChatgptEnterpriseAccountSettings): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.putSettings.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettings">IntegrationChatgptEnterpriseAccountSettings</a>

---

##### `resetDataflows` <a name="resetDataflows" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.resetDataflows"></a>

```typescript
public resetDataflows(): void
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a IntegrationChatgptEnterpriseAccount resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.isConstruct"></a>

```typescript
import { integrationChatgptEnterpriseAccount } from '@cdktn/provider-datadog'

integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.isTerraformElement"></a>

```typescript
import { integrationChatgptEnterpriseAccount } from '@cdktn/provider-datadog'

integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.isTerraformResource"></a>

```typescript
import { integrationChatgptEnterpriseAccount } from '@cdktn/provider-datadog'

integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.isTerraformResource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.isTerraformResource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.generateConfigForImport"></a>

```typescript
import { integrationChatgptEnterpriseAccount } from '@cdktn/provider-datadog'

integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a IntegrationChatgptEnterpriseAccount resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the IntegrationChatgptEnterpriseAccount to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing IntegrationChatgptEnterpriseAccount that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account#import import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the IntegrationChatgptEnterpriseAccount to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference">IntegrationChatgptEnterpriseAccountAuthenticationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.dataflows">dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference">IntegrationChatgptEnterpriseAccountDataflowsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference">IntegrationChatgptEnterpriseAccountSettingsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.authenticationInput">authenticationInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthentication">IntegrationChatgptEnterpriseAccountAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.dataflowsInput">dataflowsInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflows">IntegrationChatgptEnterpriseAccountDataflows</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.nameInput">nameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.settingsInput">settingsInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettings">IntegrationChatgptEnterpriseAccountSettings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.name">name</a></code> | <code>string</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.authentication"></a>

```typescript
public readonly authentication: IntegrationChatgptEnterpriseAccountAuthenticationOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference">IntegrationChatgptEnterpriseAccountAuthenticationOutputReference</a>

---

##### `dataflows`<sup>Required</sup> <a name="dataflows" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.dataflows"></a>

```typescript
public readonly dataflows: IntegrationChatgptEnterpriseAccountDataflowsOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference">IntegrationChatgptEnterpriseAccountDataflowsOutputReference</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.settings"></a>

```typescript
public readonly settings: IntegrationChatgptEnterpriseAccountSettingsOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference">IntegrationChatgptEnterpriseAccountSettingsOutputReference</a>

---

##### `authenticationInput`<sup>Optional</sup> <a name="authenticationInput" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.authenticationInput"></a>

```typescript
public readonly authenticationInput: IResolvable | IntegrationChatgptEnterpriseAccountAuthentication;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthentication">IntegrationChatgptEnterpriseAccountAuthentication</a>

---

##### `dataflowsInput`<sup>Optional</sup> <a name="dataflowsInput" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.dataflowsInput"></a>

```typescript
public readonly dataflowsInput: IResolvable | IntegrationChatgptEnterpriseAccountDataflows;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflows">IntegrationChatgptEnterpriseAccountDataflows</a>

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.nameInput"></a>

```typescript
public readonly nameInput: string;
```

- *Type:* string

---

##### `settingsInput`<sup>Optional</sup> <a name="settingsInput" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.settingsInput"></a>

```typescript
public readonly settingsInput: IResolvable | IntegrationChatgptEnterpriseAccountSettings;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettings">IntegrationChatgptEnterpriseAccountSettings</a>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### IntegrationChatgptEnterpriseAccountAuthentication <a name="IntegrationChatgptEnterpriseAccountAuthentication" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthentication"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthentication.Initializer"></a>

```typescript
import { integrationChatgptEnterpriseAccount } from '@cdktn/provider-datadog'

const integrationChatgptEnterpriseAccountAuthentication: integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthentication = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthentication.property.chatGptEnterpriseIntegrationAccountBearerTokenAuth">chatGptEnterpriseIntegrationAccountBearerTokenAuth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth">IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth</a></code> | The bearer token authentication method configured on the account. |

---

##### `chatGptEnterpriseIntegrationAccountBearerTokenAuth`<sup>Optional</sup> <a name="chatGptEnterpriseIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthentication.property.chatGptEnterpriseIntegrationAccountBearerTokenAuth"></a>

```typescript
public readonly chatGptEnterpriseIntegrationAccountBearerTokenAuth: IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth">IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth</a>

The bearer token authentication method configured on the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account#chat_gpt_enterprise_integration_account_bearer_token_auth IntegrationChatgptEnterpriseAccount#chat_gpt_enterprise_integration_account_bearer_token_auth}

---

### IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth <a name="IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth.Initializer"></a>

```typescript
import { integrationChatgptEnterpriseAccount } from '@cdktn/provider-datadog'

const integrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth: integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth.property.authType">authType</a></code> | <code>string</code> | The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth.property.token">token</a></code> | <code>string</code> | ChatGPT Enterprise admin API key with the **Costs** permission set to **Read** and every other permission category set to **None**. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth.property.tokenWo">tokenWo</a></code> | <code>string</code> | ChatGPT Enterprise admin API key with the **Costs** permission set to **Read** and every other permission category set to **None**. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth.property.tokenWoVersion">tokenWoVersion</a></code> | <code>string</code> | Version trigger for token_wo rotation. String length must be at least 1. |

---

##### `authType`<sup>Optional</sup> <a name="authType" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth.property.authType"></a>

```typescript
public readonly authType: string;
```

- *Type:* string

The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account#auth_type IntegrationChatgptEnterpriseAccount#auth_type}

---

##### `token`<sup>Optional</sup> <a name="token" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth.property.token"></a>

```typescript
public readonly token: string;
```

- *Type:* string

ChatGPT Enterprise admin API key with the **Costs** permission set to **Read** and every other permission category set to **None**.

Create it in the [OpenAI Admin Console](https://admin.openai.com/credentials?tab=admin-keys) of your ChatGPT Enterprise workspace, not in the API Platform admin-key console. Exactly one of `token` or `token_wo` must be set. Prefer `token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account#token IntegrationChatgptEnterpriseAccount#token}

---

##### `tokenWo`<sup>Optional</sup> <a name="tokenWo" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth.property.tokenWo"></a>

```typescript
public readonly tokenWo: string;
```

- *Type:* string

ChatGPT Enterprise admin API key with the **Costs** permission set to **Read** and every other permission category set to **None**.

Create it in the [OpenAI Admin Console](https://admin.openai.com/credentials?tab=admin-keys) of your ChatGPT Enterprise workspace, not in the API Platform admin-key console. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account#token_wo IntegrationChatgptEnterpriseAccount#token_wo}

---

##### `tokenWoVersion`<sup>Optional</sup> <a name="tokenWoVersion" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth.property.tokenWoVersion"></a>

```typescript
public readonly tokenWoVersion: string;
```

- *Type:* string

Version trigger for token_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account#token_wo_version IntegrationChatgptEnterpriseAccount#token_wo_version}

---

### IntegrationChatgptEnterpriseAccountConfig <a name="IntegrationChatgptEnterpriseAccountConfig" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.Initializer"></a>

```typescript
import { integrationChatgptEnterpriseAccount } from '@cdktn/provider-datadog'

const integrationChatgptEnterpriseAccountConfig: integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthentication">IntegrationChatgptEnterpriseAccountAuthentication</a></code> | Authentication configured on the ChatGPT Enterprise integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.name">name</a></code> | <code>string</code> | Human-readable name of the ChatGPT Enterprise integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettings">IntegrationChatgptEnterpriseAccountSettings</a></code> | Settings configured on the ChatGPT Enterprise integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.dataflows">dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflows">IntegrationChatgptEnterpriseAccountDataflows</a></code> | Data Datadog collects from ChatGPT Enterprise, keyed by dataflow ID. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.authentication"></a>

```typescript
public readonly authentication: IntegrationChatgptEnterpriseAccountAuthentication;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthentication">IntegrationChatgptEnterpriseAccountAuthentication</a>

Authentication configured on the ChatGPT Enterprise integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account#authentication IntegrationChatgptEnterpriseAccount#authentication}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

Human-readable name of the ChatGPT Enterprise integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account#name IntegrationChatgptEnterpriseAccount#name}

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.settings"></a>

```typescript
public readonly settings: IntegrationChatgptEnterpriseAccountSettings;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettings">IntegrationChatgptEnterpriseAccountSettings</a>

Settings configured on the ChatGPT Enterprise integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account#settings IntegrationChatgptEnterpriseAccount#settings}

---

##### `dataflows`<sup>Optional</sup> <a name="dataflows" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.dataflows"></a>

```typescript
public readonly dataflows: IntegrationChatgptEnterpriseAccountDataflows;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflows">IntegrationChatgptEnterpriseAccountDataflows</a>

Data Datadog collects from ChatGPT Enterprise, keyed by dataflow ID.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account#dataflows IntegrationChatgptEnterpriseAccount#dataflows}

---

### IntegrationChatgptEnterpriseAccountDataflows <a name="IntegrationChatgptEnterpriseAccountDataflows" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflows"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflows.Initializer"></a>

```typescript
import { integrationChatgptEnterpriseAccount } from '@cdktn/provider-datadog'

const integrationChatgptEnterpriseAccountDataflows: integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflows = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflows.property.chatgptEnterpriseAgentConsole">chatgptEnterpriseAgentConsole</a></code> | <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole</a></code> | Activity, token consumption, credits, and estimated usage costs across ChatGPT Chat, ChatGPT Work, and Codex, shown in Agent Console with breakdowns by product, model, and user where OpenAI provides them. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflows.property.chatgptEnterpriseCloudCostData">chatgptEnterpriseCloudCostData</a></code> | <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData</a></code> | ChatGPT Enterprise costs from the OpenAI Costs API, which you can analyze in [Cloud Cost Management](https://docs.datadoghq.com/cloud_cost_management/). These costs are excluded from Cloud Cost Management spend-monitored billing. Reported costs are estimates, not final invoice amounts. |

---

##### `chatgptEnterpriseAgentConsole`<sup>Optional</sup> <a name="chatgptEnterpriseAgentConsole" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflows.property.chatgptEnterpriseAgentConsole"></a>

```typescript
public readonly chatgptEnterpriseAgentConsole: IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole</a>

Activity, token consumption, credits, and estimated usage costs across ChatGPT Chat, ChatGPT Work, and Codex, shown in Agent Console with breakdowns by product, model, and user where OpenAI provides them.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account#chatgpt_enterprise_agent_console IntegrationChatgptEnterpriseAccount#chatgpt_enterprise_agent_console}

---

##### `chatgptEnterpriseCloudCostData`<sup>Optional</sup> <a name="chatgptEnterpriseCloudCostData" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflows.property.chatgptEnterpriseCloudCostData"></a>

```typescript
public readonly chatgptEnterpriseCloudCostData: IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData</a>

ChatGPT Enterprise costs from the OpenAI Costs API, which you can analyze in [Cloud Cost Management](https://docs.datadoghq.com/cloud_cost_management/). These costs are excluded from Cloud Cost Management spend-monitored billing. Reported costs are estimates, not final invoice amounts.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account#chatgpt_enterprise_cloud_cost_data IntegrationChatgptEnterpriseAccount#chatgpt_enterprise_cloud_cost_data}

---

### IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole <a name="IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole.Initializer"></a>

```typescript
import { integrationChatgptEnterpriseAccount } from '@cdktn/provider-datadog'

const integrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole: integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole.property.enabled">enabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole.property.enabled"></a>

```typescript
public readonly enabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account#enabled IntegrationChatgptEnterpriseAccount#enabled}

---

### IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatus <a name="IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatus" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatus.Initializer"></a>

```typescript
import { integrationChatgptEnterpriseAccount } from '@cdktn/provider-datadog'

const integrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatus: integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatus = { ... }
```


### IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData <a name="IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData.Initializer"></a>

```typescript
import { integrationChatgptEnterpriseAccount } from '@cdktn/provider-datadog'

const integrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData: integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData.property.enabled">enabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData.property.enabled"></a>

```typescript
public readonly enabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account#enabled IntegrationChatgptEnterpriseAccount#enabled}

---

### IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatus <a name="IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatus" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatus.Initializer"></a>

```typescript
import { integrationChatgptEnterpriseAccount } from '@cdktn/provider-datadog'

const integrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatus: integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatus = { ... }
```


### IntegrationChatgptEnterpriseAccountSettings <a name="IntegrationChatgptEnterpriseAccountSettings" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettings"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettings.Initializer"></a>

```typescript
import { integrationChatgptEnterpriseAccount } from '@cdktn/provider-datadog'

const integrationChatgptEnterpriseAccountSettings: integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettings = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettings.property.openaiOrgId">openaiOrgId</a></code> | <code>string</code> | OpenAI API Platform organization ID (`org-...`) that the Costs API uses for your Enterprise usage. This is not the ChatGPT workspace UUID or your Datadog organization ID. A value that does not match `^org-[A-Za-z0-9]+$` is rejected with a `422` response. |

---

##### `openaiOrgId`<sup>Required</sup> <a name="openaiOrgId" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettings.property.openaiOrgId"></a>

```typescript
public readonly openaiOrgId: string;
```

- *Type:* string

OpenAI API Platform organization ID (`org-...`) that the Costs API uses for your Enterprise usage. This is not the ChatGPT workspace UUID or your Datadog organization ID. A value that does not match `^org-[A-Za-z0-9]+$` is rejected with a `422` response.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account#openai_org_id IntegrationChatgptEnterpriseAccount#openai_org_id}

---

## Classes <a name="Classes" id="Classes"></a>

### IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference <a name="IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.Initializer"></a>

```typescript
import { integrationChatgptEnterpriseAccount } from '@cdktn/provider-datadog'

new integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.resetAuthType">resetAuthType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.resetToken">resetToken</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo">resetTokenWo</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion">resetTokenWoVersion</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetAuthType` <a name="resetAuthType" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.resetAuthType"></a>

```typescript
public resetAuthType(): void
```

##### `resetToken` <a name="resetToken" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.resetToken"></a>

```typescript
public resetToken(): void
```

##### `resetTokenWo` <a name="resetTokenWo" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo"></a>

```typescript
public resetTokenWo(): void
```

##### `resetTokenWoVersion` <a name="resetTokenWoVersion" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion"></a>

```typescript
public resetTokenWoVersion(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput">authTypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput">tokenInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput">tokenWoInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput">tokenWoVersionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.authType">authType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.token">token</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo">tokenWo</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion">tokenWoVersion</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth">IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `authTypeInput`<sup>Optional</sup> <a name="authTypeInput" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput"></a>

```typescript
public readonly authTypeInput: string;
```

- *Type:* string

---

##### `tokenInput`<sup>Optional</sup> <a name="tokenInput" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput"></a>

```typescript
public readonly tokenInput: string;
```

- *Type:* string

---

##### `tokenWoInput`<sup>Optional</sup> <a name="tokenWoInput" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput"></a>

```typescript
public readonly tokenWoInput: string;
```

- *Type:* string

---

##### `tokenWoVersionInput`<sup>Optional</sup> <a name="tokenWoVersionInput" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput"></a>

```typescript
public readonly tokenWoVersionInput: string;
```

- *Type:* string

---

##### `authType`<sup>Required</sup> <a name="authType" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.authType"></a>

```typescript
public readonly authType: string;
```

- *Type:* string

---

##### `token`<sup>Required</sup> <a name="token" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.token"></a>

```typescript
public readonly token: string;
```

- *Type:* string

---

##### ~~`tokenWo`~~<sup>Required</sup> <a name="tokenWo" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo"></a>

- *Deprecated:* Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.

```typescript
public readonly tokenWo: string;
```

- *Type:* string

---

##### `tokenWoVersion`<sup>Required</sup> <a name="tokenWoVersion" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion"></a>

```typescript
public readonly tokenWoVersion: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth">IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth</a>

---


### IntegrationChatgptEnterpriseAccountAuthenticationOutputReference <a name="IntegrationChatgptEnterpriseAccountAuthenticationOutputReference" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.Initializer"></a>

```typescript
import { integrationChatgptEnterpriseAccount } from '@cdktn/provider-datadog'

new integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.putChatGptEnterpriseIntegrationAccountBearerTokenAuth">putChatGptEnterpriseIntegrationAccountBearerTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.resetChatGptEnterpriseIntegrationAccountBearerTokenAuth">resetChatGptEnterpriseIntegrationAccountBearerTokenAuth</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putChatGptEnterpriseIntegrationAccountBearerTokenAuth` <a name="putChatGptEnterpriseIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.putChatGptEnterpriseIntegrationAccountBearerTokenAuth"></a>

```typescript
public putChatGptEnterpriseIntegrationAccountBearerTokenAuth(value: IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.putChatGptEnterpriseIntegrationAccountBearerTokenAuth.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth">IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth</a>

---

##### `resetChatGptEnterpriseIntegrationAccountBearerTokenAuth` <a name="resetChatGptEnterpriseIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.resetChatGptEnterpriseIntegrationAccountBearerTokenAuth"></a>

```typescript
public resetChatGptEnterpriseIntegrationAccountBearerTokenAuth(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.property.chatGptEnterpriseIntegrationAccountBearerTokenAuth">chatGptEnterpriseIntegrationAccountBearerTokenAuth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference">IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.property.chatGptEnterpriseIntegrationAccountBearerTokenAuthInput">chatGptEnterpriseIntegrationAccountBearerTokenAuthInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth">IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthentication">IntegrationChatgptEnterpriseAccountAuthentication</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `chatGptEnterpriseIntegrationAccountBearerTokenAuth`<sup>Required</sup> <a name="chatGptEnterpriseIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.property.chatGptEnterpriseIntegrationAccountBearerTokenAuth"></a>

```typescript
public readonly chatGptEnterpriseIntegrationAccountBearerTokenAuth: IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference">IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference</a>

---

##### `chatGptEnterpriseIntegrationAccountBearerTokenAuthInput`<sup>Optional</sup> <a name="chatGptEnterpriseIntegrationAccountBearerTokenAuthInput" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.property.chatGptEnterpriseIntegrationAccountBearerTokenAuthInput"></a>

```typescript
public readonly chatGptEnterpriseIntegrationAccountBearerTokenAuthInput: IResolvable | IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth">IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | IntegrationChatgptEnterpriseAccountAuthentication;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthentication">IntegrationChatgptEnterpriseAccountAuthentication</a>

---


### IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference <a name="IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.Initializer"></a>

```typescript
import { integrationChatgptEnterpriseAccount } from '@cdktn/provider-datadog'

new integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.property.status">status</a></code> | <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.property.enabledInput">enabledInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.property.enabled">enabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.property.status"></a>

```typescript
public readonly status: IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference</a>

---

##### `enabledInput`<sup>Optional</sup> <a name="enabledInput" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.property.enabledInput"></a>

```typescript
public readonly enabledInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.property.enabled"></a>

```typescript
public readonly enabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole</a>

---


### IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference <a name="IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.Initializer"></a>

```typescript
import { integrationChatgptEnterpriseAccount } from '@cdktn/provider-datadog'

new integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.property.health">health</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.property.message">message</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.property.updatedAt">updatedAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatus">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatus</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `health`<sup>Required</sup> <a name="health" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.property.health"></a>

```typescript
public readonly health: string;
```

- *Type:* string

---

##### `message`<sup>Required</sup> <a name="message" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.property.message"></a>

```typescript
public readonly message: string;
```

- *Type:* string

---

##### `updatedAt`<sup>Required</sup> <a name="updatedAt" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.property.updatedAt"></a>

```typescript
public readonly updatedAt: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatus;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatus">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatus</a>

---


### IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference <a name="IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.Initializer"></a>

```typescript
import { integrationChatgptEnterpriseAccount } from '@cdktn/provider-datadog'

new integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.resetEnabled">resetEnabled</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetEnabled` <a name="resetEnabled" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.resetEnabled"></a>

```typescript
public resetEnabled(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.property.status">status</a></code> | <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.property.enabledInput">enabledInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.property.enabled">enabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.property.status"></a>

```typescript
public readonly status: IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference</a>

---

##### `enabledInput`<sup>Optional</sup> <a name="enabledInput" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.property.enabledInput"></a>

```typescript
public readonly enabledInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.property.enabled"></a>

```typescript
public readonly enabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData</a>

---


### IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference <a name="IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.Initializer"></a>

```typescript
import { integrationChatgptEnterpriseAccount } from '@cdktn/provider-datadog'

new integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.property.health">health</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.property.message">message</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.property.updatedAt">updatedAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatus">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatus</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `health`<sup>Required</sup> <a name="health" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.property.health"></a>

```typescript
public readonly health: string;
```

- *Type:* string

---

##### `message`<sup>Required</sup> <a name="message" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.property.message"></a>

```typescript
public readonly message: string;
```

- *Type:* string

---

##### `updatedAt`<sup>Required</sup> <a name="updatedAt" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.property.updatedAt"></a>

```typescript
public readonly updatedAt: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatus;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatus">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatus</a>

---


### IntegrationChatgptEnterpriseAccountDataflowsOutputReference <a name="IntegrationChatgptEnterpriseAccountDataflowsOutputReference" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.Initializer"></a>

```typescript
import { integrationChatgptEnterpriseAccount } from '@cdktn/provider-datadog'

new integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.putChatgptEnterpriseAgentConsole">putChatgptEnterpriseAgentConsole</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.putChatgptEnterpriseCloudCostData">putChatgptEnterpriseCloudCostData</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.resetChatgptEnterpriseAgentConsole">resetChatgptEnterpriseAgentConsole</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.resetChatgptEnterpriseCloudCostData">resetChatgptEnterpriseCloudCostData</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putChatgptEnterpriseAgentConsole` <a name="putChatgptEnterpriseAgentConsole" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.putChatgptEnterpriseAgentConsole"></a>

```typescript
public putChatgptEnterpriseAgentConsole(value: IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.putChatgptEnterpriseAgentConsole.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole</a>

---

##### `putChatgptEnterpriseCloudCostData` <a name="putChatgptEnterpriseCloudCostData" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.putChatgptEnterpriseCloudCostData"></a>

```typescript
public putChatgptEnterpriseCloudCostData(value: IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.putChatgptEnterpriseCloudCostData.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData</a>

---

##### `resetChatgptEnterpriseAgentConsole` <a name="resetChatgptEnterpriseAgentConsole" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.resetChatgptEnterpriseAgentConsole"></a>

```typescript
public resetChatgptEnterpriseAgentConsole(): void
```

##### `resetChatgptEnterpriseCloudCostData` <a name="resetChatgptEnterpriseCloudCostData" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.resetChatgptEnterpriseCloudCostData"></a>

```typescript
public resetChatgptEnterpriseCloudCostData(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.property.chatgptEnterpriseAgentConsole">chatgptEnterpriseAgentConsole</a></code> | <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.property.chatgptEnterpriseCloudCostData">chatgptEnterpriseCloudCostData</a></code> | <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.property.chatgptEnterpriseAgentConsoleInput">chatgptEnterpriseAgentConsoleInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.property.chatgptEnterpriseCloudCostDataInput">chatgptEnterpriseCloudCostDataInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflows">IntegrationChatgptEnterpriseAccountDataflows</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `chatgptEnterpriseAgentConsole`<sup>Required</sup> <a name="chatgptEnterpriseAgentConsole" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.property.chatgptEnterpriseAgentConsole"></a>

```typescript
public readonly chatgptEnterpriseAgentConsole: IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference</a>

---

##### `chatgptEnterpriseCloudCostData`<sup>Required</sup> <a name="chatgptEnterpriseCloudCostData" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.property.chatgptEnterpriseCloudCostData"></a>

```typescript
public readonly chatgptEnterpriseCloudCostData: IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference</a>

---

##### `chatgptEnterpriseAgentConsoleInput`<sup>Optional</sup> <a name="chatgptEnterpriseAgentConsoleInput" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.property.chatgptEnterpriseAgentConsoleInput"></a>

```typescript
public readonly chatgptEnterpriseAgentConsoleInput: IResolvable | IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole</a>

---

##### `chatgptEnterpriseCloudCostDataInput`<sup>Optional</sup> <a name="chatgptEnterpriseCloudCostDataInput" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.property.chatgptEnterpriseCloudCostDataInput"></a>

```typescript
public readonly chatgptEnterpriseCloudCostDataInput: IResolvable | IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | IntegrationChatgptEnterpriseAccountDataflows;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflows">IntegrationChatgptEnterpriseAccountDataflows</a>

---


### IntegrationChatgptEnterpriseAccountSettingsOutputReference <a name="IntegrationChatgptEnterpriseAccountSettingsOutputReference" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.Initializer"></a>

```typescript
import { integrationChatgptEnterpriseAccount } from '@cdktn/provider-datadog'

new integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.property.openaiOrgIdInput">openaiOrgIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.property.openaiOrgId">openaiOrgId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettings">IntegrationChatgptEnterpriseAccountSettings</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `openaiOrgIdInput`<sup>Optional</sup> <a name="openaiOrgIdInput" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.property.openaiOrgIdInput"></a>

```typescript
public readonly openaiOrgIdInput: string;
```

- *Type:* string

---

##### `openaiOrgId`<sup>Required</sup> <a name="openaiOrgId" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.property.openaiOrgId"></a>

```typescript
public readonly openaiOrgId: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | IntegrationChatgptEnterpriseAccountSettings;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettings">IntegrationChatgptEnterpriseAccountSettings</a>

---



