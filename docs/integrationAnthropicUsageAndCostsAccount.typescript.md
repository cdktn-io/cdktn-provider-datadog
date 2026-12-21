# `integrationAnthropicUsageAndCostsAccount` Submodule <a name="`integrationAnthropicUsageAndCostsAccount` Submodule" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### IntegrationAnthropicUsageAndCostsAccount <a name="IntegrationAnthropicUsageAndCostsAccount" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount"></a>

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account datadog_integration_anthropic_usage_and_costs_account}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.Initializer"></a>

```typescript
import { integrationAnthropicUsageAndCostsAccount } from '@cdktn/provider-datadog'

new integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount(scope: Construct, id: string, config: IntegrationAnthropicUsageAndCostsAccountConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig">IntegrationAnthropicUsageAndCostsAccountConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig">IntegrationAnthropicUsageAndCostsAccountConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.putAuthentication">putAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.putDataflows">putDataflows</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.resetDataflows">resetDataflows</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.addMoveTarget"></a>

```typescript
public addMoveTarget(moveTarget: string): void
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.hasResourceMove"></a>

```typescript
public hasResourceMove(): TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.importFrom"></a>

```typescript
public importFrom(id: string, provider?: TerraformProvider): void
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.importFrom.parameter.id"></a>

- *Type:* string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.moveFromId"></a>

```typescript
public moveFromId(id: string): void
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.moveTo"></a>

```typescript
public moveTo(moveTarget: string, index?: string | number): void
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.moveTo.parameter.index"></a>

- *Type:* string | number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.moveToId"></a>

```typescript
public moveToId(id: string): void
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putAuthentication` <a name="putAuthentication" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.putAuthentication"></a>

```typescript
public putAuthentication(value: IntegrationAnthropicUsageAndCostsAccountAuthentication): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.putAuthentication.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthentication">IntegrationAnthropicUsageAndCostsAccountAuthentication</a>

---

##### `putDataflows` <a name="putDataflows" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.putDataflows"></a>

```typescript
public putDataflows(value: IntegrationAnthropicUsageAndCostsAccountDataflows): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.putDataflows.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflows">IntegrationAnthropicUsageAndCostsAccountDataflows</a>

---

##### `resetDataflows` <a name="resetDataflows" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.resetDataflows"></a>

```typescript
public resetDataflows(): void
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a IntegrationAnthropicUsageAndCostsAccount resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.isConstruct"></a>

```typescript
import { integrationAnthropicUsageAndCostsAccount } from '@cdktn/provider-datadog'

integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.isTerraformElement"></a>

```typescript
import { integrationAnthropicUsageAndCostsAccount } from '@cdktn/provider-datadog'

integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.isTerraformResource"></a>

```typescript
import { integrationAnthropicUsageAndCostsAccount } from '@cdktn/provider-datadog'

integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.isTerraformResource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.isTerraformResource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.generateConfigForImport"></a>

```typescript
import { integrationAnthropicUsageAndCostsAccount } from '@cdktn/provider-datadog'

integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a IntegrationAnthropicUsageAndCostsAccount resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the IntegrationAnthropicUsageAndCostsAccount to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing IntegrationAnthropicUsageAndCostsAccount that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#import import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the IntegrationAnthropicUsageAndCostsAccount to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference">IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.dataflows">dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference">IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.authenticationInput">authenticationInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthentication">IntegrationAnthropicUsageAndCostsAccountAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.dataflowsInput">dataflowsInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflows">IntegrationAnthropicUsageAndCostsAccountDataflows</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.nameInput">nameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.name">name</a></code> | <code>string</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.authentication"></a>

```typescript
public readonly authentication: IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference">IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference</a>

---

##### `dataflows`<sup>Required</sup> <a name="dataflows" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.dataflows"></a>

