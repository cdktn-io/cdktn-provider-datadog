# `securityFindingsNotificationRule` Submodule <a name="`securityFindingsNotificationRule` Submodule" id="@cdktn/provider-datadog.securityFindingsNotificationRule"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### SecurityFindingsNotificationRule <a name="SecurityFindingsNotificationRule" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_findings_notification_rule | datadog_security_findings_notification_rule}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.Initializer"></a>

```typescript
import { securityFindingsNotificationRule } from '@cdktn/provider-datadog'

new securityFindingsNotificationRule.SecurityFindingsNotificationRule(scope: Construct, id: string, config: SecurityFindingsNotificationRuleConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleConfig">SecurityFindingsNotificationRuleConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleConfig">SecurityFindingsNotificationRuleConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.putAggregation">putAggregation</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.putRouting">putRouting</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.putRule">putRule</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.resetEnabled">resetEnabled</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.addMoveTarget"></a>

```typescript
public addMoveTarget(moveTarget: string): void
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.hasResourceMove"></a>

```typescript
public hasResourceMove(): TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.importFrom"></a>

```typescript
public importFrom(id: string, provider?: TerraformProvider): void
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.importFrom.parameter.id"></a>

- *Type:* string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.moveFromId"></a>

```typescript
public moveFromId(id: string): void
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.moveTo"></a>

```typescript
public moveTo(moveTarget: string, index?: string | number): void
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.moveTo.parameter.index"></a>

- *Type:* string | number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.moveToId"></a>

```typescript
public moveToId(id: string): void
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putAggregation` <a name="putAggregation" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.putAggregation"></a>

```typescript
public putAggregation(value: SecurityFindingsNotificationRuleAggregation): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.putAggregation.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregation">SecurityFindingsNotificationRuleAggregation</a>

---

##### `putRouting` <a name="putRouting" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.putRouting"></a>

```typescript
public putRouting(value: SecurityFindingsNotificationRuleRouting): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.putRouting.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRouting">SecurityFindingsNotificationRuleRouting</a>

---

##### `putRule` <a name="putRule" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.putRule"></a>

```typescript
public putRule(value: SecurityFindingsNotificationRuleRule): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.putRule.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRule">SecurityFindingsNotificationRuleRule</a>

---

##### `resetEnabled` <a name="resetEnabled" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.resetEnabled"></a>

```typescript
public resetEnabled(): void
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a SecurityFindingsNotificationRule resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.isConstruct"></a>

```typescript
import { securityFindingsNotificationRule } from '@cdktn/provider-datadog'

securityFindingsNotificationRule.SecurityFindingsNotificationRule.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.isTerraformElement"></a>

```typescript
import { securityFindingsNotificationRule } from '@cdktn/provider-datadog'

securityFindingsNotificationRule.SecurityFindingsNotificationRule.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.isTerraformResource"></a>

```typescript
import { securityFindingsNotificationRule } from '@cdktn/provider-datadog'

securityFindingsNotificationRule.SecurityFindingsNotificationRule.isTerraformResource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.isTerraformResource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.generateConfigForImport"></a>

```typescript
import { securityFindingsNotificationRule } from '@cdktn/provider-datadog'

securityFindingsNotificationRule.SecurityFindingsNotificationRule.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a SecurityFindingsNotificationRule resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the SecurityFindingsNotificationRule to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing SecurityFindingsNotificationRule that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_findings_notification_rule#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the SecurityFindingsNotificationRule to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.aggregation">aggregation</a></code> | <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference">SecurityFindingsNotificationRuleAggregationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.createdAt">createdAt</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.createdBy">createdBy</a></code> | <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference">SecurityFindingsNotificationRuleCreatedByOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.modifiedAt">modifiedAt</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.modifiedBy">modifiedBy</a></code> | <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference">SecurityFindingsNotificationRuleCreatedByOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.routing">routing</a></code> | <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference">SecurityFindingsNotificationRuleRoutingOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.rule">rule</a></code> | <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference">SecurityFindingsNotificationRuleRuleOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.aggregationInput">aggregationInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregation">SecurityFindingsNotificationRuleAggregation</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.enabledInput">enabledInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.nameInput">nameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.routingInput">routingInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRouting">SecurityFindingsNotificationRuleRouting</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.ruleInput">ruleInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRule">SecurityFindingsNotificationRuleRule</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.enabled">enabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.name">name</a></code> | <code>string</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `aggregation`<sup>Required</sup> <a name="aggregation" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.aggregation"></a>

