# `aiGatewayRoutingRule` Submodule <a name="`aiGatewayRoutingRule` Submodule" id="@cdktn/provider-datadog.aiGatewayRoutingRule"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### AiGatewayRoutingRule <a name="AiGatewayRoutingRule" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule | datadog_ai_gateway_routing_rule}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.Initializer"></a>

```typescript
import { aiGatewayRoutingRule } from '@cdktn/provider-datadog'

new aiGatewayRoutingRule.AiGatewayRoutingRule(scope: Construct, id: string, config: AiGatewayRoutingRuleConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig">AiGatewayRoutingRuleConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig">AiGatewayRoutingRuleConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.putTiers">putTiers</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.addMoveTarget"></a>

```typescript
public addMoveTarget(moveTarget: string): void
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.hasResourceMove"></a>

```typescript
public hasResourceMove(): TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.importFrom"></a>

```typescript
public importFrom(id: string, provider?: TerraformProvider): void
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.importFrom.parameter.id"></a>

- *Type:* string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.moveFromId"></a>

```typescript
public moveFromId(id: string): void
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.moveTo"></a>

```typescript
public moveTo(moveTarget: string, index?: string | number): void
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.moveTo.parameter.index"></a>

- *Type:* string | number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.moveToId"></a>

```typescript
public moveToId(id: string): void
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putTiers` <a name="putTiers" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.putTiers"></a>

```typescript
public putTiers(value: IResolvable | AiGatewayRoutingRuleTiers[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.putTiers.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers">AiGatewayRoutingRuleTiers</a>[]

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a AiGatewayRoutingRule resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.isConstruct"></a>

```typescript
import { aiGatewayRoutingRule } from '@cdktn/provider-datadog'

aiGatewayRoutingRule.AiGatewayRoutingRule.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.isTerraformElement"></a>

```typescript
import { aiGatewayRoutingRule } from '@cdktn/provider-datadog'

aiGatewayRoutingRule.AiGatewayRoutingRule.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.isTerraformResource"></a>

```typescript
import { aiGatewayRoutingRule } from '@cdktn/provider-datadog'

aiGatewayRoutingRule.AiGatewayRoutingRule.isTerraformResource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.isTerraformResource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.generateConfigForImport"></a>

