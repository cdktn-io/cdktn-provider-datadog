# `aiGatewayDataCaptureOverride` Submodule <a name="`aiGatewayDataCaptureOverride` Submodule" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### AiGatewayDataCaptureOverride <a name="AiGatewayDataCaptureOverride" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_data_capture_override | datadog_ai_gateway_data_capture_override}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer"></a>

```typescript
import { aiGatewayDataCaptureOverride } from '@cdktn/provider-datadog'

new aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride(scope: Construct, id: string, config: AiGatewayDataCaptureOverrideConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig">AiGatewayDataCaptureOverrideConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig">AiGatewayDataCaptureOverrideConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.resetConfirmFullCapture">resetConfirmFullCapture</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.resetMetadataCapture">resetMetadataCapture</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.resetTags">resetTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.resetTeamId">resetTeamId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.resetUserId">resetUserId</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.addMoveTarget"></a>

```typescript
public addMoveTarget(moveTarget: string): void
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.hasResourceMove"></a>

```typescript
public hasResourceMove(): TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.importFrom"></a>

```typescript
public importFrom(id: string, provider?: TerraformProvider): void
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.importFrom.parameter.id"></a>

- *Type:* string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.moveFromId"></a>

```typescript
public moveFromId(id: string): void
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.moveTo"></a>

```typescript
public moveTo(moveTarget: string, index?: string | number): void
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.moveTo.parameter.index"></a>

- *Type:* string | number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.moveToId"></a>

```typescript
public moveToId(id: string): void
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `resetConfirmFullCapture` <a name="resetConfirmFullCapture" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.resetConfirmFullCapture"></a>

```typescript
public resetConfirmFullCapture(): void
```

##### `resetMetadataCapture` <a name="resetMetadataCapture" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.resetMetadataCapture"></a>

```typescript
public resetMetadataCapture(): void
```

##### `resetTags` <a name="resetTags" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.resetTags"></a>

```typescript
public resetTags(): void
```

##### `resetTeamId` <a name="resetTeamId" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.resetTeamId"></a>

```typescript
public resetTeamId(): void
```

##### `resetUserId` <a name="resetUserId" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.resetUserId"></a>

```typescript
public resetUserId(): void
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a AiGatewayDataCaptureOverride resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.isConstruct"></a>

```typescript
import { aiGatewayDataCaptureOverride } from '@cdktn/provider-datadog'

aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.isTerraformElement"></a>

```typescript
import { aiGatewayDataCaptureOverride } from '@cdktn/provider-datadog'

aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.isTerraformResource"></a>

```typescript
import { aiGatewayDataCaptureOverride } from '@cdktn/provider-datadog'

aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.isTerraformResource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.isTerraformResource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.generateConfigForImport"></a>

```typescript
import { aiGatewayDataCaptureOverride } from '@cdktn/provider-datadog'

aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a AiGatewayDataCaptureOverride resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the AiGatewayDataCaptureOverride to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing AiGatewayDataCaptureOverride that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_data_capture_override#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the AiGatewayDataCaptureOverride to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.revision">revision</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.confirmFullCaptureInput">confirmFullCaptureInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.metadataCaptureInput">metadataCaptureInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.modeInput">modeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.nameInput">nameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.tagsInput">tagsInput</a></code> | <code>{[ key: string ]: string}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.teamIdInput">teamIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.userIdInput">userIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.confirmFullCapture">confirmFullCapture</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.metadataCapture">metadataCapture</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.mode">mode</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.name">name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.tags">tags</a></code> | <code>{[ key: string ]: string}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.teamId">teamId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.userId">userId</a></code> | <code>string</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

##### `revision`<sup>Required</sup> <a name="revision" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.revision"></a>

```typescript
public readonly revision: number;
```

- *Type:* number

---

##### `confirmFullCaptureInput`<sup>Optional</sup> <a name="confirmFullCaptureInput" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.confirmFullCaptureInput"></a>

```typescript
public readonly confirmFullCaptureInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `metadataCaptureInput`<sup>Optional</sup> <a name="metadataCaptureInput" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.metadataCaptureInput"></a>

```typescript
public readonly metadataCaptureInput: string[];
```

- *Type:* string[]

---

##### `modeInput`<sup>Optional</sup> <a name="modeInput" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.modeInput"></a>

```typescript
public readonly modeInput: string;
```

- *Type:* string

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.nameInput"></a>

```typescript
public readonly nameInput: string;
```

- *Type:* string

---

##### `tagsInput`<sup>Optional</sup> <a name="tagsInput" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.tagsInput"></a>

```typescript
public readonly tagsInput: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}

---

##### `teamIdInput`<sup>Optional</sup> <a name="teamIdInput" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.teamIdInput"></a>

```typescript
public readonly teamIdInput: string;
```