```typescript
public readonly aggregation: SecurityFindingsNotificationRuleAggregationOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference">SecurityFindingsNotificationRuleAggregationOutputReference</a>

---

##### `createdAt`<sup>Required</sup> <a name="createdAt" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.createdAt"></a>

```typescript
public readonly createdAt: number;
```

- *Type:* number

---

##### `createdBy`<sup>Required</sup> <a name="createdBy" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.createdBy"></a>

```typescript
public readonly createdBy: SecurityFindingsNotificationRuleCreatedByOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference">SecurityFindingsNotificationRuleCreatedByOutputReference</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

##### `modifiedAt`<sup>Required</sup> <a name="modifiedAt" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.modifiedAt"></a>

```typescript
public readonly modifiedAt: number;
```

- *Type:* number

---

##### `modifiedBy`<sup>Required</sup> <a name="modifiedBy" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.modifiedBy"></a>

```typescript
public readonly modifiedBy: SecurityFindingsNotificationRuleCreatedByOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference">SecurityFindingsNotificationRuleCreatedByOutputReference</a>

---

##### `routing`<sup>Required</sup> <a name="routing" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.routing"></a>

```typescript
public readonly routing: SecurityFindingsNotificationRuleRoutingOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference">SecurityFindingsNotificationRuleRoutingOutputReference</a>

---

##### `rule`<sup>Required</sup> <a name="rule" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.rule"></a>

```typescript
public readonly rule: SecurityFindingsNotificationRuleRuleOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference">SecurityFindingsNotificationRuleRuleOutputReference</a>

---

##### `aggregationInput`<sup>Optional</sup> <a name="aggregationInput" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.aggregationInput"></a>

```typescript
public readonly aggregationInput: IResolvable | SecurityFindingsNotificationRuleAggregation;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregation">SecurityFindingsNotificationRuleAggregation</a>

---

##### `enabledInput`<sup>Optional</sup> <a name="enabledInput" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.enabledInput"></a>

```typescript
public readonly enabledInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.nameInput"></a>

```typescript
public readonly nameInput: string;
```

- *Type:* string

---

##### `routingInput`<sup>Optional</sup> <a name="routingInput" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.routingInput"></a>

```typescript
public readonly routingInput: IResolvable | SecurityFindingsNotificationRuleRouting;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRouting">SecurityFindingsNotificationRuleRouting</a>

---

##### `ruleInput`<sup>Optional</sup> <a name="ruleInput" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.ruleInput"></a>

```typescript
public readonly ruleInput: IResolvable | SecurityFindingsNotificationRuleRule;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRule">SecurityFindingsNotificationRuleRule</a>

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.enabled"></a>

```typescript
public readonly enabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### SecurityFindingsNotificationRuleAggregation <a name="SecurityFindingsNotificationRuleAggregation" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregation"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregation.Initializer"></a>

```typescript
import { securityFindingsNotificationRule } from '@cdktn/provider-datadog'

const securityFindingsNotificationRuleAggregation: securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregation = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregation.property.window">window</a></code> | <code>number</code> | The time window in milliseconds during which new findings are grouped into one notification. |

---

##### `window`<sup>Required</sup> <a name="window" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregation.property.window"></a>

```typescript
public readonly window: number;
```

- *Type:* number

The time window in milliseconds during which new findings are grouped into one notification.

`0` sends one notification per new finding. Any other value must be between `1800000` (30 minutes) and `1209600000` (14 days), both bounds included; values between `1` and `1799999` are not supported. Must be `0` when the routing mode is `dynamic`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_findings_notification_rule#window | SecurityFindingsNotificationRule#window}

---

### SecurityFindingsNotificationRuleConfig <a name="SecurityFindingsNotificationRuleConfig" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleConfig.Initializer"></a>

```typescript
import { securityFindingsNotificationRule } from '@cdktn/provider-datadog'