```typescript
import { aiGatewayRoutingRule } from '@cdktn/provider-datadog'

aiGatewayRoutingRule.AiGatewayRoutingRule.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a AiGatewayRoutingRule resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the AiGatewayRoutingRule to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing AiGatewayRoutingRule that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the AiGatewayRoutingRule to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.routeId">routeId</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.tiers">tiers</a></code> | <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList">AiGatewayRoutingRuleTiersList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.slugInput">slugInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.tiersInput">tiersInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers">AiGatewayRoutingRuleTiers</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.slug">slug</a></code> | <code>string</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

##### `routeId`<sup>Required</sup> <a name="routeId" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.routeId"></a>

```typescript
public readonly routeId: number;
```

- *Type:* number

---

##### `tiers`<sup>Required</sup> <a name="tiers" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.tiers"></a>

```typescript
public readonly tiers: AiGatewayRoutingRuleTiersList;
```

- *Type:* <a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList">AiGatewayRoutingRuleTiersList</a>

---

##### `slugInput`<sup>Optional</sup> <a name="slugInput" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.slugInput"></a>

```typescript
public readonly slugInput: string;
```

- *Type:* string

---

##### `tiersInput`<sup>Optional</sup> <a name="tiersInput" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.tiersInput"></a>

```typescript
public readonly tiersInput: IResolvable | AiGatewayRoutingRuleTiers[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers">AiGatewayRoutingRuleTiers</a>[]

---

##### `slug`<sup>Required</sup> <a name="slug" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.slug"></a>

```typescript
public readonly slug: string;
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### AiGatewayRoutingRuleConfig <a name="AiGatewayRoutingRuleConfig" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.Initializer"></a>

```typescript
import { aiGatewayRoutingRule } from '@cdktn/provider-datadog'

const aiGatewayRoutingRuleConfig: aiGatewayRoutingRule.AiGatewayRoutingRuleConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.slug">slug</a></code> | <code>string</code> | Organization-unique slug of the routing rule, in lowercase kebab case. Changing it replaces the routing rule. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.tiers">tiers</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers">AiGatewayRoutingRuleTiers</a>[]</code> | Ordered fallback tiers. The gateway routes to a destination in the first tier and falls back to later tiers. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `slug`<sup>Required</sup> <a name="slug" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.slug"></a>

```typescript
public readonly slug: string;
```

- *Type:* string

Organization-unique slug of the routing rule, in lowercase kebab case. Changing it replaces the routing rule.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#slug | AiGatewayRoutingRule#slug}

---

##### `tiers`<sup>Required</sup> <a name="tiers" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.tiers"></a>

```typescript
public readonly tiers: IResolvable | AiGatewayRoutingRuleTiers[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers">AiGatewayRoutingRuleTiers</a>[]

Ordered fallback tiers. The gateway routes to a destination in the first tier and falls back to later tiers.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#tiers | AiGatewayRoutingRule#tiers}

---

### AiGatewayRoutingRuleTiers <a name="AiGatewayRoutingRuleTiers" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers.Initializer"></a>

```typescript
import { aiGatewayRoutingRule } from '@cdktn/provider-datadog'

const aiGatewayRoutingRuleTiers: aiGatewayRoutingRule.AiGatewayRoutingRuleTiers = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers.property.targets">targets</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets">AiGatewayRoutingRuleTiersTargets</a>[]</code> | Destinations in the tier, in order. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers.property.classifier">classifier</a></code> | <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier">AiGatewayRoutingRuleTiersClassifier</a></code> | Decision model of a `classified` tier. Required on a `classified` tier and not allowed on others. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers.property.ordering">ordering</a></code> | <code>string</code> | How the tier orders its targets. |

---

##### `targets`<sup>Required</sup> <a name="targets" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers.property.targets"></a>

```typescript
public readonly targets: IResolvable | AiGatewayRoutingRuleTiersTargets[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets">AiGatewayRoutingRuleTiersTargets</a>[]

Destinations in the tier, in order.

A target is either a model, set with `provider` and `model`, or another routing rule, set with `routing_rule`. A routing rule target must be the only target in its tier.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#targets | AiGatewayRoutingRule#targets}

---

##### `classifier`<sup>Optional</sup> <a name="classifier" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers.property.classifier"></a>

```typescript
public readonly classifier: AiGatewayRoutingRuleTiersClassifier;
```

- *Type:* <a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier">AiGatewayRoutingRuleTiersClassifier</a>

Decision model of a `classified` tier. Required on a `classified` tier and not allowed on others.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#classifier | AiGatewayRoutingRule#classifier}

---

##### `ordering`<sup>Optional</sup> <a name="ordering" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers.property.ordering"></a>

```typescript
public readonly ordering: string;
```

- *Type:* string

How the tier orders its targets.

`configured` tries them in the order listed. `weighted_affinity` spreads requests by each target's `weight`. `classified`, which lets a decision model pick one target by its `rubric`, is allowed only on the first tier. Valid values are `configured`, `weighted_affinity`, `classified`. Defaults to `"configured"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#ordering | AiGatewayRoutingRule#ordering}

---

### AiGatewayRoutingRuleTiersClassifier <a name="AiGatewayRoutingRuleTiersClassifier" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier.Initializer"></a>

```typescript
import { aiGatewayRoutingRule } from '@cdktn/provider-datadog'

const aiGatewayRoutingRuleTiersClassifier: aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier.property.model">model</a></code> | <code>string</code> | Canonical name of the decision model on that provider. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier.property.provider">provider</a></code> | <code>string</code> | Slug of the provider that serves the decision model. It must be an OpenAI, Baseten, or TypeSafe provider. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier.property.confidenceThreshold">confidenceThreshold</a></code> | <code>number</code> | Minimum confidence that the picked target must reach. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier.property.context">context</a></code> | <code>string</code> | Prompt that tells the decision model about the rule's traffic, up to 2000 characters. |

---

##### `model`<sup>Required</sup> <a name="model" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier.property.model"></a>

```typescript
public readonly model: string;
```

- *Type:* string

Canonical name of the decision model on that provider.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#model | AiGatewayRoutingRule#model}

---

##### `provider`<sup>Required</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier.property.provider"></a>

```typescript
public readonly provider: string;
```

- *Type:* string

Slug of the provider that serves the decision model. It must be an OpenAI, Baseten, or TypeSafe provider.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#provider | AiGatewayRoutingRule#provider}

---

##### `confidenceThreshold`<sup>Optional</sup> <a name="confidenceThreshold" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier.property.confidenceThreshold"></a>

```typescript
public readonly confidenceThreshold: number;
```

- *Type:* number

Minimum confidence that the picked target must reach.

If the confidence is lower, the request goes to the default target. Value must be between 0.000000 and 1.000000. Defaults to `0.5`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#confidence_threshold | AiGatewayRoutingRule#confidence_threshold}

---

##### `context`<sup>Optional</sup> <a name="context" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier.property.context"></a>

```typescript
public readonly context: string;
```

- *Type:* string

Prompt that tells the decision model about the rule's traffic, up to 2000 characters.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#context | AiGatewayRoutingRule#context}

---

### AiGatewayRoutingRuleTiersTargets <a name="AiGatewayRoutingRuleTiersTargets" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets.Initializer"></a>

```typescript
import { aiGatewayRoutingRule } from '@cdktn/provider-datadog'

const aiGatewayRoutingRuleTiersTargets: aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets.property.default">default</a></code> | <code>boolean \| cdktn.IResolvable</code> | Marks the default target of a `classified` tier, which receives requests that don't match any rubric. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets.property.model">model</a></code> | <code>string</code> | Model to route to. Required for a model target. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets.property.provider">provider</a></code> | <code>string</code> | Slug of the provider to route to, or `*` to route to any provider that serves the model. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets.property.reasoningLevel">reasoningLevel</a></code> | <code>string</code> | Reasoning effort override for a model target. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets.property.routingRule">routingRule</a></code> | <code>string</code> | Slug of another routing rule to route to. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets.property.rubric">rubric</a></code> | <code>string</code> | Description of when the decision model should pick this target, up to 300 characters. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets.property.weight">weight</a></code> | <code>number</code> | Relative weight of the target in a `weighted_affinity` tier. |

---

##### `default`<sup>Optional</sup> <a name="default" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets.property.default"></a>

```typescript
public readonly default: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Marks the default target of a `classified` tier, which receives requests that don't match any rubric.

Each `classified` tier must have exactly one default target.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#default | AiGatewayRoutingRule#default}

---

##### `model`<sup>Optional</sup> <a name="model" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets.property.model"></a>

```typescript
public readonly model: string;
```

- *Type:* string

Model to route to. Required for a model target.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#model | AiGatewayRoutingRule#model}

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets.property.provider"></a>

```typescript
public readonly provider: string;
```

- *Type:* string

Slug of the provider to route to, or `*` to route to any provider that serves the model.

Required for a model target.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#provider | AiGatewayRoutingRule#provider}

---

##### `reasoningLevel`<sup>Optional</sup> <a name="reasoningLevel" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets.property.reasoningLevel"></a>

```typescript
public readonly reasoningLevel: string;
```

- *Type:* string

Reasoning effort override for a model target.

When unset, the caller's and provider's defaults apply. Valid values are `none`, `minimal`, `low`, `medium`, `high`, `xhigh`, `max`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#reasoning_level | AiGatewayRoutingRule#reasoning_level}

---

##### `routingRule`<sup>Optional</sup> <a name="routingRule" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets.property.routingRule"></a>

```typescript
public readonly routingRule: string;
```

- *Type:* string

Slug of another routing rule to route to.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#routing_rule | AiGatewayRoutingRule#routing_rule}

---

##### `rubric`<sup>Optional</sup> <a name="rubric" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets.property.rubric"></a>

```typescript
public readonly rubric: string;
```

- *Type:* string

Description of when the decision model should pick this target, up to 300 characters.

Required on every target of a `classified` tier except the default one, and not allowed in other tiers.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#rubric | AiGatewayRoutingRule#rubric}

---

##### `weight`<sup>Optional</sup> <a name="weight" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets.property.weight"></a>

```typescript
public readonly weight: number;
```

- *Type:* number

Relative weight of the target in a `weighted_affinity` tier.

The API uses 1 when it's unset. Not allowed in other tiers. Value must be between 1 and 10000.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#weight | AiGatewayRoutingRule#weight}

---

## Classes <a name="Classes" id="Classes"></a>

### AiGatewayRoutingRuleTiersClassifierOutputReference <a name="AiGatewayRoutingRuleTiersClassifierOutputReference" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.Initializer"></a>

```typescript
import { aiGatewayRoutingRule } from '@cdktn/provider-datadog'

new aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.resetConfidenceThreshold">resetConfidenceThreshold</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.resetContext">resetContext</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetConfidenceThreshold` <a name="resetConfidenceThreshold" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.resetConfidenceThreshold"></a>

```typescript
public resetConfidenceThreshold(): void
```

##### `resetContext` <a name="resetContext" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.resetContext"></a>

```typescript
public resetContext(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.confidenceThresholdInput">confidenceThresholdInput</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.contextInput">contextInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.modelInput">modelInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.providerInput">providerInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.confidenceThreshold">confidenceThreshold</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.context">context</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.model">model</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.provider">provider</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier">AiGatewayRoutingRuleTiersClassifier</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `confidenceThresholdInput`<sup>Optional</sup> <a name="confidenceThresholdInput" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.confidenceThresholdInput"></a>

```typescript
public readonly confidenceThresholdInput: number;
```

- *Type:* number

---

##### `contextInput`<sup>Optional</sup> <a name="contextInput" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.contextInput"></a>

```typescript
public readonly contextInput: string;
```

- *Type:* string

---

##### `modelInput`<sup>Optional</sup> <a name="modelInput" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.modelInput"></a>

```typescript
public readonly modelInput: string;
```

- *Type:* string

---

##### `providerInput`<sup>Optional</sup> <a name="providerInput" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.providerInput"></a>

```typescript
public readonly providerInput: string;
```

- *Type:* string

---

##### `confidenceThreshold`<sup>Required</sup> <a name="confidenceThreshold" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.confidenceThreshold"></a>

```typescript
public readonly confidenceThreshold: number;
```

- *Type:* number

---

##### `context`<sup>Required</sup> <a name="context" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.context"></a>

```typescript
public readonly context: string;
```

- *Type:* string

---

##### `model`<sup>Required</sup> <a name="model" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.model"></a>

```typescript
public readonly model: string;
```

- *Type:* string

---

##### `provider`<sup>Required</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.provider"></a>

```typescript
public readonly provider: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | AiGatewayRoutingRuleTiersClassifier;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier">AiGatewayRoutingRuleTiersClassifier</a>

---


### AiGatewayRoutingRuleTiersList <a name="AiGatewayRoutingRuleTiersList" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.Initializer"></a>

```typescript
import { aiGatewayRoutingRule } from '@cdktn/provider-datadog'

new aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.get"></a>

```typescript
public get(index: number): AiGatewayRoutingRuleTiersOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers">AiGatewayRoutingRuleTiers</a>[]</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | AiGatewayRoutingRuleTiers[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers">AiGatewayRoutingRuleTiers</a>[]

---


### AiGatewayRoutingRuleTiersOutputReference <a name="AiGatewayRoutingRuleTiersOutputReference" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.Initializer"></a>

```typescript
import { aiGatewayRoutingRule } from '@cdktn/provider-datadog'

new aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.putClassifier">putClassifier</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.putTargets">putTargets</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.resetClassifier">resetClassifier</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.resetOrdering">resetOrdering</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putClassifier` <a name="putClassifier" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.putClassifier"></a>

```typescript
public putClassifier(value: AiGatewayRoutingRuleTiersClassifier): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.putClassifier.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier">AiGatewayRoutingRuleTiersClassifier</a>

---

##### `putTargets` <a name="putTargets" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.putTargets"></a>

```typescript
public putTargets(value: IResolvable | AiGatewayRoutingRuleTiersTargets[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.putTargets.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets">AiGatewayRoutingRuleTiersTargets</a>[]

---

##### `resetClassifier` <a name="resetClassifier" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.resetClassifier"></a>

```typescript
public resetClassifier(): void
```

##### `resetOrdering` <a name="resetOrdering" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.resetOrdering"></a>

```typescript
public resetOrdering(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.classifier">classifier</a></code> | <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference">AiGatewayRoutingRuleTiersClassifierOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.targets">targets</a></code> | <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList">AiGatewayRoutingRuleTiersTargetsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.classifierInput">classifierInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier">AiGatewayRoutingRuleTiersClassifier</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.orderingInput">orderingInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.targetsInput">targetsInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets">AiGatewayRoutingRuleTiersTargets</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.ordering">ordering</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers">AiGatewayRoutingRuleTiers</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `classifier`<sup>Required</sup> <a name="classifier" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.classifier"></a>

```typescript
public readonly classifier: AiGatewayRoutingRuleTiersClassifierOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference">AiGatewayRoutingRuleTiersClassifierOutputReference</a>

---

##### `targets`<sup>Required</sup> <a name="targets" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.targets"></a>

```typescript
public readonly targets: AiGatewayRoutingRuleTiersTargetsList;
```

- *Type:* <a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList">AiGatewayRoutingRuleTiersTargetsList</a>

---

##### `classifierInput`<sup>Optional</sup> <a name="classifierInput" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.classifierInput"></a>

```typescript
public readonly classifierInput: IResolvable | AiGatewayRoutingRuleTiersClassifier;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier">AiGatewayRoutingRuleTiersClassifier</a>

---

##### `orderingInput`<sup>Optional</sup> <a name="orderingInput" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.orderingInput"></a>

```typescript
public readonly orderingInput: string;
```

- *Type:* string

---

##### `targetsInput`<sup>Optional</sup> <a name="targetsInput" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.targetsInput"></a>

```typescript
public readonly targetsInput: IResolvable | AiGatewayRoutingRuleTiersTargets[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets">AiGatewayRoutingRuleTiersTargets</a>[]

---

##### `ordering`<sup>Required</sup> <a name="ordering" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.ordering"></a>

```typescript
public readonly ordering: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | AiGatewayRoutingRuleTiers;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers">AiGatewayRoutingRuleTiers</a>

---


### AiGatewayRoutingRuleTiersTargetsList <a name="AiGatewayRoutingRuleTiersTargetsList" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.Initializer"></a>

```typescript
import { aiGatewayRoutingRule } from '@cdktn/provider-datadog'

new aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.get"></a>

```typescript
public get(index: number): AiGatewayRoutingRuleTiersTargetsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets">AiGatewayRoutingRuleTiersTargets</a>[]</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | AiGatewayRoutingRuleTiersTargets[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets">AiGatewayRoutingRuleTiersTargets</a>[]

---


### AiGatewayRoutingRuleTiersTargetsOutputReference <a name="AiGatewayRoutingRuleTiersTargetsOutputReference" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.Initializer"></a>

```typescript
import { aiGatewayRoutingRule } from '@cdktn/provider-datadog'

new aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resetDefault">resetDefault</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resetModel">resetModel</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resetProvider">resetProvider</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resetReasoningLevel">resetReasoningLevel</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resetRoutingRule">resetRoutingRule</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resetRubric">resetRubric</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resetWeight">resetWeight</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetDefault` <a name="resetDefault" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resetDefault"></a>

```typescript
public resetDefault(): void
```

##### `resetModel` <a name="resetModel" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resetModel"></a>

```typescript
public resetModel(): void
```

##### `resetProvider` <a name="resetProvider" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resetProvider"></a>

```typescript
public resetProvider(): void
```

##### `resetReasoningLevel` <a name="resetReasoningLevel" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resetReasoningLevel"></a>

```typescript
public resetReasoningLevel(): void
```

##### `resetRoutingRule` <a name="resetRoutingRule" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resetRoutingRule"></a>

```typescript
public resetRoutingRule(): void
```

##### `resetRubric` <a name="resetRubric" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resetRubric"></a>

```typescript
public resetRubric(): void
```

##### `resetWeight` <a name="resetWeight" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resetWeight"></a>

```typescript
public resetWeight(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.defaultInput">defaultInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.modelInput">modelInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.providerInput">providerInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.reasoningLevelInput">reasoningLevelInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.routingRuleInput">routingRuleInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.rubricInput">rubricInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.weightInput">weightInput</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.default">default</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.model">model</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.provider">provider</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.reasoningLevel">reasoningLevel</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.routingRule">routingRule</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.rubric">rubric</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.weight">weight</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets">AiGatewayRoutingRuleTiersTargets</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `defaultInput`<sup>Optional</sup> <a name="defaultInput" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.defaultInput"></a>

```typescript
public readonly defaultInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `modelInput`<sup>Optional</sup> <a name="modelInput" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.modelInput"></a>

```typescript
public readonly modelInput: string;
```

- *Type:* string

---

##### `providerInput`<sup>Optional</sup> <a name="providerInput" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.providerInput"></a>

```typescript
public readonly providerInput: string;
```

- *Type:* string

---

##### `reasoningLevelInput`<sup>Optional</sup> <a name="reasoningLevelInput" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.reasoningLevelInput"></a>

```typescript
public readonly reasoningLevelInput: string;
```

- *Type:* string

---

##### `routingRuleInput`<sup>Optional</sup> <a name="routingRuleInput" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.routingRuleInput"></a>

```typescript
public readonly routingRuleInput: string;
```

- *Type:* string

---

##### `rubricInput`<sup>Optional</sup> <a name="rubricInput" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.rubricInput"></a>

```typescript
public readonly rubricInput: string;
```

- *Type:* string

---

##### `weightInput`<sup>Optional</sup> <a name="weightInput" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.weightInput"></a>

```typescript
public readonly weightInput: number;
```

- *Type:* number

---

##### `default`<sup>Required</sup> <a name="default" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.default"></a>

```typescript
public readonly default: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `model`<sup>Required</sup> <a name="model" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.model"></a>

```typescript
public readonly model: string;
```

- *Type:* string

---

##### `provider`<sup>Required</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.provider"></a>

```typescript
public readonly provider: string;
```

- *Type:* string

---

##### `reasoningLevel`<sup>Required</sup> <a name="reasoningLevel" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.reasoningLevel"></a>

```typescript
public readonly reasoningLevel: string;
```

- *Type:* string

---

##### `routingRule`<sup>Required</sup> <a name="routingRule" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.routingRule"></a>

```typescript
public readonly routingRule: string;
```

- *Type:* string

---

##### `rubric`<sup>Required</sup> <a name="rubric" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.rubric"></a>

```typescript
public readonly rubric: string;
```

- *Type:* string

---

##### `weight`<sup>Required</sup> <a name="weight" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.weight"></a>

```typescript
public readonly weight: number;
```

- *Type:* number

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | AiGatewayRoutingRuleTiersTargets;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets">AiGatewayRoutingRuleTiersTargets</a>

---