```typescript
public readonly dataflows: IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference">IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

##### `authenticationInput`<sup>Optional</sup> <a name="authenticationInput" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.authenticationInput"></a>

```typescript
public readonly authenticationInput: IResolvable | IntegrationAnthropicUsageAndCostsAccountAuthentication;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthentication">IntegrationAnthropicUsageAndCostsAccountAuthentication</a>

---

##### `dataflowsInput`<sup>Optional</sup> <a name="dataflowsInput" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.dataflowsInput"></a>

```typescript
public readonly dataflowsInput: IResolvable | IntegrationAnthropicUsageAndCostsAccountDataflows;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflows">IntegrationAnthropicUsageAndCostsAccountDataflows</a>

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.nameInput"></a>

```typescript
public readonly nameInput: string;
```

- *Type:* string

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### IntegrationAnthropicUsageAndCostsAccountAuthentication <a name="IntegrationAnthropicUsageAndCostsAccountAuthentication" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthentication"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthentication.Initializer"></a>

```typescript
import { integrationAnthropicUsageAndCostsAccount } from '@cdktn/provider-datadog'

const integrationAnthropicUsageAndCostsAccountAuthentication: integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthentication = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthentication.property.anthropicUsageAndCostsIntegrationAccountBearerTokenAuth">anthropicUsageAndCostsIntegrationAccountBearerTokenAuth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth">IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth</a></code> | The bearer token authentication method configured on the account. |

---

##### `anthropicUsageAndCostsIntegrationAccountBearerTokenAuth`<sup>Optional</sup> <a name="anthropicUsageAndCostsIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthentication.property.anthropicUsageAndCostsIntegrationAccountBearerTokenAuth"></a>

```typescript
public readonly anthropicUsageAndCostsIntegrationAccountBearerTokenAuth: IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth">IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth</a>

The bearer token authentication method configured on the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#anthropic_usage_and_costs_integration_account_bearer_token_auth IntegrationAnthropicUsageAndCostsAccount#anthropic_usage_and_costs_integration_account_bearer_token_auth}

---

### IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth <a name="IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth.Initializer"></a>

```typescript
import { integrationAnthropicUsageAndCostsAccount } from '@cdktn/provider-datadog'

const integrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth: integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth.property.authType">authType</a></code> | <code>string</code> | The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth.property.token">token</a></code> | <code>string</code> | Anthropic Admin API key with permission to read usage and cost data, or an Analytics API key with the `read:analytics` scope. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth.property.tokenWo">tokenWo</a></code> | <code>string</code> | Anthropic Admin API key with permission to read usage and cost data, or an Analytics API key with the `read:analytics` scope. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth.property.tokenWoVersion">tokenWoVersion</a></code> | <code>string</code> | Version trigger for token_wo rotation. String length must be at least 1. |

---

##### `authType`<sup>Optional</sup> <a name="authType" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth.property.authType"></a>

```typescript
public readonly authType: string;
```

- *Type:* string

The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#auth_type IntegrationAnthropicUsageAndCostsAccount#auth_type}

---

##### `token`<sup>Optional</sup> <a name="token" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth.property.token"></a>

```typescript
public readonly token: string;
```

- *Type:* string

Anthropic Admin API key with permission to read usage and cost data, or an Analytics API key with the `read:analytics` scope.

Generate an Admin API key in the Anthropic Console under **Settings > Admin Keys**. Exactly one of `token` or `token_wo` must be set. Prefer `token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#token IntegrationAnthropicUsageAndCostsAccount#token}

---

##### `tokenWo`<sup>Optional</sup> <a name="tokenWo" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth.property.tokenWo"></a>

```typescript
public readonly tokenWo: string;
```

- *Type:* string

Anthropic Admin API key with permission to read usage and cost data, or an Analytics API key with the `read:analytics` scope.

Generate an Admin API key in the Anthropic Console under **Settings > Admin Keys**. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#token_wo IntegrationAnthropicUsageAndCostsAccount#token_wo}

---

##### `tokenWoVersion`<sup>Optional</sup> <a name="tokenWoVersion" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth.property.tokenWoVersion"></a>

```typescript
public readonly tokenWoVersion: string;
```

- *Type:* string

Version trigger for token_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#token_wo_version IntegrationAnthropicUsageAndCostsAccount#token_wo_version}

---

### IntegrationAnthropicUsageAndCostsAccountConfig <a name="IntegrationAnthropicUsageAndCostsAccountConfig" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.Initializer"></a>

```typescript
import { integrationAnthropicUsageAndCostsAccount } from '@cdktn/provider-datadog'