const securityFindingsNotificationRuleConfig: securityFindingsNotificationRule.SecurityFindingsNotificationRuleConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleConfig.property.aggregation">aggregation</a></code> | <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregation">SecurityFindingsNotificationRuleAggregation</a></code> | How the rule groups notifications. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleConfig.property.name">name</a></code> | <code>string</code> | The name of the notification rule. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleConfig.property.routing">routing</a></code> | <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRouting">SecurityFindingsNotificationRuleRouting</a></code> | The routing configuration for the notification rule: either manual routing with the targets to notify, or dynamic routing with a fallback target. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleConfig.property.rule">rule</a></code> | <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRule">SecurityFindingsNotificationRuleRule</a></code> | The findings the rule sends notifications for, by finding types and an optional search query. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleConfig.property.enabled">enabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | Whether the notification rule is enabled. When `false`, the rule doesn't generate notifications. Defaults to `true`. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `aggregation`<sup>Required</sup> <a name="aggregation" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleConfig.property.aggregation"></a>

```typescript
public readonly aggregation: SecurityFindingsNotificationRuleAggregation;
```

- *Type:* <a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregation">SecurityFindingsNotificationRuleAggregation</a>

How the rule groups notifications.

When the window is not `0`, all new findings within the window are sent as one notification.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_findings_notification_rule#aggregation | SecurityFindingsNotificationRule#aggregation}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleConfig.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

The name of the notification rule.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_findings_notification_rule#name | SecurityFindingsNotificationRule#name}

---

##### `routing`<sup>Required</sup> <a name="routing" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleConfig.property.routing"></a>

```typescript
public readonly routing: SecurityFindingsNotificationRuleRouting;
```

- *Type:* <a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRouting">SecurityFindingsNotificationRuleRouting</a>

The routing configuration for the notification rule: either manual routing with the targets to notify, or dynamic routing with a fallback target.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_findings_notification_rule#routing | SecurityFindingsNotificationRule#routing}

---

##### `rule`<sup>Required</sup> <a name="rule" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleConfig.property.rule"></a>

```typescript
public readonly rule: SecurityFindingsNotificationRuleRule;
```

- *Type:* <a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRule">SecurityFindingsNotificationRuleRule</a>

The findings the rule sends notifications for, by finding types and an optional search query.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_findings_notification_rule#rule | SecurityFindingsNotificationRule#rule}

---

##### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleConfig.property.enabled"></a>

```typescript
public readonly enabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Whether the notification rule is enabled. When `false`, the rule doesn't generate notifications. Defaults to `true`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_findings_notification_rule#enabled | SecurityFindingsNotificationRule#enabled}

---

### SecurityFindingsNotificationRuleCreatedBy <a name="SecurityFindingsNotificationRuleCreatedBy" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedBy"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedBy.Initializer"></a>

```typescript
import { securityFindingsNotificationRule } from '@cdktn/provider-datadog'

const securityFindingsNotificationRuleCreatedBy: securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedBy = { ... }
```


### SecurityFindingsNotificationRuleModifiedBy <a name="SecurityFindingsNotificationRuleModifiedBy" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleModifiedBy"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleModifiedBy.Initializer"></a>

```typescript
import { securityFindingsNotificationRule } from '@cdktn/provider-datadog'

const securityFindingsNotificationRuleModifiedBy: securityFindingsNotificationRule.SecurityFindingsNotificationRuleModifiedBy = { ... }
```


### SecurityFindingsNotificationRuleRouting <a name="SecurityFindingsNotificationRuleRouting" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRouting"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRouting.Initializer"></a>

```typescript
import { securityFindingsNotificationRule } from '@cdktn/provider-datadog'

const securityFindingsNotificationRuleRouting: securityFindingsNotificationRule.SecurityFindingsNotificationRuleRouting = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRouting.property.mode">mode</a></code> | <code>string</code> | The routing mode for the notification rule: `manual` sends notifications to the configured targets, `dynamic` sends them to the team attached to the finding. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRouting.property.fallback">fallback</a></code> | <code>string</code> | The target notified when the finding cannot be routed to a team. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRouting.property.targets">targets</a></code> | <code>string[]</code> | The targets to notify when the routing mode is `manual`. |

---

##### `mode`<sup>Required</sup> <a name="mode" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRouting.property.mode"></a>

