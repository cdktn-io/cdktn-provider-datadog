# `aiGatewayBudget` Submodule <a name="`aiGatewayBudget` Submodule" id="@cdktn/provider-datadog.aiGatewayBudget"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### AiGatewayBudget <a name="AiGatewayBudget" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget | datadog_ai_gateway_budget}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer"></a>

```typescript
import { aiGatewayBudget } from '@cdktn/provider-datadog'

new aiGatewayBudget.AiGatewayBudget(scope: Construct, id: string, config: AiGatewayBudgetConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig">AiGatewayBudgetConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig">AiGatewayBudgetConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.putSelector">putSelector</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetApplyToCurrentPeriod">resetApplyToCurrentPeriod</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetEnabled">resetEnabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetSelector">resetSelector</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetTags">resetTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetTeamId">resetTeamId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetUserId">resetUserId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetWarningThreshold">resetWarningThreshold</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.addMoveTarget"></a>

```typescript
public addMoveTarget(moveTarget: string): void
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.hasResourceMove"></a>

```typescript
public hasResourceMove(): TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.importFrom"></a>

```typescript
public importFrom(id: string, provider?: TerraformProvider): void
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.importFrom.parameter.id"></a>

- *Type:* string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.moveFromId"></a>

```typescript
public moveFromId(id: string): void
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.moveTo"></a>

```typescript
public moveTo(moveTarget: string, index?: string | number): void
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.moveTo.parameter.index"></a>

- *Type:* string | number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.moveToId"></a>

```typescript
public moveToId(id: string): void
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putSelector` <a name="putSelector" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.putSelector"></a>

```typescript
public putSelector(value: IResolvable | AiGatewayBudgetSelector[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.putSelector.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector">AiGatewayBudgetSelector</a>[]

---

##### `resetApplyToCurrentPeriod` <a name="resetApplyToCurrentPeriod" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetApplyToCurrentPeriod"></a>

```typescript
public resetApplyToCurrentPeriod(): void
```

##### `resetEnabled` <a name="resetEnabled" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetEnabled"></a>

```typescript
public resetEnabled(): void
```

##### `resetSelector` <a name="resetSelector" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetSelector"></a>

```typescript
public resetSelector(): void
```

##### `resetTags` <a name="resetTags" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetTags"></a>

```typescript
public resetTags(): void
```

##### `resetTeamId` <a name="resetTeamId" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetTeamId"></a>

```typescript
public resetTeamId(): void
```

##### `resetUserId` <a name="resetUserId" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetUserId"></a>

```typescript
public resetUserId(): void
```

##### `resetWarningThreshold` <a name="resetWarningThreshold" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetWarningThreshold"></a>

```typescript
public resetWarningThreshold(): void
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a AiGatewayBudget resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.isConstruct"></a>

```typescript
import { aiGatewayBudget } from '@cdktn/provider-datadog'

aiGatewayBudget.AiGatewayBudget.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.isTerraformElement"></a>

```typescript
import { aiGatewayBudget } from '@cdktn/provider-datadog'

aiGatewayBudget.AiGatewayBudget.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.isTerraformResource"></a>

```typescript
import { aiGatewayBudget } from '@cdktn/provider-datadog'

aiGatewayBudget.AiGatewayBudget.isTerraformResource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.isTerraformResource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.generateConfigForImport"></a>

```typescript
import { aiGatewayBudget } from '@cdktn/provider-datadog'

aiGatewayBudget.AiGatewayBudget.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a AiGatewayBudget resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the AiGatewayBudget to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing AiGatewayBudget that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the AiGatewayBudget to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.monitorId">monitorId</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.selector">selector</a></code> | <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList">AiGatewayBudgetSelectorList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.applyToCurrentPeriodInput">applyToCurrentPeriodInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.capacityMicrocentsInput">capacityMicrocentsInput</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.enabledInput">enabledInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.enforcementInput">enforcementInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.nameInput">nameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.selectorInput">selectorInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector">AiGatewayBudgetSelector</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.tagsInput">tagsInput</a></code> | <code>{[ key: string ]: string}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.teamIdInput">teamIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.userIdInput">userIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.warningThresholdInput">warningThresholdInput</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.windowPolicyInput">windowPolicyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.applyToCurrentPeriod">applyToCurrentPeriod</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.capacityMicrocents">capacityMicrocents</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.enabled">enabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.enforcement">enforcement</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.name">name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.tags">tags</a></code> | <code>{[ key: string ]: string}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.teamId">teamId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.userId">userId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.warningThreshold">warningThreshold</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.windowPolicy">windowPolicy</a></code> | <code>string</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