- *Type:* string

---

##### `userIdInput`<sup>Optional</sup> <a name="userIdInput" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.userIdInput"></a>

```typescript
public readonly userIdInput: string;
```

- *Type:* string

---

##### `confirmFullCapture`<sup>Required</sup> <a name="confirmFullCapture" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.confirmFullCapture"></a>

```typescript
public readonly confirmFullCapture: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `metadataCapture`<sup>Required</sup> <a name="metadataCapture" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.metadataCapture"></a>

```typescript
public readonly metadataCapture: string[];
```

- *Type:* string[]

---

##### `mode`<sup>Required</sup> <a name="mode" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.mode"></a>

```typescript
public readonly mode: string;
```

- *Type:* string

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.tags"></a>

```typescript
public readonly tags: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}

---

##### `teamId`<sup>Required</sup> <a name="teamId" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.teamId"></a>

```typescript
public readonly teamId: string;
```

- *Type:* string

---

##### `userId`<sup>Required</sup> <a name="userId" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.userId"></a>

```typescript
public readonly userId: string;
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### AiGatewayDataCaptureOverrideConfig <a name="AiGatewayDataCaptureOverrideConfig" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.Initializer"></a>

```typescript
import { aiGatewayDataCaptureOverride } from '@cdktn/provider-datadog'

const aiGatewayDataCaptureOverrideConfig: aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.mode">mode</a></code> | <code>string</code> | Data capture mode for matching requests. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.name">name</a></code> | <code>string</code> | Display name of the override. Names need not be unique. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.confirmFullCapture">confirmFullCapture</a></code> | <code>boolean \| cdktn.IResolvable</code> | Set to `true` to confirm a change that can turn on full capture for more requests, such as creating a `full_capture` override or deleting a `metadata_only` one. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.metadataCapture">metadataCapture</a></code> | <code>string[]</code> | Items that Metadata-only capture adds to matching spans. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.tags">tags</a></code> | <code>{[ key: string ]: string}</code> | Request tags the override matches, such as `provider`, `model`, or `ml_app`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.teamId">teamId</a></code> | <code>string</code> | UUID of a Datadog Team. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.userId">userId</a></code> | <code>string</code> | UUID of a Datadog user. When set, the override matches requests from this user. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `mode`<sup>Required</sup> <a name="mode" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.mode"></a>

```typescript
public readonly mode: string;
```

- *Type:* string

Data capture mode for matching requests.

`metadata_only` records request metadata without prompt or completion content; `full_capture` also records content. Valid values are `metadata_only`, `full_capture`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_data_capture_override#mode | AiGatewayDataCaptureOverride#mode}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

Display name of the override. Names need not be unique. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_data_capture_override#name | AiGatewayDataCaptureOverride#name}

---

##### `confirmFullCapture`<sup>Optional</sup> <a name="confirmFullCapture" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.confirmFullCapture"></a>

```typescript
public readonly confirmFullCapture: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Set to `true` to confirm a change that can turn on full capture for more requests, such as creating a `full_capture` override or deleting a `metadata_only` one.

The API rejects such a change without it. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_data_capture_override#confirm_full_capture | AiGatewayDataCaptureOverride#confirm_full_capture}

---

##### `metadataCapture`<sup>Optional</sup> <a name="metadataCapture" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.metadataCapture"></a>

```typescript
public readonly metadataCapture: string[];
```

- *Type:* string[]

Items that Metadata-only capture adds to matching spans.

Some items require others: `tool_output_size`, `tool_names`, and `conversation_shape` require `tool_usage`, and `input_size_by_role` requires `tool_output_size`. When unset, Terraform leaves the current items unchanged. To record no items, use an empty set.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_data_capture_override#metadata_capture | AiGatewayDataCaptureOverride#metadata_capture}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.tags"></a>

```typescript
public readonly tags: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}

Request tags the override matches, such as `provider`, `model`, or `ml_app`.

A request matches when it has all of these tags. Keys must be lowercase.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_data_capture_override#tags | AiGatewayDataCaptureOverride#tags}

---

##### `teamId`<sup>Optional</sup> <a name="teamId" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.teamId"></a>

```typescript
public readonly teamId: string;
```

- *Type:* string

UUID of a Datadog Team.

When set, the override matches requests that select this team with the `x-ai-gateway-team` header. At least one of `team_id`, `user_id`, and `tags` is required.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_data_capture_override#team_id | AiGatewayDataCaptureOverride#team_id}

---

##### `userId`<sup>Optional</sup> <a name="userId" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.userId"></a>

```typescript
public readonly userId: string;
```

- *Type:* string

UUID of a Datadog user. When set, the override matches requests from this user.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_data_capture_override#user_id | AiGatewayDataCaptureOverride#user_id}

---