```typescript
public readonly mode: string;
```

- *Type:* string

The routing mode for the notification rule: `manual` sends notifications to the configured targets, `dynamic` sends them to the team attached to the finding.

Valid values are `manual`, `dynamic`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_findings_notification_rule#mode | SecurityFindingsNotificationRule#mode}

---

##### `fallback`<sup>Optional</sup> <a name="fallback" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRouting.property.fallback"></a>

```typescript
public readonly fallback: string;
```

- *Type:* string

The target notified when the finding cannot be routed to a team.

It accepts the same target types as `targets`. Case, incident, Jira, and Linear targets are not supported. Webhook targets are not available to organizations with HIPAA security restrictions enabled: the request returns 403. Datadog can lift the restriction on request. Required when the mode is `dynamic`, not allowed when the mode is `manual`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_findings_notification_rule#fallback | SecurityFindingsNotificationRule#fallback}

---

##### `targets`<sup>Optional</sup> <a name="targets" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRouting.property.targets"></a>

```typescript
public readonly targets: string[];
```

- *Type:* string[]

The targets to notify when the routing mode is `manual`.

Target types include email addresses, Slack channels, and PagerDuty services. Targets that rely on an integration only receive notifications when it is set up. Case, incident, Jira, and Linear targets are not supported; to create tickets automatically, use the `datadog_security_findings_ticket_creation_rule` resource. Workflow targets are not allowed when the aggregation window is not `0`. Webhook targets are not available to organizations with HIPAA security restrictions enabled: the request returns 403. Datadog can lift the restriction on request. Required when the mode is `manual`, not allowed when the mode is `dynamic`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_findings_notification_rule#targets | SecurityFindingsNotificationRule#targets}

---

### SecurityFindingsNotificationRuleRule <a name="SecurityFindingsNotificationRuleRule" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRule"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRule.Initializer"></a>

```typescript
import { securityFindingsNotificationRule } from '@cdktn/provider-datadog'

const securityFindingsNotificationRuleRule: securityFindingsNotificationRule.SecurityFindingsNotificationRuleRule = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRule.property.findingTypes">findingTypes</a></code> | <code>string[]</code> | The finding types that the notification rule applies to. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRule.property.query">query</a></code> | <code>string</code> | The search query following the findings search syntax. |

---

##### `findingTypes`<sup>Required</sup> <a name="findingTypes" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRule.property.findingTypes"></a>

```typescript
public readonly findingTypes: string[];
```

- *Type:* string[]

The finding types that the notification rule applies to.

The rule matches any finding whose type is in the list. At least one is required, and each type may appear only once. Allowed values: `api_security`, `attack_path`, `host_and_container_vulnerability`, `iac_misconfiguration`, `identity_risk`, `library_vulnerability`, `misconfiguration`, `runtime_code_vulnerability`, `secret`, `sensitive_data`, `static_code_vulnerability`, and `workload_activity`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_findings_notification_rule#finding_types | SecurityFindingsNotificationRule#finding_types}

---

##### `query`<sup>Optional</sup> <a name="query" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRule.property.query"></a>

```typescript
public readonly query: string;
```

- *Type:* string

The search query following the findings search syntax.

Severity can be filtered directly in the query, for example `@severity:critical`. When empty, the rule matches all findings of the selected finding types. The `@workflow.*` and `@_dd.*` namespaces and the `@compliance.evaluation` and `@status` fields are not permitted. For a reference of available fields, see the [Security Findings schema documentation](https://docs.datadoghq.com/security/guide/findings-schema/). Defaults to `""`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_findings_notification_rule#query | SecurityFindingsNotificationRule#query}

---

## Classes <a name="Classes" id="Classes"></a>

### SecurityFindingsNotificationRuleAggregationOutputReference <a name="SecurityFindingsNotificationRuleAggregationOutputReference" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.Initializer"></a>

```typescript
import { securityFindingsNotificationRule } from '@cdktn/provider-datadog'

new securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.property.windowInput">windowInput</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.property.window">window</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregation">SecurityFindingsNotificationRuleAggregation</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `windowInput`<sup>Optional</sup> <a name="windowInput" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.property.windowInput"></a>

