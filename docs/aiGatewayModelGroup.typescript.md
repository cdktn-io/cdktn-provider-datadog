# `aiGatewayModelGroup` Submodule <a name="`aiGatewayModelGroup` Submodule" id="@cdktn/provider-datadog.aiGatewayModelGroup"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### AiGatewayModelGroup <a name="AiGatewayModelGroup" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_model_group | datadog_ai_gateway_model_group}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer"></a>

```typescript
import { aiGatewayModelGroup } from '@cdktn/provider-datadog'

new aiGatewayModelGroup.AiGatewayModelGroup(scope: Construct, id: string, config: AiGatewayModelGroupConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig">AiGatewayModelGroupConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig">AiGatewayModelGroupConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetAllowFastMode">resetAllowFastMode</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetExpiresAt">resetExpiresAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetMaxReasoningLevel">resetMaxReasoningLevel</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetModelIds">resetModelIds</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetProviderIds">resetProviderIds</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetRoutingRuleSlugs">resetRoutingRuleSlugs</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.addMoveTarget"></a>

```typescript
public addMoveTarget(moveTarget: string): void
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.hasResourceMove"></a>

```typescript
public hasResourceMove(): TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.importFrom"></a>

```typescript
public importFrom(id: string, provider?: TerraformProvider): void
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.importFrom.parameter.id"></a>

- *Type:* string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.moveFromId"></a>

```typescript
public moveFromId(id: string): void
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.moveTo"></a>

```typescript
public moveTo(moveTarget: string, index?: string | number): void
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.moveTo.parameter.index"></a>

- *Type:* string | number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.moveToId"></a>

```typescript
public moveToId(id: string): void
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `resetAllowFastMode` <a name="resetAllowFastMode" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetAllowFastMode"></a>

```typescript
public resetAllowFastMode(): void
```

##### `resetExpiresAt` <a name="resetExpiresAt" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetExpiresAt"></a>

```typescript
public resetExpiresAt(): void
```

##### `resetMaxReasoningLevel` <a name="resetMaxReasoningLevel" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetMaxReasoningLevel"></a>

```typescript
public resetMaxReasoningLevel(): void
```

##### `resetModelIds` <a name="resetModelIds" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetModelIds"></a>

```typescript
public resetModelIds(): void
```

##### `resetProviderIds` <a name="resetProviderIds" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetProviderIds"></a>

```typescript
public resetProviderIds(): void
```

##### `resetRoutingRuleSlugs` <a name="resetRoutingRuleSlugs" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetRoutingRuleSlugs"></a>

```typescript
public resetRoutingRuleSlugs(): void
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a AiGatewayModelGroup resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.isConstruct"></a>

```typescript
import { aiGatewayModelGroup } from '@cdktn/provider-datadog'

aiGatewayModelGroup.AiGatewayModelGroup.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.isTerraformElement"></a>

```typescript
import { aiGatewayModelGroup } from '@cdktn/provider-datadog'

aiGatewayModelGroup.AiGatewayModelGroup.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.isTerraformResource"></a>

```typescript
import { aiGatewayModelGroup } from '@cdktn/provider-datadog'

aiGatewayModelGroup.AiGatewayModelGroup.isTerraformResource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.isTerraformResource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.generateConfigForImport"></a>

```typescript
import { aiGatewayModelGroup } from '@cdktn/provider-datadog'

aiGatewayModelGroup.AiGatewayModelGroup.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a AiGatewayModelGroup resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the AiGatewayModelGroup to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing AiGatewayModelGroup that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_model_group#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the AiGatewayModelGroup to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.expired">expired</a></code> | <code>cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.allowFastModeInput">allowFastModeInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.expiresAtInput">expiresAtInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.maxReasoningLevelInput">maxReasoningLevelInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.modelIdsInput">modelIdsInput</a></code> | <code>number[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.nameInput">nameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.providerIdsInput">providerIdsInput</a></code> | <code>number[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.routingRuleSlugsInput">routingRuleSlugsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.allowFastMode">allowFastMode</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.expiresAt">expiresAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.maxReasoningLevel">maxReasoningLevel</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.modelIds">modelIds</a></code> | <code>number[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.name">name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.providerIds">providerIds</a></code> | <code>number[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.routingRuleSlugs">routingRuleSlugs</a></code> | <code>string[]</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `expired`<sup>Required</sup> <a name="expired" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.expired"></a>

```typescript
public readonly expired: IResolvable;
```

- *Type:* cdktn.IResolvable

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

##### `allowFastModeInput`<sup>Optional</sup> <a name="allowFastModeInput" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.allowFastModeInput"></a>

```typescript
public readonly allowFastModeInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `expiresAtInput`<sup>Optional</sup> <a name="expiresAtInput" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.expiresAtInput"></a>

```typescript
public readonly expiresAtInput: string;
```

- *Type:* string

---

##### `maxReasoningLevelInput`<sup>Optional</sup> <a name="maxReasoningLevelInput" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.maxReasoningLevelInput"></a>

```typescript
public readonly maxReasoningLevelInput: string;
```

- *Type:* string

---

##### `modelIdsInput`<sup>Optional</sup> <a name="modelIdsInput" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.modelIdsInput"></a>

```typescript
public readonly modelIdsInput: number[];
```

- *Type:* number[]

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.nameInput"></a>

```typescript
public readonly nameInput: string;
```

- *Type:* string

---

##### `providerIdsInput`<sup>Optional</sup> <a name="providerIdsInput" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.providerIdsInput"></a>

```typescript
public readonly providerIdsInput: number[];
```

- *Type:* number[]

---

##### `routingRuleSlugsInput`<sup>Optional</sup> <a name="routingRuleSlugsInput" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.routingRuleSlugsInput"></a>

```typescript
public readonly routingRuleSlugsInput: string[];
```

- *Type:* string[]

---

##### `allowFastMode`<sup>Required</sup> <a name="allowFastMode" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.allowFastMode"></a>

```typescript
public readonly allowFastMode: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `expiresAt`<sup>Required</sup> <a name="expiresAt" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.expiresAt"></a>