##### `monitorId`<sup>Required</sup> <a name="monitorId" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.monitorId"></a>

```typescript
public readonly monitorId: number;
```

- *Type:* number

---

##### `selector`<sup>Required</sup> <a name="selector" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.selector"></a>

```typescript
public readonly selector: AiGatewayBudgetSelectorList;
```

- *Type:* <a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList">AiGatewayBudgetSelectorList</a>

---

##### `applyToCurrentPeriodInput`<sup>Optional</sup> <a name="applyToCurrentPeriodInput" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.applyToCurrentPeriodInput"></a>

```typescript
public readonly applyToCurrentPeriodInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `capacityMicrocentsInput`<sup>Optional</sup> <a name="capacityMicrocentsInput" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.capacityMicrocentsInput"></a>

```typescript
public readonly capacityMicrocentsInput: number;
```

- *Type:* number

---

##### `enabledInput`<sup>Optional</sup> <a name="enabledInput" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.enabledInput"></a>

```typescript
public readonly enabledInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `enforcementInput`<sup>Optional</sup> <a name="enforcementInput" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.enforcementInput"></a>

```typescript
public readonly enforcementInput: string;
```

- *Type:* string

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.nameInput"></a>

```typescript
public readonly nameInput: string;
```

- *Type:* string

---

##### `selectorInput`<sup>Optional</sup> <a name="selectorInput" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.selectorInput"></a>

```typescript
public readonly selectorInput: IResolvable | AiGatewayBudgetSelector[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector">AiGatewayBudgetSelector</a>[]

---

##### `tagsInput`<sup>Optional</sup> <a name="tagsInput" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.tagsInput"></a>

```typescript
public readonly tagsInput: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}

---

##### `teamIdInput`<sup>Optional</sup> <a name="teamIdInput" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.teamIdInput"></a>

```typescript
public readonly teamIdInput: string;
```

- *Type:* string

---

##### `userIdInput`<sup>Optional</sup> <a name="userIdInput" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.userIdInput"></a>

```typescript
public readonly userIdInput: string;
```

- *Type:* string

---

##### `warningThresholdInput`<sup>Optional</sup> <a name="warningThresholdInput" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.warningThresholdInput"></a>

```typescript
public readonly warningThresholdInput: number;
```

- *Type:* number

---

##### `windowPolicyInput`<sup>Optional</sup> <a name="windowPolicyInput" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.windowPolicyInput"></a>

```typescript
public readonly windowPolicyInput: string;
```

- *Type:* string

---

##### `applyToCurrentPeriod`<sup>Required</sup> <a name="applyToCurrentPeriod" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.applyToCurrentPeriod"></a>

```typescript
public readonly applyToCurrentPeriod: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `capacityMicrocents`<sup>Required</sup> <a name="capacityMicrocents" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.capacityMicrocents"></a>

```typescript
public readonly capacityMicrocents: number;
```

- *Type:* number

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.enabled"></a>

```typescript
public readonly enabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `enforcement`<sup>Required</sup> <a name="enforcement" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.enforcement"></a>

```typescript
public readonly enforcement: string;
```

- *Type:* string

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.tags"></a>

```typescript
public readonly tags: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}

---

##### `teamId`<sup>Required</sup> <a name="teamId" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.teamId"></a>

```typescript
public readonly teamId: string;
```

- *Type:* string

---

##### `userId`<sup>Required</sup> <a name="userId" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.userId"></a>

```typescript
public readonly userId: string;
```

- *Type:* string

---

##### `warningThreshold`<sup>Required</sup> <a name="warningThreshold" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.warningThreshold"></a>

```typescript
public readonly warningThreshold: number;
```

- *Type:* number

---

##### `windowPolicy`<sup>Required</sup> <a name="windowPolicy" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.windowPolicy"></a>

```typescript
public readonly windowPolicy: string;
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### AiGatewayBudgetConfig <a name="AiGatewayBudgetConfig" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.Initializer"></a>

