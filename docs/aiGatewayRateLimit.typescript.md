# `aiGatewayRateLimit` Submodule <a name="`aiGatewayRateLimit` Submodule" id="@cdktn/provider-datadog.aiGatewayRateLimit"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### AiGatewayRateLimit <a name="AiGatewayRateLimit" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit | datadog_ai_gateway_rate_limit}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer"></a>

```typescript
import { aiGatewayRateLimit } from '@cdktn/provider-datadog'

new aiGatewayRateLimit.AiGatewayRateLimit(scope: Construct, id: string, config: AiGatewayRateLimitConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig">AiGatewayRateLimitConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig">AiGatewayRateLimitConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.resetEnabled">resetEnabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.resetInputTokensPerMinute">resetInputTokensPerMinute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.resetMode">resetMode</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.resetOutputTokensPerMinute">resetOutputTokensPerMinute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.resetRequestsPerMinute">resetRequestsPerMinute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.resetTags">resetTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.resetTeamId">resetTeamId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.resetUserId">resetUserId</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.addMoveTarget"></a>

```typescript
public addMoveTarget(moveTarget: string): void
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.hasResourceMove"></a>

```typescript
public hasResourceMove(): TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.importFrom"></a>

```typescript
public importFrom(id: string, provider?: TerraformProvider): void
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.importFrom.parameter.id"></a>

- *Type:* string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.moveFromId"></a>

```typescript
public moveFromId(id: string): void
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.moveTo"></a>

```typescript
public moveTo(moveTarget: string, index?: string | number): void
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.moveTo.parameter.index"></a>

- *Type:* string | number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.moveToId"></a>

```typescript
public moveToId(id: string): void
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `resetEnabled` <a name="resetEnabled" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.resetEnabled"></a>

```typescript
public resetEnabled(): void
```

##### `resetInputTokensPerMinute` <a name="resetInputTokensPerMinute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.resetInputTokensPerMinute"></a>

```typescript
public resetInputTokensPerMinute(): void
```

##### `resetMode` <a name="resetMode" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.resetMode"></a>

```typescript
public resetMode(): void
```

##### `resetOutputTokensPerMinute` <a name="resetOutputTokensPerMinute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.resetOutputTokensPerMinute"></a>

```typescript
public resetOutputTokensPerMinute(): void
```

##### `resetRequestsPerMinute` <a name="resetRequestsPerMinute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.resetRequestsPerMinute"></a>

```typescript
public resetRequestsPerMinute(): void
```

##### `resetTags` <a name="resetTags" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.resetTags"></a>

```typescript
public resetTags(): void
```

##### `resetTeamId` <a name="resetTeamId" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.resetTeamId"></a>

```typescript
public resetTeamId(): void
```

##### `resetUserId` <a name="resetUserId" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.resetUserId"></a>

```typescript
public resetUserId(): void
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a AiGatewayRateLimit resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.isConstruct"></a>

```typescript
import { aiGatewayRateLimit } from '@cdktn/provider-datadog'

aiGatewayRateLimit.AiGatewayRateLimit.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.isTerraformElement"></a>

```typescript
import { aiGatewayRateLimit } from '@cdktn/provider-datadog'

aiGatewayRateLimit.AiGatewayRateLimit.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.isTerraformResource"></a>

```typescript
import { aiGatewayRateLimit } from '@cdktn/provider-datadog'

aiGatewayRateLimit.AiGatewayRateLimit.isTerraformResource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.isTerraformResource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.generateConfigForImport"></a>

```typescript
import { aiGatewayRateLimit } from '@cdktn/provider-datadog'

aiGatewayRateLimit.AiGatewayRateLimit.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a AiGatewayRateLimit resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the AiGatewayRateLimit to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing AiGatewayRateLimit that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the AiGatewayRateLimit to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.enabledInput">enabledInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.inputTokensPerMinuteInput">inputTokensPerMinuteInput</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.modeInput">modeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.nameInput">nameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.outputTokensPerMinuteInput">outputTokensPerMinuteInput</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.requestsPerMinuteInput">requestsPerMinuteInput</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.tagsInput">tagsInput</a></code> | <code>{[ key: string ]: string}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.teamIdInput">teamIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.userIdInput">userIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.enabled">enabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.inputTokensPerMinute">inputTokensPerMinute</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.mode">mode</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.name">name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.outputTokensPerMinute">outputTokensPerMinute</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.requestsPerMinute">requestsPerMinute</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.tags">tags</a></code> | <code>{[ key: string ]: string}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.teamId">teamId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.userId">userId</a></code> | <code>string</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

##### `enabledInput`<sup>Optional</sup> <a name="enabledInput" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.enabledInput"></a>

```typescript
public readonly enabledInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `inputTokensPerMinuteInput`<sup>Optional</sup> <a name="inputTokensPerMinuteInput" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.inputTokensPerMinuteInput"></a>

```typescript
public readonly inputTokensPerMinuteInput: number;
```

- *Type:* number

---

##### `modeInput`<sup>Optional</sup> <a name="modeInput" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.modeInput"></a>

```typescript
public readonly modeInput: string;
```

- *Type:* string

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.nameInput"></a>

```typescript
public readonly nameInput: string;
```

- *Type:* string

---

##### `outputTokensPerMinuteInput`<sup>Optional</sup> <a name="outputTokensPerMinuteInput" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.outputTokensPerMinuteInput"></a>

```typescript
public readonly outputTokensPerMinuteInput: number;
```

- *Type:* number

---

##### `requestsPerMinuteInput`<sup>Optional</sup> <a name="requestsPerMinuteInput" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.requestsPerMinuteInput"></a>

```typescript
public readonly requestsPerMinuteInput: number;
```

- *Type:* number

---

##### `tagsInput`<sup>Optional</sup> <a name="tagsInput" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.tagsInput"></a>

```typescript
public readonly tagsInput: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}