const integrationAnthropicUsageAndCostsAccountConfig: integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthentication">IntegrationAnthropicUsageAndCostsAccountAuthentication</a></code> | Authentication configured on the Anthropic Usage and Costs integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.name">name</a></code> | <code>string</code> | Human-readable name of the Anthropic Usage and Costs integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.dataflows">dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflows">IntegrationAnthropicUsageAndCostsAccountDataflows</a></code> | Data Datadog collects from Anthropic Usage and Costs, keyed by dataflow ID. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.authentication"></a>

```typescript
public readonly authentication: IntegrationAnthropicUsageAndCostsAccountAuthentication;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthentication">IntegrationAnthropicUsageAndCostsAccountAuthentication</a>

Authentication configured on the Anthropic Usage and Costs integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#authentication IntegrationAnthropicUsageAndCostsAccount#authentication}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

Human-readable name of the Anthropic Usage and Costs integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#name IntegrationAnthropicUsageAndCostsAccount#name}

---

##### `dataflows`<sup>Optional</sup> <a name="dataflows" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.dataflows"></a>

```typescript
public readonly dataflows: IntegrationAnthropicUsageAndCostsAccountDataflows;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflows">IntegrationAnthropicUsageAndCostsAccountDataflows</a>

Data Datadog collects from Anthropic Usage and Costs, keyed by dataflow ID.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#dataflows IntegrationAnthropicUsageAndCostsAccount#dataflows}

---

### IntegrationAnthropicUsageAndCostsAccountDataflows <a name="IntegrationAnthropicUsageAndCostsAccountDataflows" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflows"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflows.Initializer"></a>

```typescript
import { integrationAnthropicUsageAndCostsAccount } from '@cdktn/provider-datadog'

const integrationAnthropicUsageAndCostsAccountDataflows: integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflows = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflows.property.anthropicCloudCostMetrics">anthropicCloudCostMetrics</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics</a></code> | Anthropic costs by model, workspace, and service tier, in [Cloud Cost Management](https://docs.datadoghq.com/cloud_cost_management/). Requires Cloud Cost Management on your Datadog organization. Without it, this dataflow collects no data. |

---

##### `anthropicCloudCostMetrics`<sup>Optional</sup> <a name="anthropicCloudCostMetrics" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflows.property.anthropicCloudCostMetrics"></a>

```typescript
public readonly anthropicCloudCostMetrics: IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics</a>