```typescript
import { aiGatewayBudget } from '@cdktn/provider-datadog'

const aiGatewayBudgetConfig: aiGatewayBudget.AiGatewayBudgetConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.capacityMicrocents">capacityMicrocents</a></code> | <code>number</code> | Spend allowed per period, in microcents: one US dollar is 100,000,000 microcents. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.enforcement">enforcement</a></code> | <code>string</code> | Whether the budget rejects requests over its capacity (`BLOCK`) or only notifies (`NOTIFY`). Valid values are `BLOCK`, `NOTIFY`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.name">name</a></code> | <code>string</code> | Name of the budget. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.windowPolicy">windowPolicy</a></code> | <code>string</code> | UTC accounting period of the budget. Changing it replaces the budget. Valid values are `DAILY`, `WEEKLY`, `MONTHLY`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.applyToCurrentPeriod">applyToCurrentPeriod</a></code> | <code>boolean \| cdktn.IResolvable</code> | Whether a change to `capacity_microcents` also applies to the current period. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.enabled">enabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | Whether the budget is active. Defaults to `true`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.selector">selector</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector">AiGatewayBudgetSelector</a>[]</code> | Dimension rules that make this budget a template budget. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.tags">tags</a></code> | <code>{[ key: string ]: string}</code> | Scope tags, such as `provider`, `model`, or `ml_app`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.teamId">teamId</a></code> | <code>string</code> | UUID of a Datadog Team. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.userId">userId</a></code> | <code>string</code> | UUID of a Datadog user. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.warningThreshold">warningThreshold</a></code> | <code>number</code> | Fraction of capacity that triggers a warning from the budget's monitor. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `capacityMicrocents`<sup>Required</sup> <a name="capacityMicrocents" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.capacityMicrocents"></a>

```typescript
public readonly capacityMicrocents: number;
```

- *Type:* number

Spend allowed per period, in microcents: one US dollar is 100,000,000 microcents.

A change applies from the next period unless `apply_to_current_period` is `true`. Value must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#capacity_microcents | AiGatewayBudget#capacity_microcents}

---

##### `enforcement`<sup>Required</sup> <a name="enforcement" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.enforcement"></a>

```typescript
public readonly enforcement: string;
```

- *Type:* string

Whether the budget rejects requests over its capacity (`BLOCK`) or only notifies (`NOTIFY`). Valid values are `BLOCK`, `NOTIFY`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#enforcement | AiGatewayBudget#enforcement}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

Name of the budget. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#name | AiGatewayBudget#name}

---

##### `windowPolicy`<sup>Required</sup> <a name="windowPolicy" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.windowPolicy"></a>

```typescript
public readonly windowPolicy: string;
```

- *Type:* string

UTC accounting period of the budget. Changing it replaces the budget. Valid values are `DAILY`, `WEEKLY`, `MONTHLY`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#window_policy | AiGatewayBudget#window_policy}

---

##### `applyToCurrentPeriod`<sup>Optional</sup> <a name="applyToCurrentPeriod" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.applyToCurrentPeriod"></a>

```typescript
public readonly applyToCurrentPeriod: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Whether a change to `capacity_microcents` also applies to the current period.

When `false`, the current period keeps its capacity. Not supported for budgets with a `selector`. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#apply_to_current_period | AiGatewayBudget#apply_to_current_period}

---

##### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.enabled"></a>