```typescript
public readonly windowInput: number;
```

- *Type:* number

---

##### `window`<sup>Required</sup> <a name="window" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.property.window"></a>

```typescript
public readonly window: number;
```

- *Type:* number

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | SecurityFindingsNotificationRuleAggregation;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregation">SecurityFindingsNotificationRuleAggregation</a>

---


### SecurityFindingsNotificationRuleCreatedByOutputReference <a name="SecurityFindingsNotificationRuleCreatedByOutputReference" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.Initializer"></a>

```typescript
import { securityFindingsNotificationRule } from '@cdktn/provider-datadog'

new securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.property.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.property.name">name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedBy">SecurityFindingsNotificationRuleCreatedBy</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: SecurityFindingsNotificationRuleCreatedBy;
```

- *Type:* <a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedBy">SecurityFindingsNotificationRuleCreatedBy</a>

---


### SecurityFindingsNotificationRuleRoutingOutputReference <a name="SecurityFindingsNotificationRuleRoutingOutputReference" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.Initializer"></a>

```typescript
import { securityFindingsNotificationRule } from '@cdktn/provider-datadog'

new securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.resetFallback">resetFallback</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.resetTargets">resetTargets</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetFallback` <a name="resetFallback" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.resetFallback"></a>

```typescript
public resetFallback(): void
```

##### `resetTargets` <a name="resetTargets" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.resetTargets"></a>

```typescript
public resetTargets(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.property.fallbackInput">fallbackInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.property.modeInput">modeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.property.targetsInput">targetsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.property.fallback">fallback</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.property.mode">mode</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.property.targets">targets</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRouting">SecurityFindingsNotificationRuleRouting</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `fallbackInput`<sup>Optional</sup> <a name="fallbackInput" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.property.fallbackInput"></a>

```typescript
public readonly fallbackInput: string;
```

- *Type:* string

---

##### `modeInput`<sup>Optional</sup> <a name="modeInput" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.property.modeInput"></a>

```typescript
public readonly modeInput: string;
```

- *Type:* string

---

##### `targetsInput`<sup>Optional</sup> <a name="targetsInput" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.property.targetsInput"></a>

```typescript
public readonly targetsInput: string[];
```

- *Type:* string[]

---

##### `fallback`<sup>Required</sup> <a name="fallback" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.property.fallback"></a>

```typescript
public readonly fallback: string;
```

- *Type:* string

---

##### `mode`<sup>Required</sup> <a name="mode" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.property.mode"></a>

```typescript
public readonly mode: string;
```

- *Type:* string

---

##### `targets`<sup>Required</sup> <a name="targets" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.property.targets"></a>

```typescript
public readonly targets: string[];
```

- *Type:* string[]

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | SecurityFindingsNotificationRuleRouting;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRouting">SecurityFindingsNotificationRuleRouting</a>

---


### SecurityFindingsNotificationRuleRuleOutputReference <a name="SecurityFindingsNotificationRuleRuleOutputReference" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.Initializer"></a>

```typescript
import { securityFindingsNotificationRule } from '@cdktn/provider-datadog'

new securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.resetQuery">resetQuery</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetQuery` <a name="resetQuery" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.resetQuery"></a>

```typescript
public resetQuery(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.property.findingTypesInput">findingTypesInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.property.queryInput">queryInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.property.findingTypes">findingTypes</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.property.query">query</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRule">SecurityFindingsNotificationRuleRule</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `findingTypesInput`<sup>Optional</sup> <a name="findingTypesInput" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.property.findingTypesInput"></a>

```typescript
public readonly findingTypesInput: string[];
```

- *Type:* string[]

---

##### `queryInput`<sup>Optional</sup> <a name="queryInput" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.property.queryInput"></a>

```typescript
public readonly queryInput: string;
```

- *Type:* string

---

##### `findingTypes`<sup>Required</sup> <a name="findingTypes" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.property.findingTypes"></a>

```typescript
public readonly findingTypes: string[];
```

- *Type:* string[]

---

##### `query`<sup>Required</sup> <a name="query" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.property.query"></a>

```typescript
public readonly query: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | SecurityFindingsNotificationRuleRule;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRule">SecurityFindingsNotificationRuleRule</a>

---