Anthropic costs by model, workspace, and service tier, in [Cloud Cost Management](https://docs.datadoghq.com/cloud_cost_management/). Requires Cloud Cost Management on your Datadog organization. Without it, this dataflow collects no data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#anthropic_cloud_cost_metrics IntegrationAnthropicUsageAndCostsAccount#anthropic_cloud_cost_metrics}

---

### IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics <a name="IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics.Initializer"></a>

```typescript
import { integrationAnthropicUsageAndCostsAccount } from '@cdktn/provider-datadog'

const integrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics: integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics.property.enabled">enabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics.property.enabled"></a>

```typescript
public readonly enabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#enabled IntegrationAnthropicUsageAndCostsAccount#enabled}

---

### IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatus <a name="IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatus" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatus.Initializer"></a>

```typescript
import { integrationAnthropicUsageAndCostsAccount } from '@cdktn/provider-datadog'

const integrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatus: integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatus = { ... }
```


### IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetrics <a name="IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetrics" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetrics"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetrics.Initializer"></a>

```typescript
import { integrationAnthropicUsageAndCostsAccount } from '@cdktn/provider-datadog'

const integrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetrics: integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetrics = { ... }
```


### IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatus <a name="IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatus" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatus.Initializer"></a>

```typescript
import { integrationAnthropicUsageAndCostsAccount } from '@cdktn/provider-datadog'

const integrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatus: integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatus = { ... }
```


### IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetrics <a name="IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetrics" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetrics"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetrics.Initializer"></a>

```typescript
import { integrationAnthropicUsageAndCostsAccount } from '@cdktn/provider-datadog'

const integrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetrics: integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetrics = { ... }
```


### IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatus <a name="IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatus" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatus.Initializer"></a>

```typescript
import { integrationAnthropicUsageAndCostsAccount } from '@cdktn/provider-datadog'

const integrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatus: integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatus = { ... }
```


## Classes <a name="Classes" id="Classes"></a>

### IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference <a name="IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.Initializer"></a>

```typescript
import { integrationAnthropicUsageAndCostsAccount } from '@cdktn/provider-datadog'

new integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetAuthType">resetAuthType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetToken">resetToken</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo">resetTokenWo</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion">resetTokenWoVersion</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetAuthType` <a name="resetAuthType" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetAuthType"></a>

```typescript
public resetAuthType(): void
```

##### `resetToken` <a name="resetToken" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetToken"></a>

```typescript
public resetToken(): void
```

##### `resetTokenWo` <a name="resetTokenWo" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo"></a>

```typescript
public resetTokenWo(): void
```

##### `resetTokenWoVersion` <a name="resetTokenWoVersion" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion"></a>

```typescript
public resetTokenWoVersion(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput">authTypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput">tokenInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput">tokenWoInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput">tokenWoVersionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.authType">authType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.token">token</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo">tokenWo</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion">tokenWoVersion</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth">IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `authTypeInput`<sup>Optional</sup> <a name="authTypeInput" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput"></a>

```typescript
public readonly authTypeInput: string;
```

- *Type:* string

---

##### `tokenInput`<sup>Optional</sup> <a name="tokenInput" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput"></a>

```typescript
public readonly tokenInput: string;
```

- *Type:* string

---

##### `tokenWoInput`<sup>Optional</sup> <a name="tokenWoInput" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput"></a>

```typescript
public readonly tokenWoInput: string;
```

- *Type:* string

---

##### `tokenWoVersionInput`<sup>Optional</sup> <a name="tokenWoVersionInput" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput"></a>

```typescript
public readonly tokenWoVersionInput: string;
```

- *Type:* string

---

##### `authType`<sup>Required</sup> <a name="authType" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.authType"></a>

```typescript
public readonly authType: string;
```

- *Type:* string

---

##### `token`<sup>Required</sup> <a name="token" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.token"></a>

```typescript
public readonly token: string;
```

- *Type:* string

---

##### ~~`tokenWo`~~<sup>Required</sup> <a name="tokenWo" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo"></a>

- *Deprecated:* Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.

```typescript
public readonly tokenWo: string;
```

- *Type:* string

---

##### `tokenWoVersion`<sup>Required</sup> <a name="tokenWoVersion" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion"></a>

```typescript
public readonly tokenWoVersion: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth">IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth</a>

---


### IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference <a name="IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.Initializer"></a>

```typescript
import { integrationAnthropicUsageAndCostsAccount } from '@cdktn/provider-datadog'

new integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.putAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth">putAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.resetAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth">resetAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth` <a name="putAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.putAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth"></a>

```typescript
public putAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth(value: IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.putAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth">IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth</a>

---

##### `resetAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth` <a name="resetAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.resetAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth"></a>

```typescript
public resetAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.property.anthropicUsageAndCostsIntegrationAccountBearerTokenAuth">anthropicUsageAndCostsIntegrationAccountBearerTokenAuth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference">IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.property.anthropicUsageAndCostsIntegrationAccountBearerTokenAuthInput">anthropicUsageAndCostsIntegrationAccountBearerTokenAuthInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth">IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthentication">IntegrationAnthropicUsageAndCostsAccountAuthentication</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `anthropicUsageAndCostsIntegrationAccountBearerTokenAuth`<sup>Required</sup> <a name="anthropicUsageAndCostsIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.property.anthropicUsageAndCostsIntegrationAccountBearerTokenAuth"></a>

```typescript
public readonly anthropicUsageAndCostsIntegrationAccountBearerTokenAuth: IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference">IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference</a>

---

##### `anthropicUsageAndCostsIntegrationAccountBearerTokenAuthInput`<sup>Optional</sup> <a name="anthropicUsageAndCostsIntegrationAccountBearerTokenAuthInput" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.property.anthropicUsageAndCostsIntegrationAccountBearerTokenAuthInput"></a>

```typescript
public readonly anthropicUsageAndCostsIntegrationAccountBearerTokenAuthInput: IResolvable | IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth">IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | IntegrationAnthropicUsageAndCostsAccountAuthentication;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthentication">IntegrationAnthropicUsageAndCostsAccountAuthentication</a>

---


### IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference <a name="IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.Initializer"></a>

```typescript
import { integrationAnthropicUsageAndCostsAccount } from '@cdktn/provider-datadog'

new integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.resetEnabled">resetEnabled</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetEnabled` <a name="resetEnabled" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.resetEnabled"></a>

```typescript
public resetEnabled(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.property.status">status</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.property.enabledInput">enabledInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.property.enabled">enabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.property.status"></a>

```typescript
public readonly status: IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference</a>

---

##### `enabledInput`<sup>Optional</sup> <a name="enabledInput" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.property.enabledInput"></a>

```typescript
public readonly enabledInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.property.enabled"></a>

```typescript
public readonly enabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics</a>

---


### IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference <a name="IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.Initializer"></a>

```typescript
import { integrationAnthropicUsageAndCostsAccount } from '@cdktn/provider-datadog'

new integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.property.health">health</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.property.message">message</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.property.updatedAt">updatedAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatus">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatus</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `health`<sup>Required</sup> <a name="health" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.property.health"></a>

```typescript
public readonly health: string;
```

- *Type:* string

---

##### `message`<sup>Required</sup> <a name="message" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.property.message"></a>

```typescript
public readonly message: string;
```

- *Type:* string

---

##### `updatedAt`<sup>Required</sup> <a name="updatedAt" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.property.updatedAt"></a>

```typescript
public readonly updatedAt: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatus;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatus">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatus</a>

---


### IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference <a name="IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.Initializer"></a>

```typescript
import { integrationAnthropicUsageAndCostsAccount } from '@cdktn/provider-datadog'

new integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.property.enabled">enabled</a></code> | <code>cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.property.status">status</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetrics">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetrics</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.property.enabled"></a>

```typescript
public readonly enabled: IResolvable;
```

- *Type:* cdktn.IResolvable

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.property.status"></a>

```typescript
public readonly status: IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetrics;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetrics">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetrics</a>

---


### IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference <a name="IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.Initializer"></a>

```typescript
import { integrationAnthropicUsageAndCostsAccount } from '@cdktn/provider-datadog'

new integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.property.health">health</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.property.message">message</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.property.updatedAt">updatedAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatus">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatus</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `health`<sup>Required</sup> <a name="health" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.property.health"></a>

```typescript
public readonly health: string;
```

- *Type:* string

---

##### `message`<sup>Required</sup> <a name="message" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.property.message"></a>

```typescript
public readonly message: string;
```

- *Type:* string

---

##### `updatedAt`<sup>Required</sup> <a name="updatedAt" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.property.updatedAt"></a>

```typescript
public readonly updatedAt: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatus;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatus">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatus</a>

---


### IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference <a name="IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.Initializer"></a>

```typescript
import { integrationAnthropicUsageAndCostsAccount } from '@cdktn/provider-datadog'

new integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.property.enabled">enabled</a></code> | <code>cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.property.status">status</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference">IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetrics">IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetrics</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.property.enabled"></a>

```typescript
public readonly enabled: IResolvable;
```

- *Type:* cdktn.IResolvable

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.property.status"></a>

```typescript
public readonly status: IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference">IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetrics;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetrics">IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetrics</a>

---


### IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference <a name="IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.Initializer"></a>

```typescript
import { integrationAnthropicUsageAndCostsAccount } from '@cdktn/provider-datadog'

new integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.property.health">health</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.property.message">message</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.property.updatedAt">updatedAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatus">IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatus</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `health`<sup>Required</sup> <a name="health" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.property.health"></a>

```typescript
public readonly health: string;
```

- *Type:* string

---

##### `message`<sup>Required</sup> <a name="message" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.property.message"></a>

```typescript
public readonly message: string;
```

- *Type:* string

---

##### `updatedAt`<sup>Required</sup> <a name="updatedAt" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.property.updatedAt"></a>

```typescript
public readonly updatedAt: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatus;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatus">IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatus</a>

---


### IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference <a name="IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.Initializer"></a>

```typescript
import { integrationAnthropicUsageAndCostsAccount } from '@cdktn/provider-datadog'

new integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.putAnthropicCloudCostMetrics">putAnthropicCloudCostMetrics</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.resetAnthropicCloudCostMetrics">resetAnthropicCloudCostMetrics</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putAnthropicCloudCostMetrics` <a name="putAnthropicCloudCostMetrics" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.putAnthropicCloudCostMetrics"></a>

```typescript
public putAnthropicCloudCostMetrics(value: IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.putAnthropicCloudCostMetrics.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics</a>

---

##### `resetAnthropicCloudCostMetrics` <a name="resetAnthropicCloudCostMetrics" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.resetAnthropicCloudCostMetrics"></a>

```typescript
public resetAnthropicCloudCostMetrics(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.property.anthropicCloudCostMetrics">anthropicCloudCostMetrics</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.property.anthropicUsageMetrics">anthropicUsageMetrics</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.property.claudeDailyUsageDoraMetrics">claudeDailyUsageDoraMetrics</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference">IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.property.anthropicCloudCostMetricsInput">anthropicCloudCostMetricsInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflows">IntegrationAnthropicUsageAndCostsAccountDataflows</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `anthropicCloudCostMetrics`<sup>Required</sup> <a name="anthropicCloudCostMetrics" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.property.anthropicCloudCostMetrics"></a>

```typescript
public readonly anthropicCloudCostMetrics: IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference</a>

---

##### `anthropicUsageMetrics`<sup>Required</sup> <a name="anthropicUsageMetrics" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.property.anthropicUsageMetrics"></a>

```typescript
public readonly anthropicUsageMetrics: IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference</a>

---

##### `claudeDailyUsageDoraMetrics`<sup>Required</sup> <a name="claudeDailyUsageDoraMetrics" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.property.claudeDailyUsageDoraMetrics"></a>

```typescript
public readonly claudeDailyUsageDoraMetrics: IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference">IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference</a>

---

##### `anthropicCloudCostMetricsInput`<sup>Optional</sup> <a name="anthropicCloudCostMetricsInput" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.property.anthropicCloudCostMetricsInput"></a>

```typescript
public readonly anthropicCloudCostMetricsInput: IResolvable | IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | IntegrationAnthropicUsageAndCostsAccountDataflows;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflows">IntegrationAnthropicUsageAndCostsAccountDataflows</a>

---