```typescript
public readonly enabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Whether the budget is active. Defaults to `true`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#enabled | AiGatewayBudget#enabled}

---

##### `selector`<sup>Optional</sup> <a name="selector" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.selector"></a>

```typescript
public readonly selector: IResolvable | AiGatewayBudgetSelector[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector">AiGatewayBudgetSelector</a>[]

Dimension rules that make this budget a template budget.

Each combination of values for the dimensions with `per_value = true` gets its own budget instance, and each request counts toward the instance that matches its values. Changing it replaces the budget.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#selector | AiGatewayBudget#selector}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.tags"></a>

```typescript
public readonly tags: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}

Scope tags, such as `provider`, `model`, or `ml_app`.

A request counts toward the budget when it has all of these tags. Keys must be lowercase. Changing them replaces the budget.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#tags | AiGatewayBudget#tags}

---

##### `teamId`<sup>Optional</sup> <a name="teamId" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.teamId"></a>

```typescript
public readonly teamId: string;
```

- *Type:* string

UUID of a Datadog Team.

When set, only requests attributed to this team count toward the budget. Changing it replaces the budget.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#team_id | AiGatewayBudget#team_id}

---

##### `userId`<sup>Optional</sup> <a name="userId" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.userId"></a>

```typescript
public readonly userId: string;
```

- *Type:* string

UUID of a Datadog user.

When set, only this user's requests count toward the budget. Changing it replaces the budget.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#user_id | AiGatewayBudget#user_id}

---

##### `warningThreshold`<sup>Optional</sup> <a name="warningThreshold" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.warningThreshold"></a>

```typescript
public readonly warningThreshold: number;
```

- *Type:* number

Fraction of capacity that triggers a warning from the budget's monitor.

Must be greater than 0 and at most 1. Defaults to `0.9`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#warning_threshold | AiGatewayBudget#warning_threshold}

---

### AiGatewayBudgetSelector <a name="AiGatewayBudgetSelector" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector.Initializer"></a>

```typescript
import { aiGatewayBudget } from '@cdktn/provider-datadog'

const aiGatewayBudgetSelector: aiGatewayBudget.AiGatewayBudgetSelector = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector.property.dim">dim</a></code> | <code>string</code> | Dimension to match: `user_id`, `team_id`, `model`, `provider`, or `tag:<key>` with a lowercase key. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector.property.perValue">perValue</a></code> | <code>boolean \| cdktn.IResolvable</code> | Whether each matched value gets its own budget instance. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector.property.values">values</a></code> | <code>string[]</code> | Values the dimension must have. Omit to match any value, including requests that don't have the dimension. |

---

##### `dim`<sup>Required</sup> <a name="dim" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector.property.dim"></a>

```typescript
public readonly dim: string;
```

- *Type:* string

Dimension to match: `user_id`, `team_id`, `model`, `provider`, or `tag:<key>` with a lowercase key.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#dim | AiGatewayBudget#dim}

---

##### `perValue`<sup>Optional</sup> <a name="perValue" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector.property.perValue"></a>

```typescript
public readonly perValue: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Whether each matched value gets its own budget instance.

When `false`, spend is pooled across all matched values. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#per_value | AiGatewayBudget#per_value}

---

##### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector.property.values"></a>

```typescript
public readonly values: string[];
```

- *Type:* string[]

Values the dimension must have. Omit to match any value, including requests that don't have the dimension.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#values | AiGatewayBudget#values}

---

## Classes <a name="Classes" id="Classes"></a>

### AiGatewayBudgetSelectorList <a name="AiGatewayBudgetSelectorList" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.Initializer"></a>

```typescript
import { aiGatewayBudget } from '@cdktn/provider-datadog'

new aiGatewayBudget.AiGatewayBudgetSelectorList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.get"></a>

```typescript
public get(index: number): AiGatewayBudgetSelectorOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector">AiGatewayBudgetSelector</a>[]</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | AiGatewayBudgetSelector[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector">AiGatewayBudgetSelector</a>[]

---


### AiGatewayBudgetSelectorOutputReference <a name="AiGatewayBudgetSelectorOutputReference" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.Initializer"></a>

```typescript
import { aiGatewayBudget } from '@cdktn/provider-datadog'

new aiGatewayBudget.AiGatewayBudgetSelectorOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.resetPerValue">resetPerValue</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.resetValues">resetValues</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetPerValue` <a name="resetPerValue" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.resetPerValue"></a>

```typescript
public resetPerValue(): void
```

##### `resetValues` <a name="resetValues" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.resetValues"></a>

```typescript
public resetValues(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.dimInput">dimInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.perValueInput">perValueInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.valuesInput">valuesInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.dim">dim</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.perValue">perValue</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.values">values</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector">AiGatewayBudgetSelector</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `dimInput`<sup>Optional</sup> <a name="dimInput" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.dimInput"></a>

```typescript
public readonly dimInput: string;
```

- *Type:* string

---

##### `perValueInput`<sup>Optional</sup> <a name="perValueInput" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.perValueInput"></a>

```typescript
public readonly perValueInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `valuesInput`<sup>Optional</sup> <a name="valuesInput" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.valuesInput"></a>

```typescript
public readonly valuesInput: string[];
```

- *Type:* string[]

---

##### `dim`<sup>Required</sup> <a name="dim" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.dim"></a>

```typescript
public readonly dim: string;
```

- *Type:* string

---

##### `perValue`<sup>Required</sup> <a name="perValue" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.perValue"></a>

```typescript
public readonly perValue: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `values`<sup>Required</sup> <a name="values" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.values"></a>

```typescript
public readonly values: string[];
```

- *Type:* string[]

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | AiGatewayBudgetSelector;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector">AiGatewayBudgetSelector</a>

---