```typescript
public readonly expiresAt: string;
```

- *Type:* string

---

##### `maxReasoningLevel`<sup>Required</sup> <a name="maxReasoningLevel" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.maxReasoningLevel"></a>

```typescript
public readonly maxReasoningLevel: string;
```

- *Type:* string

---

##### `modelIds`<sup>Required</sup> <a name="modelIds" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.modelIds"></a>

```typescript
public readonly modelIds: number[];
```

- *Type:* number[]

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

##### `providerIds`<sup>Required</sup> <a name="providerIds" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.providerIds"></a>

```typescript
public readonly providerIds: number[];
```

- *Type:* number[]

---

##### `routingRuleSlugs`<sup>Required</sup> <a name="routingRuleSlugs" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.routingRuleSlugs"></a>

```typescript
public readonly routingRuleSlugs: string[];
```

- *Type:* string[]

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### AiGatewayModelGroupConfig <a name="AiGatewayModelGroupConfig" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.Initializer"></a>

```typescript
import { aiGatewayModelGroup } from '@cdktn/provider-datadog'

const aiGatewayModelGroupConfig: aiGatewayModelGroup.AiGatewayModelGroupConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.name">name</a></code> | <code>string</code> | Name of the model group. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.allowFastMode">allowFastMode</a></code> | <code>boolean \| cdktn.IResolvable</code> | Whether fast mode is allowed for the models and routing rules in the group. Defaults to `true`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.expiresAt">expiresAt</a></code> | <code>string</code> | RFC 3339 time when the model group stops granting access, such as `2027-01-31T17:00:00Z`, for a time-limited trial. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.maxReasoningLevel">maxReasoningLevel</a></code> | <code>string</code> | Maximum reasoning level permitted for requests that use the group. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.modelIds">modelIds</a></code> | <code>number[]</code> | IDs of individually selected model catalog entries. Individual selections do not include models added to a provider later. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.providerIds">providerIds</a></code> | <code>number[]</code> | IDs of selected providers. A provider selection covers the provider's current and future models. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.routingRuleSlugs">routingRuleSlugs</a></code> | <code>string[]</code> | Slugs of selected routing rules, such as `coding-route`. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

Name of the model group.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_model_group#name | AiGatewayModelGroup#name}

---

##### `allowFastMode`<sup>Optional</sup> <a name="allowFastMode" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.allowFastMode"></a>

```typescript
public readonly allowFastMode: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Whether fast mode is allowed for the models and routing rules in the group. Defaults to `true`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_model_group#allow_fast_mode | AiGatewayModelGroup#allow_fast_mode}

---

##### `expiresAt`<sup>Optional</sup> <a name="expiresAt" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.expiresAt"></a>

```typescript
public readonly expiresAt: string;
```

- *Type:* string

RFC 3339 time when the model group stops granting access, such as `2027-01-31T17:00:00Z`, for a time-limited trial.

The API stores it in UTC at whole-second precision. It must be in the future when the model group is created; setting a past time on an existing model group expires it immediately. Remove the attribute to make the model group permanent again. Not supported on the default model group.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_model_group#expires_at | AiGatewayModelGroup#expires_at}

---

##### `maxReasoningLevel`<sup>Optional</sup> <a name="maxReasoningLevel" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.maxReasoningLevel"></a>

```typescript
public readonly maxReasoningLevel: string;
```

- *Type:* string

Maximum reasoning level permitted for requests that use the group.

No group-specific limit applies when unset. Valid values are `none`, `minimal`, `low`, `medium`, `high`, `xhigh`, `max`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_model_group#max_reasoning_level | AiGatewayModelGroup#max_reasoning_level}

---

##### `modelIds`<sup>Optional</sup> <a name="modelIds" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.modelIds"></a>

```typescript
public readonly modelIds: number[];
```

- *Type:* number[]

IDs of individually selected model catalog entries. Individual selections do not include models added to a provider later.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_model_group#model_ids | AiGatewayModelGroup#model_ids}

---

##### `providerIds`<sup>Optional</sup> <a name="providerIds" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.providerIds"></a>

```typescript
public readonly providerIds: number[];
```

- *Type:* number[]

IDs of selected providers. A provider selection covers the provider's current and future models.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_model_group#provider_ids | AiGatewayModelGroup#provider_ids}

---

##### `routingRuleSlugs`<sup>Optional</sup> <a name="routingRuleSlugs" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.routingRuleSlugs"></a>

```typescript
public readonly routingRuleSlugs: string[];
```

- *Type:* string[]

Slugs of selected routing rules, such as `coding-route`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_model_group#routing_rule_slugs | AiGatewayModelGroup#routing_rule_slugs}

---