---

##### `teamIdInput`<sup>Optional</sup> <a name="teamIdInput" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.teamIdInput"></a>

```typescript
public readonly teamIdInput: string;
```

- *Type:* string

---

##### `userIdInput`<sup>Optional</sup> <a name="userIdInput" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.userIdInput"></a>

```typescript
public readonly userIdInput: string;
```

- *Type:* string

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.enabled"></a>

```typescript
public readonly enabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `inputTokensPerMinute`<sup>Required</sup> <a name="inputTokensPerMinute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.inputTokensPerMinute"></a>

```typescript
public readonly inputTokensPerMinute: number;
```

- *Type:* number

---

##### `mode`<sup>Required</sup> <a name="mode" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.mode"></a>

```typescript
public readonly mode: string;
```

- *Type:* string

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

##### `outputTokensPerMinute`<sup>Required</sup> <a name="outputTokensPerMinute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.outputTokensPerMinute"></a>

```typescript
public readonly outputTokensPerMinute: number;
```

- *Type:* number

---

##### `requestsPerMinute`<sup>Required</sup> <a name="requestsPerMinute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.requestsPerMinute"></a>

```typescript
public readonly requestsPerMinute: number;
```

- *Type:* number

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.tags"></a>

```typescript
public readonly tags: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}

---

##### `teamId`<sup>Required</sup> <a name="teamId" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.teamId"></a>

```typescript
public readonly teamId: string;
```

- *Type:* string

---

##### `userId`<sup>Required</sup> <a name="userId" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.userId"></a>

```typescript
public readonly userId: string;
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### AiGatewayRateLimitConfig <a name="AiGatewayRateLimitConfig" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.Initializer"></a>

```typescript
import { aiGatewayRateLimit } from '@cdktn/provider-datadog'

const aiGatewayRateLimitConfig: aiGatewayRateLimit.AiGatewayRateLimitConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.name">name</a></code> | <code>string</code> | Name of the rate limit. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.enabled">enabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | Whether the rate limit is active. Defaults to `true`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.inputTokensPerMinute">inputTokensPerMinute</a></code> | <code>number</code> | Maximum input tokens per rolling minute. Value must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.mode">mode</a></code> | <code>string</code> | Whether the rate limit rejects requests over the limit (`ENFORCE`) or only alerts (`ALERT`). |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.outputTokensPerMinute">outputTokensPerMinute</a></code> | <code>number</code> | Maximum output tokens per rolling minute. Value must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.requestsPerMinute">requestsPerMinute</a></code> | <code>number</code> | Maximum requests per rolling minute. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.tags">tags</a></code> | <code>{[ key: string ]: string}</code> | Scope tags, such as `provider`, `model`, or `ml_app`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.teamId">teamId</a></code> | <code>string</code> | UUID of a Datadog Team. When set, only requests attributed to this team count toward the limit. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.userId">userId</a></code> | <code>string</code> | UUID of a Datadog user. When set, only requests attributed to this user count toward the limit. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

Name of the rate limit.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit#name | AiGatewayRateLimit#name}

---

##### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.enabled"></a>

```typescript
public readonly enabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Whether the rate limit is active. Defaults to `true`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit#enabled | AiGatewayRateLimit#enabled}

---

##### `inputTokensPerMinute`<sup>Optional</sup> <a name="inputTokensPerMinute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.inputTokensPerMinute"></a>

```typescript
public readonly inputTokensPerMinute: number;
```

- *Type:* number

Maximum input tokens per rolling minute. Value must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit#input_tokens_per_minute | AiGatewayRateLimit#input_tokens_per_minute}

---

##### `mode`<sup>Optional</sup> <a name="mode" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.mode"></a>

```typescript
public readonly mode: string;
```

- *Type:* string

Whether the rate limit rejects requests over the limit (`ENFORCE`) or only alerts (`ALERT`).

Defaults to the server's default when unset. Valid values are `ALERT`, `ENFORCE`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit#mode | AiGatewayRateLimit#mode}

---

##### `outputTokensPerMinute`<sup>Optional</sup> <a name="outputTokensPerMinute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.outputTokensPerMinute"></a>

```typescript
public readonly outputTokensPerMinute: number;
```

- *Type:* number

Maximum output tokens per rolling minute. Value must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit#output_tokens_per_minute | AiGatewayRateLimit#output_tokens_per_minute}

---

##### `requestsPerMinute`<sup>Optional</sup> <a name="requestsPerMinute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.requestsPerMinute"></a>

```typescript
public readonly requestsPerMinute: number;
```

- *Type:* number

Maximum requests per rolling minute.

At least one of `requests_per_minute`, `input_tokens_per_minute`, and `output_tokens_per_minute` is required. Value must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit#requests_per_minute | AiGatewayRateLimit#requests_per_minute}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.tags"></a>

```typescript
public readonly tags: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}

Scope tags, such as `provider`, `model`, or `ml_app`.

A request counts toward the limit when it has all of these tags. Keys must be lowercase.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit#tags | AiGatewayRateLimit#tags}

---

##### `teamId`<sup>Optional</sup> <a name="teamId" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.teamId"></a>

```typescript
public readonly teamId: string;
```

- *Type:* string

UUID of a Datadog Team. When set, only requests attributed to this team count toward the limit.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit#team_id | AiGatewayRateLimit#team_id}

---

##### `userId`<sup>Optional</sup> <a name="userId" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.userId"></a>

```typescript
public readonly userId: string;
```

- *Type:* string

UUID of a Datadog user. When set, only requests attributed to this user count toward the limit.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit#user_id | AiGatewayRateLimit#user_id}

---



