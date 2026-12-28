# `actionConnection` Submodule <a name="`actionConnection` Submodule" id="@cdktn/provider-datadog.actionConnection"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### ActionConnection <a name="ActionConnection" id="@cdktn/provider-datadog.actionConnection.ActionConnection"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection | datadog_action_connection}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.actionConnection.ActionConnection.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

new actionConnection.ActionConnection(scope: Construct, id: string, config: ActionConnectionConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfig">ActionConnectionConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.actionConnection.ActionConnection.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.actionConnection.ActionConnection.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-datadog.actionConnection.ActionConnection.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfig">ActionConnectionConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.putAnthropic">putAnthropic</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.putAsana">putAsana</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.putAws">putAws</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.putAzure">putAzure</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.putCircleCi">putCircleCi</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.putClickup">putClickup</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.putCloudflare">putCloudflare</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.putConfigCat">putConfigCat</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.putDatadog">putDatadog</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.putExternalSecretsManager">putExternalSecretsManager</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.putFastly">putFastly</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.putFreshservice">putFreshservice</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.putGcp">putGcp</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.putGemini">putGemini</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.putGitlab">putGitlab</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.putGreyNoise">putGreyNoise</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.putHttp">putHttp</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.putLaunchDarkly">putLaunchDarkly</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.putNotion">putNotion</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.putOkta">putOkta</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.putOpenai">putOpenai</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.putServiceNow">putServiceNow</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.putSplit">putSplit</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.putStatsig">putStatsig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.putVirusTotal">putVirusTotal</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.resetAnthropic">resetAnthropic</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.resetAsana">resetAsana</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.resetAws">resetAws</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.resetAzure">resetAzure</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.resetCircleCi">resetCircleCi</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.resetClickup">resetClickup</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.resetCloudflare">resetCloudflare</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.resetConfigCat">resetConfigCat</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.resetDatadog">resetDatadog</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.resetExternalSecretsManager">resetExternalSecretsManager</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.resetFastly">resetFastly</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.resetFreshservice">resetFreshservice</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.resetGcp">resetGcp</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.resetGemini">resetGemini</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.resetGitlab">resetGitlab</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.resetGreyNoise">resetGreyNoise</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.resetHttp">resetHttp</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.resetLaunchDarkly">resetLaunchDarkly</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.resetNotion">resetNotion</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.resetOkta">resetOkta</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.resetOpenai">resetOpenai</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.resetServiceNow">resetServiceNow</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.resetSplit">resetSplit</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.resetStatsig">resetStatsig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.resetTags">resetTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.resetVirusTotal">resetVirusTotal</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.actionConnection.ActionConnection.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.actionConnection.ActionConnection.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.actionConnection.ActionConnection.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-datadog.actionConnection.ActionConnection.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.actionConnection.ActionConnection.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnection.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-datadog.actionConnection.ActionConnection.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.actionConnection.ActionConnection.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-datadog.actionConnection.ActionConnection.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-datadog.actionConnection.ActionConnection.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-datadog.actionConnection.ActionConnection.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-datadog.actionConnection.ActionConnection.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-datadog.actionConnection.ActionConnection.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.actionConnection.ActionConnection.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-datadog.actionConnection.ActionConnection.addMoveTarget"></a>

```typescript
public addMoveTarget(moveTarget: string): void
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.actionConnection.ActionConnection.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnection.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnection.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnection.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnection.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnection.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnection.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnection.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnection.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnection.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnection.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnection.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnection.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnection.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnection.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnection.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnection.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnection.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnection.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-datadog.actionConnection.ActionConnection.hasResourceMove"></a>

```typescript
public hasResourceMove(): TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-datadog.actionConnection.ActionConnection.importFrom"></a>

```typescript
public importFrom(id: string, provider?: TerraformProvider): void
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.actionConnection.ActionConnection.importFrom.parameter.id"></a>

- *Type:* string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.actionConnection.ActionConnection.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-datadog.actionConnection.ActionConnection.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.actionConnection.ActionConnection.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnection.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnection.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-datadog.actionConnection.ActionConnection.moveFromId"></a>

```typescript
public moveFromId(id: string): void
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.actionConnection.ActionConnection.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-datadog.actionConnection.ActionConnection.moveTo"></a>

```typescript
public moveTo(moveTarget: string, index?: string | number): void
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.actionConnection.ActionConnection.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.actionConnection.ActionConnection.moveTo.parameter.index"></a>

- *Type:* string | number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-datadog.actionConnection.ActionConnection.moveToId"></a>

```typescript
public moveToId(id: string): void
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.actionConnection.ActionConnection.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putAnthropic` <a name="putAnthropic" id="@cdktn/provider-datadog.actionConnection.ActionConnection.putAnthropic"></a>

```typescript
public putAnthropic(value: ActionConnectionAnthropic): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnection.putAnthropic.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAnthropic">ActionConnectionAnthropic</a>

---

##### `putAsana` <a name="putAsana" id="@cdktn/provider-datadog.actionConnection.ActionConnection.putAsana"></a>

```typescript
public putAsana(value: ActionConnectionAsana): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnection.putAsana.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsana">ActionConnectionAsana</a>

---

##### `putAws` <a name="putAws" id="@cdktn/provider-datadog.actionConnection.ActionConnection.putAws"></a>

```typescript
public putAws(value: ActionConnectionAws): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnection.putAws.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAws">ActionConnectionAws</a>

---

##### `putAzure` <a name="putAzure" id="@cdktn/provider-datadog.actionConnection.ActionConnection.putAzure"></a>

```typescript
public putAzure(value: ActionConnectionAzure): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnection.putAzure.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzure">ActionConnectionAzure</a>

---

##### `putCircleCi` <a name="putCircleCi" id="@cdktn/provider-datadog.actionConnection.ActionConnection.putCircleCi"></a>

```typescript
public putCircleCi(value: ActionConnectionCircleCi): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnection.putCircleCi.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCircleCi">ActionConnectionCircleCi</a>

---

##### `putClickup` <a name="putClickup" id="@cdktn/provider-datadog.actionConnection.ActionConnection.putClickup"></a>

```typescript
public putClickup(value: ActionConnectionClickup): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnection.putClickup.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionClickup">ActionConnectionClickup</a>

---

##### `putCloudflare` <a name="putCloudflare" id="@cdktn/provider-datadog.actionConnection.ActionConnection.putCloudflare"></a>

```typescript
public putCloudflare(value: ActionConnectionCloudflare): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnection.putCloudflare.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflare">ActionConnectionCloudflare</a>

---

##### `putConfigCat` <a name="putConfigCat" id="@cdktn/provider-datadog.actionConnection.ActionConnection.putConfigCat"></a>

```typescript
public putConfigCat(value: ActionConnectionConfigCat): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnection.putConfigCat.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCat">ActionConnectionConfigCat</a>

---

##### `putDatadog` <a name="putDatadog" id="@cdktn/provider-datadog.actionConnection.ActionConnection.putDatadog"></a>

```typescript
public putDatadog(value: ActionConnectionDatadog): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnection.putDatadog.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadog">ActionConnectionDatadog</a>

---

##### `putExternalSecretsManager` <a name="putExternalSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnection.putExternalSecretsManager"></a>

```typescript
public putExternalSecretsManager(value: ActionConnectionExternalSecretsManager): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnection.putExternalSecretsManager.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManager">ActionConnectionExternalSecretsManager</a>

---

##### `putFastly` <a name="putFastly" id="@cdktn/provider-datadog.actionConnection.ActionConnection.putFastly"></a>

```typescript
public putFastly(value: ActionConnectionFastly): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnection.putFastly.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFastly">ActionConnectionFastly</a>

---

##### `putFreshservice` <a name="putFreshservice" id="@cdktn/provider-datadog.actionConnection.ActionConnection.putFreshservice"></a>

```typescript
public putFreshservice(value: ActionConnectionFreshservice): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnection.putFreshservice.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshservice">ActionConnectionFreshservice</a>

---

##### `putGcp` <a name="putGcp" id="@cdktn/provider-datadog.actionConnection.ActionConnection.putGcp"></a>

```typescript
public putGcp(value: ActionConnectionGcp): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnection.putGcp.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcp">ActionConnectionGcp</a>

---

##### `putGemini` <a name="putGemini" id="@cdktn/provider-datadog.actionConnection.ActionConnection.putGemini"></a>

```typescript
public putGemini(value: ActionConnectionGemini): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnection.putGemini.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGemini">ActionConnectionGemini</a>

---

##### `putGitlab` <a name="putGitlab" id="@cdktn/provider-datadog.actionConnection.ActionConnection.putGitlab"></a>

```typescript
public putGitlab(value: ActionConnectionGitlab): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnection.putGitlab.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlab">ActionConnectionGitlab</a>

---

##### `putGreyNoise` <a name="putGreyNoise" id="@cdktn/provider-datadog.actionConnection.ActionConnection.putGreyNoise"></a>

```typescript
public putGreyNoise(value: ActionConnectionGreyNoise): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnection.putGreyNoise.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGreyNoise">ActionConnectionGreyNoise</a>

---

##### `putHttp` <a name="putHttp" id="@cdktn/provider-datadog.actionConnection.ActionConnection.putHttp"></a>

```typescript
public putHttp(value: ActionConnectionHttp): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnection.putHttp.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttp">ActionConnectionHttp</a>

---

##### `putLaunchDarkly` <a name="putLaunchDarkly" id="@cdktn/provider-datadog.actionConnection.ActionConnection.putLaunchDarkly"></a>

```typescript
public putLaunchDarkly(value: ActionConnectionLaunchDarkly): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnection.putLaunchDarkly.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionLaunchDarkly">ActionConnectionLaunchDarkly</a>

---

##### `putNotion` <a name="putNotion" id="@cdktn/provider-datadog.actionConnection.ActionConnection.putNotion"></a>

```typescript
public putNotion(value: ActionConnectionNotion): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnection.putNotion.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionNotion">ActionConnectionNotion</a>

---

##### `putOkta` <a name="putOkta" id="@cdktn/provider-datadog.actionConnection.ActionConnection.putOkta"></a>

```typescript
public putOkta(value: ActionConnectionOkta): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnection.putOkta.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOkta">ActionConnectionOkta</a>

---

##### `putOpenai` <a name="putOpenai" id="@cdktn/provider-datadog.actionConnection.ActionConnection.putOpenai"></a>

```typescript
public putOpenai(value: ActionConnectionOpenai): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnection.putOpenai.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOpenai">ActionConnectionOpenai</a>

---

##### `putServiceNow` <a name="putServiceNow" id="@cdktn/provider-datadog.actionConnection.ActionConnection.putServiceNow"></a>

```typescript
public putServiceNow(value: ActionConnectionServiceNow): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnection.putServiceNow.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNow">ActionConnectionServiceNow</a>

---

##### `putSplit` <a name="putSplit" id="@cdktn/provider-datadog.actionConnection.ActionConnection.putSplit"></a>

```typescript
public putSplit(value: ActionConnectionSplit): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnection.putSplit.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplit">ActionConnectionSplit</a>

---

##### `putStatsig` <a name="putStatsig" id="@cdktn/provider-datadog.actionConnection.ActionConnection.putStatsig"></a>

```typescript
public putStatsig(value: ActionConnectionStatsig): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnection.putStatsig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionStatsig">ActionConnectionStatsig</a>

---

##### `putVirusTotal` <a name="putVirusTotal" id="@cdktn/provider-datadog.actionConnection.ActionConnection.putVirusTotal"></a>

```typescript
public putVirusTotal(value: ActionConnectionVirusTotal): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnection.putVirusTotal.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionVirusTotal">ActionConnectionVirusTotal</a>

---

##### `resetAnthropic` <a name="resetAnthropic" id="@cdktn/provider-datadog.actionConnection.ActionConnection.resetAnthropic"></a>

```typescript
public resetAnthropic(): void
```

##### `resetAsana` <a name="resetAsana" id="@cdktn/provider-datadog.actionConnection.ActionConnection.resetAsana"></a>

```typescript
public resetAsana(): void
```

##### `resetAws` <a name="resetAws" id="@cdktn/provider-datadog.actionConnection.ActionConnection.resetAws"></a>

```typescript
public resetAws(): void
```

##### `resetAzure` <a name="resetAzure" id="@cdktn/provider-datadog.actionConnection.ActionConnection.resetAzure"></a>

```typescript
public resetAzure(): void
```

##### `resetCircleCi` <a name="resetCircleCi" id="@cdktn/provider-datadog.actionConnection.ActionConnection.resetCircleCi"></a>

```typescript
public resetCircleCi(): void
```

##### `resetClickup` <a name="resetClickup" id="@cdktn/provider-datadog.actionConnection.ActionConnection.resetClickup"></a>

```typescript
public resetClickup(): void
```

##### `resetCloudflare` <a name="resetCloudflare" id="@cdktn/provider-datadog.actionConnection.ActionConnection.resetCloudflare"></a>

```typescript
public resetCloudflare(): void
```

##### `resetConfigCat` <a name="resetConfigCat" id="@cdktn/provider-datadog.actionConnection.ActionConnection.resetConfigCat"></a>

```typescript
public resetConfigCat(): void
```

##### `resetDatadog` <a name="resetDatadog" id="@cdktn/provider-datadog.actionConnection.ActionConnection.resetDatadog"></a>

```typescript
public resetDatadog(): void
```

##### `resetExternalSecretsManager` <a name="resetExternalSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnection.resetExternalSecretsManager"></a>

```typescript
public resetExternalSecretsManager(): void
```

##### `resetFastly` <a name="resetFastly" id="@cdktn/provider-datadog.actionConnection.ActionConnection.resetFastly"></a>

```typescript
public resetFastly(): void
```

##### `resetFreshservice` <a name="resetFreshservice" id="@cdktn/provider-datadog.actionConnection.ActionConnection.resetFreshservice"></a>

```typescript
public resetFreshservice(): void
```

##### `resetGcp` <a name="resetGcp" id="@cdktn/provider-datadog.actionConnection.ActionConnection.resetGcp"></a>

```typescript
public resetGcp(): void
```

##### `resetGemini` <a name="resetGemini" id="@cdktn/provider-datadog.actionConnection.ActionConnection.resetGemini"></a>

```typescript
public resetGemini(): void
```

##### `resetGitlab` <a name="resetGitlab" id="@cdktn/provider-datadog.actionConnection.ActionConnection.resetGitlab"></a>

```typescript
public resetGitlab(): void
```

##### `resetGreyNoise` <a name="resetGreyNoise" id="@cdktn/provider-datadog.actionConnection.ActionConnection.resetGreyNoise"></a>

```typescript
public resetGreyNoise(): void
```

##### `resetHttp` <a name="resetHttp" id="@cdktn/provider-datadog.actionConnection.ActionConnection.resetHttp"></a>

```typescript
public resetHttp(): void
```

##### `resetLaunchDarkly` <a name="resetLaunchDarkly" id="@cdktn/provider-datadog.actionConnection.ActionConnection.resetLaunchDarkly"></a>

```typescript
public resetLaunchDarkly(): void
```

##### `resetNotion` <a name="resetNotion" id="@cdktn/provider-datadog.actionConnection.ActionConnection.resetNotion"></a>

```typescript
public resetNotion(): void
```

##### `resetOkta` <a name="resetOkta" id="@cdktn/provider-datadog.actionConnection.ActionConnection.resetOkta"></a>

```typescript
public resetOkta(): void
```

##### `resetOpenai` <a name="resetOpenai" id="@cdktn/provider-datadog.actionConnection.ActionConnection.resetOpenai"></a>

```typescript
public resetOpenai(): void
```

##### `resetServiceNow` <a name="resetServiceNow" id="@cdktn/provider-datadog.actionConnection.ActionConnection.resetServiceNow"></a>

```typescript
public resetServiceNow(): void
```

##### `resetSplit` <a name="resetSplit" id="@cdktn/provider-datadog.actionConnection.ActionConnection.resetSplit"></a>

```typescript
public resetSplit(): void
```

##### `resetStatsig` <a name="resetStatsig" id="@cdktn/provider-datadog.actionConnection.ActionConnection.resetStatsig"></a>

```typescript
public resetStatsig(): void
```

##### `resetTags` <a name="resetTags" id="@cdktn/provider-datadog.actionConnection.ActionConnection.resetTags"></a>

```typescript
public resetTags(): void
```

##### `resetVirusTotal` <a name="resetVirusTotal" id="@cdktn/provider-datadog.actionConnection.ActionConnection.resetVirusTotal"></a>

```typescript
public resetVirusTotal(): void
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a ActionConnection resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-datadog.actionConnection.ActionConnection.isConstruct"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

actionConnection.ActionConnection.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.actionConnection.ActionConnection.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-datadog.actionConnection.ActionConnection.isTerraformElement"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

actionConnection.ActionConnection.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.actionConnection.ActionConnection.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-datadog.actionConnection.ActionConnection.isTerraformResource"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

actionConnection.ActionConnection.isTerraformResource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.actionConnection.ActionConnection.isTerraformResource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-datadog.actionConnection.ActionConnection.generateConfigForImport"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

actionConnection.ActionConnection.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a ActionConnection resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.actionConnection.ActionConnection.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.actionConnection.ActionConnection.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the ActionConnection to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.actionConnection.ActionConnection.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing ActionConnection that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.actionConnection.ActionConnection.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the ActionConnection to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.anthropic">anthropic</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference">ActionConnectionGitlabOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.asana">asana</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaOutputReference">ActionConnectionAsanaOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.aws">aws</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsOutputReference">ActionConnectionAwsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.azure">azure</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureOutputReference">ActionConnectionAzureOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.circleCi">circleCi</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference">ActionConnectionGitlabOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.clickup">clickup</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference">ActionConnectionGitlabOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.cloudflare">cloudflare</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference">ActionConnectionCloudflareOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.configCat">configCat</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatOutputReference">ActionConnectionConfigCatOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.datadog">datadog</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogOutputReference">ActionConnectionDatadogOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.effectiveTags">effectiveTags</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.externalSecretsManager">externalSecretsManager</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManagerOutputReference">ActionConnectionExternalSecretsManagerOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.fastly">fastly</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference">ActionConnectionSplitOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.freshservice">freshservice</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceOutputReference">ActionConnectionFreshserviceOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.gcp">gcp</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpOutputReference">ActionConnectionGcpOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.gemini">gemini</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference">ActionConnectionSplitOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.gitlab">gitlab</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference">ActionConnectionGitlabOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.greyNoise">greyNoise</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference">ActionConnectionSplitOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.http">http</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference">ActionConnectionHttpOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.launchDarkly">launchDarkly</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference">ActionConnectionGitlabOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.notion">notion</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference">ActionConnectionGitlabOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.okta">okta</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaOutputReference">ActionConnectionOktaOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.openai">openai</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference">ActionConnectionGitlabOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.serviceNow">serviceNow</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowOutputReference">ActionConnectionServiceNowOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.split">split</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference">ActionConnectionSplitOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.statsig">statsig</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference">ActionConnectionSplitOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.virusTotal">virusTotal</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference">ActionConnectionSplitOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.anthropicInput">anthropicInput</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAnthropic">ActionConnectionAnthropic</a> \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.asanaInput">asanaInput</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsana">ActionConnectionAsana</a> \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.awsInput">awsInput</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAws">ActionConnectionAws</a> \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.azureInput">azureInput</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzure">ActionConnectionAzure</a> \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.circleCiInput">circleCiInput</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCircleCi">ActionConnectionCircleCi</a> \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.clickupInput">clickupInput</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionClickup">ActionConnectionClickup</a> \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.cloudflareInput">cloudflareInput</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflare">ActionConnectionCloudflare</a> \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.configCatInput">configCatInput</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCat">ActionConnectionConfigCat</a> \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.datadogInput">datadogInput</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadog">ActionConnectionDatadog</a> \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.externalSecretsManagerInput">externalSecretsManagerInput</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManager">ActionConnectionExternalSecretsManager</a> \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.fastlyInput">fastlyInput</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFastly">ActionConnectionFastly</a> \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.freshserviceInput">freshserviceInput</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshservice">ActionConnectionFreshservice</a> \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.gcpInput">gcpInput</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcp">ActionConnectionGcp</a> \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.geminiInput">geminiInput</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGemini">ActionConnectionGemini</a> \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.gitlabInput">gitlabInput</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlab">ActionConnectionGitlab</a> \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.greyNoiseInput">greyNoiseInput</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGreyNoise">ActionConnectionGreyNoise</a> \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.httpInput">httpInput</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttp">ActionConnectionHttp</a> \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.launchDarklyInput">launchDarklyInput</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionLaunchDarkly">ActionConnectionLaunchDarkly</a> \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.nameInput">nameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.notionInput">notionInput</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionNotion">ActionConnectionNotion</a> \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.oktaInput">oktaInput</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOkta">ActionConnectionOkta</a> \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.openaiInput">openaiInput</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOpenai">ActionConnectionOpenai</a> \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.serviceNowInput">serviceNowInput</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNow">ActionConnectionServiceNow</a> \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.splitInput">splitInput</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplit">ActionConnectionSplit</a> \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.statsigInput">statsigInput</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionStatsig">ActionConnectionStatsig</a> \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.tagsInput">tagsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.virusTotalInput">virusTotalInput</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionVirusTotal">ActionConnectionVirusTotal</a> \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.name">name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.tags">tags</a></code> | <code>string[]</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `anthropic`<sup>Required</sup> <a name="anthropic" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.anthropic"></a>

```typescript
public readonly anthropic: ActionConnectionGitlabOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference">ActionConnectionGitlabOutputReference</a>

---

##### `asana`<sup>Required</sup> <a name="asana" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.asana"></a>

```typescript
public readonly asana: ActionConnectionAsanaOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaOutputReference">ActionConnectionAsanaOutputReference</a>

---

##### `aws`<sup>Required</sup> <a name="aws" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.aws"></a>

```typescript
public readonly aws: ActionConnectionAwsOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsOutputReference">ActionConnectionAwsOutputReference</a>

---

##### `azure`<sup>Required</sup> <a name="azure" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.azure"></a>

```typescript
public readonly azure: ActionConnectionAzureOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureOutputReference">ActionConnectionAzureOutputReference</a>

---

##### `circleCi`<sup>Required</sup> <a name="circleCi" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.circleCi"></a>

```typescript
public readonly circleCi: ActionConnectionGitlabOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference">ActionConnectionGitlabOutputReference</a>

---

##### `clickup`<sup>Required</sup> <a name="clickup" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.clickup"></a>

```typescript
public readonly clickup: ActionConnectionGitlabOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference">ActionConnectionGitlabOutputReference</a>

---

##### `cloudflare`<sup>Required</sup> <a name="cloudflare" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.cloudflare"></a>

```typescript
public readonly cloudflare: ActionConnectionCloudflareOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference">ActionConnectionCloudflareOutputReference</a>

---

##### `configCat`<sup>Required</sup> <a name="configCat" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.configCat"></a>

```typescript
public readonly configCat: ActionConnectionConfigCatOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatOutputReference">ActionConnectionConfigCatOutputReference</a>

---

##### `datadog`<sup>Required</sup> <a name="datadog" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.datadog"></a>

```typescript
public readonly datadog: ActionConnectionDatadogOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogOutputReference">ActionConnectionDatadogOutputReference</a>

---

##### `effectiveTags`<sup>Required</sup> <a name="effectiveTags" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.effectiveTags"></a>

```typescript
public readonly effectiveTags: string[];
```

- *Type:* string[]

---

##### `externalSecretsManager`<sup>Required</sup> <a name="externalSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.externalSecretsManager"></a>

```typescript
public readonly externalSecretsManager: ActionConnectionExternalSecretsManagerOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManagerOutputReference">ActionConnectionExternalSecretsManagerOutputReference</a>

---

##### `fastly`<sup>Required</sup> <a name="fastly" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.fastly"></a>

```typescript
public readonly fastly: ActionConnectionSplitOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference">ActionConnectionSplitOutputReference</a>

---

##### `freshservice`<sup>Required</sup> <a name="freshservice" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.freshservice"></a>

```typescript
public readonly freshservice: ActionConnectionFreshserviceOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceOutputReference">ActionConnectionFreshserviceOutputReference</a>

---

##### `gcp`<sup>Required</sup> <a name="gcp" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.gcp"></a>

```typescript
public readonly gcp: ActionConnectionGcpOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpOutputReference">ActionConnectionGcpOutputReference</a>

---

##### `gemini`<sup>Required</sup> <a name="gemini" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.gemini"></a>

```typescript
public readonly gemini: ActionConnectionSplitOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference">ActionConnectionSplitOutputReference</a>

---

##### `gitlab`<sup>Required</sup> <a name="gitlab" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.gitlab"></a>

```typescript
public readonly gitlab: ActionConnectionGitlabOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference">ActionConnectionGitlabOutputReference</a>

---

##### `greyNoise`<sup>Required</sup> <a name="greyNoise" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.greyNoise"></a>

```typescript
public readonly greyNoise: ActionConnectionSplitOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference">ActionConnectionSplitOutputReference</a>

---

##### `http`<sup>Required</sup> <a name="http" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.http"></a>

```typescript
public readonly http: ActionConnectionHttpOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference">ActionConnectionHttpOutputReference</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

##### `launchDarkly`<sup>Required</sup> <a name="launchDarkly" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.launchDarkly"></a>

```typescript
public readonly launchDarkly: ActionConnectionGitlabOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference">ActionConnectionGitlabOutputReference</a>

---

##### `notion`<sup>Required</sup> <a name="notion" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.notion"></a>

```typescript
public readonly notion: ActionConnectionGitlabOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference">ActionConnectionGitlabOutputReference</a>

---

##### `okta`<sup>Required</sup> <a name="okta" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.okta"></a>

```typescript
public readonly okta: ActionConnectionOktaOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaOutputReference">ActionConnectionOktaOutputReference</a>

---

##### `openai`<sup>Required</sup> <a name="openai" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.openai"></a>

```typescript
public readonly openai: ActionConnectionGitlabOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference">ActionConnectionGitlabOutputReference</a>

---

##### `serviceNow`<sup>Required</sup> <a name="serviceNow" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.serviceNow"></a>

```typescript
public readonly serviceNow: ActionConnectionServiceNowOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowOutputReference">ActionConnectionServiceNowOutputReference</a>

---

##### `split`<sup>Required</sup> <a name="split" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.split"></a>

```typescript
public readonly split: ActionConnectionSplitOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference">ActionConnectionSplitOutputReference</a>

---

##### `statsig`<sup>Required</sup> <a name="statsig" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.statsig"></a>

```typescript
public readonly statsig: ActionConnectionSplitOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference">ActionConnectionSplitOutputReference</a>

---

##### `virusTotal`<sup>Required</sup> <a name="virusTotal" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.virusTotal"></a>

```typescript
public readonly virusTotal: ActionConnectionSplitOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference">ActionConnectionSplitOutputReference</a>

---

##### `anthropicInput`<sup>Optional</sup> <a name="anthropicInput" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.anthropicInput"></a>

```typescript
public readonly anthropicInput: ActionConnectionAnthropic | IResolvable;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAnthropic">ActionConnectionAnthropic</a> | cdktn.IResolvable

---

##### `asanaInput`<sup>Optional</sup> <a name="asanaInput" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.asanaInput"></a>

```typescript
public readonly asanaInput: ActionConnectionAsana | IResolvable;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsana">ActionConnectionAsana</a> | cdktn.IResolvable

---

##### `awsInput`<sup>Optional</sup> <a name="awsInput" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.awsInput"></a>

```typescript
public readonly awsInput: ActionConnectionAws | IResolvable;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAws">ActionConnectionAws</a> | cdktn.IResolvable

---

##### `azureInput`<sup>Optional</sup> <a name="azureInput" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.azureInput"></a>

```typescript
public readonly azureInput: ActionConnectionAzure | IResolvable;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzure">ActionConnectionAzure</a> | cdktn.IResolvable

---

##### `circleCiInput`<sup>Optional</sup> <a name="circleCiInput" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.circleCiInput"></a>

```typescript
public readonly circleCiInput: ActionConnectionCircleCi | IResolvable;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCircleCi">ActionConnectionCircleCi</a> | cdktn.IResolvable

---

##### `clickupInput`<sup>Optional</sup> <a name="clickupInput" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.clickupInput"></a>

```typescript
public readonly clickupInput: ActionConnectionClickup | IResolvable;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionClickup">ActionConnectionClickup</a> | cdktn.IResolvable

---

##### `cloudflareInput`<sup>Optional</sup> <a name="cloudflareInput" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.cloudflareInput"></a>

```typescript
public readonly cloudflareInput: ActionConnectionCloudflare | IResolvable;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflare">ActionConnectionCloudflare</a> | cdktn.IResolvable

---

##### `configCatInput`<sup>Optional</sup> <a name="configCatInput" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.configCatInput"></a>

```typescript
public readonly configCatInput: ActionConnectionConfigCat | IResolvable;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCat">ActionConnectionConfigCat</a> | cdktn.IResolvable

---

##### `datadogInput`<sup>Optional</sup> <a name="datadogInput" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.datadogInput"></a>

```typescript
public readonly datadogInput: ActionConnectionDatadog | IResolvable;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadog">ActionConnectionDatadog</a> | cdktn.IResolvable

---

##### `externalSecretsManagerInput`<sup>Optional</sup> <a name="externalSecretsManagerInput" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.externalSecretsManagerInput"></a>

```typescript
public readonly externalSecretsManagerInput: ActionConnectionExternalSecretsManager | IResolvable;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManager">ActionConnectionExternalSecretsManager</a> | cdktn.IResolvable

---

##### `fastlyInput`<sup>Optional</sup> <a name="fastlyInput" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.fastlyInput"></a>

```typescript
public readonly fastlyInput: ActionConnectionFastly | IResolvable;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFastly">ActionConnectionFastly</a> | cdktn.IResolvable

---

##### `freshserviceInput`<sup>Optional</sup> <a name="freshserviceInput" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.freshserviceInput"></a>

```typescript
public readonly freshserviceInput: ActionConnectionFreshservice | IResolvable;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshservice">ActionConnectionFreshservice</a> | cdktn.IResolvable

---

##### `gcpInput`<sup>Optional</sup> <a name="gcpInput" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.gcpInput"></a>

```typescript
public readonly gcpInput: ActionConnectionGcp | IResolvable;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcp">ActionConnectionGcp</a> | cdktn.IResolvable

---

##### `geminiInput`<sup>Optional</sup> <a name="geminiInput" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.geminiInput"></a>

```typescript
public readonly geminiInput: ActionConnectionGemini | IResolvable;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGemini">ActionConnectionGemini</a> | cdktn.IResolvable

---

##### `gitlabInput`<sup>Optional</sup> <a name="gitlabInput" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.gitlabInput"></a>

```typescript
public readonly gitlabInput: ActionConnectionGitlab | IResolvable;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlab">ActionConnectionGitlab</a> | cdktn.IResolvable

---

##### `greyNoiseInput`<sup>Optional</sup> <a name="greyNoiseInput" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.greyNoiseInput"></a>

```typescript
public readonly greyNoiseInput: ActionConnectionGreyNoise | IResolvable;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGreyNoise">ActionConnectionGreyNoise</a> | cdktn.IResolvable

---

##### `httpInput`<sup>Optional</sup> <a name="httpInput" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.httpInput"></a>

```typescript
public readonly httpInput: ActionConnectionHttp | IResolvable;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttp">ActionConnectionHttp</a> | cdktn.IResolvable

---

##### `launchDarklyInput`<sup>Optional</sup> <a name="launchDarklyInput" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.launchDarklyInput"></a>

```typescript
public readonly launchDarklyInput: ActionConnectionLaunchDarkly | IResolvable;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionLaunchDarkly">ActionConnectionLaunchDarkly</a> | cdktn.IResolvable

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.nameInput"></a>

```typescript
public readonly nameInput: string;
```

- *Type:* string

---

##### `notionInput`<sup>Optional</sup> <a name="notionInput" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.notionInput"></a>

```typescript
public readonly notionInput: ActionConnectionNotion | IResolvable;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionNotion">ActionConnectionNotion</a> | cdktn.IResolvable

---

##### `oktaInput`<sup>Optional</sup> <a name="oktaInput" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.oktaInput"></a>

```typescript
public readonly oktaInput: ActionConnectionOkta | IResolvable;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOkta">ActionConnectionOkta</a> | cdktn.IResolvable

---

##### `openaiInput`<sup>Optional</sup> <a name="openaiInput" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.openaiInput"></a>

```typescript
public readonly openaiInput: ActionConnectionOpenai | IResolvable;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOpenai">ActionConnectionOpenai</a> | cdktn.IResolvable

---

##### `serviceNowInput`<sup>Optional</sup> <a name="serviceNowInput" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.serviceNowInput"></a>

```typescript
public readonly serviceNowInput: ActionConnectionServiceNow | IResolvable;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNow">ActionConnectionServiceNow</a> | cdktn.IResolvable

---

##### `splitInput`<sup>Optional</sup> <a name="splitInput" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.splitInput"></a>

```typescript
public readonly splitInput: ActionConnectionSplit | IResolvable;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplit">ActionConnectionSplit</a> | cdktn.IResolvable

---

##### `statsigInput`<sup>Optional</sup> <a name="statsigInput" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.statsigInput"></a>

```typescript
public readonly statsigInput: ActionConnectionStatsig | IResolvable;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionStatsig">ActionConnectionStatsig</a> | cdktn.IResolvable

---

##### `tagsInput`<sup>Optional</sup> <a name="tagsInput" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.tagsInput"></a>

```typescript
public readonly tagsInput: string[];
```

- *Type:* string[]

---

##### `virusTotalInput`<sup>Optional</sup> <a name="virusTotalInput" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.virusTotalInput"></a>

```typescript
public readonly virusTotalInput: ActionConnectionVirusTotal | IResolvable;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionVirusTotal">ActionConnectionVirusTotal</a> | cdktn.IResolvable

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.tags"></a>

```typescript
public readonly tags: string[];
```

- *Type:* string[]

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnection.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.actionConnection.ActionConnection.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### ActionConnectionAnthropic <a name="ActionConnectionAnthropic" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAnthropic"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAnthropic.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionAnthropic: actionConnection.ActionConnectionAnthropic = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAnthropic.property.apiKey">apiKey</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAnthropicApiKey">ActionConnectionAnthropicApiKey</a></code> | api_key block. |

---

##### `apiKey`<sup>Optional</sup> <a name="apiKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAnthropic.property.apiKey"></a>

```typescript
public readonly apiKey: ActionConnectionAnthropicApiKey;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAnthropicApiKey">ActionConnectionAnthropicApiKey</a>

api_key block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#api_key | ActionConnection#api_key}

---

### ActionConnectionAnthropicApiKey <a name="ActionConnectionAnthropicApiKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAnthropicApiKey"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAnthropicApiKey.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionAnthropicApiKey: actionConnection.ActionConnectionAnthropicApiKey = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAnthropicApiKey.property.apiToken">apiToken</a></code> | <code>string</code> | Anthropic API token. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAnthropicApiKey.property.apiTokenAwsSecretsManager">apiTokenAwsSecretsManager</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAnthropicApiKeyApiTokenAwsSecretsManager">ActionConnectionAnthropicApiKeyApiTokenAwsSecretsManager</a></code> | AWS Secrets Manager reference for this field. |

---

##### `apiToken`<sup>Optional</sup> <a name="apiToken" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAnthropicApiKey.property.apiToken"></a>

```typescript
public readonly apiToken: string;
```

- *Type:* string

Anthropic API token. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#api_token | ActionConnection#api_token}

---

##### `apiTokenAwsSecretsManager`<sup>Optional</sup> <a name="apiTokenAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAnthropicApiKey.property.apiTokenAwsSecretsManager"></a>

```typescript
public readonly apiTokenAwsSecretsManager: ActionConnectionAnthropicApiKeyApiTokenAwsSecretsManager;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAnthropicApiKeyApiTokenAwsSecretsManager">ActionConnectionAnthropicApiKeyApiTokenAwsSecretsManager</a>

AWS Secrets Manager reference for this field.

To use it, set `external_secrets_manager` on the connection and omit the literal field. Available only for supported credential tokens on connections that run in Datadog's cloud.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#api_token_aws_secrets_manager | ActionConnection#api_token_aws_secrets_manager}

---

### ActionConnectionAnthropicApiKeyApiTokenAwsSecretsManager <a name="ActionConnectionAnthropicApiKeyApiTokenAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAnthropicApiKeyApiTokenAwsSecretsManager"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAnthropicApiKeyApiTokenAwsSecretsManager.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionAnthropicApiKeyApiTokenAwsSecretsManager: actionConnection.ActionConnectionAnthropicApiKeyApiTokenAwsSecretsManager = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAnthropicApiKeyApiTokenAwsSecretsManager.property.secretId">secretId</a></code> | <code>string</code> | Name or ARN of the secret. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAnthropicApiKeyApiTokenAwsSecretsManager.property.key">key</a></code> | <code>string</code> | Top-level JSON key to extract. Omit to use the entire secret string. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAnthropicApiKeyApiTokenAwsSecretsManager.property.versionId">versionId</a></code> | <code>string</code> | Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAnthropicApiKeyApiTokenAwsSecretsManager.property.versionStage">versionStage</a></code> | <code>string</code> | Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used. |

---

##### `secretId`<sup>Required</sup> <a name="secretId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAnthropicApiKeyApiTokenAwsSecretsManager.property.secretId"></a>

```typescript
public readonly secretId: string;
```

- *Type:* string

Name or ARN of the secret. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#secret_id | ActionConnection#secret_id}

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAnthropicApiKeyApiTokenAwsSecretsManager.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

Top-level JSON key to extract. Omit to use the entire secret string.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#key | ActionConnection#key}

---

##### `versionId`<sup>Optional</sup> <a name="versionId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAnthropicApiKeyApiTokenAwsSecretsManager.property.versionId"></a>

```typescript
public readonly versionId: string;
```

- *Type:* string

Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_id | ActionConnection#version_id}

---

##### `versionStage`<sup>Optional</sup> <a name="versionStage" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAnthropicApiKeyApiTokenAwsSecretsManager.property.versionStage"></a>

```typescript
public readonly versionStage: string;
```

- *Type:* string

Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_stage | ActionConnection#version_stage}

---

### ActionConnectionAsana <a name="ActionConnectionAsana" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsana"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsana.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionAsana: actionConnection.ActionConnectionAsana = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsana.property.accessToken">accessToken</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessToken">ActionConnectionAsanaAccessToken</a></code> | access_token block. |

---

##### `accessToken`<sup>Optional</sup> <a name="accessToken" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsana.property.accessToken"></a>

```typescript
public readonly accessToken: ActionConnectionAsanaAccessToken;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessToken">ActionConnectionAsanaAccessToken</a>

access_token block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#access_token | ActionConnection#access_token}

---

### ActionConnectionAsanaAccessToken <a name="ActionConnectionAsanaAccessToken" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessToken"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessToken.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionAsanaAccessToken: actionConnection.ActionConnectionAsanaAccessToken = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessToken.property.accessToken">accessToken</a></code> | <code>string</code> | Asana access token. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessToken.property.accessTokenAwsSecretsManager">accessTokenAwsSecretsManager</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenAccessTokenAwsSecretsManager">ActionConnectionAsanaAccessTokenAccessTokenAwsSecretsManager</a></code> | AWS Secrets Manager reference for this field. |

---

##### `accessToken`<sup>Optional</sup> <a name="accessToken" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessToken.property.accessToken"></a>

```typescript
public readonly accessToken: string;
```

- *Type:* string

Asana access token. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#access_token | ActionConnection#access_token}

---

##### `accessTokenAwsSecretsManager`<sup>Optional</sup> <a name="accessTokenAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessToken.property.accessTokenAwsSecretsManager"></a>

```typescript
public readonly accessTokenAwsSecretsManager: ActionConnectionAsanaAccessTokenAccessTokenAwsSecretsManager;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenAccessTokenAwsSecretsManager">ActionConnectionAsanaAccessTokenAccessTokenAwsSecretsManager</a>

AWS Secrets Manager reference for this field.

To use it, set `external_secrets_manager` on the connection and omit the literal field. Available only for supported credential tokens on connections that run in Datadog's cloud.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#access_token_aws_secrets_manager | ActionConnection#access_token_aws_secrets_manager}

---

### ActionConnectionAsanaAccessTokenAccessTokenAwsSecretsManager <a name="ActionConnectionAsanaAccessTokenAccessTokenAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenAccessTokenAwsSecretsManager"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenAccessTokenAwsSecretsManager.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionAsanaAccessTokenAccessTokenAwsSecretsManager: actionConnection.ActionConnectionAsanaAccessTokenAccessTokenAwsSecretsManager = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenAccessTokenAwsSecretsManager.property.secretId">secretId</a></code> | <code>string</code> | Name or ARN of the secret. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenAccessTokenAwsSecretsManager.property.key">key</a></code> | <code>string</code> | Top-level JSON key to extract. Omit to use the entire secret string. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenAccessTokenAwsSecretsManager.property.versionId">versionId</a></code> | <code>string</code> | Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenAccessTokenAwsSecretsManager.property.versionStage">versionStage</a></code> | <code>string</code> | Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used. |

---

##### `secretId`<sup>Required</sup> <a name="secretId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenAccessTokenAwsSecretsManager.property.secretId"></a>

```typescript
public readonly secretId: string;
```

- *Type:* string

Name or ARN of the secret. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#secret_id | ActionConnection#secret_id}

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenAccessTokenAwsSecretsManager.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

Top-level JSON key to extract. Omit to use the entire secret string.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#key | ActionConnection#key}

---

##### `versionId`<sup>Optional</sup> <a name="versionId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenAccessTokenAwsSecretsManager.property.versionId"></a>

```typescript
public readonly versionId: string;
```

- *Type:* string

Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_id | ActionConnection#version_id}

---

##### `versionStage`<sup>Optional</sup> <a name="versionStage" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenAccessTokenAwsSecretsManager.property.versionStage"></a>

```typescript
public readonly versionStage: string;
```

- *Type:* string

Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_stage | ActionConnection#version_stage}

---

### ActionConnectionAws <a name="ActionConnectionAws" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAws"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAws.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionAws: actionConnection.ActionConnectionAws = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAws.property.assumeRole">assumeRole</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRole">ActionConnectionAwsAssumeRole</a></code> | assume_role block. |

---

##### `assumeRole`<sup>Optional</sup> <a name="assumeRole" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAws.property.assumeRole"></a>

```typescript
public readonly assumeRole: ActionConnectionAwsAssumeRole;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRole">ActionConnectionAwsAssumeRole</a>

assume_role block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#assume_role | ActionConnection#assume_role}

---

### ActionConnectionAwsAssumeRole <a name="ActionConnectionAwsAssumeRole" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRole"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRole.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionAwsAssumeRole: actionConnection.ActionConnectionAwsAssumeRole = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRole.property.accountId">accountId</a></code> | <code>string</code> | AWS account that the connection is created for. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRole.property.role">role</a></code> | <code>string</code> | Role to assume. String length must be at least 1. |

---

##### `accountId`<sup>Optional</sup> <a name="accountId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRole.property.accountId"></a>

```typescript
public readonly accountId: string;
```

- *Type:* string

AWS account that the connection is created for. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#account_id | ActionConnection#account_id}

---

##### `role`<sup>Optional</sup> <a name="role" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRole.property.role"></a>

```typescript
public readonly role: string;
```

- *Type:* string

Role to assume. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#role | ActionConnection#role}

---

### ActionConnectionAzure <a name="ActionConnectionAzure" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzure"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzure.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionAzure: actionConnection.ActionConnectionAzure = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzure.property.tenant">tenant</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenant">ActionConnectionAzureTenant</a></code> | tenant block. |

---

##### `tenant`<sup>Optional</sup> <a name="tenant" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzure.property.tenant"></a>

```typescript
public readonly tenant: ActionConnectionAzureTenant;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenant">ActionConnectionAzureTenant</a>

tenant block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#tenant | ActionConnection#tenant}

---

### ActionConnectionAzureTenant <a name="ActionConnectionAzureTenant" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenant"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenant.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionAzureTenant: actionConnection.ActionConnectionAzureTenant = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenant.property.appClientId">appClientId</a></code> | <code>string</code> | Azure application client ID. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenant.property.clientSecret">clientSecret</a></code> | <code>string</code> | Azure application client secret. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenant.property.customScopes">customScopes</a></code> | <code>string</code> | Custom scope requested when acquiring an OAuth 2 access token. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenant.property.tenantId">tenantId</a></code> | <code>string</code> | Azure Active Directory tenant ID. String length must be at least 1. |

---

##### `appClientId`<sup>Optional</sup> <a name="appClientId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenant.property.appClientId"></a>

```typescript
public readonly appClientId: string;
```

- *Type:* string

Azure application client ID. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#app_client_id | ActionConnection#app_client_id}

---

##### `clientSecret`<sup>Optional</sup> <a name="clientSecret" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenant.property.clientSecret"></a>

```typescript
public readonly clientSecret: string;
```

- *Type:* string

Azure application client secret. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#client_secret | ActionConnection#client_secret}

---

##### `customScopes`<sup>Optional</sup> <a name="customScopes" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenant.property.customScopes"></a>

```typescript
public readonly customScopes: string;
```

- *Type:* string

Custom scope requested when acquiring an OAuth 2 access token. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#custom_scopes | ActionConnection#custom_scopes}

---

##### `tenantId`<sup>Optional</sup> <a name="tenantId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenant.property.tenantId"></a>

```typescript
public readonly tenantId: string;
```

- *Type:* string

Azure Active Directory tenant ID. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#tenant_id | ActionConnection#tenant_id}

---

### ActionConnectionCircleCi <a name="ActionConnectionCircleCi" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCircleCi"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCircleCi.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionCircleCi: actionConnection.ActionConnectionCircleCi = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCircleCi.property.apiKey">apiKey</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCircleCiApiKey">ActionConnectionCircleCiApiKey</a></code> | api_key block. |

---

##### `apiKey`<sup>Optional</sup> <a name="apiKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCircleCi.property.apiKey"></a>

```typescript
public readonly apiKey: ActionConnectionCircleCiApiKey;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCircleCiApiKey">ActionConnectionCircleCiApiKey</a>

api_key block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#api_key | ActionConnection#api_key}

---

### ActionConnectionCircleCiApiKey <a name="ActionConnectionCircleCiApiKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCircleCiApiKey"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCircleCiApiKey.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionCircleCiApiKey: actionConnection.ActionConnectionCircleCiApiKey = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCircleCiApiKey.property.apiToken">apiToken</a></code> | <code>string</code> | CircleCI API token. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCircleCiApiKey.property.apiTokenAwsSecretsManager">apiTokenAwsSecretsManager</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCircleCiApiKeyApiTokenAwsSecretsManager">ActionConnectionCircleCiApiKeyApiTokenAwsSecretsManager</a></code> | AWS Secrets Manager reference for this field. |

---

##### `apiToken`<sup>Optional</sup> <a name="apiToken" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCircleCiApiKey.property.apiToken"></a>

```typescript
public readonly apiToken: string;
```

- *Type:* string

CircleCI API token. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#api_token | ActionConnection#api_token}

---

##### `apiTokenAwsSecretsManager`<sup>Optional</sup> <a name="apiTokenAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCircleCiApiKey.property.apiTokenAwsSecretsManager"></a>

```typescript
public readonly apiTokenAwsSecretsManager: ActionConnectionCircleCiApiKeyApiTokenAwsSecretsManager;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCircleCiApiKeyApiTokenAwsSecretsManager">ActionConnectionCircleCiApiKeyApiTokenAwsSecretsManager</a>

AWS Secrets Manager reference for this field.

To use it, set `external_secrets_manager` on the connection and omit the literal field. Available only for supported credential tokens on connections that run in Datadog's cloud.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#api_token_aws_secrets_manager | ActionConnection#api_token_aws_secrets_manager}

---

### ActionConnectionCircleCiApiKeyApiTokenAwsSecretsManager <a name="ActionConnectionCircleCiApiKeyApiTokenAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCircleCiApiKeyApiTokenAwsSecretsManager"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCircleCiApiKeyApiTokenAwsSecretsManager.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionCircleCiApiKeyApiTokenAwsSecretsManager: actionConnection.ActionConnectionCircleCiApiKeyApiTokenAwsSecretsManager = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCircleCiApiKeyApiTokenAwsSecretsManager.property.secretId">secretId</a></code> | <code>string</code> | Name or ARN of the secret. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCircleCiApiKeyApiTokenAwsSecretsManager.property.key">key</a></code> | <code>string</code> | Top-level JSON key to extract. Omit to use the entire secret string. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCircleCiApiKeyApiTokenAwsSecretsManager.property.versionId">versionId</a></code> | <code>string</code> | Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCircleCiApiKeyApiTokenAwsSecretsManager.property.versionStage">versionStage</a></code> | <code>string</code> | Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used. |

---

##### `secretId`<sup>Required</sup> <a name="secretId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCircleCiApiKeyApiTokenAwsSecretsManager.property.secretId"></a>

```typescript
public readonly secretId: string;
```

- *Type:* string

Name or ARN of the secret. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#secret_id | ActionConnection#secret_id}

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCircleCiApiKeyApiTokenAwsSecretsManager.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

Top-level JSON key to extract. Omit to use the entire secret string.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#key | ActionConnection#key}

---

##### `versionId`<sup>Optional</sup> <a name="versionId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCircleCiApiKeyApiTokenAwsSecretsManager.property.versionId"></a>

```typescript
public readonly versionId: string;
```

- *Type:* string

Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_id | ActionConnection#version_id}

---

##### `versionStage`<sup>Optional</sup> <a name="versionStage" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCircleCiApiKeyApiTokenAwsSecretsManager.property.versionStage"></a>

```typescript
public readonly versionStage: string;
```

- *Type:* string

Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_stage | ActionConnection#version_stage}

---

### ActionConnectionClickup <a name="ActionConnectionClickup" id="@cdktn/provider-datadog.actionConnection.ActionConnectionClickup"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionClickup.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionClickup: actionConnection.ActionConnectionClickup = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionClickup.property.apiKey">apiKey</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionClickupApiKey">ActionConnectionClickupApiKey</a></code> | api_key block. |

---

##### `apiKey`<sup>Optional</sup> <a name="apiKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionClickup.property.apiKey"></a>

```typescript
public readonly apiKey: ActionConnectionClickupApiKey;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionClickupApiKey">ActionConnectionClickupApiKey</a>

api_key block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#api_key | ActionConnection#api_key}

---

### ActionConnectionClickupApiKey <a name="ActionConnectionClickupApiKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionClickupApiKey"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionClickupApiKey.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionClickupApiKey: actionConnection.ActionConnectionClickupApiKey = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionClickupApiKey.property.apiToken">apiToken</a></code> | <code>string</code> | ClickUp API token. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionClickupApiKey.property.apiTokenAwsSecretsManager">apiTokenAwsSecretsManager</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionClickupApiKeyApiTokenAwsSecretsManager">ActionConnectionClickupApiKeyApiTokenAwsSecretsManager</a></code> | AWS Secrets Manager reference for this field. |

---

##### `apiToken`<sup>Optional</sup> <a name="apiToken" id="@cdktn/provider-datadog.actionConnection.ActionConnectionClickupApiKey.property.apiToken"></a>

```typescript
public readonly apiToken: string;
```

- *Type:* string

ClickUp API token. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#api_token | ActionConnection#api_token}

---

##### `apiTokenAwsSecretsManager`<sup>Optional</sup> <a name="apiTokenAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionClickupApiKey.property.apiTokenAwsSecretsManager"></a>

```typescript
public readonly apiTokenAwsSecretsManager: ActionConnectionClickupApiKeyApiTokenAwsSecretsManager;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionClickupApiKeyApiTokenAwsSecretsManager">ActionConnectionClickupApiKeyApiTokenAwsSecretsManager</a>

AWS Secrets Manager reference for this field.

To use it, set `external_secrets_manager` on the connection and omit the literal field. Available only for supported credential tokens on connections that run in Datadog's cloud.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#api_token_aws_secrets_manager | ActionConnection#api_token_aws_secrets_manager}

---

### ActionConnectionClickupApiKeyApiTokenAwsSecretsManager <a name="ActionConnectionClickupApiKeyApiTokenAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionClickupApiKeyApiTokenAwsSecretsManager"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionClickupApiKeyApiTokenAwsSecretsManager.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionClickupApiKeyApiTokenAwsSecretsManager: actionConnection.ActionConnectionClickupApiKeyApiTokenAwsSecretsManager = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionClickupApiKeyApiTokenAwsSecretsManager.property.secretId">secretId</a></code> | <code>string</code> | Name or ARN of the secret. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionClickupApiKeyApiTokenAwsSecretsManager.property.key">key</a></code> | <code>string</code> | Top-level JSON key to extract. Omit to use the entire secret string. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionClickupApiKeyApiTokenAwsSecretsManager.property.versionId">versionId</a></code> | <code>string</code> | Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionClickupApiKeyApiTokenAwsSecretsManager.property.versionStage">versionStage</a></code> | <code>string</code> | Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used. |

---

##### `secretId`<sup>Required</sup> <a name="secretId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionClickupApiKeyApiTokenAwsSecretsManager.property.secretId"></a>

```typescript
public readonly secretId: string;
```

- *Type:* string

Name or ARN of the secret. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#secret_id | ActionConnection#secret_id}

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-datadog.actionConnection.ActionConnectionClickupApiKeyApiTokenAwsSecretsManager.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

Top-level JSON key to extract. Omit to use the entire secret string.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#key | ActionConnection#key}

---

##### `versionId`<sup>Optional</sup> <a name="versionId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionClickupApiKeyApiTokenAwsSecretsManager.property.versionId"></a>

```typescript
public readonly versionId: string;
```

- *Type:* string

Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_id | ActionConnection#version_id}

---

##### `versionStage`<sup>Optional</sup> <a name="versionStage" id="@cdktn/provider-datadog.actionConnection.ActionConnectionClickupApiKeyApiTokenAwsSecretsManager.property.versionStage"></a>

```typescript
public readonly versionStage: string;
```

- *Type:* string

Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_stage | ActionConnection#version_stage}

---

### ActionConnectionCloudflare <a name="ActionConnectionCloudflare" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflare"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflare.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionCloudflare: actionConnection.ActionConnectionCloudflare = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflare.property.apiToken">apiToken</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareApiToken">ActionConnectionCloudflareApiToken</a></code> | api_token block. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflare.property.globalApiToken">globalApiToken</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiToken">ActionConnectionCloudflareGlobalApiToken</a></code> | global_api_token block. |

---

##### `apiToken`<sup>Optional</sup> <a name="apiToken" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflare.property.apiToken"></a>

```typescript
public readonly apiToken: ActionConnectionCloudflareApiToken;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareApiToken">ActionConnectionCloudflareApiToken</a>

api_token block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#api_token | ActionConnection#api_token}

---

##### `globalApiToken`<sup>Optional</sup> <a name="globalApiToken" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflare.property.globalApiToken"></a>

```typescript
public readonly globalApiToken: ActionConnectionCloudflareGlobalApiToken;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiToken">ActionConnectionCloudflareGlobalApiToken</a>

global_api_token block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#global_api_token | ActionConnection#global_api_token}

---

### ActionConnectionCloudflareApiToken <a name="ActionConnectionCloudflareApiToken" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareApiToken"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareApiToken.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionCloudflareApiToken: actionConnection.ActionConnectionCloudflareApiToken = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareApiToken.property.apiToken">apiToken</a></code> | <code>string</code> | Cloudflare API token. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareApiToken.property.apiTokenAwsSecretsManager">apiTokenAwsSecretsManager</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareApiTokenApiTokenAwsSecretsManager">ActionConnectionCloudflareApiTokenApiTokenAwsSecretsManager</a></code> | AWS Secrets Manager reference for this field. |

---

##### `apiToken`<sup>Optional</sup> <a name="apiToken" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareApiToken.property.apiToken"></a>

```typescript
public readonly apiToken: string;
```

- *Type:* string

Cloudflare API token. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#api_token | ActionConnection#api_token}

---

##### `apiTokenAwsSecretsManager`<sup>Optional</sup> <a name="apiTokenAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareApiToken.property.apiTokenAwsSecretsManager"></a>

```typescript
public readonly apiTokenAwsSecretsManager: ActionConnectionCloudflareApiTokenApiTokenAwsSecretsManager;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareApiTokenApiTokenAwsSecretsManager">ActionConnectionCloudflareApiTokenApiTokenAwsSecretsManager</a>

AWS Secrets Manager reference for this field.

To use it, set `external_secrets_manager` on the connection and omit the literal field. Available only for supported credential tokens on connections that run in Datadog's cloud.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#api_token_aws_secrets_manager | ActionConnection#api_token_aws_secrets_manager}

---

### ActionConnectionCloudflareApiTokenApiTokenAwsSecretsManager <a name="ActionConnectionCloudflareApiTokenApiTokenAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareApiTokenApiTokenAwsSecretsManager"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareApiTokenApiTokenAwsSecretsManager.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionCloudflareApiTokenApiTokenAwsSecretsManager: actionConnection.ActionConnectionCloudflareApiTokenApiTokenAwsSecretsManager = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareApiTokenApiTokenAwsSecretsManager.property.secretId">secretId</a></code> | <code>string</code> | Name or ARN of the secret. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareApiTokenApiTokenAwsSecretsManager.property.key">key</a></code> | <code>string</code> | Top-level JSON key to extract. Omit to use the entire secret string. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareApiTokenApiTokenAwsSecretsManager.property.versionId">versionId</a></code> | <code>string</code> | Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareApiTokenApiTokenAwsSecretsManager.property.versionStage">versionStage</a></code> | <code>string</code> | Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used. |

---

##### `secretId`<sup>Required</sup> <a name="secretId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareApiTokenApiTokenAwsSecretsManager.property.secretId"></a>

```typescript
public readonly secretId: string;
```

- *Type:* string

Name or ARN of the secret. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#secret_id | ActionConnection#secret_id}

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareApiTokenApiTokenAwsSecretsManager.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

Top-level JSON key to extract. Omit to use the entire secret string.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#key | ActionConnection#key}

---

##### `versionId`<sup>Optional</sup> <a name="versionId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareApiTokenApiTokenAwsSecretsManager.property.versionId"></a>

```typescript
public readonly versionId: string;
```

- *Type:* string

Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_id | ActionConnection#version_id}

---

##### `versionStage`<sup>Optional</sup> <a name="versionStage" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareApiTokenApiTokenAwsSecretsManager.property.versionStage"></a>

```typescript
public readonly versionStage: string;
```

- *Type:* string

Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_stage | ActionConnection#version_stage}

---

### ActionConnectionCloudflareGlobalApiToken <a name="ActionConnectionCloudflareGlobalApiToken" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiToken"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiToken.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionCloudflareGlobalApiToken: actionConnection.ActionConnectionCloudflareGlobalApiToken = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiToken.property.authEmail">authEmail</a></code> | <code>string</code> | Email address associated with the Cloudflare account. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiToken.property.authEmailAwsSecretsManager">authEmailAwsSecretsManager</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenAuthEmailAwsSecretsManager">ActionConnectionCloudflareGlobalApiTokenAuthEmailAwsSecretsManager</a></code> | AWS Secrets Manager reference for this field. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiToken.property.globalApiKey">globalApiKey</a></code> | <code>string</code> | Cloudflare global API key. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiToken.property.globalApiKeyAwsSecretsManager">globalApiKeyAwsSecretsManager</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenGlobalApiKeyAwsSecretsManager">ActionConnectionCloudflareGlobalApiTokenGlobalApiKeyAwsSecretsManager</a></code> | AWS Secrets Manager reference for this field. |

---

##### `authEmail`<sup>Optional</sup> <a name="authEmail" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiToken.property.authEmail"></a>

```typescript
public readonly authEmail: string;
```

- *Type:* string

Email address associated with the Cloudflare account. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#auth_email | ActionConnection#auth_email}

---

##### `authEmailAwsSecretsManager`<sup>Optional</sup> <a name="authEmailAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiToken.property.authEmailAwsSecretsManager"></a>

```typescript
public readonly authEmailAwsSecretsManager: ActionConnectionCloudflareGlobalApiTokenAuthEmailAwsSecretsManager;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenAuthEmailAwsSecretsManager">ActionConnectionCloudflareGlobalApiTokenAuthEmailAwsSecretsManager</a>

AWS Secrets Manager reference for this field.

To use it, set `external_secrets_manager` on the connection and omit the literal field. Available only for supported credential tokens on connections that run in Datadog's cloud.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#auth_email_aws_secrets_manager | ActionConnection#auth_email_aws_secrets_manager}

---

##### `globalApiKey`<sup>Optional</sup> <a name="globalApiKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiToken.property.globalApiKey"></a>

```typescript
public readonly globalApiKey: string;
```

- *Type:* string

Cloudflare global API key. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#global_api_key | ActionConnection#global_api_key}

---

##### `globalApiKeyAwsSecretsManager`<sup>Optional</sup> <a name="globalApiKeyAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiToken.property.globalApiKeyAwsSecretsManager"></a>

```typescript
public readonly globalApiKeyAwsSecretsManager: ActionConnectionCloudflareGlobalApiTokenGlobalApiKeyAwsSecretsManager;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenGlobalApiKeyAwsSecretsManager">ActionConnectionCloudflareGlobalApiTokenGlobalApiKeyAwsSecretsManager</a>

AWS Secrets Manager reference for this field.

To use it, set `external_secrets_manager` on the connection and omit the literal field. Available only for supported credential tokens on connections that run in Datadog's cloud.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#global_api_key_aws_secrets_manager | ActionConnection#global_api_key_aws_secrets_manager}

---

### ActionConnectionCloudflareGlobalApiTokenAuthEmailAwsSecretsManager <a name="ActionConnectionCloudflareGlobalApiTokenAuthEmailAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenAuthEmailAwsSecretsManager"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenAuthEmailAwsSecretsManager.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionCloudflareGlobalApiTokenAuthEmailAwsSecretsManager: actionConnection.ActionConnectionCloudflareGlobalApiTokenAuthEmailAwsSecretsManager = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenAuthEmailAwsSecretsManager.property.secretId">secretId</a></code> | <code>string</code> | Name or ARN of the secret. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenAuthEmailAwsSecretsManager.property.key">key</a></code> | <code>string</code> | Top-level JSON key to extract. Omit to use the entire secret string. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenAuthEmailAwsSecretsManager.property.versionId">versionId</a></code> | <code>string</code> | Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenAuthEmailAwsSecretsManager.property.versionStage">versionStage</a></code> | <code>string</code> | Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used. |

---

##### `secretId`<sup>Required</sup> <a name="secretId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenAuthEmailAwsSecretsManager.property.secretId"></a>

```typescript
public readonly secretId: string;
```

- *Type:* string

Name or ARN of the secret. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#secret_id | ActionConnection#secret_id}

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenAuthEmailAwsSecretsManager.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

Top-level JSON key to extract. Omit to use the entire secret string.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#key | ActionConnection#key}

---

##### `versionId`<sup>Optional</sup> <a name="versionId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenAuthEmailAwsSecretsManager.property.versionId"></a>

```typescript
public readonly versionId: string;
```

- *Type:* string

Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_id | ActionConnection#version_id}

---

##### `versionStage`<sup>Optional</sup> <a name="versionStage" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenAuthEmailAwsSecretsManager.property.versionStage"></a>

```typescript
public readonly versionStage: string;
```

- *Type:* string

Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_stage | ActionConnection#version_stage}

---

### ActionConnectionCloudflareGlobalApiTokenGlobalApiKeyAwsSecretsManager <a name="ActionConnectionCloudflareGlobalApiTokenGlobalApiKeyAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenGlobalApiKeyAwsSecretsManager"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenGlobalApiKeyAwsSecretsManager.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionCloudflareGlobalApiTokenGlobalApiKeyAwsSecretsManager: actionConnection.ActionConnectionCloudflareGlobalApiTokenGlobalApiKeyAwsSecretsManager = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenGlobalApiKeyAwsSecretsManager.property.secretId">secretId</a></code> | <code>string</code> | Name or ARN of the secret. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenGlobalApiKeyAwsSecretsManager.property.key">key</a></code> | <code>string</code> | Top-level JSON key to extract. Omit to use the entire secret string. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenGlobalApiKeyAwsSecretsManager.property.versionId">versionId</a></code> | <code>string</code> | Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenGlobalApiKeyAwsSecretsManager.property.versionStage">versionStage</a></code> | <code>string</code> | Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used. |

---

##### `secretId`<sup>Required</sup> <a name="secretId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenGlobalApiKeyAwsSecretsManager.property.secretId"></a>

```typescript
public readonly secretId: string;
```

- *Type:* string

Name or ARN of the secret. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#secret_id | ActionConnection#secret_id}

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenGlobalApiKeyAwsSecretsManager.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

Top-level JSON key to extract. Omit to use the entire secret string.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#key | ActionConnection#key}

---

##### `versionId`<sup>Optional</sup> <a name="versionId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenGlobalApiKeyAwsSecretsManager.property.versionId"></a>

```typescript
public readonly versionId: string;
```

- *Type:* string

Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_id | ActionConnection#version_id}

---

##### `versionStage`<sup>Optional</sup> <a name="versionStage" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenGlobalApiKeyAwsSecretsManager.property.versionStage"></a>

```typescript
public readonly versionStage: string;
```

- *Type:* string

Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_stage | ActionConnection#version_stage}

---

### ActionConnectionConfig <a name="ActionConnectionConfig" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionConfig: actionConnection.ActionConnectionConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.name">name</a></code> | <code>string</code> | Name of the connection. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.anthropic">anthropic</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAnthropic">ActionConnectionAnthropic</a></code> | anthropic block. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.asana">asana</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsana">ActionConnectionAsana</a></code> | asana block. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.aws">aws</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAws">ActionConnectionAws</a></code> | aws block. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.azure">azure</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzure">ActionConnectionAzure</a></code> | azure block. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.circleCi">circleCi</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCircleCi">ActionConnectionCircleCi</a></code> | circle_ci block. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.clickup">clickup</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionClickup">ActionConnectionClickup</a></code> | clickup block. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.cloudflare">cloudflare</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflare">ActionConnectionCloudflare</a></code> | cloudflare block. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.configCat">configCat</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCat">ActionConnectionConfigCat</a></code> | config_cat block. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.datadog">datadog</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadog">ActionConnectionDatadog</a></code> | datadog block. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.externalSecretsManager">externalSecretsManager</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManager">ActionConnectionExternalSecretsManager</a></code> | AWS Secrets Manager settings shared by credential references. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.fastly">fastly</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFastly">ActionConnectionFastly</a></code> | fastly block. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.freshservice">freshservice</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshservice">ActionConnectionFreshservice</a></code> | freshservice block. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.gcp">gcp</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcp">ActionConnectionGcp</a></code> | gcp block. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.gemini">gemini</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGemini">ActionConnectionGemini</a></code> | gemini block. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.gitlab">gitlab</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlab">ActionConnectionGitlab</a></code> | gitlab block. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.greyNoise">greyNoise</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGreyNoise">ActionConnectionGreyNoise</a></code> | grey_noise block. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.http">http</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttp">ActionConnectionHttp</a></code> | http block. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.launchDarkly">launchDarkly</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionLaunchDarkly">ActionConnectionLaunchDarkly</a></code> | launch_darkly block. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.notion">notion</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionNotion">ActionConnectionNotion</a></code> | notion block. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.okta">okta</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOkta">ActionConnectionOkta</a></code> | okta block. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.openai">openai</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOpenai">ActionConnectionOpenai</a></code> | openai block. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.serviceNow">serviceNow</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNow">ActionConnectionServiceNow</a></code> | service_now block. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.split">split</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplit">ActionConnectionSplit</a></code> | split block. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.statsig">statsig</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionStatsig">ActionConnectionStatsig</a></code> | statsig block. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.tags">tags</a></code> | <code>string[]</code> | User-defined tags associated with the connection. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.virusTotal">virusTotal</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionVirusTotal">ActionConnectionVirusTotal</a></code> | virus_total block. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

Name of the connection.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#name | ActionConnection#name}

---

##### `anthropic`<sup>Optional</sup> <a name="anthropic" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.anthropic"></a>

```typescript
public readonly anthropic: ActionConnectionAnthropic;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAnthropic">ActionConnectionAnthropic</a>

anthropic block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#anthropic | ActionConnection#anthropic}

---

##### `asana`<sup>Optional</sup> <a name="asana" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.asana"></a>

```typescript
public readonly asana: ActionConnectionAsana;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsana">ActionConnectionAsana</a>

asana block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#asana | ActionConnection#asana}

---

##### `aws`<sup>Optional</sup> <a name="aws" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.aws"></a>

```typescript
public readonly aws: ActionConnectionAws;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAws">ActionConnectionAws</a>

aws block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#aws | ActionConnection#aws}

---

##### `azure`<sup>Optional</sup> <a name="azure" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.azure"></a>

```typescript
public readonly azure: ActionConnectionAzure;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzure">ActionConnectionAzure</a>

azure block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#azure | ActionConnection#azure}

---

##### `circleCi`<sup>Optional</sup> <a name="circleCi" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.circleCi"></a>

```typescript
public readonly circleCi: ActionConnectionCircleCi;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCircleCi">ActionConnectionCircleCi</a>

circle_ci block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#circle_ci | ActionConnection#circle_ci}

---

##### `clickup`<sup>Optional</sup> <a name="clickup" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.clickup"></a>

```typescript
public readonly clickup: ActionConnectionClickup;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionClickup">ActionConnectionClickup</a>

clickup block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#clickup | ActionConnection#clickup}

---

##### `cloudflare`<sup>Optional</sup> <a name="cloudflare" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.cloudflare"></a>

```typescript
public readonly cloudflare: ActionConnectionCloudflare;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflare">ActionConnectionCloudflare</a>

cloudflare block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#cloudflare | ActionConnection#cloudflare}

---

##### `configCat`<sup>Optional</sup> <a name="configCat" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.configCat"></a>

```typescript
public readonly configCat: ActionConnectionConfigCat;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCat">ActionConnectionConfigCat</a>

config_cat block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#config_cat | ActionConnection#config_cat}

---

##### `datadog`<sup>Optional</sup> <a name="datadog" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.datadog"></a>

```typescript
public readonly datadog: ActionConnectionDatadog;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadog">ActionConnectionDatadog</a>

datadog block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#datadog | ActionConnection#datadog}

---

##### `externalSecretsManager`<sup>Optional</sup> <a name="externalSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.externalSecretsManager"></a>

```typescript
public readonly externalSecretsManager: ActionConnectionExternalSecretsManager;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManager">ActionConnectionExternalSecretsManager</a>

AWS Secrets Manager settings shared by credential references.

Required when a credential uses an AWS Secrets Manager reference. Optional for literal credentials. Available only on connections that run in Datadog's cloud.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#external_secrets_manager | ActionConnection#external_secrets_manager}

---

##### `fastly`<sup>Optional</sup> <a name="fastly" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.fastly"></a>

```typescript
public readonly fastly: ActionConnectionFastly;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFastly">ActionConnectionFastly</a>

fastly block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#fastly | ActionConnection#fastly}

---

##### `freshservice`<sup>Optional</sup> <a name="freshservice" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.freshservice"></a>

```typescript
public readonly freshservice: ActionConnectionFreshservice;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshservice">ActionConnectionFreshservice</a>

freshservice block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#freshservice | ActionConnection#freshservice}

---

##### `gcp`<sup>Optional</sup> <a name="gcp" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.gcp"></a>

```typescript
public readonly gcp: ActionConnectionGcp;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcp">ActionConnectionGcp</a>

gcp block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#gcp | ActionConnection#gcp}

---

##### `gemini`<sup>Optional</sup> <a name="gemini" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.gemini"></a>

```typescript
public readonly gemini: ActionConnectionGemini;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGemini">ActionConnectionGemini</a>

gemini block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#gemini | ActionConnection#gemini}

---

##### `gitlab`<sup>Optional</sup> <a name="gitlab" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.gitlab"></a>

```typescript
public readonly gitlab: ActionConnectionGitlab;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlab">ActionConnectionGitlab</a>

gitlab block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#gitlab | ActionConnection#gitlab}

---

##### `greyNoise`<sup>Optional</sup> <a name="greyNoise" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.greyNoise"></a>

```typescript
public readonly greyNoise: ActionConnectionGreyNoise;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGreyNoise">ActionConnectionGreyNoise</a>

grey_noise block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#grey_noise | ActionConnection#grey_noise}

---

##### `http`<sup>Optional</sup> <a name="http" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.http"></a>

```typescript
public readonly http: ActionConnectionHttp;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttp">ActionConnectionHttp</a>

http block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#http | ActionConnection#http}

---

##### `launchDarkly`<sup>Optional</sup> <a name="launchDarkly" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.launchDarkly"></a>

```typescript
public readonly launchDarkly: ActionConnectionLaunchDarkly;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionLaunchDarkly">ActionConnectionLaunchDarkly</a>

launch_darkly block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#launch_darkly | ActionConnection#launch_darkly}

---

##### `notion`<sup>Optional</sup> <a name="notion" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.notion"></a>

```typescript
public readonly notion: ActionConnectionNotion;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionNotion">ActionConnectionNotion</a>

notion block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#notion | ActionConnection#notion}

---

##### `okta`<sup>Optional</sup> <a name="okta" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.okta"></a>

```typescript
public readonly okta: ActionConnectionOkta;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOkta">ActionConnectionOkta</a>

okta block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#okta | ActionConnection#okta}

---

##### `openai`<sup>Optional</sup> <a name="openai" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.openai"></a>

```typescript
public readonly openai: ActionConnectionOpenai;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOpenai">ActionConnectionOpenai</a>

openai block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#openai | ActionConnection#openai}

---

##### `serviceNow`<sup>Optional</sup> <a name="serviceNow" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.serviceNow"></a>

```typescript
public readonly serviceNow: ActionConnectionServiceNow;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNow">ActionConnectionServiceNow</a>

service_now block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#service_now | ActionConnection#service_now}

---

##### `split`<sup>Optional</sup> <a name="split" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.split"></a>

```typescript
public readonly split: ActionConnectionSplit;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplit">ActionConnectionSplit</a>

split block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#split | ActionConnection#split}

---

##### `statsig`<sup>Optional</sup> <a name="statsig" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.statsig"></a>

```typescript
public readonly statsig: ActionConnectionStatsig;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionStatsig">ActionConnectionStatsig</a>

statsig block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#statsig | ActionConnection#statsig}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.tags"></a>

```typescript
public readonly tags: string[];
```

- *Type:* string[]

User-defined tags associated with the connection.

Each tag must follow the `key:value` format. The `default` tag key is reserved. See also `effective_tags`, which includes provider-level `default_tags`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#tags | ActionConnection#tags}

---

##### `virusTotal`<sup>Optional</sup> <a name="virusTotal" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfig.property.virusTotal"></a>

```typescript
public readonly virusTotal: ActionConnectionVirusTotal;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionVirusTotal">ActionConnectionVirusTotal</a>

virus_total block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#virus_total | ActionConnection#virus_total}

---

### ActionConnectionConfigCat <a name="ActionConnectionConfigCat" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCat"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCat.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionConfigCat: actionConnection.ActionConnectionConfigCat = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCat.property.sdkKey">sdkKey</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKey">ActionConnectionConfigCatSdkKey</a></code> | sdk_key block. |

---

##### `sdkKey`<sup>Optional</sup> <a name="sdkKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCat.property.sdkKey"></a>

```typescript
public readonly sdkKey: ActionConnectionConfigCatSdkKey;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKey">ActionConnectionConfigCatSdkKey</a>

sdk_key block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#sdk_key | ActionConnection#sdk_key}

---

### ActionConnectionConfigCatSdkKey <a name="ActionConnectionConfigCatSdkKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKey"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKey.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionConfigCatSdkKey: actionConnection.ActionConnectionConfigCatSdkKey = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKey.property.apiPassword">apiPassword</a></code> | <code>string</code> | ConfigCat Public Management API password. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKey.property.apiPasswordAwsSecretsManager">apiPasswordAwsSecretsManager</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyApiPasswordAwsSecretsManager">ActionConnectionConfigCatSdkKeyApiPasswordAwsSecretsManager</a></code> | AWS Secrets Manager reference for this field. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKey.property.apiUsername">apiUsername</a></code> | <code>string</code> | ConfigCat Public Management API username. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKey.property.apiUsernameAwsSecretsManager">apiUsernameAwsSecretsManager</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyApiUsernameAwsSecretsManager">ActionConnectionConfigCatSdkKeyApiUsernameAwsSecretsManager</a></code> | AWS Secrets Manager reference for this field. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKey.property.sdkKey">sdkKey</a></code> | <code>string</code> | ConfigCat SDK key. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKey.property.sdkKeyAwsSecretsManager">sdkKeyAwsSecretsManager</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeySdkKeyAwsSecretsManager">ActionConnectionConfigCatSdkKeySdkKeyAwsSecretsManager</a></code> | AWS Secrets Manager reference for this field. |

---

##### `apiPassword`<sup>Optional</sup> <a name="apiPassword" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKey.property.apiPassword"></a>

```typescript
public readonly apiPassword: string;
```

- *Type:* string

ConfigCat Public Management API password. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#api_password | ActionConnection#api_password}

---

##### `apiPasswordAwsSecretsManager`<sup>Optional</sup> <a name="apiPasswordAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKey.property.apiPasswordAwsSecretsManager"></a>

```typescript
public readonly apiPasswordAwsSecretsManager: ActionConnectionConfigCatSdkKeyApiPasswordAwsSecretsManager;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyApiPasswordAwsSecretsManager">ActionConnectionConfigCatSdkKeyApiPasswordAwsSecretsManager</a>

AWS Secrets Manager reference for this field.

To use it, set `external_secrets_manager` on the connection and omit the literal field. Available only for supported credential tokens on connections that run in Datadog's cloud.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#api_password_aws_secrets_manager | ActionConnection#api_password_aws_secrets_manager}

---

##### `apiUsername`<sup>Optional</sup> <a name="apiUsername" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKey.property.apiUsername"></a>

```typescript
public readonly apiUsername: string;
```

- *Type:* string

ConfigCat Public Management API username. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#api_username | ActionConnection#api_username}

---

##### `apiUsernameAwsSecretsManager`<sup>Optional</sup> <a name="apiUsernameAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKey.property.apiUsernameAwsSecretsManager"></a>

```typescript
public readonly apiUsernameAwsSecretsManager: ActionConnectionConfigCatSdkKeyApiUsernameAwsSecretsManager;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyApiUsernameAwsSecretsManager">ActionConnectionConfigCatSdkKeyApiUsernameAwsSecretsManager</a>

AWS Secrets Manager reference for this field.

To use it, set `external_secrets_manager` on the connection and omit the literal field. Available only for supported credential tokens on connections that run in Datadog's cloud.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#api_username_aws_secrets_manager | ActionConnection#api_username_aws_secrets_manager}

---

##### `sdkKey`<sup>Optional</sup> <a name="sdkKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKey.property.sdkKey"></a>

```typescript
public readonly sdkKey: string;
```

- *Type:* string

ConfigCat SDK key. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#sdk_key | ActionConnection#sdk_key}

---

##### `sdkKeyAwsSecretsManager`<sup>Optional</sup> <a name="sdkKeyAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKey.property.sdkKeyAwsSecretsManager"></a>

```typescript
public readonly sdkKeyAwsSecretsManager: ActionConnectionConfigCatSdkKeySdkKeyAwsSecretsManager;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeySdkKeyAwsSecretsManager">ActionConnectionConfigCatSdkKeySdkKeyAwsSecretsManager</a>

AWS Secrets Manager reference for this field.

To use it, set `external_secrets_manager` on the connection and omit the literal field. Available only for supported credential tokens on connections that run in Datadog's cloud.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#sdk_key_aws_secrets_manager | ActionConnection#sdk_key_aws_secrets_manager}

---

### ActionConnectionConfigCatSdkKeyApiPasswordAwsSecretsManager <a name="ActionConnectionConfigCatSdkKeyApiPasswordAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyApiPasswordAwsSecretsManager"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyApiPasswordAwsSecretsManager.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionConfigCatSdkKeyApiPasswordAwsSecretsManager: actionConnection.ActionConnectionConfigCatSdkKeyApiPasswordAwsSecretsManager = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyApiPasswordAwsSecretsManager.property.secretId">secretId</a></code> | <code>string</code> | Name or ARN of the secret. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyApiPasswordAwsSecretsManager.property.key">key</a></code> | <code>string</code> | Top-level JSON key to extract. Omit to use the entire secret string. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyApiPasswordAwsSecretsManager.property.versionId">versionId</a></code> | <code>string</code> | Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyApiPasswordAwsSecretsManager.property.versionStage">versionStage</a></code> | <code>string</code> | Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used. |

---

##### `secretId`<sup>Required</sup> <a name="secretId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyApiPasswordAwsSecretsManager.property.secretId"></a>

```typescript
public readonly secretId: string;
```

- *Type:* string

Name or ARN of the secret. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#secret_id | ActionConnection#secret_id}

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyApiPasswordAwsSecretsManager.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

Top-level JSON key to extract. Omit to use the entire secret string.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#key | ActionConnection#key}

---

##### `versionId`<sup>Optional</sup> <a name="versionId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyApiPasswordAwsSecretsManager.property.versionId"></a>

```typescript
public readonly versionId: string;
```

- *Type:* string

Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_id | ActionConnection#version_id}

---

##### `versionStage`<sup>Optional</sup> <a name="versionStage" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyApiPasswordAwsSecretsManager.property.versionStage"></a>

```typescript
public readonly versionStage: string;
```

- *Type:* string

Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_stage | ActionConnection#version_stage}

---

### ActionConnectionConfigCatSdkKeyApiUsernameAwsSecretsManager <a name="ActionConnectionConfigCatSdkKeyApiUsernameAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyApiUsernameAwsSecretsManager"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyApiUsernameAwsSecretsManager.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionConfigCatSdkKeyApiUsernameAwsSecretsManager: actionConnection.ActionConnectionConfigCatSdkKeyApiUsernameAwsSecretsManager = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyApiUsernameAwsSecretsManager.property.secretId">secretId</a></code> | <code>string</code> | Name or ARN of the secret. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyApiUsernameAwsSecretsManager.property.key">key</a></code> | <code>string</code> | Top-level JSON key to extract. Omit to use the entire secret string. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyApiUsernameAwsSecretsManager.property.versionId">versionId</a></code> | <code>string</code> | Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyApiUsernameAwsSecretsManager.property.versionStage">versionStage</a></code> | <code>string</code> | Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used. |

---

##### `secretId`<sup>Required</sup> <a name="secretId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyApiUsernameAwsSecretsManager.property.secretId"></a>

```typescript
public readonly secretId: string;
```

- *Type:* string

Name or ARN of the secret. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#secret_id | ActionConnection#secret_id}

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyApiUsernameAwsSecretsManager.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

Top-level JSON key to extract. Omit to use the entire secret string.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#key | ActionConnection#key}

---

##### `versionId`<sup>Optional</sup> <a name="versionId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyApiUsernameAwsSecretsManager.property.versionId"></a>

```typescript
public readonly versionId: string;
```

- *Type:* string

Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_id | ActionConnection#version_id}

---

##### `versionStage`<sup>Optional</sup> <a name="versionStage" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyApiUsernameAwsSecretsManager.property.versionStage"></a>

```typescript
public readonly versionStage: string;
```

- *Type:* string

Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_stage | ActionConnection#version_stage}

---

### ActionConnectionConfigCatSdkKeySdkKeyAwsSecretsManager <a name="ActionConnectionConfigCatSdkKeySdkKeyAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeySdkKeyAwsSecretsManager"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeySdkKeyAwsSecretsManager.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionConfigCatSdkKeySdkKeyAwsSecretsManager: actionConnection.ActionConnectionConfigCatSdkKeySdkKeyAwsSecretsManager = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeySdkKeyAwsSecretsManager.property.secretId">secretId</a></code> | <code>string</code> | Name or ARN of the secret. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeySdkKeyAwsSecretsManager.property.key">key</a></code> | <code>string</code> | Top-level JSON key to extract. Omit to use the entire secret string. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeySdkKeyAwsSecretsManager.property.versionId">versionId</a></code> | <code>string</code> | Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeySdkKeyAwsSecretsManager.property.versionStage">versionStage</a></code> | <code>string</code> | Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used. |

---

##### `secretId`<sup>Required</sup> <a name="secretId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeySdkKeyAwsSecretsManager.property.secretId"></a>

```typescript
public readonly secretId: string;
```

- *Type:* string

Name or ARN of the secret. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#secret_id | ActionConnection#secret_id}

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeySdkKeyAwsSecretsManager.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

Top-level JSON key to extract. Omit to use the entire secret string.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#key | ActionConnection#key}

---

##### `versionId`<sup>Optional</sup> <a name="versionId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeySdkKeyAwsSecretsManager.property.versionId"></a>

```typescript
public readonly versionId: string;
```

- *Type:* string

Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_id | ActionConnection#version_id}

---

##### `versionStage`<sup>Optional</sup> <a name="versionStage" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeySdkKeyAwsSecretsManager.property.versionStage"></a>

```typescript
public readonly versionStage: string;
```

- *Type:* string

Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_stage | ActionConnection#version_stage}

---

### ActionConnectionDatadog <a name="ActionConnectionDatadog" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadog"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadog.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionDatadog: actionConnection.ActionConnectionDatadog = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadog.property.apiKey">apiKey</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKey">ActionConnectionDatadogApiKey</a></code> | api_key block. |

---

##### `apiKey`<sup>Optional</sup> <a name="apiKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadog.property.apiKey"></a>

```typescript
public readonly apiKey: ActionConnectionDatadogApiKey;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKey">ActionConnectionDatadogApiKey</a>

api_key block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#api_key | ActionConnection#api_key}

---

### ActionConnectionDatadogApiKey <a name="ActionConnectionDatadogApiKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKey"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKey.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionDatadogApiKey: actionConnection.ActionConnectionDatadogApiKey = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKey.property.apiKey">apiKey</a></code> | <code>string</code> | Datadog API key. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKey.property.apiKeyAwsSecretsManager">apiKeyAwsSecretsManager</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyApiKeyAwsSecretsManager">ActionConnectionDatadogApiKeyApiKeyAwsSecretsManager</a></code> | AWS Secrets Manager reference for this field. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKey.property.appKey">appKey</a></code> | <code>string</code> | Datadog application key. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKey.property.appKeyAwsSecretsManager">appKeyAwsSecretsManager</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyAppKeyAwsSecretsManager">ActionConnectionDatadogApiKeyAppKeyAwsSecretsManager</a></code> | AWS Secrets Manager reference for this field. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKey.property.datacenter">datacenter</a></code> | <code>string</code> | Datadog site data center. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKey.property.datacenterAwsSecretsManager">datacenterAwsSecretsManager</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyDatacenterAwsSecretsManager">ActionConnectionDatadogApiKeyDatacenterAwsSecretsManager</a></code> | AWS Secrets Manager reference for this field. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKey.property.subdomain">subdomain</a></code> | <code>string</code> | Custom subdomain used for URLs generated with this connection. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKey.property.subdomainAwsSecretsManager">subdomainAwsSecretsManager</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeySubdomainAwsSecretsManager">ActionConnectionDatadogApiKeySubdomainAwsSecretsManager</a></code> | AWS Secrets Manager reference for this field. |

---

##### `apiKey`<sup>Optional</sup> <a name="apiKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKey.property.apiKey"></a>

```typescript
public readonly apiKey: string;
```

- *Type:* string

Datadog API key. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#api_key | ActionConnection#api_key}

---

##### `apiKeyAwsSecretsManager`<sup>Optional</sup> <a name="apiKeyAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKey.property.apiKeyAwsSecretsManager"></a>

```typescript
public readonly apiKeyAwsSecretsManager: ActionConnectionDatadogApiKeyApiKeyAwsSecretsManager;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyApiKeyAwsSecretsManager">ActionConnectionDatadogApiKeyApiKeyAwsSecretsManager</a>

AWS Secrets Manager reference for this field.

To use it, set `external_secrets_manager` on the connection and omit the literal field. Available only for supported credential tokens on connections that run in Datadog's cloud.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#api_key_aws_secrets_manager | ActionConnection#api_key_aws_secrets_manager}

---

##### `appKey`<sup>Optional</sup> <a name="appKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKey.property.appKey"></a>

```typescript
public readonly appKey: string;
```

- *Type:* string

Datadog application key. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#app_key | ActionConnection#app_key}

---

##### `appKeyAwsSecretsManager`<sup>Optional</sup> <a name="appKeyAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKey.property.appKeyAwsSecretsManager"></a>

```typescript
public readonly appKeyAwsSecretsManager: ActionConnectionDatadogApiKeyAppKeyAwsSecretsManager;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyAppKeyAwsSecretsManager">ActionConnectionDatadogApiKeyAppKeyAwsSecretsManager</a>

AWS Secrets Manager reference for this field.

To use it, set `external_secrets_manager` on the connection and omit the literal field. Available only for supported credential tokens on connections that run in Datadog's cloud.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#app_key_aws_secrets_manager | ActionConnection#app_key_aws_secrets_manager}

---

##### `datacenter`<sup>Optional</sup> <a name="datacenter" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKey.property.datacenter"></a>

```typescript
public readonly datacenter: string;
```

- *Type:* string

Datadog site data center. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#datacenter | ActionConnection#datacenter}

---

##### `datacenterAwsSecretsManager`<sup>Optional</sup> <a name="datacenterAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKey.property.datacenterAwsSecretsManager"></a>

```typescript
public readonly datacenterAwsSecretsManager: ActionConnectionDatadogApiKeyDatacenterAwsSecretsManager;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyDatacenterAwsSecretsManager">ActionConnectionDatadogApiKeyDatacenterAwsSecretsManager</a>

AWS Secrets Manager reference for this field.

To use it, set `external_secrets_manager` on the connection and omit the literal field. Available only for supported credential tokens on connections that run in Datadog's cloud.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#datacenter_aws_secrets_manager | ActionConnection#datacenter_aws_secrets_manager}

---

##### `subdomain`<sup>Optional</sup> <a name="subdomain" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKey.property.subdomain"></a>

```typescript
public readonly subdomain: string;
```

- *Type:* string

Custom subdomain used for URLs generated with this connection. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#subdomain | ActionConnection#subdomain}

---

##### `subdomainAwsSecretsManager`<sup>Optional</sup> <a name="subdomainAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKey.property.subdomainAwsSecretsManager"></a>

```typescript
public readonly subdomainAwsSecretsManager: ActionConnectionDatadogApiKeySubdomainAwsSecretsManager;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeySubdomainAwsSecretsManager">ActionConnectionDatadogApiKeySubdomainAwsSecretsManager</a>

AWS Secrets Manager reference for this field.

To use it, set `external_secrets_manager` on the connection and omit the literal field. Available only for supported credential tokens on connections that run in Datadog's cloud.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#subdomain_aws_secrets_manager | ActionConnection#subdomain_aws_secrets_manager}

---

### ActionConnectionDatadogApiKeyApiKeyAwsSecretsManager <a name="ActionConnectionDatadogApiKeyApiKeyAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyApiKeyAwsSecretsManager"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyApiKeyAwsSecretsManager.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionDatadogApiKeyApiKeyAwsSecretsManager: actionConnection.ActionConnectionDatadogApiKeyApiKeyAwsSecretsManager = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyApiKeyAwsSecretsManager.property.secretId">secretId</a></code> | <code>string</code> | Name or ARN of the secret. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyApiKeyAwsSecretsManager.property.key">key</a></code> | <code>string</code> | Top-level JSON key to extract. Omit to use the entire secret string. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyApiKeyAwsSecretsManager.property.versionId">versionId</a></code> | <code>string</code> | Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyApiKeyAwsSecretsManager.property.versionStage">versionStage</a></code> | <code>string</code> | Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used. |

---

##### `secretId`<sup>Required</sup> <a name="secretId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyApiKeyAwsSecretsManager.property.secretId"></a>

```typescript
public readonly secretId: string;
```

- *Type:* string

Name or ARN of the secret. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#secret_id | ActionConnection#secret_id}

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyApiKeyAwsSecretsManager.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

Top-level JSON key to extract. Omit to use the entire secret string.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#key | ActionConnection#key}

---

##### `versionId`<sup>Optional</sup> <a name="versionId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyApiKeyAwsSecretsManager.property.versionId"></a>

```typescript
public readonly versionId: string;
```

- *Type:* string

Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_id | ActionConnection#version_id}

---

##### `versionStage`<sup>Optional</sup> <a name="versionStage" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyApiKeyAwsSecretsManager.property.versionStage"></a>

```typescript
public readonly versionStage: string;
```

- *Type:* string

Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_stage | ActionConnection#version_stage}

---

### ActionConnectionDatadogApiKeyAppKeyAwsSecretsManager <a name="ActionConnectionDatadogApiKeyAppKeyAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyAppKeyAwsSecretsManager"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyAppKeyAwsSecretsManager.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionDatadogApiKeyAppKeyAwsSecretsManager: actionConnection.ActionConnectionDatadogApiKeyAppKeyAwsSecretsManager = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyAppKeyAwsSecretsManager.property.secretId">secretId</a></code> | <code>string</code> | Name or ARN of the secret. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyAppKeyAwsSecretsManager.property.key">key</a></code> | <code>string</code> | Top-level JSON key to extract. Omit to use the entire secret string. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyAppKeyAwsSecretsManager.property.versionId">versionId</a></code> | <code>string</code> | Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyAppKeyAwsSecretsManager.property.versionStage">versionStage</a></code> | <code>string</code> | Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used. |

---

##### `secretId`<sup>Required</sup> <a name="secretId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyAppKeyAwsSecretsManager.property.secretId"></a>

```typescript
public readonly secretId: string;
```

- *Type:* string

Name or ARN of the secret. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#secret_id | ActionConnection#secret_id}

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyAppKeyAwsSecretsManager.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

Top-level JSON key to extract. Omit to use the entire secret string.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#key | ActionConnection#key}

---

##### `versionId`<sup>Optional</sup> <a name="versionId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyAppKeyAwsSecretsManager.property.versionId"></a>

```typescript
public readonly versionId: string;
```

- *Type:* string

Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_id | ActionConnection#version_id}

---

##### `versionStage`<sup>Optional</sup> <a name="versionStage" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyAppKeyAwsSecretsManager.property.versionStage"></a>

```typescript
public readonly versionStage: string;
```

- *Type:* string

Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_stage | ActionConnection#version_stage}

---

### ActionConnectionDatadogApiKeyDatacenterAwsSecretsManager <a name="ActionConnectionDatadogApiKeyDatacenterAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyDatacenterAwsSecretsManager"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyDatacenterAwsSecretsManager.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionDatadogApiKeyDatacenterAwsSecretsManager: actionConnection.ActionConnectionDatadogApiKeyDatacenterAwsSecretsManager = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyDatacenterAwsSecretsManager.property.secretId">secretId</a></code> | <code>string</code> | Name or ARN of the secret. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyDatacenterAwsSecretsManager.property.key">key</a></code> | <code>string</code> | Top-level JSON key to extract. Omit to use the entire secret string. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyDatacenterAwsSecretsManager.property.versionId">versionId</a></code> | <code>string</code> | Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyDatacenterAwsSecretsManager.property.versionStage">versionStage</a></code> | <code>string</code> | Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used. |

---

##### `secretId`<sup>Required</sup> <a name="secretId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyDatacenterAwsSecretsManager.property.secretId"></a>

```typescript
public readonly secretId: string;
```

- *Type:* string

Name or ARN of the secret. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#secret_id | ActionConnection#secret_id}

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyDatacenterAwsSecretsManager.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

Top-level JSON key to extract. Omit to use the entire secret string.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#key | ActionConnection#key}

---

##### `versionId`<sup>Optional</sup> <a name="versionId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyDatacenterAwsSecretsManager.property.versionId"></a>

```typescript
public readonly versionId: string;
```

- *Type:* string

Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_id | ActionConnection#version_id}

---

##### `versionStage`<sup>Optional</sup> <a name="versionStage" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyDatacenterAwsSecretsManager.property.versionStage"></a>

```typescript
public readonly versionStage: string;
```

- *Type:* string

Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_stage | ActionConnection#version_stage}

---

### ActionConnectionDatadogApiKeySubdomainAwsSecretsManager <a name="ActionConnectionDatadogApiKeySubdomainAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeySubdomainAwsSecretsManager"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeySubdomainAwsSecretsManager.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionDatadogApiKeySubdomainAwsSecretsManager: actionConnection.ActionConnectionDatadogApiKeySubdomainAwsSecretsManager = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeySubdomainAwsSecretsManager.property.secretId">secretId</a></code> | <code>string</code> | Name or ARN of the secret. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeySubdomainAwsSecretsManager.property.key">key</a></code> | <code>string</code> | Top-level JSON key to extract. Omit to use the entire secret string. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeySubdomainAwsSecretsManager.property.versionId">versionId</a></code> | <code>string</code> | Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeySubdomainAwsSecretsManager.property.versionStage">versionStage</a></code> | <code>string</code> | Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used. |

---

##### `secretId`<sup>Required</sup> <a name="secretId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeySubdomainAwsSecretsManager.property.secretId"></a>

```typescript
public readonly secretId: string;
```

- *Type:* string

Name or ARN of the secret. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#secret_id | ActionConnection#secret_id}

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeySubdomainAwsSecretsManager.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

Top-level JSON key to extract. Omit to use the entire secret string.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#key | ActionConnection#key}

---

##### `versionId`<sup>Optional</sup> <a name="versionId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeySubdomainAwsSecretsManager.property.versionId"></a>

```typescript
public readonly versionId: string;
```

- *Type:* string

Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_id | ActionConnection#version_id}

---

##### `versionStage`<sup>Optional</sup> <a name="versionStage" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeySubdomainAwsSecretsManager.property.versionStage"></a>

```typescript
public readonly versionStage: string;
```

- *Type:* string

Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_stage | ActionConnection#version_stage}

---

### ActionConnectionExternalSecretsManager <a name="ActionConnectionExternalSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManager"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManager.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionExternalSecretsManager: actionConnection.ActionConnectionExternalSecretsManager = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManager.property.connectionId">connectionId</a></code> | <code>string</code> | ID of an AWS connection in the same organization used to retrieve secrets. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManager.property.region">region</a></code> | <code>string</code> | AWS region containing the secrets. String length must be at least 1. |

---

##### `connectionId`<sup>Required</sup> <a name="connectionId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManager.property.connectionId"></a>

```typescript
public readonly connectionId: string;
```

- *Type:* string

ID of an AWS connection in the same organization used to retrieve secrets.

String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#connection_id | ActionConnection#connection_id}

---

##### `region`<sup>Required</sup> <a name="region" id="@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManager.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region containing the secrets. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#region | ActionConnection#region}

---

### ActionConnectionFastly <a name="ActionConnectionFastly" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFastly"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFastly.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionFastly: actionConnection.ActionConnectionFastly = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFastly.property.apiKey">apiKey</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFastlyApiKey">ActionConnectionFastlyApiKey</a></code> | api_key block. |

---

##### `apiKey`<sup>Optional</sup> <a name="apiKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFastly.property.apiKey"></a>

```typescript
public readonly apiKey: ActionConnectionFastlyApiKey;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFastlyApiKey">ActionConnectionFastlyApiKey</a>

api_key block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#api_key | ActionConnection#api_key}

---

### ActionConnectionFastlyApiKey <a name="ActionConnectionFastlyApiKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFastlyApiKey"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFastlyApiKey.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionFastlyApiKey: actionConnection.ActionConnectionFastlyApiKey = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFastlyApiKey.property.apiKey">apiKey</a></code> | <code>string</code> | Fastly API key. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFastlyApiKey.property.apiKeyAwsSecretsManager">apiKeyAwsSecretsManager</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFastlyApiKeyApiKeyAwsSecretsManager">ActionConnectionFastlyApiKeyApiKeyAwsSecretsManager</a></code> | AWS Secrets Manager reference for this field. |

---

##### `apiKey`<sup>Optional</sup> <a name="apiKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFastlyApiKey.property.apiKey"></a>

```typescript
public readonly apiKey: string;
```

- *Type:* string

Fastly API key. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#api_key | ActionConnection#api_key}

---

##### `apiKeyAwsSecretsManager`<sup>Optional</sup> <a name="apiKeyAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFastlyApiKey.property.apiKeyAwsSecretsManager"></a>

```typescript
public readonly apiKeyAwsSecretsManager: ActionConnectionFastlyApiKeyApiKeyAwsSecretsManager;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFastlyApiKeyApiKeyAwsSecretsManager">ActionConnectionFastlyApiKeyApiKeyAwsSecretsManager</a>

AWS Secrets Manager reference for this field.

To use it, set `external_secrets_manager` on the connection and omit the literal field. Available only for supported credential tokens on connections that run in Datadog's cloud.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#api_key_aws_secrets_manager | ActionConnection#api_key_aws_secrets_manager}

---

### ActionConnectionFastlyApiKeyApiKeyAwsSecretsManager <a name="ActionConnectionFastlyApiKeyApiKeyAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFastlyApiKeyApiKeyAwsSecretsManager"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFastlyApiKeyApiKeyAwsSecretsManager.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionFastlyApiKeyApiKeyAwsSecretsManager: actionConnection.ActionConnectionFastlyApiKeyApiKeyAwsSecretsManager = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFastlyApiKeyApiKeyAwsSecretsManager.property.secretId">secretId</a></code> | <code>string</code> | Name or ARN of the secret. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFastlyApiKeyApiKeyAwsSecretsManager.property.key">key</a></code> | <code>string</code> | Top-level JSON key to extract. Omit to use the entire secret string. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFastlyApiKeyApiKeyAwsSecretsManager.property.versionId">versionId</a></code> | <code>string</code> | Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFastlyApiKeyApiKeyAwsSecretsManager.property.versionStage">versionStage</a></code> | <code>string</code> | Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used. |

---

##### `secretId`<sup>Required</sup> <a name="secretId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFastlyApiKeyApiKeyAwsSecretsManager.property.secretId"></a>

```typescript
public readonly secretId: string;
```

- *Type:* string

Name or ARN of the secret. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#secret_id | ActionConnection#secret_id}

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFastlyApiKeyApiKeyAwsSecretsManager.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

Top-level JSON key to extract. Omit to use the entire secret string.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#key | ActionConnection#key}

---

##### `versionId`<sup>Optional</sup> <a name="versionId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFastlyApiKeyApiKeyAwsSecretsManager.property.versionId"></a>

```typescript
public readonly versionId: string;
```

- *Type:* string

Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_id | ActionConnection#version_id}

---

##### `versionStage`<sup>Optional</sup> <a name="versionStage" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFastlyApiKeyApiKeyAwsSecretsManager.property.versionStage"></a>

```typescript
public readonly versionStage: string;
```

- *Type:* string

Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_stage | ActionConnection#version_stage}

---

### ActionConnectionFreshservice <a name="ActionConnectionFreshservice" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshservice"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshservice.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionFreshservice: actionConnection.ActionConnectionFreshservice = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshservice.property.apiKey">apiKey</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKey">ActionConnectionFreshserviceApiKey</a></code> | api_key block. |

---

##### `apiKey`<sup>Optional</sup> <a name="apiKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshservice.property.apiKey"></a>

```typescript
public readonly apiKey: ActionConnectionFreshserviceApiKey;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKey">ActionConnectionFreshserviceApiKey</a>

api_key block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#api_key | ActionConnection#api_key}

---

### ActionConnectionFreshserviceApiKey <a name="ActionConnectionFreshserviceApiKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKey"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKey.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionFreshserviceApiKey: actionConnection.ActionConnectionFreshserviceApiKey = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKey.property.apiKey">apiKey</a></code> | <code>string</code> | Freshservice API key. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKey.property.apiKeyAwsSecretsManager">apiKeyAwsSecretsManager</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyApiKeyAwsSecretsManager">ActionConnectionFreshserviceApiKeyApiKeyAwsSecretsManager</a></code> | AWS Secrets Manager reference for this field. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKey.property.domain">domain</a></code> | <code>string</code> | Freshservice domain. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKey.property.domainAwsSecretsManager">domainAwsSecretsManager</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyDomainAwsSecretsManager">ActionConnectionFreshserviceApiKeyDomainAwsSecretsManager</a></code> | AWS Secrets Manager reference for this field. |

---

##### `apiKey`<sup>Optional</sup> <a name="apiKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKey.property.apiKey"></a>

```typescript
public readonly apiKey: string;
```

- *Type:* string

Freshservice API key. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#api_key | ActionConnection#api_key}

---

##### `apiKeyAwsSecretsManager`<sup>Optional</sup> <a name="apiKeyAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKey.property.apiKeyAwsSecretsManager"></a>

```typescript
public readonly apiKeyAwsSecretsManager: ActionConnectionFreshserviceApiKeyApiKeyAwsSecretsManager;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyApiKeyAwsSecretsManager">ActionConnectionFreshserviceApiKeyApiKeyAwsSecretsManager</a>

AWS Secrets Manager reference for this field.

To use it, set `external_secrets_manager` on the connection and omit the literal field. Available only for supported credential tokens on connections that run in Datadog's cloud.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#api_key_aws_secrets_manager | ActionConnection#api_key_aws_secrets_manager}

---

##### `domain`<sup>Optional</sup> <a name="domain" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKey.property.domain"></a>

```typescript
public readonly domain: string;
```

- *Type:* string

Freshservice domain. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#domain | ActionConnection#domain}

---

##### `domainAwsSecretsManager`<sup>Optional</sup> <a name="domainAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKey.property.domainAwsSecretsManager"></a>

```typescript
public readonly domainAwsSecretsManager: ActionConnectionFreshserviceApiKeyDomainAwsSecretsManager;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyDomainAwsSecretsManager">ActionConnectionFreshserviceApiKeyDomainAwsSecretsManager</a>

AWS Secrets Manager reference for this field.

To use it, set `external_secrets_manager` on the connection and omit the literal field. Available only for supported credential tokens on connections that run in Datadog's cloud.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#domain_aws_secrets_manager | ActionConnection#domain_aws_secrets_manager}

---

### ActionConnectionFreshserviceApiKeyApiKeyAwsSecretsManager <a name="ActionConnectionFreshserviceApiKeyApiKeyAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyApiKeyAwsSecretsManager"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyApiKeyAwsSecretsManager.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionFreshserviceApiKeyApiKeyAwsSecretsManager: actionConnection.ActionConnectionFreshserviceApiKeyApiKeyAwsSecretsManager = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyApiKeyAwsSecretsManager.property.secretId">secretId</a></code> | <code>string</code> | Name or ARN of the secret. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyApiKeyAwsSecretsManager.property.key">key</a></code> | <code>string</code> | Top-level JSON key to extract. Omit to use the entire secret string. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyApiKeyAwsSecretsManager.property.versionId">versionId</a></code> | <code>string</code> | Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyApiKeyAwsSecretsManager.property.versionStage">versionStage</a></code> | <code>string</code> | Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used. |

---

##### `secretId`<sup>Required</sup> <a name="secretId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyApiKeyAwsSecretsManager.property.secretId"></a>

```typescript
public readonly secretId: string;
```

- *Type:* string

Name or ARN of the secret. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#secret_id | ActionConnection#secret_id}

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyApiKeyAwsSecretsManager.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

Top-level JSON key to extract. Omit to use the entire secret string.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#key | ActionConnection#key}

---

##### `versionId`<sup>Optional</sup> <a name="versionId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyApiKeyAwsSecretsManager.property.versionId"></a>

```typescript
public readonly versionId: string;
```

- *Type:* string

Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_id | ActionConnection#version_id}

---

##### `versionStage`<sup>Optional</sup> <a name="versionStage" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyApiKeyAwsSecretsManager.property.versionStage"></a>

```typescript
public readonly versionStage: string;
```

- *Type:* string

Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_stage | ActionConnection#version_stage}

---

### ActionConnectionFreshserviceApiKeyDomainAwsSecretsManager <a name="ActionConnectionFreshserviceApiKeyDomainAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyDomainAwsSecretsManager"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyDomainAwsSecretsManager.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionFreshserviceApiKeyDomainAwsSecretsManager: actionConnection.ActionConnectionFreshserviceApiKeyDomainAwsSecretsManager = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyDomainAwsSecretsManager.property.secretId">secretId</a></code> | <code>string</code> | Name or ARN of the secret. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyDomainAwsSecretsManager.property.key">key</a></code> | <code>string</code> | Top-level JSON key to extract. Omit to use the entire secret string. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyDomainAwsSecretsManager.property.versionId">versionId</a></code> | <code>string</code> | Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyDomainAwsSecretsManager.property.versionStage">versionStage</a></code> | <code>string</code> | Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used. |

---

##### `secretId`<sup>Required</sup> <a name="secretId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyDomainAwsSecretsManager.property.secretId"></a>

```typescript
public readonly secretId: string;
```

- *Type:* string

Name or ARN of the secret. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#secret_id | ActionConnection#secret_id}

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyDomainAwsSecretsManager.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

Top-level JSON key to extract. Omit to use the entire secret string.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#key | ActionConnection#key}

---

##### `versionId`<sup>Optional</sup> <a name="versionId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyDomainAwsSecretsManager.property.versionId"></a>

```typescript
public readonly versionId: string;
```

- *Type:* string

Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_id | ActionConnection#version_id}

---

##### `versionStage`<sup>Optional</sup> <a name="versionStage" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyDomainAwsSecretsManager.property.versionStage"></a>

```typescript
public readonly versionStage: string;
```

- *Type:* string

Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_stage | ActionConnection#version_stage}

---

### ActionConnectionGcp <a name="ActionConnectionGcp" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcp"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcp.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionGcp: actionConnection.ActionConnectionGcp = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcp.property.serviceAccount">serviceAccount</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccount">ActionConnectionGcpServiceAccount</a></code> | service_account block. |

---

##### `serviceAccount`<sup>Optional</sup> <a name="serviceAccount" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcp.property.serviceAccount"></a>

```typescript
public readonly serviceAccount: ActionConnectionGcpServiceAccount;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccount">ActionConnectionGcpServiceAccount</a>

service_account block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#service_account | ActionConnection#service_account}

---

### ActionConnectionGcpServiceAccount <a name="ActionConnectionGcpServiceAccount" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccount"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccount.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionGcpServiceAccount: actionConnection.ActionConnectionGcpServiceAccount = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccount.property.privateKey">privateKey</a></code> | <code>string</code> | Google Cloud service account private key. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccount.property.privateKeyAwsSecretsManager">privateKeyAwsSecretsManager</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountPrivateKeyAwsSecretsManager">ActionConnectionGcpServiceAccountPrivateKeyAwsSecretsManager</a></code> | AWS Secrets Manager reference for this field. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccount.property.serviceAccountEmail">serviceAccountEmail</a></code> | <code>string</code> | Google Cloud service account email. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccount.property.serviceAccountEmailAwsSecretsManager">serviceAccountEmailAwsSecretsManager</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountServiceAccountEmailAwsSecretsManager">ActionConnectionGcpServiceAccountServiceAccountEmailAwsSecretsManager</a></code> | AWS Secrets Manager reference for this field. |

---

##### `privateKey`<sup>Optional</sup> <a name="privateKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccount.property.privateKey"></a>

```typescript
public readonly privateKey: string;
```

- *Type:* string

Google Cloud service account private key. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#private_key | ActionConnection#private_key}

---

##### `privateKeyAwsSecretsManager`<sup>Optional</sup> <a name="privateKeyAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccount.property.privateKeyAwsSecretsManager"></a>

```typescript
public readonly privateKeyAwsSecretsManager: ActionConnectionGcpServiceAccountPrivateKeyAwsSecretsManager;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountPrivateKeyAwsSecretsManager">ActionConnectionGcpServiceAccountPrivateKeyAwsSecretsManager</a>

AWS Secrets Manager reference for this field.

To use it, set `external_secrets_manager` on the connection and omit the literal field. Available only for supported credential tokens on connections that run in Datadog's cloud.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#private_key_aws_secrets_manager | ActionConnection#private_key_aws_secrets_manager}

---

##### `serviceAccountEmail`<sup>Optional</sup> <a name="serviceAccountEmail" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccount.property.serviceAccountEmail"></a>

```typescript
public readonly serviceAccountEmail: string;
```

- *Type:* string

Google Cloud service account email. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#service_account_email | ActionConnection#service_account_email}

---

##### `serviceAccountEmailAwsSecretsManager`<sup>Optional</sup> <a name="serviceAccountEmailAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccount.property.serviceAccountEmailAwsSecretsManager"></a>

```typescript
public readonly serviceAccountEmailAwsSecretsManager: ActionConnectionGcpServiceAccountServiceAccountEmailAwsSecretsManager;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountServiceAccountEmailAwsSecretsManager">ActionConnectionGcpServiceAccountServiceAccountEmailAwsSecretsManager</a>

AWS Secrets Manager reference for this field.

To use it, set `external_secrets_manager` on the connection and omit the literal field. Available only for supported credential tokens on connections that run in Datadog's cloud.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#service_account_email_aws_secrets_manager | ActionConnection#service_account_email_aws_secrets_manager}

---

### ActionConnectionGcpServiceAccountPrivateKeyAwsSecretsManager <a name="ActionConnectionGcpServiceAccountPrivateKeyAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountPrivateKeyAwsSecretsManager"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountPrivateKeyAwsSecretsManager.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionGcpServiceAccountPrivateKeyAwsSecretsManager: actionConnection.ActionConnectionGcpServiceAccountPrivateKeyAwsSecretsManager = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountPrivateKeyAwsSecretsManager.property.secretId">secretId</a></code> | <code>string</code> | Name or ARN of the secret. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountPrivateKeyAwsSecretsManager.property.key">key</a></code> | <code>string</code> | Top-level JSON key to extract. Omit to use the entire secret string. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountPrivateKeyAwsSecretsManager.property.versionId">versionId</a></code> | <code>string</code> | Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountPrivateKeyAwsSecretsManager.property.versionStage">versionStage</a></code> | <code>string</code> | Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used. |

---

##### `secretId`<sup>Required</sup> <a name="secretId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountPrivateKeyAwsSecretsManager.property.secretId"></a>

```typescript
public readonly secretId: string;
```

- *Type:* string

Name or ARN of the secret. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#secret_id | ActionConnection#secret_id}

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountPrivateKeyAwsSecretsManager.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

Top-level JSON key to extract. Omit to use the entire secret string.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#key | ActionConnection#key}

---

##### `versionId`<sup>Optional</sup> <a name="versionId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountPrivateKeyAwsSecretsManager.property.versionId"></a>

```typescript
public readonly versionId: string;
```

- *Type:* string

Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_id | ActionConnection#version_id}

---

##### `versionStage`<sup>Optional</sup> <a name="versionStage" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountPrivateKeyAwsSecretsManager.property.versionStage"></a>

```typescript
public readonly versionStage: string;
```

- *Type:* string

Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_stage | ActionConnection#version_stage}

---

### ActionConnectionGcpServiceAccountServiceAccountEmailAwsSecretsManager <a name="ActionConnectionGcpServiceAccountServiceAccountEmailAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountServiceAccountEmailAwsSecretsManager"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountServiceAccountEmailAwsSecretsManager.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionGcpServiceAccountServiceAccountEmailAwsSecretsManager: actionConnection.ActionConnectionGcpServiceAccountServiceAccountEmailAwsSecretsManager = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountServiceAccountEmailAwsSecretsManager.property.secretId">secretId</a></code> | <code>string</code> | Name or ARN of the secret. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountServiceAccountEmailAwsSecretsManager.property.key">key</a></code> | <code>string</code> | Top-level JSON key to extract. Omit to use the entire secret string. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountServiceAccountEmailAwsSecretsManager.property.versionId">versionId</a></code> | <code>string</code> | Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountServiceAccountEmailAwsSecretsManager.property.versionStage">versionStage</a></code> | <code>string</code> | Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used. |

---

##### `secretId`<sup>Required</sup> <a name="secretId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountServiceAccountEmailAwsSecretsManager.property.secretId"></a>

```typescript
public readonly secretId: string;
```

- *Type:* string

Name or ARN of the secret. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#secret_id | ActionConnection#secret_id}

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountServiceAccountEmailAwsSecretsManager.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

Top-level JSON key to extract. Omit to use the entire secret string.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#key | ActionConnection#key}

---

##### `versionId`<sup>Optional</sup> <a name="versionId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountServiceAccountEmailAwsSecretsManager.property.versionId"></a>

```typescript
public readonly versionId: string;
```

- *Type:* string

Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_id | ActionConnection#version_id}

---

##### `versionStage`<sup>Optional</sup> <a name="versionStage" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountServiceAccountEmailAwsSecretsManager.property.versionStage"></a>

```typescript
public readonly versionStage: string;
```

- *Type:* string

Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_stage | ActionConnection#version_stage}

---

### ActionConnectionGemini <a name="ActionConnectionGemini" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGemini"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGemini.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionGemini: actionConnection.ActionConnectionGemini = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGemini.property.apiKey">apiKey</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGeminiApiKey">ActionConnectionGeminiApiKey</a></code> | api_key block. |

---

##### `apiKey`<sup>Optional</sup> <a name="apiKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGemini.property.apiKey"></a>

```typescript
public readonly apiKey: ActionConnectionGeminiApiKey;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGeminiApiKey">ActionConnectionGeminiApiKey</a>

api_key block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#api_key | ActionConnection#api_key}

---

### ActionConnectionGeminiApiKey <a name="ActionConnectionGeminiApiKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGeminiApiKey"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGeminiApiKey.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionGeminiApiKey: actionConnection.ActionConnectionGeminiApiKey = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGeminiApiKey.property.apiKey">apiKey</a></code> | <code>string</code> | Gemini API key. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGeminiApiKey.property.apiKeyAwsSecretsManager">apiKeyAwsSecretsManager</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGeminiApiKeyApiKeyAwsSecretsManager">ActionConnectionGeminiApiKeyApiKeyAwsSecretsManager</a></code> | AWS Secrets Manager reference for this field. |

---

##### `apiKey`<sup>Optional</sup> <a name="apiKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGeminiApiKey.property.apiKey"></a>

```typescript
public readonly apiKey: string;
```

- *Type:* string

Gemini API key. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#api_key | ActionConnection#api_key}

---

##### `apiKeyAwsSecretsManager`<sup>Optional</sup> <a name="apiKeyAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGeminiApiKey.property.apiKeyAwsSecretsManager"></a>

```typescript
public readonly apiKeyAwsSecretsManager: ActionConnectionGeminiApiKeyApiKeyAwsSecretsManager;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGeminiApiKeyApiKeyAwsSecretsManager">ActionConnectionGeminiApiKeyApiKeyAwsSecretsManager</a>

AWS Secrets Manager reference for this field.

To use it, set `external_secrets_manager` on the connection and omit the literal field. Available only for supported credential tokens on connections that run in Datadog's cloud.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#api_key_aws_secrets_manager | ActionConnection#api_key_aws_secrets_manager}

---

### ActionConnectionGeminiApiKeyApiKeyAwsSecretsManager <a name="ActionConnectionGeminiApiKeyApiKeyAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGeminiApiKeyApiKeyAwsSecretsManager"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGeminiApiKeyApiKeyAwsSecretsManager.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionGeminiApiKeyApiKeyAwsSecretsManager: actionConnection.ActionConnectionGeminiApiKeyApiKeyAwsSecretsManager = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGeminiApiKeyApiKeyAwsSecretsManager.property.secretId">secretId</a></code> | <code>string</code> | Name or ARN of the secret. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGeminiApiKeyApiKeyAwsSecretsManager.property.key">key</a></code> | <code>string</code> | Top-level JSON key to extract. Omit to use the entire secret string. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGeminiApiKeyApiKeyAwsSecretsManager.property.versionId">versionId</a></code> | <code>string</code> | Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGeminiApiKeyApiKeyAwsSecretsManager.property.versionStage">versionStage</a></code> | <code>string</code> | Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used. |

---

##### `secretId`<sup>Required</sup> <a name="secretId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGeminiApiKeyApiKeyAwsSecretsManager.property.secretId"></a>

```typescript
public readonly secretId: string;
```

- *Type:* string

Name or ARN of the secret. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#secret_id | ActionConnection#secret_id}

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGeminiApiKeyApiKeyAwsSecretsManager.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

Top-level JSON key to extract. Omit to use the entire secret string.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#key | ActionConnection#key}

---

##### `versionId`<sup>Optional</sup> <a name="versionId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGeminiApiKeyApiKeyAwsSecretsManager.property.versionId"></a>

```typescript
public readonly versionId: string;
```

- *Type:* string

Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_id | ActionConnection#version_id}

---

##### `versionStage`<sup>Optional</sup> <a name="versionStage" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGeminiApiKeyApiKeyAwsSecretsManager.property.versionStage"></a>

```typescript
public readonly versionStage: string;
```

- *Type:* string

Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_stage | ActionConnection#version_stage}

---

### ActionConnectionGitlab <a name="ActionConnectionGitlab" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlab"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlab.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionGitlab: actionConnection.ActionConnectionGitlab = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlab.property.apiKey">apiKey</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKey">ActionConnectionGitlabApiKey</a></code> | api_key block. |

---

##### `apiKey`<sup>Optional</sup> <a name="apiKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlab.property.apiKey"></a>

```typescript
public readonly apiKey: ActionConnectionGitlabApiKey;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKey">ActionConnectionGitlabApiKey</a>

api_key block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#api_key | ActionConnection#api_key}

---

### ActionConnectionGitlabApiKey <a name="ActionConnectionGitlabApiKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKey"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKey.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionGitlabApiKey: actionConnection.ActionConnectionGitlabApiKey = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKey.property.apiToken">apiToken</a></code> | <code>string</code> | GitLab API token. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKey.property.apiTokenAwsSecretsManager">apiTokenAwsSecretsManager</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyApiTokenAwsSecretsManager">ActionConnectionGitlabApiKeyApiTokenAwsSecretsManager</a></code> | AWS Secrets Manager reference for this field. |

---

##### `apiToken`<sup>Optional</sup> <a name="apiToken" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKey.property.apiToken"></a>

```typescript
public readonly apiToken: string;
```

- *Type:* string

GitLab API token. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#api_token | ActionConnection#api_token}

---

##### `apiTokenAwsSecretsManager`<sup>Optional</sup> <a name="apiTokenAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKey.property.apiTokenAwsSecretsManager"></a>

```typescript
public readonly apiTokenAwsSecretsManager: ActionConnectionGitlabApiKeyApiTokenAwsSecretsManager;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyApiTokenAwsSecretsManager">ActionConnectionGitlabApiKeyApiTokenAwsSecretsManager</a>

AWS Secrets Manager reference for this field.

To use it, set `external_secrets_manager` on the connection and omit the literal field. Available only for supported credential tokens on connections that run in Datadog's cloud.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#api_token_aws_secrets_manager | ActionConnection#api_token_aws_secrets_manager}

---

### ActionConnectionGitlabApiKeyApiTokenAwsSecretsManager <a name="ActionConnectionGitlabApiKeyApiTokenAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyApiTokenAwsSecretsManager"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyApiTokenAwsSecretsManager.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionGitlabApiKeyApiTokenAwsSecretsManager: actionConnection.ActionConnectionGitlabApiKeyApiTokenAwsSecretsManager = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyApiTokenAwsSecretsManager.property.secretId">secretId</a></code> | <code>string</code> | Name or ARN of the secret. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyApiTokenAwsSecretsManager.property.key">key</a></code> | <code>string</code> | Top-level JSON key to extract. Omit to use the entire secret string. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyApiTokenAwsSecretsManager.property.versionId">versionId</a></code> | <code>string</code> | Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyApiTokenAwsSecretsManager.property.versionStage">versionStage</a></code> | <code>string</code> | Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used. |

---

##### `secretId`<sup>Required</sup> <a name="secretId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyApiTokenAwsSecretsManager.property.secretId"></a>

```typescript
public readonly secretId: string;
```

- *Type:* string

Name or ARN of the secret. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#secret_id | ActionConnection#secret_id}

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyApiTokenAwsSecretsManager.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

Top-level JSON key to extract. Omit to use the entire secret string.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#key | ActionConnection#key}

---

##### `versionId`<sup>Optional</sup> <a name="versionId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyApiTokenAwsSecretsManager.property.versionId"></a>

```typescript
public readonly versionId: string;
```

- *Type:* string

Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_id | ActionConnection#version_id}

---

##### `versionStage`<sup>Optional</sup> <a name="versionStage" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyApiTokenAwsSecretsManager.property.versionStage"></a>

```typescript
public readonly versionStage: string;
```

- *Type:* string

Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_stage | ActionConnection#version_stage}

---

### ActionConnectionGreyNoise <a name="ActionConnectionGreyNoise" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGreyNoise"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGreyNoise.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionGreyNoise: actionConnection.ActionConnectionGreyNoise = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGreyNoise.property.apiKey">apiKey</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGreyNoiseApiKey">ActionConnectionGreyNoiseApiKey</a></code> | api_key block. |

---

##### `apiKey`<sup>Optional</sup> <a name="apiKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGreyNoise.property.apiKey"></a>

```typescript
public readonly apiKey: ActionConnectionGreyNoiseApiKey;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGreyNoiseApiKey">ActionConnectionGreyNoiseApiKey</a>

api_key block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#api_key | ActionConnection#api_key}

---

### ActionConnectionGreyNoiseApiKey <a name="ActionConnectionGreyNoiseApiKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGreyNoiseApiKey"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGreyNoiseApiKey.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionGreyNoiseApiKey: actionConnection.ActionConnectionGreyNoiseApiKey = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGreyNoiseApiKey.property.apiKey">apiKey</a></code> | <code>string</code> | GreyNoise API key. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGreyNoiseApiKey.property.apiKeyAwsSecretsManager">apiKeyAwsSecretsManager</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGreyNoiseApiKeyApiKeyAwsSecretsManager">ActionConnectionGreyNoiseApiKeyApiKeyAwsSecretsManager</a></code> | AWS Secrets Manager reference for this field. |

---

##### `apiKey`<sup>Optional</sup> <a name="apiKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGreyNoiseApiKey.property.apiKey"></a>

```typescript
public readonly apiKey: string;
```

- *Type:* string

GreyNoise API key. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#api_key | ActionConnection#api_key}

---

##### `apiKeyAwsSecretsManager`<sup>Optional</sup> <a name="apiKeyAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGreyNoiseApiKey.property.apiKeyAwsSecretsManager"></a>

```typescript
public readonly apiKeyAwsSecretsManager: ActionConnectionGreyNoiseApiKeyApiKeyAwsSecretsManager;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGreyNoiseApiKeyApiKeyAwsSecretsManager">ActionConnectionGreyNoiseApiKeyApiKeyAwsSecretsManager</a>

AWS Secrets Manager reference for this field.

To use it, set `external_secrets_manager` on the connection and omit the literal field. Available only for supported credential tokens on connections that run in Datadog's cloud.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#api_key_aws_secrets_manager | ActionConnection#api_key_aws_secrets_manager}

---

### ActionConnectionGreyNoiseApiKeyApiKeyAwsSecretsManager <a name="ActionConnectionGreyNoiseApiKeyApiKeyAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGreyNoiseApiKeyApiKeyAwsSecretsManager"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGreyNoiseApiKeyApiKeyAwsSecretsManager.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionGreyNoiseApiKeyApiKeyAwsSecretsManager: actionConnection.ActionConnectionGreyNoiseApiKeyApiKeyAwsSecretsManager = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGreyNoiseApiKeyApiKeyAwsSecretsManager.property.secretId">secretId</a></code> | <code>string</code> | Name or ARN of the secret. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGreyNoiseApiKeyApiKeyAwsSecretsManager.property.key">key</a></code> | <code>string</code> | Top-level JSON key to extract. Omit to use the entire secret string. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGreyNoiseApiKeyApiKeyAwsSecretsManager.property.versionId">versionId</a></code> | <code>string</code> | Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGreyNoiseApiKeyApiKeyAwsSecretsManager.property.versionStage">versionStage</a></code> | <code>string</code> | Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used. |

---

##### `secretId`<sup>Required</sup> <a name="secretId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGreyNoiseApiKeyApiKeyAwsSecretsManager.property.secretId"></a>

```typescript
public readonly secretId: string;
```

- *Type:* string

Name or ARN of the secret. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#secret_id | ActionConnection#secret_id}

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGreyNoiseApiKeyApiKeyAwsSecretsManager.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

Top-level JSON key to extract. Omit to use the entire secret string.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#key | ActionConnection#key}

---

##### `versionId`<sup>Optional</sup> <a name="versionId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGreyNoiseApiKeyApiKeyAwsSecretsManager.property.versionId"></a>

```typescript
public readonly versionId: string;
```

- *Type:* string

Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_id | ActionConnection#version_id}

---

##### `versionStage`<sup>Optional</sup> <a name="versionStage" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGreyNoiseApiKeyApiKeyAwsSecretsManager.property.versionStage"></a>

```typescript
public readonly versionStage: string;
```

- *Type:* string

Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_stage | ActionConnection#version_stage}

---

### ActionConnectionHttp <a name="ActionConnectionHttp" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttp"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttp.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionHttp: actionConnection.ActionConnectionHttp = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttp.property.baseUrl">baseUrl</a></code> | <code>string</code> | Base HTTP url for the integration. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttp.property.tokenAuth">tokenAuth</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuth">ActionConnectionHttpTokenAuth</a></code> | token_auth block. |

---

##### `baseUrl`<sup>Optional</sup> <a name="baseUrl" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttp.property.baseUrl"></a>

```typescript
public readonly baseUrl: string;
```

- *Type:* string

Base HTTP url for the integration. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#base_url | ActionConnection#base_url}

---

##### `tokenAuth`<sup>Optional</sup> <a name="tokenAuth" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttp.property.tokenAuth"></a>

```typescript
public readonly tokenAuth: ActionConnectionHttpTokenAuth;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuth">ActionConnectionHttpTokenAuth</a>

token_auth block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#token_auth | ActionConnection#token_auth}

---

### ActionConnectionHttpTokenAuth <a name="ActionConnectionHttpTokenAuth" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuth"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuth.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionHttpTokenAuth: actionConnection.ActionConnectionHttpTokenAuth = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuth.property.body">body</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBody">ActionConnectionHttpTokenAuthBody</a></code> | body block. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuth.property.header">header</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeader">ActionConnectionHttpTokenAuthHeader</a>[]</code> | header block. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuth.property.token">token</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthToken">ActionConnectionHttpTokenAuthToken</a>[]</code> | token block. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuth.property.urlParameter">urlParameter</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthUrlParameter">ActionConnectionHttpTokenAuthUrlParameter</a>[]</code> | url_parameter block. |

---

##### `body`<sup>Optional</sup> <a name="body" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuth.property.body"></a>

```typescript
public readonly body: ActionConnectionHttpTokenAuthBody;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBody">ActionConnectionHttpTokenAuthBody</a>

body block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#body | ActionConnection#body}

---

##### `header`<sup>Optional</sup> <a name="header" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuth.property.header"></a>

```typescript
public readonly header: IResolvable | ActionConnectionHttpTokenAuthHeader[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeader">ActionConnectionHttpTokenAuthHeader</a>[]

header block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#header | ActionConnection#header}

---

##### `token`<sup>Optional</sup> <a name="token" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuth.property.token"></a>

```typescript
public readonly token: IResolvable | ActionConnectionHttpTokenAuthToken[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthToken">ActionConnectionHttpTokenAuthToken</a>[]

token block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#token | ActionConnection#token}

---

##### `urlParameter`<sup>Optional</sup> <a name="urlParameter" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuth.property.urlParameter"></a>

```typescript
public readonly urlParameter: IResolvable | ActionConnectionHttpTokenAuthUrlParameter[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthUrlParameter">ActionConnectionHttpTokenAuthUrlParameter</a>[]

url_parameter block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#url_parameter | ActionConnection#url_parameter}

---

### ActionConnectionHttpTokenAuthBody <a name="ActionConnectionHttpTokenAuthBody" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBody"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBody.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionHttpTokenAuthBody: actionConnection.ActionConnectionHttpTokenAuthBody = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBody.property.content">content</a></code> | <code>string</code> | Serialized body content. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBody.property.contentType">contentType</a></code> | <code>string</code> | Content type of the body. String length must be at least 1. |

---

##### `content`<sup>Optional</sup> <a name="content" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBody.property.content"></a>

```typescript
public readonly content: string;
```

- *Type:* string

Serialized body content. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#content | ActionConnection#content}

---

##### `contentType`<sup>Optional</sup> <a name="contentType" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBody.property.contentType"></a>

```typescript
public readonly contentType: string;
```

- *Type:* string

Content type of the body. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#content_type | ActionConnection#content_type}

---

### ActionConnectionHttpTokenAuthHeader <a name="ActionConnectionHttpTokenAuthHeader" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeader"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeader.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionHttpTokenAuthHeader: actionConnection.ActionConnectionHttpTokenAuthHeader = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeader.property.name">name</a></code> | <code>string</code> | Header name. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeader.property.value">value</a></code> | <code>string</code> | String length must be at least 1. |

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeader.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

Header name. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#name | ActionConnection#name}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeader.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#value | ActionConnection#value}

---

### ActionConnectionHttpTokenAuthToken <a name="ActionConnectionHttpTokenAuthToken" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthToken"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthToken.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionHttpTokenAuthToken: actionConnection.ActionConnectionHttpTokenAuthToken = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthToken.property.name">name</a></code> | <code>string</code> | Token name. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthToken.property.type">type</a></code> | <code>string</code> | Token type Valid values are `SECRET`. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthToken.property.value">value</a></code> | <code>string</code> | Token value. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthToken.property.valueAwsSecretsManager">valueAwsSecretsManager</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenValueAwsSecretsManager">ActionConnectionHttpTokenAuthTokenValueAwsSecretsManager</a></code> | AWS Secrets Manager reference for this field. |

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthToken.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

Token name. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#name | ActionConnection#name}

---

##### `type`<sup>Optional</sup> <a name="type" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthToken.property.type"></a>

```typescript
public readonly type: string;
```

- *Type:* string

Token type Valid values are `SECRET`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#type | ActionConnection#type}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthToken.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

Token value. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#value | ActionConnection#value}

---

##### `valueAwsSecretsManager`<sup>Optional</sup> <a name="valueAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthToken.property.valueAwsSecretsManager"></a>

```typescript
public readonly valueAwsSecretsManager: ActionConnectionHttpTokenAuthTokenValueAwsSecretsManager;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenValueAwsSecretsManager">ActionConnectionHttpTokenAuthTokenValueAwsSecretsManager</a>

AWS Secrets Manager reference for this field.

To use it, set `external_secrets_manager` on the connection and omit the literal field. Available only for supported credential tokens on connections that run in Datadog's cloud.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#value_aws_secrets_manager | ActionConnection#value_aws_secrets_manager}

---

### ActionConnectionHttpTokenAuthTokenValueAwsSecretsManager <a name="ActionConnectionHttpTokenAuthTokenValueAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenValueAwsSecretsManager"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenValueAwsSecretsManager.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionHttpTokenAuthTokenValueAwsSecretsManager: actionConnection.ActionConnectionHttpTokenAuthTokenValueAwsSecretsManager = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenValueAwsSecretsManager.property.secretId">secretId</a></code> | <code>string</code> | Name or ARN of the secret. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenValueAwsSecretsManager.property.key">key</a></code> | <code>string</code> | Top-level JSON key to extract. Omit to use the entire secret string. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenValueAwsSecretsManager.property.versionId">versionId</a></code> | <code>string</code> | Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenValueAwsSecretsManager.property.versionStage">versionStage</a></code> | <code>string</code> | Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used. |

---

##### `secretId`<sup>Required</sup> <a name="secretId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenValueAwsSecretsManager.property.secretId"></a>

```typescript
public readonly secretId: string;
```

- *Type:* string

Name or ARN of the secret. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#secret_id | ActionConnection#secret_id}

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenValueAwsSecretsManager.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

Top-level JSON key to extract. Omit to use the entire secret string.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#key | ActionConnection#key}

---

##### `versionId`<sup>Optional</sup> <a name="versionId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenValueAwsSecretsManager.property.versionId"></a>

```typescript
public readonly versionId: string;
```

- *Type:* string

Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_id | ActionConnection#version_id}

---

##### `versionStage`<sup>Optional</sup> <a name="versionStage" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenValueAwsSecretsManager.property.versionStage"></a>

```typescript
public readonly versionStage: string;
```

- *Type:* string

Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_stage | ActionConnection#version_stage}

---

### ActionConnectionHttpTokenAuthUrlParameter <a name="ActionConnectionHttpTokenAuthUrlParameter" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthUrlParameter"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthUrlParameter.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionHttpTokenAuthUrlParameter: actionConnection.ActionConnectionHttpTokenAuthUrlParameter = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthUrlParameter.property.name">name</a></code> | <code>string</code> | URL parameter name. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthUrlParameter.property.value">value</a></code> | <code>string</code> | URL parameter value. String length must be at least 1. |

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthUrlParameter.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

URL parameter name. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#name | ActionConnection#name}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthUrlParameter.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

URL parameter value. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#value | ActionConnection#value}

---

### ActionConnectionLaunchDarkly <a name="ActionConnectionLaunchDarkly" id="@cdktn/provider-datadog.actionConnection.ActionConnectionLaunchDarkly"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionLaunchDarkly.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionLaunchDarkly: actionConnection.ActionConnectionLaunchDarkly = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionLaunchDarkly.property.apiKey">apiKey</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionLaunchDarklyApiKey">ActionConnectionLaunchDarklyApiKey</a></code> | api_key block. |

---

##### `apiKey`<sup>Optional</sup> <a name="apiKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionLaunchDarkly.property.apiKey"></a>

```typescript
public readonly apiKey: ActionConnectionLaunchDarklyApiKey;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionLaunchDarklyApiKey">ActionConnectionLaunchDarklyApiKey</a>

api_key block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#api_key | ActionConnection#api_key}

---

### ActionConnectionLaunchDarklyApiKey <a name="ActionConnectionLaunchDarklyApiKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionLaunchDarklyApiKey"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionLaunchDarklyApiKey.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionLaunchDarklyApiKey: actionConnection.ActionConnectionLaunchDarklyApiKey = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionLaunchDarklyApiKey.property.apiToken">apiToken</a></code> | <code>string</code> | LaunchDarkly API token. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionLaunchDarklyApiKey.property.apiTokenAwsSecretsManager">apiTokenAwsSecretsManager</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionLaunchDarklyApiKeyApiTokenAwsSecretsManager">ActionConnectionLaunchDarklyApiKeyApiTokenAwsSecretsManager</a></code> | AWS Secrets Manager reference for this field. |

---

##### `apiToken`<sup>Optional</sup> <a name="apiToken" id="@cdktn/provider-datadog.actionConnection.ActionConnectionLaunchDarklyApiKey.property.apiToken"></a>

```typescript
public readonly apiToken: string;
```

- *Type:* string

LaunchDarkly API token. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#api_token | ActionConnection#api_token}

---

##### `apiTokenAwsSecretsManager`<sup>Optional</sup> <a name="apiTokenAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionLaunchDarklyApiKey.property.apiTokenAwsSecretsManager"></a>

```typescript
public readonly apiTokenAwsSecretsManager: ActionConnectionLaunchDarklyApiKeyApiTokenAwsSecretsManager;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionLaunchDarklyApiKeyApiTokenAwsSecretsManager">ActionConnectionLaunchDarklyApiKeyApiTokenAwsSecretsManager</a>

AWS Secrets Manager reference for this field.

To use it, set `external_secrets_manager` on the connection and omit the literal field. Available only for supported credential tokens on connections that run in Datadog's cloud.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#api_token_aws_secrets_manager | ActionConnection#api_token_aws_secrets_manager}

---

### ActionConnectionLaunchDarklyApiKeyApiTokenAwsSecretsManager <a name="ActionConnectionLaunchDarklyApiKeyApiTokenAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionLaunchDarklyApiKeyApiTokenAwsSecretsManager"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionLaunchDarklyApiKeyApiTokenAwsSecretsManager.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionLaunchDarklyApiKeyApiTokenAwsSecretsManager: actionConnection.ActionConnectionLaunchDarklyApiKeyApiTokenAwsSecretsManager = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionLaunchDarklyApiKeyApiTokenAwsSecretsManager.property.secretId">secretId</a></code> | <code>string</code> | Name or ARN of the secret. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionLaunchDarklyApiKeyApiTokenAwsSecretsManager.property.key">key</a></code> | <code>string</code> | Top-level JSON key to extract. Omit to use the entire secret string. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionLaunchDarklyApiKeyApiTokenAwsSecretsManager.property.versionId">versionId</a></code> | <code>string</code> | Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionLaunchDarklyApiKeyApiTokenAwsSecretsManager.property.versionStage">versionStage</a></code> | <code>string</code> | Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used. |

---

##### `secretId`<sup>Required</sup> <a name="secretId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionLaunchDarklyApiKeyApiTokenAwsSecretsManager.property.secretId"></a>

```typescript
public readonly secretId: string;
```

- *Type:* string

Name or ARN of the secret. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#secret_id | ActionConnection#secret_id}

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-datadog.actionConnection.ActionConnectionLaunchDarklyApiKeyApiTokenAwsSecretsManager.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

Top-level JSON key to extract. Omit to use the entire secret string.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#key | ActionConnection#key}

---

##### `versionId`<sup>Optional</sup> <a name="versionId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionLaunchDarklyApiKeyApiTokenAwsSecretsManager.property.versionId"></a>

```typescript
public readonly versionId: string;
```

- *Type:* string

Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_id | ActionConnection#version_id}

---

##### `versionStage`<sup>Optional</sup> <a name="versionStage" id="@cdktn/provider-datadog.actionConnection.ActionConnectionLaunchDarklyApiKeyApiTokenAwsSecretsManager.property.versionStage"></a>

```typescript
public readonly versionStage: string;
```

- *Type:* string

Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_stage | ActionConnection#version_stage}

---

### ActionConnectionNotion <a name="ActionConnectionNotion" id="@cdktn/provider-datadog.actionConnection.ActionConnectionNotion"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionNotion.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionNotion: actionConnection.ActionConnectionNotion = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionNotion.property.apiKey">apiKey</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionNotionApiKey">ActionConnectionNotionApiKey</a></code> | api_key block. |

---

##### `apiKey`<sup>Optional</sup> <a name="apiKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionNotion.property.apiKey"></a>

```typescript
public readonly apiKey: ActionConnectionNotionApiKey;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionNotionApiKey">ActionConnectionNotionApiKey</a>

api_key block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#api_key | ActionConnection#api_key}

---

### ActionConnectionNotionApiKey <a name="ActionConnectionNotionApiKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionNotionApiKey"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionNotionApiKey.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionNotionApiKey: actionConnection.ActionConnectionNotionApiKey = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionNotionApiKey.property.apiToken">apiToken</a></code> | <code>string</code> | Notion API token. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionNotionApiKey.property.apiTokenAwsSecretsManager">apiTokenAwsSecretsManager</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionNotionApiKeyApiTokenAwsSecretsManager">ActionConnectionNotionApiKeyApiTokenAwsSecretsManager</a></code> | AWS Secrets Manager reference for this field. |

---

##### `apiToken`<sup>Optional</sup> <a name="apiToken" id="@cdktn/provider-datadog.actionConnection.ActionConnectionNotionApiKey.property.apiToken"></a>

```typescript
public readonly apiToken: string;
```

- *Type:* string

Notion API token. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#api_token | ActionConnection#api_token}

---

##### `apiTokenAwsSecretsManager`<sup>Optional</sup> <a name="apiTokenAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionNotionApiKey.property.apiTokenAwsSecretsManager"></a>

```typescript
public readonly apiTokenAwsSecretsManager: ActionConnectionNotionApiKeyApiTokenAwsSecretsManager;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionNotionApiKeyApiTokenAwsSecretsManager">ActionConnectionNotionApiKeyApiTokenAwsSecretsManager</a>

AWS Secrets Manager reference for this field.

To use it, set `external_secrets_manager` on the connection and omit the literal field. Available only for supported credential tokens on connections that run in Datadog's cloud.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#api_token_aws_secrets_manager | ActionConnection#api_token_aws_secrets_manager}

---

### ActionConnectionNotionApiKeyApiTokenAwsSecretsManager <a name="ActionConnectionNotionApiKeyApiTokenAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionNotionApiKeyApiTokenAwsSecretsManager"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionNotionApiKeyApiTokenAwsSecretsManager.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionNotionApiKeyApiTokenAwsSecretsManager: actionConnection.ActionConnectionNotionApiKeyApiTokenAwsSecretsManager = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionNotionApiKeyApiTokenAwsSecretsManager.property.secretId">secretId</a></code> | <code>string</code> | Name or ARN of the secret. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionNotionApiKeyApiTokenAwsSecretsManager.property.key">key</a></code> | <code>string</code> | Top-level JSON key to extract. Omit to use the entire secret string. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionNotionApiKeyApiTokenAwsSecretsManager.property.versionId">versionId</a></code> | <code>string</code> | Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionNotionApiKeyApiTokenAwsSecretsManager.property.versionStage">versionStage</a></code> | <code>string</code> | Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used. |

---

##### `secretId`<sup>Required</sup> <a name="secretId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionNotionApiKeyApiTokenAwsSecretsManager.property.secretId"></a>

```typescript
public readonly secretId: string;
```

- *Type:* string

Name or ARN of the secret. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#secret_id | ActionConnection#secret_id}

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-datadog.actionConnection.ActionConnectionNotionApiKeyApiTokenAwsSecretsManager.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

Top-level JSON key to extract. Omit to use the entire secret string.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#key | ActionConnection#key}

---

##### `versionId`<sup>Optional</sup> <a name="versionId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionNotionApiKeyApiTokenAwsSecretsManager.property.versionId"></a>

```typescript
public readonly versionId: string;
```

- *Type:* string

Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_id | ActionConnection#version_id}

---

##### `versionStage`<sup>Optional</sup> <a name="versionStage" id="@cdktn/provider-datadog.actionConnection.ActionConnectionNotionApiKeyApiTokenAwsSecretsManager.property.versionStage"></a>

```typescript
public readonly versionStage: string;
```

- *Type:* string

Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_stage | ActionConnection#version_stage}

---

### ActionConnectionOkta <a name="ActionConnectionOkta" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOkta"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOkta.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionOkta: actionConnection.ActionConnectionOkta = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOkta.property.apiToken">apiToken</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiToken">ActionConnectionOktaApiToken</a></code> | api_token block. |

---

##### `apiToken`<sup>Optional</sup> <a name="apiToken" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOkta.property.apiToken"></a>

```typescript
public readonly apiToken: ActionConnectionOktaApiToken;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiToken">ActionConnectionOktaApiToken</a>

api_token block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#api_token | ActionConnection#api_token}

---

### ActionConnectionOktaApiToken <a name="ActionConnectionOktaApiToken" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiToken"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiToken.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionOktaApiToken: actionConnection.ActionConnectionOktaApiToken = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiToken.property.apiToken">apiToken</a></code> | <code>string</code> | Okta API token. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiToken.property.apiTokenAwsSecretsManager">apiTokenAwsSecretsManager</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenApiTokenAwsSecretsManager">ActionConnectionOktaApiTokenApiTokenAwsSecretsManager</a></code> | AWS Secrets Manager reference for this field. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiToken.property.domain">domain</a></code> | <code>string</code> | Okta domain. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiToken.property.domainAwsSecretsManager">domainAwsSecretsManager</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenDomainAwsSecretsManager">ActionConnectionOktaApiTokenDomainAwsSecretsManager</a></code> | AWS Secrets Manager reference for this field. |

---

##### `apiToken`<sup>Optional</sup> <a name="apiToken" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiToken.property.apiToken"></a>

```typescript
public readonly apiToken: string;
```

- *Type:* string

Okta API token. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#api_token | ActionConnection#api_token}

---

##### `apiTokenAwsSecretsManager`<sup>Optional</sup> <a name="apiTokenAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiToken.property.apiTokenAwsSecretsManager"></a>

```typescript
public readonly apiTokenAwsSecretsManager: ActionConnectionOktaApiTokenApiTokenAwsSecretsManager;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenApiTokenAwsSecretsManager">ActionConnectionOktaApiTokenApiTokenAwsSecretsManager</a>

AWS Secrets Manager reference for this field.

To use it, set `external_secrets_manager` on the connection and omit the literal field. Available only for supported credential tokens on connections that run in Datadog's cloud.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#api_token_aws_secrets_manager | ActionConnection#api_token_aws_secrets_manager}

---

##### `domain`<sup>Optional</sup> <a name="domain" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiToken.property.domain"></a>

```typescript
public readonly domain: string;
```

- *Type:* string

Okta domain. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#domain | ActionConnection#domain}

---

##### `domainAwsSecretsManager`<sup>Optional</sup> <a name="domainAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiToken.property.domainAwsSecretsManager"></a>

```typescript
public readonly domainAwsSecretsManager: ActionConnectionOktaApiTokenDomainAwsSecretsManager;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenDomainAwsSecretsManager">ActionConnectionOktaApiTokenDomainAwsSecretsManager</a>

AWS Secrets Manager reference for this field.

To use it, set `external_secrets_manager` on the connection and omit the literal field. Available only for supported credential tokens on connections that run in Datadog's cloud.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#domain_aws_secrets_manager | ActionConnection#domain_aws_secrets_manager}

---

### ActionConnectionOktaApiTokenApiTokenAwsSecretsManager <a name="ActionConnectionOktaApiTokenApiTokenAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenApiTokenAwsSecretsManager"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenApiTokenAwsSecretsManager.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionOktaApiTokenApiTokenAwsSecretsManager: actionConnection.ActionConnectionOktaApiTokenApiTokenAwsSecretsManager = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenApiTokenAwsSecretsManager.property.secretId">secretId</a></code> | <code>string</code> | Name or ARN of the secret. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenApiTokenAwsSecretsManager.property.key">key</a></code> | <code>string</code> | Top-level JSON key to extract. Omit to use the entire secret string. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenApiTokenAwsSecretsManager.property.versionId">versionId</a></code> | <code>string</code> | Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenApiTokenAwsSecretsManager.property.versionStage">versionStage</a></code> | <code>string</code> | Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used. |

---

##### `secretId`<sup>Required</sup> <a name="secretId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenApiTokenAwsSecretsManager.property.secretId"></a>

```typescript
public readonly secretId: string;
```

- *Type:* string

Name or ARN of the secret. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#secret_id | ActionConnection#secret_id}

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenApiTokenAwsSecretsManager.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

Top-level JSON key to extract. Omit to use the entire secret string.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#key | ActionConnection#key}

---

##### `versionId`<sup>Optional</sup> <a name="versionId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenApiTokenAwsSecretsManager.property.versionId"></a>

```typescript
public readonly versionId: string;
```

- *Type:* string

Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_id | ActionConnection#version_id}

---

##### `versionStage`<sup>Optional</sup> <a name="versionStage" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenApiTokenAwsSecretsManager.property.versionStage"></a>

```typescript
public readonly versionStage: string;
```

- *Type:* string

Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_stage | ActionConnection#version_stage}

---

### ActionConnectionOktaApiTokenDomainAwsSecretsManager <a name="ActionConnectionOktaApiTokenDomainAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenDomainAwsSecretsManager"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenDomainAwsSecretsManager.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionOktaApiTokenDomainAwsSecretsManager: actionConnection.ActionConnectionOktaApiTokenDomainAwsSecretsManager = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenDomainAwsSecretsManager.property.secretId">secretId</a></code> | <code>string</code> | Name or ARN of the secret. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenDomainAwsSecretsManager.property.key">key</a></code> | <code>string</code> | Top-level JSON key to extract. Omit to use the entire secret string. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenDomainAwsSecretsManager.property.versionId">versionId</a></code> | <code>string</code> | Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenDomainAwsSecretsManager.property.versionStage">versionStage</a></code> | <code>string</code> | Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used. |

---

##### `secretId`<sup>Required</sup> <a name="secretId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenDomainAwsSecretsManager.property.secretId"></a>

```typescript
public readonly secretId: string;
```

- *Type:* string

Name or ARN of the secret. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#secret_id | ActionConnection#secret_id}

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenDomainAwsSecretsManager.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

Top-level JSON key to extract. Omit to use the entire secret string.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#key | ActionConnection#key}

---

##### `versionId`<sup>Optional</sup> <a name="versionId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenDomainAwsSecretsManager.property.versionId"></a>

```typescript
public readonly versionId: string;
```

- *Type:* string

Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_id | ActionConnection#version_id}

---

##### `versionStage`<sup>Optional</sup> <a name="versionStage" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenDomainAwsSecretsManager.property.versionStage"></a>

```typescript
public readonly versionStage: string;
```

- *Type:* string

Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_stage | ActionConnection#version_stage}

---

### ActionConnectionOpenai <a name="ActionConnectionOpenai" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOpenai"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOpenai.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionOpenai: actionConnection.ActionConnectionOpenai = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOpenai.property.apiKey">apiKey</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOpenaiApiKey">ActionConnectionOpenaiApiKey</a></code> | api_key block. |

---

##### `apiKey`<sup>Optional</sup> <a name="apiKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOpenai.property.apiKey"></a>

```typescript
public readonly apiKey: ActionConnectionOpenaiApiKey;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOpenaiApiKey">ActionConnectionOpenaiApiKey</a>

api_key block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#api_key | ActionConnection#api_key}

---

### ActionConnectionOpenaiApiKey <a name="ActionConnectionOpenaiApiKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOpenaiApiKey"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOpenaiApiKey.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionOpenaiApiKey: actionConnection.ActionConnectionOpenaiApiKey = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOpenaiApiKey.property.apiToken">apiToken</a></code> | <code>string</code> | OpenAI API token. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOpenaiApiKey.property.apiTokenAwsSecretsManager">apiTokenAwsSecretsManager</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOpenaiApiKeyApiTokenAwsSecretsManager">ActionConnectionOpenaiApiKeyApiTokenAwsSecretsManager</a></code> | AWS Secrets Manager reference for this field. |

---

##### `apiToken`<sup>Optional</sup> <a name="apiToken" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOpenaiApiKey.property.apiToken"></a>

```typescript
public readonly apiToken: string;
```

- *Type:* string

OpenAI API token. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#api_token | ActionConnection#api_token}

---

##### `apiTokenAwsSecretsManager`<sup>Optional</sup> <a name="apiTokenAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOpenaiApiKey.property.apiTokenAwsSecretsManager"></a>

```typescript
public readonly apiTokenAwsSecretsManager: ActionConnectionOpenaiApiKeyApiTokenAwsSecretsManager;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOpenaiApiKeyApiTokenAwsSecretsManager">ActionConnectionOpenaiApiKeyApiTokenAwsSecretsManager</a>

AWS Secrets Manager reference for this field.

To use it, set `external_secrets_manager` on the connection and omit the literal field. Available only for supported credential tokens on connections that run in Datadog's cloud.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#api_token_aws_secrets_manager | ActionConnection#api_token_aws_secrets_manager}

---

### ActionConnectionOpenaiApiKeyApiTokenAwsSecretsManager <a name="ActionConnectionOpenaiApiKeyApiTokenAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOpenaiApiKeyApiTokenAwsSecretsManager"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOpenaiApiKeyApiTokenAwsSecretsManager.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionOpenaiApiKeyApiTokenAwsSecretsManager: actionConnection.ActionConnectionOpenaiApiKeyApiTokenAwsSecretsManager = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOpenaiApiKeyApiTokenAwsSecretsManager.property.secretId">secretId</a></code> | <code>string</code> | Name or ARN of the secret. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOpenaiApiKeyApiTokenAwsSecretsManager.property.key">key</a></code> | <code>string</code> | Top-level JSON key to extract. Omit to use the entire secret string. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOpenaiApiKeyApiTokenAwsSecretsManager.property.versionId">versionId</a></code> | <code>string</code> | Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOpenaiApiKeyApiTokenAwsSecretsManager.property.versionStage">versionStage</a></code> | <code>string</code> | Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used. |

---

##### `secretId`<sup>Required</sup> <a name="secretId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOpenaiApiKeyApiTokenAwsSecretsManager.property.secretId"></a>

```typescript
public readonly secretId: string;
```

- *Type:* string

Name or ARN of the secret. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#secret_id | ActionConnection#secret_id}

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOpenaiApiKeyApiTokenAwsSecretsManager.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

Top-level JSON key to extract. Omit to use the entire secret string.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#key | ActionConnection#key}

---

##### `versionId`<sup>Optional</sup> <a name="versionId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOpenaiApiKeyApiTokenAwsSecretsManager.property.versionId"></a>

```typescript
public readonly versionId: string;
```

- *Type:* string

Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_id | ActionConnection#version_id}

---

##### `versionStage`<sup>Optional</sup> <a name="versionStage" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOpenaiApiKeyApiTokenAwsSecretsManager.property.versionStage"></a>

```typescript
public readonly versionStage: string;
```

- *Type:* string

Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_stage | ActionConnection#version_stage}

---

### ActionConnectionServiceNow <a name="ActionConnectionServiceNow" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNow"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNow.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionServiceNow: actionConnection.ActionConnectionServiceNow = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNow.property.basicAuth">basicAuth</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuth">ActionConnectionServiceNowBasicAuth</a></code> | basic_auth block. |

---

##### `basicAuth`<sup>Optional</sup> <a name="basicAuth" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNow.property.basicAuth"></a>

```typescript
public readonly basicAuth: ActionConnectionServiceNowBasicAuth;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuth">ActionConnectionServiceNowBasicAuth</a>

basic_auth block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#basic_auth | ActionConnection#basic_auth}

---

### ActionConnectionServiceNowBasicAuth <a name="ActionConnectionServiceNowBasicAuth" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuth"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuth.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionServiceNowBasicAuth: actionConnection.ActionConnectionServiceNowBasicAuth = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuth.property.instance">instance</a></code> | <code>string</code> | ServiceNow instance. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuth.property.instanceAwsSecretsManager">instanceAwsSecretsManager</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthInstanceAwsSecretsManager">ActionConnectionServiceNowBasicAuthInstanceAwsSecretsManager</a></code> | AWS Secrets Manager reference for this field. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuth.property.password">password</a></code> | <code>string</code> | ServiceNow password. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuth.property.passwordAwsSecretsManager">passwordAwsSecretsManager</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthPasswordAwsSecretsManager">ActionConnectionServiceNowBasicAuthPasswordAwsSecretsManager</a></code> | AWS Secrets Manager reference for this field. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuth.property.username">username</a></code> | <code>string</code> | ServiceNow username. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuth.property.usernameAwsSecretsManager">usernameAwsSecretsManager</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthUsernameAwsSecretsManager">ActionConnectionServiceNowBasicAuthUsernameAwsSecretsManager</a></code> | AWS Secrets Manager reference for this field. |

---

##### `instance`<sup>Optional</sup> <a name="instance" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuth.property.instance"></a>

```typescript
public readonly instance: string;
```

- *Type:* string

ServiceNow instance. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#instance | ActionConnection#instance}

---

##### `instanceAwsSecretsManager`<sup>Optional</sup> <a name="instanceAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuth.property.instanceAwsSecretsManager"></a>

```typescript
public readonly instanceAwsSecretsManager: ActionConnectionServiceNowBasicAuthInstanceAwsSecretsManager;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthInstanceAwsSecretsManager">ActionConnectionServiceNowBasicAuthInstanceAwsSecretsManager</a>

AWS Secrets Manager reference for this field.

To use it, set `external_secrets_manager` on the connection and omit the literal field. Available only for supported credential tokens on connections that run in Datadog's cloud.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#instance_aws_secrets_manager | ActionConnection#instance_aws_secrets_manager}

---

##### `password`<sup>Optional</sup> <a name="password" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuth.property.password"></a>

```typescript
public readonly password: string;
```

- *Type:* string

ServiceNow password. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#password | ActionConnection#password}

---

##### `passwordAwsSecretsManager`<sup>Optional</sup> <a name="passwordAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuth.property.passwordAwsSecretsManager"></a>

```typescript
public readonly passwordAwsSecretsManager: ActionConnectionServiceNowBasicAuthPasswordAwsSecretsManager;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthPasswordAwsSecretsManager">ActionConnectionServiceNowBasicAuthPasswordAwsSecretsManager</a>

AWS Secrets Manager reference for this field.

To use it, set `external_secrets_manager` on the connection and omit the literal field. Available only for supported credential tokens on connections that run in Datadog's cloud.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#password_aws_secrets_manager | ActionConnection#password_aws_secrets_manager}

---

##### `username`<sup>Optional</sup> <a name="username" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuth.property.username"></a>

```typescript
public readonly username: string;
```

- *Type:* string

ServiceNow username. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#username | ActionConnection#username}

---

##### `usernameAwsSecretsManager`<sup>Optional</sup> <a name="usernameAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuth.property.usernameAwsSecretsManager"></a>

```typescript
public readonly usernameAwsSecretsManager: ActionConnectionServiceNowBasicAuthUsernameAwsSecretsManager;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthUsernameAwsSecretsManager">ActionConnectionServiceNowBasicAuthUsernameAwsSecretsManager</a>

AWS Secrets Manager reference for this field.

To use it, set `external_secrets_manager` on the connection and omit the literal field. Available only for supported credential tokens on connections that run in Datadog's cloud.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#username_aws_secrets_manager | ActionConnection#username_aws_secrets_manager}

---

### ActionConnectionServiceNowBasicAuthInstanceAwsSecretsManager <a name="ActionConnectionServiceNowBasicAuthInstanceAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthInstanceAwsSecretsManager"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthInstanceAwsSecretsManager.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionServiceNowBasicAuthInstanceAwsSecretsManager: actionConnection.ActionConnectionServiceNowBasicAuthInstanceAwsSecretsManager = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthInstanceAwsSecretsManager.property.secretId">secretId</a></code> | <code>string</code> | Name or ARN of the secret. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthInstanceAwsSecretsManager.property.key">key</a></code> | <code>string</code> | Top-level JSON key to extract. Omit to use the entire secret string. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthInstanceAwsSecretsManager.property.versionId">versionId</a></code> | <code>string</code> | Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthInstanceAwsSecretsManager.property.versionStage">versionStage</a></code> | <code>string</code> | Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used. |

---

##### `secretId`<sup>Required</sup> <a name="secretId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthInstanceAwsSecretsManager.property.secretId"></a>

```typescript
public readonly secretId: string;
```

- *Type:* string

Name or ARN of the secret. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#secret_id | ActionConnection#secret_id}

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthInstanceAwsSecretsManager.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

Top-level JSON key to extract. Omit to use the entire secret string.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#key | ActionConnection#key}

---

##### `versionId`<sup>Optional</sup> <a name="versionId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthInstanceAwsSecretsManager.property.versionId"></a>

```typescript
public readonly versionId: string;
```

- *Type:* string

Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_id | ActionConnection#version_id}

---

##### `versionStage`<sup>Optional</sup> <a name="versionStage" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthInstanceAwsSecretsManager.property.versionStage"></a>

```typescript
public readonly versionStage: string;
```

- *Type:* string

Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_stage | ActionConnection#version_stage}

---

### ActionConnectionServiceNowBasicAuthPasswordAwsSecretsManager <a name="ActionConnectionServiceNowBasicAuthPasswordAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthPasswordAwsSecretsManager"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthPasswordAwsSecretsManager.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionServiceNowBasicAuthPasswordAwsSecretsManager: actionConnection.ActionConnectionServiceNowBasicAuthPasswordAwsSecretsManager = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthPasswordAwsSecretsManager.property.secretId">secretId</a></code> | <code>string</code> | Name or ARN of the secret. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthPasswordAwsSecretsManager.property.key">key</a></code> | <code>string</code> | Top-level JSON key to extract. Omit to use the entire secret string. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthPasswordAwsSecretsManager.property.versionId">versionId</a></code> | <code>string</code> | Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthPasswordAwsSecretsManager.property.versionStage">versionStage</a></code> | <code>string</code> | Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used. |

---

##### `secretId`<sup>Required</sup> <a name="secretId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthPasswordAwsSecretsManager.property.secretId"></a>

```typescript
public readonly secretId: string;
```

- *Type:* string

Name or ARN of the secret. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#secret_id | ActionConnection#secret_id}

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthPasswordAwsSecretsManager.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

Top-level JSON key to extract. Omit to use the entire secret string.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#key | ActionConnection#key}

---

##### `versionId`<sup>Optional</sup> <a name="versionId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthPasswordAwsSecretsManager.property.versionId"></a>

```typescript
public readonly versionId: string;
```

- *Type:* string

Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_id | ActionConnection#version_id}

---

##### `versionStage`<sup>Optional</sup> <a name="versionStage" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthPasswordAwsSecretsManager.property.versionStage"></a>

```typescript
public readonly versionStage: string;
```

- *Type:* string

Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_stage | ActionConnection#version_stage}

---

### ActionConnectionServiceNowBasicAuthUsernameAwsSecretsManager <a name="ActionConnectionServiceNowBasicAuthUsernameAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthUsernameAwsSecretsManager"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthUsernameAwsSecretsManager.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionServiceNowBasicAuthUsernameAwsSecretsManager: actionConnection.ActionConnectionServiceNowBasicAuthUsernameAwsSecretsManager = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthUsernameAwsSecretsManager.property.secretId">secretId</a></code> | <code>string</code> | Name or ARN of the secret. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthUsernameAwsSecretsManager.property.key">key</a></code> | <code>string</code> | Top-level JSON key to extract. Omit to use the entire secret string. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthUsernameAwsSecretsManager.property.versionId">versionId</a></code> | <code>string</code> | Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthUsernameAwsSecretsManager.property.versionStage">versionStage</a></code> | <code>string</code> | Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used. |

---

##### `secretId`<sup>Required</sup> <a name="secretId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthUsernameAwsSecretsManager.property.secretId"></a>

```typescript
public readonly secretId: string;
```

- *Type:* string

Name or ARN of the secret. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#secret_id | ActionConnection#secret_id}

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthUsernameAwsSecretsManager.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

Top-level JSON key to extract. Omit to use the entire secret string.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#key | ActionConnection#key}

---

##### `versionId`<sup>Optional</sup> <a name="versionId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthUsernameAwsSecretsManager.property.versionId"></a>

```typescript
public readonly versionId: string;
```

- *Type:* string

Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_id | ActionConnection#version_id}

---

##### `versionStage`<sup>Optional</sup> <a name="versionStage" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthUsernameAwsSecretsManager.property.versionStage"></a>

```typescript
public readonly versionStage: string;
```

- *Type:* string

Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_stage | ActionConnection#version_stage}

---

### ActionConnectionSplit <a name="ActionConnectionSplit" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplit"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplit.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionSplit: actionConnection.ActionConnectionSplit = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplit.property.apiKey">apiKey</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKey">ActionConnectionSplitApiKey</a></code> | api_key block. |

---

##### `apiKey`<sup>Optional</sup> <a name="apiKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplit.property.apiKey"></a>

```typescript
public readonly apiKey: ActionConnectionSplitApiKey;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKey">ActionConnectionSplitApiKey</a>

api_key block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#api_key | ActionConnection#api_key}

---

### ActionConnectionSplitApiKey <a name="ActionConnectionSplitApiKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKey"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKey.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionSplitApiKey: actionConnection.ActionConnectionSplitApiKey = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKey.property.apiKey">apiKey</a></code> | <code>string</code> | Split API key. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKey.property.apiKeyAwsSecretsManager">apiKeyAwsSecretsManager</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManager">ActionConnectionSplitApiKeyApiKeyAwsSecretsManager</a></code> | AWS Secrets Manager reference for this field. |

---

##### `apiKey`<sup>Optional</sup> <a name="apiKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKey.property.apiKey"></a>

```typescript
public readonly apiKey: string;
```

- *Type:* string

Split API key. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#api_key | ActionConnection#api_key}

---

##### `apiKeyAwsSecretsManager`<sup>Optional</sup> <a name="apiKeyAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKey.property.apiKeyAwsSecretsManager"></a>

```typescript
public readonly apiKeyAwsSecretsManager: ActionConnectionSplitApiKeyApiKeyAwsSecretsManager;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManager">ActionConnectionSplitApiKeyApiKeyAwsSecretsManager</a>

AWS Secrets Manager reference for this field.

To use it, set `external_secrets_manager` on the connection and omit the literal field. Available only for supported credential tokens on connections that run in Datadog's cloud.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#api_key_aws_secrets_manager | ActionConnection#api_key_aws_secrets_manager}

---

### ActionConnectionSplitApiKeyApiKeyAwsSecretsManager <a name="ActionConnectionSplitApiKeyApiKeyAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManager"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManager.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionSplitApiKeyApiKeyAwsSecretsManager: actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManager = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManager.property.secretId">secretId</a></code> | <code>string</code> | Name or ARN of the secret. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManager.property.key">key</a></code> | <code>string</code> | Top-level JSON key to extract. Omit to use the entire secret string. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManager.property.versionId">versionId</a></code> | <code>string</code> | Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManager.property.versionStage">versionStage</a></code> | <code>string</code> | Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used. |

---

##### `secretId`<sup>Required</sup> <a name="secretId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManager.property.secretId"></a>

```typescript
public readonly secretId: string;
```

- *Type:* string

Name or ARN of the secret. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#secret_id | ActionConnection#secret_id}

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManager.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

Top-level JSON key to extract. Omit to use the entire secret string.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#key | ActionConnection#key}

---

##### `versionId`<sup>Optional</sup> <a name="versionId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManager.property.versionId"></a>

```typescript
public readonly versionId: string;
```

- *Type:* string

Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_id | ActionConnection#version_id}

---

##### `versionStage`<sup>Optional</sup> <a name="versionStage" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManager.property.versionStage"></a>

```typescript
public readonly versionStage: string;
```

- *Type:* string

Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_stage | ActionConnection#version_stage}

---

### ActionConnectionStatsig <a name="ActionConnectionStatsig" id="@cdktn/provider-datadog.actionConnection.ActionConnectionStatsig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionStatsig.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionStatsig: actionConnection.ActionConnectionStatsig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionStatsig.property.apiKey">apiKey</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionStatsigApiKey">ActionConnectionStatsigApiKey</a></code> | api_key block. |

---

##### `apiKey`<sup>Optional</sup> <a name="apiKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionStatsig.property.apiKey"></a>

```typescript
public readonly apiKey: ActionConnectionStatsigApiKey;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionStatsigApiKey">ActionConnectionStatsigApiKey</a>

api_key block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#api_key | ActionConnection#api_key}

---

### ActionConnectionStatsigApiKey <a name="ActionConnectionStatsigApiKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionStatsigApiKey"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionStatsigApiKey.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionStatsigApiKey: actionConnection.ActionConnectionStatsigApiKey = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionStatsigApiKey.property.apiKey">apiKey</a></code> | <code>string</code> | Statsig API key. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionStatsigApiKey.property.apiKeyAwsSecretsManager">apiKeyAwsSecretsManager</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionStatsigApiKeyApiKeyAwsSecretsManager">ActionConnectionStatsigApiKeyApiKeyAwsSecretsManager</a></code> | AWS Secrets Manager reference for this field. |

---

##### `apiKey`<sup>Optional</sup> <a name="apiKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionStatsigApiKey.property.apiKey"></a>

```typescript
public readonly apiKey: string;
```

- *Type:* string

Statsig API key. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#api_key | ActionConnection#api_key}

---

##### `apiKeyAwsSecretsManager`<sup>Optional</sup> <a name="apiKeyAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionStatsigApiKey.property.apiKeyAwsSecretsManager"></a>

```typescript
public readonly apiKeyAwsSecretsManager: ActionConnectionStatsigApiKeyApiKeyAwsSecretsManager;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionStatsigApiKeyApiKeyAwsSecretsManager">ActionConnectionStatsigApiKeyApiKeyAwsSecretsManager</a>

AWS Secrets Manager reference for this field.

To use it, set `external_secrets_manager` on the connection and omit the literal field. Available only for supported credential tokens on connections that run in Datadog's cloud.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#api_key_aws_secrets_manager | ActionConnection#api_key_aws_secrets_manager}

---

### ActionConnectionStatsigApiKeyApiKeyAwsSecretsManager <a name="ActionConnectionStatsigApiKeyApiKeyAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionStatsigApiKeyApiKeyAwsSecretsManager"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionStatsigApiKeyApiKeyAwsSecretsManager.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionStatsigApiKeyApiKeyAwsSecretsManager: actionConnection.ActionConnectionStatsigApiKeyApiKeyAwsSecretsManager = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionStatsigApiKeyApiKeyAwsSecretsManager.property.secretId">secretId</a></code> | <code>string</code> | Name or ARN of the secret. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionStatsigApiKeyApiKeyAwsSecretsManager.property.key">key</a></code> | <code>string</code> | Top-level JSON key to extract. Omit to use the entire secret string. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionStatsigApiKeyApiKeyAwsSecretsManager.property.versionId">versionId</a></code> | <code>string</code> | Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionStatsigApiKeyApiKeyAwsSecretsManager.property.versionStage">versionStage</a></code> | <code>string</code> | Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used. |

---

##### `secretId`<sup>Required</sup> <a name="secretId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionStatsigApiKeyApiKeyAwsSecretsManager.property.secretId"></a>

```typescript
public readonly secretId: string;
```

- *Type:* string

Name or ARN of the secret. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#secret_id | ActionConnection#secret_id}

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-datadog.actionConnection.ActionConnectionStatsigApiKeyApiKeyAwsSecretsManager.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

Top-level JSON key to extract. Omit to use the entire secret string.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#key | ActionConnection#key}

---

##### `versionId`<sup>Optional</sup> <a name="versionId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionStatsigApiKeyApiKeyAwsSecretsManager.property.versionId"></a>

```typescript
public readonly versionId: string;
```

- *Type:* string

Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_id | ActionConnection#version_id}

---

##### `versionStage`<sup>Optional</sup> <a name="versionStage" id="@cdktn/provider-datadog.actionConnection.ActionConnectionStatsigApiKeyApiKeyAwsSecretsManager.property.versionStage"></a>

```typescript
public readonly versionStage: string;
```

- *Type:* string

Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_stage | ActionConnection#version_stage}

---

### ActionConnectionVirusTotal <a name="ActionConnectionVirusTotal" id="@cdktn/provider-datadog.actionConnection.ActionConnectionVirusTotal"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionVirusTotal.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionVirusTotal: actionConnection.ActionConnectionVirusTotal = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionVirusTotal.property.apiKey">apiKey</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionVirusTotalApiKey">ActionConnectionVirusTotalApiKey</a></code> | api_key block. |

---

##### `apiKey`<sup>Optional</sup> <a name="apiKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionVirusTotal.property.apiKey"></a>

```typescript
public readonly apiKey: ActionConnectionVirusTotalApiKey;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionVirusTotalApiKey">ActionConnectionVirusTotalApiKey</a>

api_key block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#api_key | ActionConnection#api_key}

---

### ActionConnectionVirusTotalApiKey <a name="ActionConnectionVirusTotalApiKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionVirusTotalApiKey"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionVirusTotalApiKey.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionVirusTotalApiKey: actionConnection.ActionConnectionVirusTotalApiKey = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionVirusTotalApiKey.property.apiKey">apiKey</a></code> | <code>string</code> | VirusTotal API key. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionVirusTotalApiKey.property.apiKeyAwsSecretsManager">apiKeyAwsSecretsManager</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionVirusTotalApiKeyApiKeyAwsSecretsManager">ActionConnectionVirusTotalApiKeyApiKeyAwsSecretsManager</a></code> | AWS Secrets Manager reference for this field. |

---

##### `apiKey`<sup>Optional</sup> <a name="apiKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionVirusTotalApiKey.property.apiKey"></a>

```typescript
public readonly apiKey: string;
```

- *Type:* string

VirusTotal API key. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#api_key | ActionConnection#api_key}

---

##### `apiKeyAwsSecretsManager`<sup>Optional</sup> <a name="apiKeyAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionVirusTotalApiKey.property.apiKeyAwsSecretsManager"></a>

```typescript
public readonly apiKeyAwsSecretsManager: ActionConnectionVirusTotalApiKeyApiKeyAwsSecretsManager;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionVirusTotalApiKeyApiKeyAwsSecretsManager">ActionConnectionVirusTotalApiKeyApiKeyAwsSecretsManager</a>

AWS Secrets Manager reference for this field.

To use it, set `external_secrets_manager` on the connection and omit the literal field. Available only for supported credential tokens on connections that run in Datadog's cloud.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#api_key_aws_secrets_manager | ActionConnection#api_key_aws_secrets_manager}

---

### ActionConnectionVirusTotalApiKeyApiKeyAwsSecretsManager <a name="ActionConnectionVirusTotalApiKeyApiKeyAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionVirusTotalApiKeyApiKeyAwsSecretsManager"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.actionConnection.ActionConnectionVirusTotalApiKeyApiKeyAwsSecretsManager.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

const actionConnectionVirusTotalApiKeyApiKeyAwsSecretsManager: actionConnection.ActionConnectionVirusTotalApiKeyApiKeyAwsSecretsManager = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionVirusTotalApiKeyApiKeyAwsSecretsManager.property.secretId">secretId</a></code> | <code>string</code> | Name or ARN of the secret. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionVirusTotalApiKeyApiKeyAwsSecretsManager.property.key">key</a></code> | <code>string</code> | Top-level JSON key to extract. Omit to use the entire secret string. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionVirusTotalApiKeyApiKeyAwsSecretsManager.property.versionId">versionId</a></code> | <code>string</code> | Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionVirusTotalApiKeyApiKeyAwsSecretsManager.property.versionStage">versionStage</a></code> | <code>string</code> | Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used. |

---

##### `secretId`<sup>Required</sup> <a name="secretId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionVirusTotalApiKeyApiKeyAwsSecretsManager.property.secretId"></a>

```typescript
public readonly secretId: string;
```

- *Type:* string

Name or ARN of the secret. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#secret_id | ActionConnection#secret_id}

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-datadog.actionConnection.ActionConnectionVirusTotalApiKeyApiKeyAwsSecretsManager.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

Top-level JSON key to extract. Omit to use the entire secret string.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#key | ActionConnection#key}

---

##### `versionId`<sup>Optional</sup> <a name="versionId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionVirusTotalApiKeyApiKeyAwsSecretsManager.property.versionId"></a>

```typescript
public readonly versionId: string;
```

- *Type:* string

Secret version ID. Can't be used with `version_stage`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_id | ActionConnection#version_id}

---

##### `versionStage`<sup>Optional</sup> <a name="versionStage" id="@cdktn/provider-datadog.actionConnection.ActionConnectionVirusTotalApiKeyApiKeyAwsSecretsManager.property.versionStage"></a>

```typescript
public readonly versionStage: string;
```

- *Type:* string

Secret version staging label. Can't be used with `version_id`. If neither is set, the current version is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/action_connection#version_stage | ActionConnection#version_stage}

---

## Classes <a name="Classes" id="Classes"></a>

### ActionConnectionAsanaAccessTokenOutputReference <a name="ActionConnectionAsanaAccessTokenOutputReference" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

new actionConnection.ActionConnectionAsanaAccessTokenOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.putAccessTokenAwsSecretsManager">putAccessTokenAwsSecretsManager</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.resetAccessToken">resetAccessToken</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.resetAccessTokenAwsSecretsManager">resetAccessTokenAwsSecretsManager</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putAccessTokenAwsSecretsManager` <a name="putAccessTokenAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.putAccessTokenAwsSecretsManager"></a>

```typescript
public putAccessTokenAwsSecretsManager(value: ActionConnectionAsanaAccessTokenAccessTokenAwsSecretsManager): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.putAccessTokenAwsSecretsManager.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenAccessTokenAwsSecretsManager">ActionConnectionAsanaAccessTokenAccessTokenAwsSecretsManager</a>

---

##### `resetAccessToken` <a name="resetAccessToken" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.resetAccessToken"></a>

```typescript
public resetAccessToken(): void
```

##### `resetAccessTokenAwsSecretsManager` <a name="resetAccessTokenAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.resetAccessTokenAwsSecretsManager"></a>

```typescript
public resetAccessTokenAwsSecretsManager(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.property.accessTokenAwsSecretsManager">accessTokenAwsSecretsManager</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference">ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.property.accessTokenAwsSecretsManagerInput">accessTokenAwsSecretsManagerInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenAccessTokenAwsSecretsManager">ActionConnectionAsanaAccessTokenAccessTokenAwsSecretsManager</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.property.accessTokenInput">accessTokenInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.property.accessToken">accessToken</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessToken">ActionConnectionAsanaAccessToken</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `accessTokenAwsSecretsManager`<sup>Required</sup> <a name="accessTokenAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.property.accessTokenAwsSecretsManager"></a>

```typescript
public readonly accessTokenAwsSecretsManager: ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference">ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference</a>

---

##### `accessTokenAwsSecretsManagerInput`<sup>Optional</sup> <a name="accessTokenAwsSecretsManagerInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.property.accessTokenAwsSecretsManagerInput"></a>

```typescript
public readonly accessTokenAwsSecretsManagerInput: IResolvable | ActionConnectionAsanaAccessTokenAccessTokenAwsSecretsManager;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenAccessTokenAwsSecretsManager">ActionConnectionAsanaAccessTokenAccessTokenAwsSecretsManager</a>

---

##### `accessTokenInput`<sup>Optional</sup> <a name="accessTokenInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.property.accessTokenInput"></a>

```typescript
public readonly accessTokenInput: string;
```

- *Type:* string

---

##### `accessToken`<sup>Required</sup> <a name="accessToken" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.property.accessToken"></a>

```typescript
public readonly accessToken: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | ActionConnectionAsanaAccessToken;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessToken">ActionConnectionAsanaAccessToken</a>

---


### ActionConnectionAsanaOutputReference <a name="ActionConnectionAsanaOutputReference" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaOutputReference.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

new actionConnection.ActionConnectionAsanaOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaOutputReference.putAccessToken">putAccessToken</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaOutputReference.resetAccessToken">resetAccessToken</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putAccessToken` <a name="putAccessToken" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaOutputReference.putAccessToken"></a>

```typescript
public putAccessToken(value: ActionConnectionAsanaAccessToken): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaOutputReference.putAccessToken.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessToken">ActionConnectionAsanaAccessToken</a>

---

##### `resetAccessToken` <a name="resetAccessToken" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaOutputReference.resetAccessToken"></a>

```typescript
public resetAccessToken(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaOutputReference.property.accessToken">accessToken</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference">ActionConnectionAsanaAccessTokenOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaOutputReference.property.accessTokenInput">accessTokenInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessToken">ActionConnectionAsanaAccessToken</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsana">ActionConnectionAsana</a> \| cdktn.IResolvable</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `accessToken`<sup>Required</sup> <a name="accessToken" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaOutputReference.property.accessToken"></a>

```typescript
public readonly accessToken: ActionConnectionAsanaAccessTokenOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessTokenOutputReference">ActionConnectionAsanaAccessTokenOutputReference</a>

---

##### `accessTokenInput`<sup>Optional</sup> <a name="accessTokenInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaOutputReference.property.accessTokenInput"></a>

```typescript
public readonly accessTokenInput: IResolvable | ActionConnectionAsanaAccessToken;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaAccessToken">ActionConnectionAsanaAccessToken</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAsanaOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: ActionConnectionAsana | IResolvable;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAsana">ActionConnectionAsana</a> | cdktn.IResolvable

---


### ActionConnectionAwsAssumeRoleOutputReference <a name="ActionConnectionAwsAssumeRoleOutputReference" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

new actionConnection.ActionConnectionAwsAssumeRoleOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.resetAccountId">resetAccountId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.resetRole">resetRole</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetAccountId` <a name="resetAccountId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.resetAccountId"></a>

```typescript
public resetAccountId(): void
```

##### `resetRole` <a name="resetRole" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.resetRole"></a>

```typescript
public resetRole(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.property.externalId">externalId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.property.principalId">principalId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.property.accountIdInput">accountIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.property.roleInput">roleInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.property.accountId">accountId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.property.role">role</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRole">ActionConnectionAwsAssumeRole</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `externalId`<sup>Required</sup> <a name="externalId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.property.externalId"></a>

```typescript
public readonly externalId: string;
```

- *Type:* string

---

##### `principalId`<sup>Required</sup> <a name="principalId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.property.principalId"></a>

```typescript
public readonly principalId: string;
```

- *Type:* string

---

##### `accountIdInput`<sup>Optional</sup> <a name="accountIdInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.property.accountIdInput"></a>

```typescript
public readonly accountIdInput: string;
```

- *Type:* string

---

##### `roleInput`<sup>Optional</sup> <a name="roleInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.property.roleInput"></a>

```typescript
public readonly roleInput: string;
```

- *Type:* string

---

##### `accountId`<sup>Required</sup> <a name="accountId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.property.accountId"></a>

```typescript
public readonly accountId: string;
```

- *Type:* string

---

##### `role`<sup>Required</sup> <a name="role" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.property.role"></a>

```typescript
public readonly role: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | ActionConnectionAwsAssumeRole;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRole">ActionConnectionAwsAssumeRole</a>

---


### ActionConnectionAwsOutputReference <a name="ActionConnectionAwsOutputReference" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsOutputReference.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

new actionConnection.ActionConnectionAwsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsOutputReference.putAssumeRole">putAssumeRole</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsOutputReference.resetAssumeRole">resetAssumeRole</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putAssumeRole` <a name="putAssumeRole" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsOutputReference.putAssumeRole"></a>

```typescript
public putAssumeRole(value: ActionConnectionAwsAssumeRole): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsOutputReference.putAssumeRole.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRole">ActionConnectionAwsAssumeRole</a>

---

##### `resetAssumeRole` <a name="resetAssumeRole" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsOutputReference.resetAssumeRole"></a>

```typescript
public resetAssumeRole(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsOutputReference.property.assumeRole">assumeRole</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference">ActionConnectionAwsAssumeRoleOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsOutputReference.property.assumeRoleInput">assumeRoleInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRole">ActionConnectionAwsAssumeRole</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAws">ActionConnectionAws</a> \| cdktn.IResolvable</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `assumeRole`<sup>Required</sup> <a name="assumeRole" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsOutputReference.property.assumeRole"></a>

```typescript
public readonly assumeRole: ActionConnectionAwsAssumeRoleOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRoleOutputReference">ActionConnectionAwsAssumeRoleOutputReference</a>

---

##### `assumeRoleInput`<sup>Optional</sup> <a name="assumeRoleInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsOutputReference.property.assumeRoleInput"></a>

```typescript
public readonly assumeRoleInput: IResolvable | ActionConnectionAwsAssumeRole;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAwsAssumeRole">ActionConnectionAwsAssumeRole</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAwsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: ActionConnectionAws | IResolvable;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAws">ActionConnectionAws</a> | cdktn.IResolvable

---


### ActionConnectionAzureOutputReference <a name="ActionConnectionAzureOutputReference" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureOutputReference.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

new actionConnection.ActionConnectionAzureOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureOutputReference.putTenant">putTenant</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureOutputReference.resetTenant">resetTenant</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putTenant` <a name="putTenant" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureOutputReference.putTenant"></a>

```typescript
public putTenant(value: ActionConnectionAzureTenant): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureOutputReference.putTenant.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenant">ActionConnectionAzureTenant</a>

---

##### `resetTenant` <a name="resetTenant" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureOutputReference.resetTenant"></a>

```typescript
public resetTenant(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureOutputReference.property.tenant">tenant</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference">ActionConnectionAzureTenantOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureOutputReference.property.tenantInput">tenantInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenant">ActionConnectionAzureTenant</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzure">ActionConnectionAzure</a> \| cdktn.IResolvable</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `tenant`<sup>Required</sup> <a name="tenant" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureOutputReference.property.tenant"></a>

```typescript
public readonly tenant: ActionConnectionAzureTenantOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference">ActionConnectionAzureTenantOutputReference</a>

---

##### `tenantInput`<sup>Optional</sup> <a name="tenantInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureOutputReference.property.tenantInput"></a>

```typescript
public readonly tenantInput: IResolvable | ActionConnectionAzureTenant;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenant">ActionConnectionAzureTenant</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: ActionConnectionAzure | IResolvable;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzure">ActionConnectionAzure</a> | cdktn.IResolvable

---


### ActionConnectionAzureTenantOutputReference <a name="ActionConnectionAzureTenantOutputReference" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

new actionConnection.ActionConnectionAzureTenantOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.resetAppClientId">resetAppClientId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.resetClientSecret">resetClientSecret</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.resetCustomScopes">resetCustomScopes</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.resetTenantId">resetTenantId</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetAppClientId` <a name="resetAppClientId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.resetAppClientId"></a>

```typescript
public resetAppClientId(): void
```

##### `resetClientSecret` <a name="resetClientSecret" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.resetClientSecret"></a>

```typescript
public resetClientSecret(): void
```

##### `resetCustomScopes` <a name="resetCustomScopes" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.resetCustomScopes"></a>

```typescript
public resetCustomScopes(): void
```

##### `resetTenantId` <a name="resetTenantId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.resetTenantId"></a>

```typescript
public resetTenantId(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.property.appClientIdInput">appClientIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.property.clientSecretInput">clientSecretInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.property.customScopesInput">customScopesInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.property.tenantIdInput">tenantIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.property.appClientId">appClientId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.property.clientSecret">clientSecret</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.property.customScopes">customScopes</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.property.tenantId">tenantId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenant">ActionConnectionAzureTenant</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `appClientIdInput`<sup>Optional</sup> <a name="appClientIdInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.property.appClientIdInput"></a>

```typescript
public readonly appClientIdInput: string;
```

- *Type:* string

---

##### `clientSecretInput`<sup>Optional</sup> <a name="clientSecretInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.property.clientSecretInput"></a>

```typescript
public readonly clientSecretInput: string;
```

- *Type:* string

---

##### `customScopesInput`<sup>Optional</sup> <a name="customScopesInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.property.customScopesInput"></a>

```typescript
public readonly customScopesInput: string;
```

- *Type:* string

---

##### `tenantIdInput`<sup>Optional</sup> <a name="tenantIdInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.property.tenantIdInput"></a>

```typescript
public readonly tenantIdInput: string;
```

- *Type:* string

---

##### `appClientId`<sup>Required</sup> <a name="appClientId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.property.appClientId"></a>

```typescript
public readonly appClientId: string;
```

- *Type:* string

---

##### `clientSecret`<sup>Required</sup> <a name="clientSecret" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.property.clientSecret"></a>

```typescript
public readonly clientSecret: string;
```

- *Type:* string

---

##### `customScopes`<sup>Required</sup> <a name="customScopes" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.property.customScopes"></a>

```typescript
public readonly customScopes: string;
```

- *Type:* string

---

##### `tenantId`<sup>Required</sup> <a name="tenantId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.property.tenantId"></a>

```typescript
public readonly tenantId: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenantOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | ActionConnectionAzureTenant;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionAzureTenant">ActionConnectionAzureTenant</a>

---


### ActionConnectionCloudflareGlobalApiTokenOutputReference <a name="ActionConnectionCloudflareGlobalApiTokenOutputReference" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

new actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.putAuthEmailAwsSecretsManager">putAuthEmailAwsSecretsManager</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.putGlobalApiKeyAwsSecretsManager">putGlobalApiKeyAwsSecretsManager</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.resetAuthEmail">resetAuthEmail</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.resetAuthEmailAwsSecretsManager">resetAuthEmailAwsSecretsManager</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.resetGlobalApiKey">resetGlobalApiKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.resetGlobalApiKeyAwsSecretsManager">resetGlobalApiKeyAwsSecretsManager</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putAuthEmailAwsSecretsManager` <a name="putAuthEmailAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.putAuthEmailAwsSecretsManager"></a>

```typescript
public putAuthEmailAwsSecretsManager(value: ActionConnectionCloudflareGlobalApiTokenAuthEmailAwsSecretsManager): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.putAuthEmailAwsSecretsManager.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenAuthEmailAwsSecretsManager">ActionConnectionCloudflareGlobalApiTokenAuthEmailAwsSecretsManager</a>

---

##### `putGlobalApiKeyAwsSecretsManager` <a name="putGlobalApiKeyAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.putGlobalApiKeyAwsSecretsManager"></a>

```typescript
public putGlobalApiKeyAwsSecretsManager(value: ActionConnectionCloudflareGlobalApiTokenGlobalApiKeyAwsSecretsManager): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.putGlobalApiKeyAwsSecretsManager.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenGlobalApiKeyAwsSecretsManager">ActionConnectionCloudflareGlobalApiTokenGlobalApiKeyAwsSecretsManager</a>

---

##### `resetAuthEmail` <a name="resetAuthEmail" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.resetAuthEmail"></a>

```typescript
public resetAuthEmail(): void
```

##### `resetAuthEmailAwsSecretsManager` <a name="resetAuthEmailAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.resetAuthEmailAwsSecretsManager"></a>

```typescript
public resetAuthEmailAwsSecretsManager(): void
```

##### `resetGlobalApiKey` <a name="resetGlobalApiKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.resetGlobalApiKey"></a>

```typescript
public resetGlobalApiKey(): void
```

##### `resetGlobalApiKeyAwsSecretsManager` <a name="resetGlobalApiKeyAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.resetGlobalApiKeyAwsSecretsManager"></a>

```typescript
public resetGlobalApiKeyAwsSecretsManager(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.property.authEmailAwsSecretsManager">authEmailAwsSecretsManager</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference">ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.property.globalApiKeyAwsSecretsManager">globalApiKeyAwsSecretsManager</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference">ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.property.authEmailAwsSecretsManagerInput">authEmailAwsSecretsManagerInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenAuthEmailAwsSecretsManager">ActionConnectionCloudflareGlobalApiTokenAuthEmailAwsSecretsManager</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.property.authEmailInput">authEmailInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.property.globalApiKeyAwsSecretsManagerInput">globalApiKeyAwsSecretsManagerInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenGlobalApiKeyAwsSecretsManager">ActionConnectionCloudflareGlobalApiTokenGlobalApiKeyAwsSecretsManager</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.property.globalApiKeyInput">globalApiKeyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.property.authEmail">authEmail</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.property.globalApiKey">globalApiKey</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiToken">ActionConnectionCloudflareGlobalApiToken</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `authEmailAwsSecretsManager`<sup>Required</sup> <a name="authEmailAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.property.authEmailAwsSecretsManager"></a>

```typescript
public readonly authEmailAwsSecretsManager: ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference">ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference</a>

---

##### `globalApiKeyAwsSecretsManager`<sup>Required</sup> <a name="globalApiKeyAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.property.globalApiKeyAwsSecretsManager"></a>

```typescript
public readonly globalApiKeyAwsSecretsManager: ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference">ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference</a>

---

##### `authEmailAwsSecretsManagerInput`<sup>Optional</sup> <a name="authEmailAwsSecretsManagerInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.property.authEmailAwsSecretsManagerInput"></a>

```typescript
public readonly authEmailAwsSecretsManagerInput: IResolvable | ActionConnectionCloudflareGlobalApiTokenAuthEmailAwsSecretsManager;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenAuthEmailAwsSecretsManager">ActionConnectionCloudflareGlobalApiTokenAuthEmailAwsSecretsManager</a>

---

##### `authEmailInput`<sup>Optional</sup> <a name="authEmailInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.property.authEmailInput"></a>

```typescript
public readonly authEmailInput: string;
```

- *Type:* string

---

##### `globalApiKeyAwsSecretsManagerInput`<sup>Optional</sup> <a name="globalApiKeyAwsSecretsManagerInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.property.globalApiKeyAwsSecretsManagerInput"></a>

```typescript
public readonly globalApiKeyAwsSecretsManagerInput: IResolvable | ActionConnectionCloudflareGlobalApiTokenGlobalApiKeyAwsSecretsManager;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenGlobalApiKeyAwsSecretsManager">ActionConnectionCloudflareGlobalApiTokenGlobalApiKeyAwsSecretsManager</a>

---

##### `globalApiKeyInput`<sup>Optional</sup> <a name="globalApiKeyInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.property.globalApiKeyInput"></a>

```typescript
public readonly globalApiKeyInput: string;
```

- *Type:* string

---

##### `authEmail`<sup>Required</sup> <a name="authEmail" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.property.authEmail"></a>

```typescript
public readonly authEmail: string;
```

- *Type:* string

---

##### `globalApiKey`<sup>Required</sup> <a name="globalApiKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.property.globalApiKey"></a>

```typescript
public readonly globalApiKey: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | ActionConnectionCloudflareGlobalApiToken;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiToken">ActionConnectionCloudflareGlobalApiToken</a>

---


### ActionConnectionCloudflareOutputReference <a name="ActionConnectionCloudflareOutputReference" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

new actionConnection.ActionConnectionCloudflareOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.putApiToken">putApiToken</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.putGlobalApiToken">putGlobalApiToken</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.resetApiToken">resetApiToken</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.resetGlobalApiToken">resetGlobalApiToken</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putApiToken` <a name="putApiToken" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.putApiToken"></a>

```typescript
public putApiToken(value: ActionConnectionCloudflareApiToken): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.putApiToken.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareApiToken">ActionConnectionCloudflareApiToken</a>

---

##### `putGlobalApiToken` <a name="putGlobalApiToken" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.putGlobalApiToken"></a>

```typescript
public putGlobalApiToken(value: ActionConnectionCloudflareGlobalApiToken): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.putGlobalApiToken.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiToken">ActionConnectionCloudflareGlobalApiToken</a>

---

##### `resetApiToken` <a name="resetApiToken" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.resetApiToken"></a>

```typescript
public resetApiToken(): void
```

##### `resetGlobalApiToken` <a name="resetGlobalApiToken" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.resetGlobalApiToken"></a>

```typescript
public resetGlobalApiToken(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.property.apiToken">apiToken</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference">ActionConnectionGitlabApiKeyOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.property.globalApiToken">globalApiToken</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference">ActionConnectionCloudflareGlobalApiTokenOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.property.apiTokenInput">apiTokenInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareApiToken">ActionConnectionCloudflareApiToken</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.property.globalApiTokenInput">globalApiTokenInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiToken">ActionConnectionCloudflareGlobalApiToken</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflare">ActionConnectionCloudflare</a> \| cdktn.IResolvable</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `apiToken`<sup>Required</sup> <a name="apiToken" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.property.apiToken"></a>

```typescript
public readonly apiToken: ActionConnectionGitlabApiKeyOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference">ActionConnectionGitlabApiKeyOutputReference</a>

---

##### `globalApiToken`<sup>Required</sup> <a name="globalApiToken" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.property.globalApiToken"></a>

```typescript
public readonly globalApiToken: ActionConnectionCloudflareGlobalApiTokenOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiTokenOutputReference">ActionConnectionCloudflareGlobalApiTokenOutputReference</a>

---

##### `apiTokenInput`<sup>Optional</sup> <a name="apiTokenInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.property.apiTokenInput"></a>

```typescript
public readonly apiTokenInput: IResolvable | ActionConnectionCloudflareApiToken;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareApiToken">ActionConnectionCloudflareApiToken</a>

---

##### `globalApiTokenInput`<sup>Optional</sup> <a name="globalApiTokenInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.property.globalApiTokenInput"></a>

```typescript
public readonly globalApiTokenInput: IResolvable | ActionConnectionCloudflareGlobalApiToken;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareGlobalApiToken">ActionConnectionCloudflareGlobalApiToken</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflareOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: ActionConnectionCloudflare | IResolvable;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionCloudflare">ActionConnectionCloudflare</a> | cdktn.IResolvable

---


### ActionConnectionConfigCatOutputReference <a name="ActionConnectionConfigCatOutputReference" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatOutputReference.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

new actionConnection.ActionConnectionConfigCatOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatOutputReference.putSdkKey">putSdkKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatOutputReference.resetSdkKey">resetSdkKey</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putSdkKey` <a name="putSdkKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatOutputReference.putSdkKey"></a>

```typescript
public putSdkKey(value: ActionConnectionConfigCatSdkKey): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatOutputReference.putSdkKey.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKey">ActionConnectionConfigCatSdkKey</a>

---

##### `resetSdkKey` <a name="resetSdkKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatOutputReference.resetSdkKey"></a>

```typescript
public resetSdkKey(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatOutputReference.property.sdkKey">sdkKey</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference">ActionConnectionConfigCatSdkKeyOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatOutputReference.property.sdkKeyInput">sdkKeyInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKey">ActionConnectionConfigCatSdkKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCat">ActionConnectionConfigCat</a> \| cdktn.IResolvable</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `sdkKey`<sup>Required</sup> <a name="sdkKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatOutputReference.property.sdkKey"></a>

```typescript
public readonly sdkKey: ActionConnectionConfigCatSdkKeyOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference">ActionConnectionConfigCatSdkKeyOutputReference</a>

---

##### `sdkKeyInput`<sup>Optional</sup> <a name="sdkKeyInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatOutputReference.property.sdkKeyInput"></a>

```typescript
public readonly sdkKeyInput: IResolvable | ActionConnectionConfigCatSdkKey;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKey">ActionConnectionConfigCatSdkKey</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: ActionConnectionConfigCat | IResolvable;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCat">ActionConnectionConfigCat</a> | cdktn.IResolvable

---


### ActionConnectionConfigCatSdkKeyOutputReference <a name="ActionConnectionConfigCatSdkKeyOutputReference" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

new actionConnection.ActionConnectionConfigCatSdkKeyOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.putApiPasswordAwsSecretsManager">putApiPasswordAwsSecretsManager</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.putApiUsernameAwsSecretsManager">putApiUsernameAwsSecretsManager</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.putSdkKeyAwsSecretsManager">putSdkKeyAwsSecretsManager</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.resetApiPassword">resetApiPassword</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.resetApiPasswordAwsSecretsManager">resetApiPasswordAwsSecretsManager</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.resetApiUsername">resetApiUsername</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.resetApiUsernameAwsSecretsManager">resetApiUsernameAwsSecretsManager</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.resetSdkKey">resetSdkKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.resetSdkKeyAwsSecretsManager">resetSdkKeyAwsSecretsManager</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putApiPasswordAwsSecretsManager` <a name="putApiPasswordAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.putApiPasswordAwsSecretsManager"></a>

```typescript
public putApiPasswordAwsSecretsManager(value: ActionConnectionConfigCatSdkKeyApiPasswordAwsSecretsManager): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.putApiPasswordAwsSecretsManager.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyApiPasswordAwsSecretsManager">ActionConnectionConfigCatSdkKeyApiPasswordAwsSecretsManager</a>

---

##### `putApiUsernameAwsSecretsManager` <a name="putApiUsernameAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.putApiUsernameAwsSecretsManager"></a>

```typescript
public putApiUsernameAwsSecretsManager(value: ActionConnectionConfigCatSdkKeyApiUsernameAwsSecretsManager): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.putApiUsernameAwsSecretsManager.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyApiUsernameAwsSecretsManager">ActionConnectionConfigCatSdkKeyApiUsernameAwsSecretsManager</a>

---

##### `putSdkKeyAwsSecretsManager` <a name="putSdkKeyAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.putSdkKeyAwsSecretsManager"></a>

```typescript
public putSdkKeyAwsSecretsManager(value: ActionConnectionConfigCatSdkKeySdkKeyAwsSecretsManager): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.putSdkKeyAwsSecretsManager.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeySdkKeyAwsSecretsManager">ActionConnectionConfigCatSdkKeySdkKeyAwsSecretsManager</a>

---

##### `resetApiPassword` <a name="resetApiPassword" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.resetApiPassword"></a>

```typescript
public resetApiPassword(): void
```

##### `resetApiPasswordAwsSecretsManager` <a name="resetApiPasswordAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.resetApiPasswordAwsSecretsManager"></a>

```typescript
public resetApiPasswordAwsSecretsManager(): void
```

##### `resetApiUsername` <a name="resetApiUsername" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.resetApiUsername"></a>

```typescript
public resetApiUsername(): void
```

##### `resetApiUsernameAwsSecretsManager` <a name="resetApiUsernameAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.resetApiUsernameAwsSecretsManager"></a>

```typescript
public resetApiUsernameAwsSecretsManager(): void
```

##### `resetSdkKey` <a name="resetSdkKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.resetSdkKey"></a>

```typescript
public resetSdkKey(): void
```

##### `resetSdkKeyAwsSecretsManager` <a name="resetSdkKeyAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.resetSdkKeyAwsSecretsManager"></a>

```typescript
public resetSdkKeyAwsSecretsManager(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.property.apiPasswordAwsSecretsManager">apiPasswordAwsSecretsManager</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference">ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.property.apiUsernameAwsSecretsManager">apiUsernameAwsSecretsManager</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference">ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.property.sdkKeyAwsSecretsManager">sdkKeyAwsSecretsManager</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference">ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.property.apiPasswordAwsSecretsManagerInput">apiPasswordAwsSecretsManagerInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyApiPasswordAwsSecretsManager">ActionConnectionConfigCatSdkKeyApiPasswordAwsSecretsManager</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.property.apiPasswordInput">apiPasswordInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.property.apiUsernameAwsSecretsManagerInput">apiUsernameAwsSecretsManagerInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyApiUsernameAwsSecretsManager">ActionConnectionConfigCatSdkKeyApiUsernameAwsSecretsManager</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.property.apiUsernameInput">apiUsernameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.property.sdkKeyAwsSecretsManagerInput">sdkKeyAwsSecretsManagerInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeySdkKeyAwsSecretsManager">ActionConnectionConfigCatSdkKeySdkKeyAwsSecretsManager</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.property.sdkKeyInput">sdkKeyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.property.apiPassword">apiPassword</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.property.apiUsername">apiUsername</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.property.sdkKey">sdkKey</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKey">ActionConnectionConfigCatSdkKey</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `apiPasswordAwsSecretsManager`<sup>Required</sup> <a name="apiPasswordAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.property.apiPasswordAwsSecretsManager"></a>

```typescript
public readonly apiPasswordAwsSecretsManager: ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference">ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference</a>

---

##### `apiUsernameAwsSecretsManager`<sup>Required</sup> <a name="apiUsernameAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.property.apiUsernameAwsSecretsManager"></a>

```typescript
public readonly apiUsernameAwsSecretsManager: ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference">ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference</a>

---

##### `sdkKeyAwsSecretsManager`<sup>Required</sup> <a name="sdkKeyAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.property.sdkKeyAwsSecretsManager"></a>

```typescript
public readonly sdkKeyAwsSecretsManager: ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference">ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference</a>

---

##### `apiPasswordAwsSecretsManagerInput`<sup>Optional</sup> <a name="apiPasswordAwsSecretsManagerInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.property.apiPasswordAwsSecretsManagerInput"></a>

```typescript
public readonly apiPasswordAwsSecretsManagerInput: IResolvable | ActionConnectionConfigCatSdkKeyApiPasswordAwsSecretsManager;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyApiPasswordAwsSecretsManager">ActionConnectionConfigCatSdkKeyApiPasswordAwsSecretsManager</a>

---

##### `apiPasswordInput`<sup>Optional</sup> <a name="apiPasswordInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.property.apiPasswordInput"></a>

```typescript
public readonly apiPasswordInput: string;
```

- *Type:* string

---

##### `apiUsernameAwsSecretsManagerInput`<sup>Optional</sup> <a name="apiUsernameAwsSecretsManagerInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.property.apiUsernameAwsSecretsManagerInput"></a>

```typescript
public readonly apiUsernameAwsSecretsManagerInput: IResolvable | ActionConnectionConfigCatSdkKeyApiUsernameAwsSecretsManager;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyApiUsernameAwsSecretsManager">ActionConnectionConfigCatSdkKeyApiUsernameAwsSecretsManager</a>

---

##### `apiUsernameInput`<sup>Optional</sup> <a name="apiUsernameInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.property.apiUsernameInput"></a>

```typescript
public readonly apiUsernameInput: string;
```

- *Type:* string

---

##### `sdkKeyAwsSecretsManagerInput`<sup>Optional</sup> <a name="sdkKeyAwsSecretsManagerInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.property.sdkKeyAwsSecretsManagerInput"></a>

```typescript
public readonly sdkKeyAwsSecretsManagerInput: IResolvable | ActionConnectionConfigCatSdkKeySdkKeyAwsSecretsManager;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeySdkKeyAwsSecretsManager">ActionConnectionConfigCatSdkKeySdkKeyAwsSecretsManager</a>

---

##### `sdkKeyInput`<sup>Optional</sup> <a name="sdkKeyInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.property.sdkKeyInput"></a>

```typescript
public readonly sdkKeyInput: string;
```

- *Type:* string

---

##### `apiPassword`<sup>Required</sup> <a name="apiPassword" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.property.apiPassword"></a>

```typescript
public readonly apiPassword: string;
```

- *Type:* string

---

##### `apiUsername`<sup>Required</sup> <a name="apiUsername" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.property.apiUsername"></a>

```typescript
public readonly apiUsername: string;
```

- *Type:* string

---

##### `sdkKey`<sup>Required</sup> <a name="sdkKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.property.sdkKey"></a>

```typescript
public readonly sdkKey: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKeyOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | ActionConnectionConfigCatSdkKey;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionConfigCatSdkKey">ActionConnectionConfigCatSdkKey</a>

---


### ActionConnectionDatadogApiKeyOutputReference <a name="ActionConnectionDatadogApiKeyOutputReference" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

new actionConnection.ActionConnectionDatadogApiKeyOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.putApiKeyAwsSecretsManager">putApiKeyAwsSecretsManager</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.putAppKeyAwsSecretsManager">putAppKeyAwsSecretsManager</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.putDatacenterAwsSecretsManager">putDatacenterAwsSecretsManager</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.putSubdomainAwsSecretsManager">putSubdomainAwsSecretsManager</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.resetApiKey">resetApiKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.resetApiKeyAwsSecretsManager">resetApiKeyAwsSecretsManager</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.resetAppKey">resetAppKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.resetAppKeyAwsSecretsManager">resetAppKeyAwsSecretsManager</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.resetDatacenter">resetDatacenter</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.resetDatacenterAwsSecretsManager">resetDatacenterAwsSecretsManager</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.resetSubdomain">resetSubdomain</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.resetSubdomainAwsSecretsManager">resetSubdomainAwsSecretsManager</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putApiKeyAwsSecretsManager` <a name="putApiKeyAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.putApiKeyAwsSecretsManager"></a>

```typescript
public putApiKeyAwsSecretsManager(value: ActionConnectionDatadogApiKeyApiKeyAwsSecretsManager): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.putApiKeyAwsSecretsManager.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyApiKeyAwsSecretsManager">ActionConnectionDatadogApiKeyApiKeyAwsSecretsManager</a>

---

##### `putAppKeyAwsSecretsManager` <a name="putAppKeyAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.putAppKeyAwsSecretsManager"></a>

```typescript
public putAppKeyAwsSecretsManager(value: ActionConnectionDatadogApiKeyAppKeyAwsSecretsManager): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.putAppKeyAwsSecretsManager.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyAppKeyAwsSecretsManager">ActionConnectionDatadogApiKeyAppKeyAwsSecretsManager</a>

---

##### `putDatacenterAwsSecretsManager` <a name="putDatacenterAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.putDatacenterAwsSecretsManager"></a>

```typescript
public putDatacenterAwsSecretsManager(value: ActionConnectionDatadogApiKeyDatacenterAwsSecretsManager): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.putDatacenterAwsSecretsManager.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyDatacenterAwsSecretsManager">ActionConnectionDatadogApiKeyDatacenterAwsSecretsManager</a>

---

##### `putSubdomainAwsSecretsManager` <a name="putSubdomainAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.putSubdomainAwsSecretsManager"></a>

```typescript
public putSubdomainAwsSecretsManager(value: ActionConnectionDatadogApiKeySubdomainAwsSecretsManager): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.putSubdomainAwsSecretsManager.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeySubdomainAwsSecretsManager">ActionConnectionDatadogApiKeySubdomainAwsSecretsManager</a>

---

##### `resetApiKey` <a name="resetApiKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.resetApiKey"></a>

```typescript
public resetApiKey(): void
```

##### `resetApiKeyAwsSecretsManager` <a name="resetApiKeyAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.resetApiKeyAwsSecretsManager"></a>

```typescript
public resetApiKeyAwsSecretsManager(): void
```

##### `resetAppKey` <a name="resetAppKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.resetAppKey"></a>

```typescript
public resetAppKey(): void
```

##### `resetAppKeyAwsSecretsManager` <a name="resetAppKeyAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.resetAppKeyAwsSecretsManager"></a>

```typescript
public resetAppKeyAwsSecretsManager(): void
```

##### `resetDatacenter` <a name="resetDatacenter" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.resetDatacenter"></a>

```typescript
public resetDatacenter(): void
```

##### `resetDatacenterAwsSecretsManager` <a name="resetDatacenterAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.resetDatacenterAwsSecretsManager"></a>

```typescript
public resetDatacenterAwsSecretsManager(): void
```

##### `resetSubdomain` <a name="resetSubdomain" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.resetSubdomain"></a>

```typescript
public resetSubdomain(): void
```

##### `resetSubdomainAwsSecretsManager` <a name="resetSubdomainAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.resetSubdomainAwsSecretsManager"></a>

```typescript
public resetSubdomainAwsSecretsManager(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.property.apiKeyAwsSecretsManager">apiKeyAwsSecretsManager</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference">ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.property.appKeyAwsSecretsManager">appKeyAwsSecretsManager</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference">ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.property.datacenterAwsSecretsManager">datacenterAwsSecretsManager</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference">ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.property.subdomainAwsSecretsManager">subdomainAwsSecretsManager</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference">ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.property.apiKeyAwsSecretsManagerInput">apiKeyAwsSecretsManagerInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyApiKeyAwsSecretsManager">ActionConnectionDatadogApiKeyApiKeyAwsSecretsManager</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.property.apiKeyInput">apiKeyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.property.appKeyAwsSecretsManagerInput">appKeyAwsSecretsManagerInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyAppKeyAwsSecretsManager">ActionConnectionDatadogApiKeyAppKeyAwsSecretsManager</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.property.appKeyInput">appKeyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.property.datacenterAwsSecretsManagerInput">datacenterAwsSecretsManagerInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyDatacenterAwsSecretsManager">ActionConnectionDatadogApiKeyDatacenterAwsSecretsManager</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.property.datacenterInput">datacenterInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.property.subdomainAwsSecretsManagerInput">subdomainAwsSecretsManagerInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeySubdomainAwsSecretsManager">ActionConnectionDatadogApiKeySubdomainAwsSecretsManager</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.property.subdomainInput">subdomainInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.property.apiKey">apiKey</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.property.appKey">appKey</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.property.datacenter">datacenter</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.property.subdomain">subdomain</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKey">ActionConnectionDatadogApiKey</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `apiKeyAwsSecretsManager`<sup>Required</sup> <a name="apiKeyAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.property.apiKeyAwsSecretsManager"></a>

```typescript
public readonly apiKeyAwsSecretsManager: ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference">ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference</a>

---

##### `appKeyAwsSecretsManager`<sup>Required</sup> <a name="appKeyAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.property.appKeyAwsSecretsManager"></a>

```typescript
public readonly appKeyAwsSecretsManager: ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference">ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference</a>

---

##### `datacenterAwsSecretsManager`<sup>Required</sup> <a name="datacenterAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.property.datacenterAwsSecretsManager"></a>

```typescript
public readonly datacenterAwsSecretsManager: ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference">ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference</a>

---

##### `subdomainAwsSecretsManager`<sup>Required</sup> <a name="subdomainAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.property.subdomainAwsSecretsManager"></a>

```typescript
public readonly subdomainAwsSecretsManager: ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference">ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference</a>

---

##### `apiKeyAwsSecretsManagerInput`<sup>Optional</sup> <a name="apiKeyAwsSecretsManagerInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.property.apiKeyAwsSecretsManagerInput"></a>

```typescript
public readonly apiKeyAwsSecretsManagerInput: IResolvable | ActionConnectionDatadogApiKeyApiKeyAwsSecretsManager;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyApiKeyAwsSecretsManager">ActionConnectionDatadogApiKeyApiKeyAwsSecretsManager</a>

---

##### `apiKeyInput`<sup>Optional</sup> <a name="apiKeyInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.property.apiKeyInput"></a>

```typescript
public readonly apiKeyInput: string;
```

- *Type:* string

---

##### `appKeyAwsSecretsManagerInput`<sup>Optional</sup> <a name="appKeyAwsSecretsManagerInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.property.appKeyAwsSecretsManagerInput"></a>

```typescript
public readonly appKeyAwsSecretsManagerInput: IResolvable | ActionConnectionDatadogApiKeyAppKeyAwsSecretsManager;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyAppKeyAwsSecretsManager">ActionConnectionDatadogApiKeyAppKeyAwsSecretsManager</a>

---

##### `appKeyInput`<sup>Optional</sup> <a name="appKeyInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.property.appKeyInput"></a>

```typescript
public readonly appKeyInput: string;
```

- *Type:* string

---

##### `datacenterAwsSecretsManagerInput`<sup>Optional</sup> <a name="datacenterAwsSecretsManagerInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.property.datacenterAwsSecretsManagerInput"></a>

```typescript
public readonly datacenterAwsSecretsManagerInput: IResolvable | ActionConnectionDatadogApiKeyDatacenterAwsSecretsManager;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyDatacenterAwsSecretsManager">ActionConnectionDatadogApiKeyDatacenterAwsSecretsManager</a>

---

##### `datacenterInput`<sup>Optional</sup> <a name="datacenterInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.property.datacenterInput"></a>

```typescript
public readonly datacenterInput: string;
```

- *Type:* string

---

##### `subdomainAwsSecretsManagerInput`<sup>Optional</sup> <a name="subdomainAwsSecretsManagerInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.property.subdomainAwsSecretsManagerInput"></a>

```typescript
public readonly subdomainAwsSecretsManagerInput: IResolvable | ActionConnectionDatadogApiKeySubdomainAwsSecretsManager;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeySubdomainAwsSecretsManager">ActionConnectionDatadogApiKeySubdomainAwsSecretsManager</a>

---

##### `subdomainInput`<sup>Optional</sup> <a name="subdomainInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.property.subdomainInput"></a>

```typescript
public readonly subdomainInput: string;
```

- *Type:* string

---

##### `apiKey`<sup>Required</sup> <a name="apiKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.property.apiKey"></a>

```typescript
public readonly apiKey: string;
```

- *Type:* string

---

##### `appKey`<sup>Required</sup> <a name="appKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.property.appKey"></a>

```typescript
public readonly appKey: string;
```

- *Type:* string

---

##### `datacenter`<sup>Required</sup> <a name="datacenter" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.property.datacenter"></a>

```typescript
public readonly datacenter: string;
```

- *Type:* string

---

##### `subdomain`<sup>Required</sup> <a name="subdomain" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.property.subdomain"></a>

```typescript
public readonly subdomain: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | ActionConnectionDatadogApiKey;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKey">ActionConnectionDatadogApiKey</a>

---


### ActionConnectionDatadogOutputReference <a name="ActionConnectionDatadogOutputReference" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogOutputReference.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

new actionConnection.ActionConnectionDatadogOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogOutputReference.putApiKey">putApiKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogOutputReference.resetApiKey">resetApiKey</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putApiKey` <a name="putApiKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogOutputReference.putApiKey"></a>

```typescript
public putApiKey(value: ActionConnectionDatadogApiKey): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogOutputReference.putApiKey.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKey">ActionConnectionDatadogApiKey</a>

---

##### `resetApiKey` <a name="resetApiKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogOutputReference.resetApiKey"></a>

```typescript
public resetApiKey(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogOutputReference.property.apiKey">apiKey</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference">ActionConnectionDatadogApiKeyOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogOutputReference.property.apiKeyInput">apiKeyInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKey">ActionConnectionDatadogApiKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadog">ActionConnectionDatadog</a> \| cdktn.IResolvable</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `apiKey`<sup>Required</sup> <a name="apiKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogOutputReference.property.apiKey"></a>

```typescript
public readonly apiKey: ActionConnectionDatadogApiKeyOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKeyOutputReference">ActionConnectionDatadogApiKeyOutputReference</a>

---

##### `apiKeyInput`<sup>Optional</sup> <a name="apiKeyInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogOutputReference.property.apiKeyInput"></a>

```typescript
public readonly apiKeyInput: IResolvable | ActionConnectionDatadogApiKey;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogApiKey">ActionConnectionDatadogApiKey</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.actionConnection.ActionConnectionDatadogOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: ActionConnectionDatadog | IResolvable;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionDatadog">ActionConnectionDatadog</a> | cdktn.IResolvable

---


### ActionConnectionExternalSecretsManagerOutputReference <a name="ActionConnectionExternalSecretsManagerOutputReference" id="@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManagerOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManagerOutputReference.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

new actionConnection.ActionConnectionExternalSecretsManagerOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManagerOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManagerOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManagerOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManagerOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManagerOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManagerOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManagerOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManagerOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManagerOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManagerOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManagerOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManagerOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManagerOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManagerOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManagerOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManagerOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManagerOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManagerOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManagerOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManagerOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManagerOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManagerOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManagerOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManagerOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManagerOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManagerOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManagerOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManagerOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManagerOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManagerOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManagerOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManagerOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManagerOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManagerOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManagerOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManagerOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManagerOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManagerOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManagerOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManagerOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManagerOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManagerOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManagerOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManagerOutputReference.property.connectionIdInput">connectionIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManagerOutputReference.property.regionInput">regionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManagerOutputReference.property.connectionId">connectionId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManagerOutputReference.property.region">region</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManagerOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManager">ActionConnectionExternalSecretsManager</a> \| cdktn.IResolvable</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManagerOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManagerOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `connectionIdInput`<sup>Optional</sup> <a name="connectionIdInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManagerOutputReference.property.connectionIdInput"></a>

```typescript
public readonly connectionIdInput: string;
```

- *Type:* string

---

##### `regionInput`<sup>Optional</sup> <a name="regionInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManagerOutputReference.property.regionInput"></a>

```typescript
public readonly regionInput: string;
```

- *Type:* string

---

##### `connectionId`<sup>Required</sup> <a name="connectionId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManagerOutputReference.property.connectionId"></a>

```typescript
public readonly connectionId: string;
```

- *Type:* string

---

##### `region`<sup>Required</sup> <a name="region" id="@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManagerOutputReference.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManagerOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: ActionConnectionExternalSecretsManager | IResolvable;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionExternalSecretsManager">ActionConnectionExternalSecretsManager</a> | cdktn.IResolvable

---


### ActionConnectionFreshserviceApiKeyOutputReference <a name="ActionConnectionFreshserviceApiKeyOutputReference" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

new actionConnection.ActionConnectionFreshserviceApiKeyOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.putApiKeyAwsSecretsManager">putApiKeyAwsSecretsManager</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.putDomainAwsSecretsManager">putDomainAwsSecretsManager</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.resetApiKey">resetApiKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.resetApiKeyAwsSecretsManager">resetApiKeyAwsSecretsManager</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.resetDomain">resetDomain</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.resetDomainAwsSecretsManager">resetDomainAwsSecretsManager</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putApiKeyAwsSecretsManager` <a name="putApiKeyAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.putApiKeyAwsSecretsManager"></a>

```typescript
public putApiKeyAwsSecretsManager(value: ActionConnectionFreshserviceApiKeyApiKeyAwsSecretsManager): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.putApiKeyAwsSecretsManager.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyApiKeyAwsSecretsManager">ActionConnectionFreshserviceApiKeyApiKeyAwsSecretsManager</a>

---

##### `putDomainAwsSecretsManager` <a name="putDomainAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.putDomainAwsSecretsManager"></a>

```typescript
public putDomainAwsSecretsManager(value: ActionConnectionFreshserviceApiKeyDomainAwsSecretsManager): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.putDomainAwsSecretsManager.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyDomainAwsSecretsManager">ActionConnectionFreshserviceApiKeyDomainAwsSecretsManager</a>

---

##### `resetApiKey` <a name="resetApiKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.resetApiKey"></a>

```typescript
public resetApiKey(): void
```

##### `resetApiKeyAwsSecretsManager` <a name="resetApiKeyAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.resetApiKeyAwsSecretsManager"></a>

```typescript
public resetApiKeyAwsSecretsManager(): void
```

##### `resetDomain` <a name="resetDomain" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.resetDomain"></a>

```typescript
public resetDomain(): void
```

##### `resetDomainAwsSecretsManager` <a name="resetDomainAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.resetDomainAwsSecretsManager"></a>

```typescript
public resetDomainAwsSecretsManager(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.property.apiKeyAwsSecretsManager">apiKeyAwsSecretsManager</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference">ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.property.domainAwsSecretsManager">domainAwsSecretsManager</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference">ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.property.apiKeyAwsSecretsManagerInput">apiKeyAwsSecretsManagerInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyApiKeyAwsSecretsManager">ActionConnectionFreshserviceApiKeyApiKeyAwsSecretsManager</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.property.apiKeyInput">apiKeyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.property.domainAwsSecretsManagerInput">domainAwsSecretsManagerInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyDomainAwsSecretsManager">ActionConnectionFreshserviceApiKeyDomainAwsSecretsManager</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.property.domainInput">domainInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.property.apiKey">apiKey</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.property.domain">domain</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKey">ActionConnectionFreshserviceApiKey</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `apiKeyAwsSecretsManager`<sup>Required</sup> <a name="apiKeyAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.property.apiKeyAwsSecretsManager"></a>

```typescript
public readonly apiKeyAwsSecretsManager: ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference">ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference</a>

---

##### `domainAwsSecretsManager`<sup>Required</sup> <a name="domainAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.property.domainAwsSecretsManager"></a>

```typescript
public readonly domainAwsSecretsManager: ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference">ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference</a>

---

##### `apiKeyAwsSecretsManagerInput`<sup>Optional</sup> <a name="apiKeyAwsSecretsManagerInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.property.apiKeyAwsSecretsManagerInput"></a>

```typescript
public readonly apiKeyAwsSecretsManagerInput: IResolvable | ActionConnectionFreshserviceApiKeyApiKeyAwsSecretsManager;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyApiKeyAwsSecretsManager">ActionConnectionFreshserviceApiKeyApiKeyAwsSecretsManager</a>

---

##### `apiKeyInput`<sup>Optional</sup> <a name="apiKeyInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.property.apiKeyInput"></a>

```typescript
public readonly apiKeyInput: string;
```

- *Type:* string

---

##### `domainAwsSecretsManagerInput`<sup>Optional</sup> <a name="domainAwsSecretsManagerInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.property.domainAwsSecretsManagerInput"></a>

```typescript
public readonly domainAwsSecretsManagerInput: IResolvable | ActionConnectionFreshserviceApiKeyDomainAwsSecretsManager;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyDomainAwsSecretsManager">ActionConnectionFreshserviceApiKeyDomainAwsSecretsManager</a>

---

##### `domainInput`<sup>Optional</sup> <a name="domainInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.property.domainInput"></a>

```typescript
public readonly domainInput: string;
```

- *Type:* string

---

##### `apiKey`<sup>Required</sup> <a name="apiKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.property.apiKey"></a>

```typescript
public readonly apiKey: string;
```

- *Type:* string

---

##### `domain`<sup>Required</sup> <a name="domain" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.property.domain"></a>

```typescript
public readonly domain: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | ActionConnectionFreshserviceApiKey;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKey">ActionConnectionFreshserviceApiKey</a>

---


### ActionConnectionFreshserviceOutputReference <a name="ActionConnectionFreshserviceOutputReference" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceOutputReference.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

new actionConnection.ActionConnectionFreshserviceOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceOutputReference.putApiKey">putApiKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceOutputReference.resetApiKey">resetApiKey</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putApiKey` <a name="putApiKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceOutputReference.putApiKey"></a>

```typescript
public putApiKey(value: ActionConnectionFreshserviceApiKey): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceOutputReference.putApiKey.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKey">ActionConnectionFreshserviceApiKey</a>

---

##### `resetApiKey` <a name="resetApiKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceOutputReference.resetApiKey"></a>

```typescript
public resetApiKey(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceOutputReference.property.apiKey">apiKey</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference">ActionConnectionFreshserviceApiKeyOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceOutputReference.property.apiKeyInput">apiKeyInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKey">ActionConnectionFreshserviceApiKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshservice">ActionConnectionFreshservice</a> \| cdktn.IResolvable</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `apiKey`<sup>Required</sup> <a name="apiKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceOutputReference.property.apiKey"></a>

```typescript
public readonly apiKey: ActionConnectionFreshserviceApiKeyOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKeyOutputReference">ActionConnectionFreshserviceApiKeyOutputReference</a>

---

##### `apiKeyInput`<sup>Optional</sup> <a name="apiKeyInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceOutputReference.property.apiKeyInput"></a>

```typescript
public readonly apiKeyInput: IResolvable | ActionConnectionFreshserviceApiKey;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceApiKey">ActionConnectionFreshserviceApiKey</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.actionConnection.ActionConnectionFreshserviceOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: ActionConnectionFreshservice | IResolvable;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionFreshservice">ActionConnectionFreshservice</a> | cdktn.IResolvable

---


### ActionConnectionGcpOutputReference <a name="ActionConnectionGcpOutputReference" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpOutputReference.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

new actionConnection.ActionConnectionGcpOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpOutputReference.putServiceAccount">putServiceAccount</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpOutputReference.resetServiceAccount">resetServiceAccount</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putServiceAccount` <a name="putServiceAccount" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpOutputReference.putServiceAccount"></a>

```typescript
public putServiceAccount(value: ActionConnectionGcpServiceAccount): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpOutputReference.putServiceAccount.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccount">ActionConnectionGcpServiceAccount</a>

---

##### `resetServiceAccount` <a name="resetServiceAccount" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpOutputReference.resetServiceAccount"></a>

```typescript
public resetServiceAccount(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpOutputReference.property.serviceAccount">serviceAccount</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference">ActionConnectionGcpServiceAccountOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpOutputReference.property.serviceAccountInput">serviceAccountInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccount">ActionConnectionGcpServiceAccount</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcp">ActionConnectionGcp</a> \| cdktn.IResolvable</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `serviceAccount`<sup>Required</sup> <a name="serviceAccount" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpOutputReference.property.serviceAccount"></a>

```typescript
public readonly serviceAccount: ActionConnectionGcpServiceAccountOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference">ActionConnectionGcpServiceAccountOutputReference</a>

---

##### `serviceAccountInput`<sup>Optional</sup> <a name="serviceAccountInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpOutputReference.property.serviceAccountInput"></a>

```typescript
public readonly serviceAccountInput: IResolvable | ActionConnectionGcpServiceAccount;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccount">ActionConnectionGcpServiceAccount</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: ActionConnectionGcp | IResolvable;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcp">ActionConnectionGcp</a> | cdktn.IResolvable

---


### ActionConnectionGcpServiceAccountOutputReference <a name="ActionConnectionGcpServiceAccountOutputReference" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

new actionConnection.ActionConnectionGcpServiceAccountOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.putPrivateKeyAwsSecretsManager">putPrivateKeyAwsSecretsManager</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.putServiceAccountEmailAwsSecretsManager">putServiceAccountEmailAwsSecretsManager</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.resetPrivateKey">resetPrivateKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.resetPrivateKeyAwsSecretsManager">resetPrivateKeyAwsSecretsManager</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.resetServiceAccountEmail">resetServiceAccountEmail</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.resetServiceAccountEmailAwsSecretsManager">resetServiceAccountEmailAwsSecretsManager</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putPrivateKeyAwsSecretsManager` <a name="putPrivateKeyAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.putPrivateKeyAwsSecretsManager"></a>

```typescript
public putPrivateKeyAwsSecretsManager(value: ActionConnectionGcpServiceAccountPrivateKeyAwsSecretsManager): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.putPrivateKeyAwsSecretsManager.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountPrivateKeyAwsSecretsManager">ActionConnectionGcpServiceAccountPrivateKeyAwsSecretsManager</a>

---

##### `putServiceAccountEmailAwsSecretsManager` <a name="putServiceAccountEmailAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.putServiceAccountEmailAwsSecretsManager"></a>

```typescript
public putServiceAccountEmailAwsSecretsManager(value: ActionConnectionGcpServiceAccountServiceAccountEmailAwsSecretsManager): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.putServiceAccountEmailAwsSecretsManager.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountServiceAccountEmailAwsSecretsManager">ActionConnectionGcpServiceAccountServiceAccountEmailAwsSecretsManager</a>

---

##### `resetPrivateKey` <a name="resetPrivateKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.resetPrivateKey"></a>

```typescript
public resetPrivateKey(): void
```

##### `resetPrivateKeyAwsSecretsManager` <a name="resetPrivateKeyAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.resetPrivateKeyAwsSecretsManager"></a>

```typescript
public resetPrivateKeyAwsSecretsManager(): void
```

##### `resetServiceAccountEmail` <a name="resetServiceAccountEmail" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.resetServiceAccountEmail"></a>

```typescript
public resetServiceAccountEmail(): void
```

##### `resetServiceAccountEmailAwsSecretsManager` <a name="resetServiceAccountEmailAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.resetServiceAccountEmailAwsSecretsManager"></a>

```typescript
public resetServiceAccountEmailAwsSecretsManager(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.property.privateKeyAwsSecretsManager">privateKeyAwsSecretsManager</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference">ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.property.serviceAccountEmailAwsSecretsManager">serviceAccountEmailAwsSecretsManager</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference">ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.property.privateKeyAwsSecretsManagerInput">privateKeyAwsSecretsManagerInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountPrivateKeyAwsSecretsManager">ActionConnectionGcpServiceAccountPrivateKeyAwsSecretsManager</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.property.privateKeyInput">privateKeyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.property.serviceAccountEmailAwsSecretsManagerInput">serviceAccountEmailAwsSecretsManagerInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountServiceAccountEmailAwsSecretsManager">ActionConnectionGcpServiceAccountServiceAccountEmailAwsSecretsManager</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.property.serviceAccountEmailInput">serviceAccountEmailInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.property.privateKey">privateKey</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.property.serviceAccountEmail">serviceAccountEmail</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccount">ActionConnectionGcpServiceAccount</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `privateKeyAwsSecretsManager`<sup>Required</sup> <a name="privateKeyAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.property.privateKeyAwsSecretsManager"></a>

```typescript
public readonly privateKeyAwsSecretsManager: ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference">ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference</a>

---

##### `serviceAccountEmailAwsSecretsManager`<sup>Required</sup> <a name="serviceAccountEmailAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.property.serviceAccountEmailAwsSecretsManager"></a>

```typescript
public readonly serviceAccountEmailAwsSecretsManager: ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference">ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference</a>

---

##### `privateKeyAwsSecretsManagerInput`<sup>Optional</sup> <a name="privateKeyAwsSecretsManagerInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.property.privateKeyAwsSecretsManagerInput"></a>

```typescript
public readonly privateKeyAwsSecretsManagerInput: IResolvable | ActionConnectionGcpServiceAccountPrivateKeyAwsSecretsManager;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountPrivateKeyAwsSecretsManager">ActionConnectionGcpServiceAccountPrivateKeyAwsSecretsManager</a>

---

##### `privateKeyInput`<sup>Optional</sup> <a name="privateKeyInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.property.privateKeyInput"></a>

```typescript
public readonly privateKeyInput: string;
```

- *Type:* string

---

##### `serviceAccountEmailAwsSecretsManagerInput`<sup>Optional</sup> <a name="serviceAccountEmailAwsSecretsManagerInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.property.serviceAccountEmailAwsSecretsManagerInput"></a>

```typescript
public readonly serviceAccountEmailAwsSecretsManagerInput: IResolvable | ActionConnectionGcpServiceAccountServiceAccountEmailAwsSecretsManager;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountServiceAccountEmailAwsSecretsManager">ActionConnectionGcpServiceAccountServiceAccountEmailAwsSecretsManager</a>

---

##### `serviceAccountEmailInput`<sup>Optional</sup> <a name="serviceAccountEmailInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.property.serviceAccountEmailInput"></a>

```typescript
public readonly serviceAccountEmailInput: string;
```

- *Type:* string

---

##### `privateKey`<sup>Required</sup> <a name="privateKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.property.privateKey"></a>

```typescript
public readonly privateKey: string;
```

- *Type:* string

---

##### `serviceAccountEmail`<sup>Required</sup> <a name="serviceAccountEmail" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.property.serviceAccountEmail"></a>

```typescript
public readonly serviceAccountEmail: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccountOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | ActionConnectionGcpServiceAccount;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGcpServiceAccount">ActionConnectionGcpServiceAccount</a>

---


### ActionConnectionGitlabApiKeyOutputReference <a name="ActionConnectionGitlabApiKeyOutputReference" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

new actionConnection.ActionConnectionGitlabApiKeyOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.putApiTokenAwsSecretsManager">putApiTokenAwsSecretsManager</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.resetApiToken">resetApiToken</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.resetApiTokenAwsSecretsManager">resetApiTokenAwsSecretsManager</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putApiTokenAwsSecretsManager` <a name="putApiTokenAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.putApiTokenAwsSecretsManager"></a>

```typescript
public putApiTokenAwsSecretsManager(value: ActionConnectionGitlabApiKeyApiTokenAwsSecretsManager): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.putApiTokenAwsSecretsManager.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyApiTokenAwsSecretsManager">ActionConnectionGitlabApiKeyApiTokenAwsSecretsManager</a>

---

##### `resetApiToken` <a name="resetApiToken" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.resetApiToken"></a>

```typescript
public resetApiToken(): void
```

##### `resetApiTokenAwsSecretsManager` <a name="resetApiTokenAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.resetApiTokenAwsSecretsManager"></a>

```typescript
public resetApiTokenAwsSecretsManager(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.property.apiTokenAwsSecretsManager">apiTokenAwsSecretsManager</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference">ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.property.apiTokenAwsSecretsManagerInput">apiTokenAwsSecretsManagerInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyApiTokenAwsSecretsManager">ActionConnectionGitlabApiKeyApiTokenAwsSecretsManager</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.property.apiTokenInput">apiTokenInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.property.apiToken">apiToken</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKey">ActionConnectionGitlabApiKey</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `apiTokenAwsSecretsManager`<sup>Required</sup> <a name="apiTokenAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.property.apiTokenAwsSecretsManager"></a>

```typescript
public readonly apiTokenAwsSecretsManager: ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference">ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference</a>

---

##### `apiTokenAwsSecretsManagerInput`<sup>Optional</sup> <a name="apiTokenAwsSecretsManagerInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.property.apiTokenAwsSecretsManagerInput"></a>

```typescript
public readonly apiTokenAwsSecretsManagerInput: IResolvable | ActionConnectionGitlabApiKeyApiTokenAwsSecretsManager;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyApiTokenAwsSecretsManager">ActionConnectionGitlabApiKeyApiTokenAwsSecretsManager</a>

---

##### `apiTokenInput`<sup>Optional</sup> <a name="apiTokenInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.property.apiTokenInput"></a>

```typescript
public readonly apiTokenInput: string;
```

- *Type:* string

---

##### `apiToken`<sup>Required</sup> <a name="apiToken" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.property.apiToken"></a>

```typescript
public readonly apiToken: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | ActionConnectionGitlabApiKey;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKey">ActionConnectionGitlabApiKey</a>

---


### ActionConnectionGitlabOutputReference <a name="ActionConnectionGitlabOutputReference" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

new actionConnection.ActionConnectionGitlabOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference.putApiKey">putApiKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference.resetApiKey">resetApiKey</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putApiKey` <a name="putApiKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference.putApiKey"></a>

```typescript
public putApiKey(value: ActionConnectionGitlabApiKey): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference.putApiKey.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKey">ActionConnectionGitlabApiKey</a>

---

##### `resetApiKey` <a name="resetApiKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference.resetApiKey"></a>

```typescript
public resetApiKey(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference.property.apiKey">apiKey</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference">ActionConnectionGitlabApiKeyOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference.property.apiKeyInput">apiKeyInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKey">ActionConnectionGitlabApiKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlab">ActionConnectionGitlab</a> \| cdktn.IResolvable</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `apiKey`<sup>Required</sup> <a name="apiKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference.property.apiKey"></a>

```typescript
public readonly apiKey: ActionConnectionGitlabApiKeyOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKeyOutputReference">ActionConnectionGitlabApiKeyOutputReference</a>

---

##### `apiKeyInput`<sup>Optional</sup> <a name="apiKeyInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference.property.apiKeyInput"></a>

```typescript
public readonly apiKeyInput: IResolvable | ActionConnectionGitlabApiKey;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabApiKey">ActionConnectionGitlabApiKey</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.actionConnection.ActionConnectionGitlabOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: ActionConnectionGitlab | IResolvable;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionGitlab">ActionConnectionGitlab</a> | cdktn.IResolvable

---


### ActionConnectionHttpOutputReference <a name="ActionConnectionHttpOutputReference" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

new actionConnection.ActionConnectionHttpOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.putTokenAuth">putTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.resetBaseUrl">resetBaseUrl</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.resetTokenAuth">resetTokenAuth</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putTokenAuth` <a name="putTokenAuth" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.putTokenAuth"></a>

```typescript
public putTokenAuth(value: ActionConnectionHttpTokenAuth): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.putTokenAuth.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuth">ActionConnectionHttpTokenAuth</a>

---

##### `resetBaseUrl` <a name="resetBaseUrl" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.resetBaseUrl"></a>

```typescript
public resetBaseUrl(): void
```

##### `resetTokenAuth` <a name="resetTokenAuth" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.resetTokenAuth"></a>

```typescript
public resetTokenAuth(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.property.tokenAuth">tokenAuth</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference">ActionConnectionHttpTokenAuthOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.property.baseUrlInput">baseUrlInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.property.tokenAuthInput">tokenAuthInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuth">ActionConnectionHttpTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.property.baseUrl">baseUrl</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttp">ActionConnectionHttp</a> \| cdktn.IResolvable</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `tokenAuth`<sup>Required</sup> <a name="tokenAuth" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.property.tokenAuth"></a>

```typescript
public readonly tokenAuth: ActionConnectionHttpTokenAuthOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference">ActionConnectionHttpTokenAuthOutputReference</a>

---

##### `baseUrlInput`<sup>Optional</sup> <a name="baseUrlInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.property.baseUrlInput"></a>

```typescript
public readonly baseUrlInput: string;
```

- *Type:* string

---

##### `tokenAuthInput`<sup>Optional</sup> <a name="tokenAuthInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.property.tokenAuthInput"></a>

```typescript
public readonly tokenAuthInput: IResolvable | ActionConnectionHttpTokenAuth;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuth">ActionConnectionHttpTokenAuth</a>

---

##### `baseUrl`<sup>Required</sup> <a name="baseUrl" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.property.baseUrl"></a>

```typescript
public readonly baseUrl: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: ActionConnectionHttp | IResolvable;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttp">ActionConnectionHttp</a> | cdktn.IResolvable

---


### ActionConnectionHttpTokenAuthBodyOutputReference <a name="ActionConnectionHttpTokenAuthBodyOutputReference" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

new actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference.resetContent">resetContent</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference.resetContentType">resetContentType</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetContent` <a name="resetContent" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference.resetContent"></a>

```typescript
public resetContent(): void
```

##### `resetContentType` <a name="resetContentType" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference.resetContentType"></a>

```typescript
public resetContentType(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference.property.contentInput">contentInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference.property.contentTypeInput">contentTypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference.property.content">content</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference.property.contentType">contentType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBody">ActionConnectionHttpTokenAuthBody</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `contentInput`<sup>Optional</sup> <a name="contentInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference.property.contentInput"></a>

```typescript
public readonly contentInput: string;
```

- *Type:* string

---

##### `contentTypeInput`<sup>Optional</sup> <a name="contentTypeInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference.property.contentTypeInput"></a>

```typescript
public readonly contentTypeInput: string;
```

- *Type:* string

---

##### `content`<sup>Required</sup> <a name="content" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference.property.content"></a>

```typescript
public readonly content: string;
```

- *Type:* string

---

##### `contentType`<sup>Required</sup> <a name="contentType" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference.property.contentType"></a>

```typescript
public readonly contentType: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | ActionConnectionHttpTokenAuthBody;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBody">ActionConnectionHttpTokenAuthBody</a>

---


### ActionConnectionHttpTokenAuthHeaderList <a name="ActionConnectionHttpTokenAuthHeaderList" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderList.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

new actionConnection.ActionConnectionHttpTokenAuthHeaderList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderList.get"></a>

```typescript
public get(index: number): ActionConnectionHttpTokenAuthHeaderOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderList.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeader">ActionConnectionHttpTokenAuthHeader</a>[]</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderList.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | ActionConnectionHttpTokenAuthHeader[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeader">ActionConnectionHttpTokenAuthHeader</a>[]

---


### ActionConnectionHttpTokenAuthHeaderOutputReference <a name="ActionConnectionHttpTokenAuthHeaderOutputReference" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

new actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.resetName">resetName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.resetValue">resetValue</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetName` <a name="resetName" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.resetName"></a>

```typescript
public resetName(): void
```

##### `resetValue` <a name="resetValue" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.resetValue"></a>

```typescript
public resetValue(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.property.nameInput">nameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.property.valueInput">valueInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.property.name">name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.property.value">value</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeader">ActionConnectionHttpTokenAuthHeader</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.property.nameInput"></a>

```typescript
public readonly nameInput: string;
```

- *Type:* string

---

##### `valueInput`<sup>Optional</sup> <a name="valueInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.property.valueInput"></a>

```typescript
public readonly valueInput: string;
```

- *Type:* string

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | ActionConnectionHttpTokenAuthHeader;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeader">ActionConnectionHttpTokenAuthHeader</a>

---


### ActionConnectionHttpTokenAuthOutputReference <a name="ActionConnectionHttpTokenAuthOutputReference" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

new actionConnection.ActionConnectionHttpTokenAuthOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.putBody">putBody</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.putHeader">putHeader</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.putToken">putToken</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.putUrlParameter">putUrlParameter</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.resetBody">resetBody</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.resetHeader">resetHeader</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.resetToken">resetToken</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.resetUrlParameter">resetUrlParameter</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putBody` <a name="putBody" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.putBody"></a>

```typescript
public putBody(value: ActionConnectionHttpTokenAuthBody): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.putBody.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBody">ActionConnectionHttpTokenAuthBody</a>

---

##### `putHeader` <a name="putHeader" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.putHeader"></a>

```typescript
public putHeader(value: IResolvable | ActionConnectionHttpTokenAuthHeader[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.putHeader.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeader">ActionConnectionHttpTokenAuthHeader</a>[]

---

##### `putToken` <a name="putToken" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.putToken"></a>

```typescript
public putToken(value: IResolvable | ActionConnectionHttpTokenAuthToken[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.putToken.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthToken">ActionConnectionHttpTokenAuthToken</a>[]

---

##### `putUrlParameter` <a name="putUrlParameter" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.putUrlParameter"></a>

```typescript
public putUrlParameter(value: IResolvable | ActionConnectionHttpTokenAuthUrlParameter[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.putUrlParameter.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthUrlParameter">ActionConnectionHttpTokenAuthUrlParameter</a>[]

---

##### `resetBody` <a name="resetBody" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.resetBody"></a>

```typescript
public resetBody(): void
```

##### `resetHeader` <a name="resetHeader" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.resetHeader"></a>

```typescript
public resetHeader(): void
```

##### `resetToken` <a name="resetToken" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.resetToken"></a>

```typescript
public resetToken(): void
```

##### `resetUrlParameter` <a name="resetUrlParameter" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.resetUrlParameter"></a>

```typescript
public resetUrlParameter(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.property.body">body</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference">ActionConnectionHttpTokenAuthBodyOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.property.header">header</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderList">ActionConnectionHttpTokenAuthHeaderList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.property.token">token</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenList">ActionConnectionHttpTokenAuthTokenList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.property.urlParameter">urlParameter</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderList">ActionConnectionHttpTokenAuthHeaderList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.property.bodyInput">bodyInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBody">ActionConnectionHttpTokenAuthBody</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.property.headerInput">headerInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeader">ActionConnectionHttpTokenAuthHeader</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.property.tokenInput">tokenInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthToken">ActionConnectionHttpTokenAuthToken</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.property.urlParameterInput">urlParameterInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthUrlParameter">ActionConnectionHttpTokenAuthUrlParameter</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuth">ActionConnectionHttpTokenAuth</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `body`<sup>Required</sup> <a name="body" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.property.body"></a>

```typescript
public readonly body: ActionConnectionHttpTokenAuthBodyOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBodyOutputReference">ActionConnectionHttpTokenAuthBodyOutputReference</a>

---

##### `header`<sup>Required</sup> <a name="header" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.property.header"></a>

```typescript
public readonly header: ActionConnectionHttpTokenAuthHeaderList;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderList">ActionConnectionHttpTokenAuthHeaderList</a>

---

##### `token`<sup>Required</sup> <a name="token" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.property.token"></a>

```typescript
public readonly token: ActionConnectionHttpTokenAuthTokenList;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenList">ActionConnectionHttpTokenAuthTokenList</a>

---

##### `urlParameter`<sup>Required</sup> <a name="urlParameter" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.property.urlParameter"></a>

```typescript
public readonly urlParameter: ActionConnectionHttpTokenAuthHeaderList;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeaderList">ActionConnectionHttpTokenAuthHeaderList</a>

---

##### `bodyInput`<sup>Optional</sup> <a name="bodyInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.property.bodyInput"></a>

```typescript
public readonly bodyInput: IResolvable | ActionConnectionHttpTokenAuthBody;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthBody">ActionConnectionHttpTokenAuthBody</a>

---

##### `headerInput`<sup>Optional</sup> <a name="headerInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.property.headerInput"></a>

```typescript
public readonly headerInput: IResolvable | ActionConnectionHttpTokenAuthHeader[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthHeader">ActionConnectionHttpTokenAuthHeader</a>[]

---

##### `tokenInput`<sup>Optional</sup> <a name="tokenInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.property.tokenInput"></a>

```typescript
public readonly tokenInput: IResolvable | ActionConnectionHttpTokenAuthToken[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthToken">ActionConnectionHttpTokenAuthToken</a>[]

---

##### `urlParameterInput`<sup>Optional</sup> <a name="urlParameterInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.property.urlParameterInput"></a>

```typescript
public readonly urlParameterInput: IResolvable | ActionConnectionHttpTokenAuthUrlParameter[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthUrlParameter">ActionConnectionHttpTokenAuthUrlParameter</a>[]

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | ActionConnectionHttpTokenAuth;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuth">ActionConnectionHttpTokenAuth</a>

---


### ActionConnectionHttpTokenAuthTokenList <a name="ActionConnectionHttpTokenAuthTokenList" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenList.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

new actionConnection.ActionConnectionHttpTokenAuthTokenList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenList.get"></a>

```typescript
public get(index: number): ActionConnectionHttpTokenAuthTokenOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenList.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthToken">ActionConnectionHttpTokenAuthToken</a>[]</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenList.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | ActionConnectionHttpTokenAuthToken[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthToken">ActionConnectionHttpTokenAuthToken</a>[]

---


### ActionConnectionHttpTokenAuthTokenOutputReference <a name="ActionConnectionHttpTokenAuthTokenOutputReference" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

new actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.putValueAwsSecretsManager">putValueAwsSecretsManager</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.resetName">resetName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.resetType">resetType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.resetValue">resetValue</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.resetValueAwsSecretsManager">resetValueAwsSecretsManager</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putValueAwsSecretsManager` <a name="putValueAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.putValueAwsSecretsManager"></a>

```typescript
public putValueAwsSecretsManager(value: ActionConnectionHttpTokenAuthTokenValueAwsSecretsManager): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.putValueAwsSecretsManager.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenValueAwsSecretsManager">ActionConnectionHttpTokenAuthTokenValueAwsSecretsManager</a>

---

##### `resetName` <a name="resetName" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.resetName"></a>

```typescript
public resetName(): void
```

##### `resetType` <a name="resetType" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.resetType"></a>

```typescript
public resetType(): void
```

##### `resetValue` <a name="resetValue" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.resetValue"></a>

```typescript
public resetValue(): void
```

##### `resetValueAwsSecretsManager` <a name="resetValueAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.resetValueAwsSecretsManager"></a>

```typescript
public resetValueAwsSecretsManager(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.property.valueAwsSecretsManager">valueAwsSecretsManager</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference">ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.property.nameInput">nameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.property.typeInput">typeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.property.valueAwsSecretsManagerInput">valueAwsSecretsManagerInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenValueAwsSecretsManager">ActionConnectionHttpTokenAuthTokenValueAwsSecretsManager</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.property.valueInput">valueInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.property.name">name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.property.type">type</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.property.value">value</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthToken">ActionConnectionHttpTokenAuthToken</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `valueAwsSecretsManager`<sup>Required</sup> <a name="valueAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.property.valueAwsSecretsManager"></a>

```typescript
public readonly valueAwsSecretsManager: ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference">ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference</a>

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.property.nameInput"></a>

```typescript
public readonly nameInput: string;
```

- *Type:* string

---

##### `typeInput`<sup>Optional</sup> <a name="typeInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.property.typeInput"></a>

```typescript
public readonly typeInput: string;
```

- *Type:* string

---

##### `valueAwsSecretsManagerInput`<sup>Optional</sup> <a name="valueAwsSecretsManagerInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.property.valueAwsSecretsManagerInput"></a>

```typescript
public readonly valueAwsSecretsManagerInput: IResolvable | ActionConnectionHttpTokenAuthTokenValueAwsSecretsManager;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenValueAwsSecretsManager">ActionConnectionHttpTokenAuthTokenValueAwsSecretsManager</a>

---

##### `valueInput`<sup>Optional</sup> <a name="valueInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.property.valueInput"></a>

```typescript
public readonly valueInput: string;
```

- *Type:* string

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

##### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.property.type"></a>

```typescript
public readonly type: string;
```

- *Type:* string

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthTokenOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | ActionConnectionHttpTokenAuthToken;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionHttpTokenAuthToken">ActionConnectionHttpTokenAuthToken</a>

---


### ActionConnectionOktaApiTokenOutputReference <a name="ActionConnectionOktaApiTokenOutputReference" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

new actionConnection.ActionConnectionOktaApiTokenOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.putApiTokenAwsSecretsManager">putApiTokenAwsSecretsManager</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.putDomainAwsSecretsManager">putDomainAwsSecretsManager</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.resetApiToken">resetApiToken</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.resetApiTokenAwsSecretsManager">resetApiTokenAwsSecretsManager</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.resetDomain">resetDomain</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.resetDomainAwsSecretsManager">resetDomainAwsSecretsManager</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putApiTokenAwsSecretsManager` <a name="putApiTokenAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.putApiTokenAwsSecretsManager"></a>

```typescript
public putApiTokenAwsSecretsManager(value: ActionConnectionOktaApiTokenApiTokenAwsSecretsManager): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.putApiTokenAwsSecretsManager.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenApiTokenAwsSecretsManager">ActionConnectionOktaApiTokenApiTokenAwsSecretsManager</a>

---

##### `putDomainAwsSecretsManager` <a name="putDomainAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.putDomainAwsSecretsManager"></a>

```typescript
public putDomainAwsSecretsManager(value: ActionConnectionOktaApiTokenDomainAwsSecretsManager): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.putDomainAwsSecretsManager.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenDomainAwsSecretsManager">ActionConnectionOktaApiTokenDomainAwsSecretsManager</a>

---

##### `resetApiToken` <a name="resetApiToken" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.resetApiToken"></a>

```typescript
public resetApiToken(): void
```

##### `resetApiTokenAwsSecretsManager` <a name="resetApiTokenAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.resetApiTokenAwsSecretsManager"></a>

```typescript
public resetApiTokenAwsSecretsManager(): void
```

##### `resetDomain` <a name="resetDomain" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.resetDomain"></a>

```typescript
public resetDomain(): void
```

##### `resetDomainAwsSecretsManager` <a name="resetDomainAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.resetDomainAwsSecretsManager"></a>

```typescript
public resetDomainAwsSecretsManager(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.property.apiTokenAwsSecretsManager">apiTokenAwsSecretsManager</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference">ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.property.domainAwsSecretsManager">domainAwsSecretsManager</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference">ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.property.apiTokenAwsSecretsManagerInput">apiTokenAwsSecretsManagerInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenApiTokenAwsSecretsManager">ActionConnectionOktaApiTokenApiTokenAwsSecretsManager</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.property.apiTokenInput">apiTokenInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.property.domainAwsSecretsManagerInput">domainAwsSecretsManagerInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenDomainAwsSecretsManager">ActionConnectionOktaApiTokenDomainAwsSecretsManager</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.property.domainInput">domainInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.property.apiToken">apiToken</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.property.domain">domain</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiToken">ActionConnectionOktaApiToken</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `apiTokenAwsSecretsManager`<sup>Required</sup> <a name="apiTokenAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.property.apiTokenAwsSecretsManager"></a>

```typescript
public readonly apiTokenAwsSecretsManager: ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference">ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference</a>

---

##### `domainAwsSecretsManager`<sup>Required</sup> <a name="domainAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.property.domainAwsSecretsManager"></a>

```typescript
public readonly domainAwsSecretsManager: ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference">ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference</a>

---

##### `apiTokenAwsSecretsManagerInput`<sup>Optional</sup> <a name="apiTokenAwsSecretsManagerInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.property.apiTokenAwsSecretsManagerInput"></a>

```typescript
public readonly apiTokenAwsSecretsManagerInput: IResolvable | ActionConnectionOktaApiTokenApiTokenAwsSecretsManager;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenApiTokenAwsSecretsManager">ActionConnectionOktaApiTokenApiTokenAwsSecretsManager</a>

---

##### `apiTokenInput`<sup>Optional</sup> <a name="apiTokenInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.property.apiTokenInput"></a>

```typescript
public readonly apiTokenInput: string;
```

- *Type:* string

---

##### `domainAwsSecretsManagerInput`<sup>Optional</sup> <a name="domainAwsSecretsManagerInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.property.domainAwsSecretsManagerInput"></a>

```typescript
public readonly domainAwsSecretsManagerInput: IResolvable | ActionConnectionOktaApiTokenDomainAwsSecretsManager;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenDomainAwsSecretsManager">ActionConnectionOktaApiTokenDomainAwsSecretsManager</a>

---

##### `domainInput`<sup>Optional</sup> <a name="domainInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.property.domainInput"></a>

```typescript
public readonly domainInput: string;
```

- *Type:* string

---

##### `apiToken`<sup>Required</sup> <a name="apiToken" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.property.apiToken"></a>

```typescript
public readonly apiToken: string;
```

- *Type:* string

---

##### `domain`<sup>Required</sup> <a name="domain" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.property.domain"></a>

```typescript
public readonly domain: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | ActionConnectionOktaApiToken;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiToken">ActionConnectionOktaApiToken</a>

---


### ActionConnectionOktaOutputReference <a name="ActionConnectionOktaOutputReference" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaOutputReference.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

new actionConnection.ActionConnectionOktaOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaOutputReference.putApiToken">putApiToken</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaOutputReference.resetApiToken">resetApiToken</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putApiToken` <a name="putApiToken" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaOutputReference.putApiToken"></a>

```typescript
public putApiToken(value: ActionConnectionOktaApiToken): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaOutputReference.putApiToken.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiToken">ActionConnectionOktaApiToken</a>

---

##### `resetApiToken` <a name="resetApiToken" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaOutputReference.resetApiToken"></a>

```typescript
public resetApiToken(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaOutputReference.property.apiToken">apiToken</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference">ActionConnectionOktaApiTokenOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaOutputReference.property.apiTokenInput">apiTokenInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiToken">ActionConnectionOktaApiToken</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOkta">ActionConnectionOkta</a> \| cdktn.IResolvable</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `apiToken`<sup>Required</sup> <a name="apiToken" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaOutputReference.property.apiToken"></a>

```typescript
public readonly apiToken: ActionConnectionOktaApiTokenOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiTokenOutputReference">ActionConnectionOktaApiTokenOutputReference</a>

---

##### `apiTokenInput`<sup>Optional</sup> <a name="apiTokenInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaOutputReference.property.apiTokenInput"></a>

```typescript
public readonly apiTokenInput: IResolvable | ActionConnectionOktaApiToken;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOktaApiToken">ActionConnectionOktaApiToken</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.actionConnection.ActionConnectionOktaOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: ActionConnectionOkta | IResolvable;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionOkta">ActionConnectionOkta</a> | cdktn.IResolvable

---


### ActionConnectionServiceNowBasicAuthOutputReference <a name="ActionConnectionServiceNowBasicAuthOutputReference" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

new actionConnection.ActionConnectionServiceNowBasicAuthOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.putInstanceAwsSecretsManager">putInstanceAwsSecretsManager</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.putPasswordAwsSecretsManager">putPasswordAwsSecretsManager</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.putUsernameAwsSecretsManager">putUsernameAwsSecretsManager</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.resetInstance">resetInstance</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.resetInstanceAwsSecretsManager">resetInstanceAwsSecretsManager</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.resetPassword">resetPassword</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.resetPasswordAwsSecretsManager">resetPasswordAwsSecretsManager</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.resetUsername">resetUsername</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.resetUsernameAwsSecretsManager">resetUsernameAwsSecretsManager</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putInstanceAwsSecretsManager` <a name="putInstanceAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.putInstanceAwsSecretsManager"></a>

```typescript
public putInstanceAwsSecretsManager(value: ActionConnectionServiceNowBasicAuthInstanceAwsSecretsManager): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.putInstanceAwsSecretsManager.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthInstanceAwsSecretsManager">ActionConnectionServiceNowBasicAuthInstanceAwsSecretsManager</a>

---

##### `putPasswordAwsSecretsManager` <a name="putPasswordAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.putPasswordAwsSecretsManager"></a>

```typescript
public putPasswordAwsSecretsManager(value: ActionConnectionServiceNowBasicAuthPasswordAwsSecretsManager): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.putPasswordAwsSecretsManager.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthPasswordAwsSecretsManager">ActionConnectionServiceNowBasicAuthPasswordAwsSecretsManager</a>

---

##### `putUsernameAwsSecretsManager` <a name="putUsernameAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.putUsernameAwsSecretsManager"></a>

```typescript
public putUsernameAwsSecretsManager(value: ActionConnectionServiceNowBasicAuthUsernameAwsSecretsManager): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.putUsernameAwsSecretsManager.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthUsernameAwsSecretsManager">ActionConnectionServiceNowBasicAuthUsernameAwsSecretsManager</a>

---

##### `resetInstance` <a name="resetInstance" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.resetInstance"></a>

```typescript
public resetInstance(): void
```

##### `resetInstanceAwsSecretsManager` <a name="resetInstanceAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.resetInstanceAwsSecretsManager"></a>

```typescript
public resetInstanceAwsSecretsManager(): void
```

##### `resetPassword` <a name="resetPassword" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.resetPassword"></a>

```typescript
public resetPassword(): void
```

##### `resetPasswordAwsSecretsManager` <a name="resetPasswordAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.resetPasswordAwsSecretsManager"></a>

```typescript
public resetPasswordAwsSecretsManager(): void
```

##### `resetUsername` <a name="resetUsername" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.resetUsername"></a>

```typescript
public resetUsername(): void
```

##### `resetUsernameAwsSecretsManager` <a name="resetUsernameAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.resetUsernameAwsSecretsManager"></a>

```typescript
public resetUsernameAwsSecretsManager(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.property.instanceAwsSecretsManager">instanceAwsSecretsManager</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference">ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.property.passwordAwsSecretsManager">passwordAwsSecretsManager</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference">ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.property.usernameAwsSecretsManager">usernameAwsSecretsManager</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference">ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.property.instanceAwsSecretsManagerInput">instanceAwsSecretsManagerInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthInstanceAwsSecretsManager">ActionConnectionServiceNowBasicAuthInstanceAwsSecretsManager</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.property.instanceInput">instanceInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.property.passwordAwsSecretsManagerInput">passwordAwsSecretsManagerInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthPasswordAwsSecretsManager">ActionConnectionServiceNowBasicAuthPasswordAwsSecretsManager</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.property.passwordInput">passwordInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.property.usernameAwsSecretsManagerInput">usernameAwsSecretsManagerInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthUsernameAwsSecretsManager">ActionConnectionServiceNowBasicAuthUsernameAwsSecretsManager</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.property.usernameInput">usernameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.property.instance">instance</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.property.password">password</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.property.username">username</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuth">ActionConnectionServiceNowBasicAuth</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `instanceAwsSecretsManager`<sup>Required</sup> <a name="instanceAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.property.instanceAwsSecretsManager"></a>

```typescript
public readonly instanceAwsSecretsManager: ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference">ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference</a>

---

##### `passwordAwsSecretsManager`<sup>Required</sup> <a name="passwordAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.property.passwordAwsSecretsManager"></a>

```typescript
public readonly passwordAwsSecretsManager: ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference">ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference</a>

---

##### `usernameAwsSecretsManager`<sup>Required</sup> <a name="usernameAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.property.usernameAwsSecretsManager"></a>

```typescript
public readonly usernameAwsSecretsManager: ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference">ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference</a>

---

##### `instanceAwsSecretsManagerInput`<sup>Optional</sup> <a name="instanceAwsSecretsManagerInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.property.instanceAwsSecretsManagerInput"></a>

```typescript
public readonly instanceAwsSecretsManagerInput: IResolvable | ActionConnectionServiceNowBasicAuthInstanceAwsSecretsManager;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthInstanceAwsSecretsManager">ActionConnectionServiceNowBasicAuthInstanceAwsSecretsManager</a>

---

##### `instanceInput`<sup>Optional</sup> <a name="instanceInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.property.instanceInput"></a>

```typescript
public readonly instanceInput: string;
```

- *Type:* string

---

##### `passwordAwsSecretsManagerInput`<sup>Optional</sup> <a name="passwordAwsSecretsManagerInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.property.passwordAwsSecretsManagerInput"></a>

```typescript
public readonly passwordAwsSecretsManagerInput: IResolvable | ActionConnectionServiceNowBasicAuthPasswordAwsSecretsManager;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthPasswordAwsSecretsManager">ActionConnectionServiceNowBasicAuthPasswordAwsSecretsManager</a>

---

##### `passwordInput`<sup>Optional</sup> <a name="passwordInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.property.passwordInput"></a>

```typescript
public readonly passwordInput: string;
```

- *Type:* string

---

##### `usernameAwsSecretsManagerInput`<sup>Optional</sup> <a name="usernameAwsSecretsManagerInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.property.usernameAwsSecretsManagerInput"></a>

```typescript
public readonly usernameAwsSecretsManagerInput: IResolvable | ActionConnectionServiceNowBasicAuthUsernameAwsSecretsManager;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthUsernameAwsSecretsManager">ActionConnectionServiceNowBasicAuthUsernameAwsSecretsManager</a>

---

##### `usernameInput`<sup>Optional</sup> <a name="usernameInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.property.usernameInput"></a>

```typescript
public readonly usernameInput: string;
```

- *Type:* string

---

##### `instance`<sup>Required</sup> <a name="instance" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.property.instance"></a>

```typescript
public readonly instance: string;
```

- *Type:* string

---

##### `password`<sup>Required</sup> <a name="password" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.property.password"></a>

```typescript
public readonly password: string;
```

- *Type:* string

---

##### `username`<sup>Required</sup> <a name="username" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.property.username"></a>

```typescript
public readonly username: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | ActionConnectionServiceNowBasicAuth;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuth">ActionConnectionServiceNowBasicAuth</a>

---


### ActionConnectionServiceNowOutputReference <a name="ActionConnectionServiceNowOutputReference" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowOutputReference.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

new actionConnection.ActionConnectionServiceNowOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowOutputReference.putBasicAuth">putBasicAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowOutputReference.resetBasicAuth">resetBasicAuth</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putBasicAuth` <a name="putBasicAuth" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowOutputReference.putBasicAuth"></a>

```typescript
public putBasicAuth(value: ActionConnectionServiceNowBasicAuth): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowOutputReference.putBasicAuth.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuth">ActionConnectionServiceNowBasicAuth</a>

---

##### `resetBasicAuth` <a name="resetBasicAuth" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowOutputReference.resetBasicAuth"></a>

```typescript
public resetBasicAuth(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowOutputReference.property.basicAuth">basicAuth</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference">ActionConnectionServiceNowBasicAuthOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowOutputReference.property.basicAuthInput">basicAuthInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuth">ActionConnectionServiceNowBasicAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNow">ActionConnectionServiceNow</a> \| cdktn.IResolvable</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `basicAuth`<sup>Required</sup> <a name="basicAuth" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowOutputReference.property.basicAuth"></a>

```typescript
public readonly basicAuth: ActionConnectionServiceNowBasicAuthOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuthOutputReference">ActionConnectionServiceNowBasicAuthOutputReference</a>

---

##### `basicAuthInput`<sup>Optional</sup> <a name="basicAuthInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowOutputReference.property.basicAuthInput"></a>

```typescript
public readonly basicAuthInput: IResolvable | ActionConnectionServiceNowBasicAuth;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowBasicAuth">ActionConnectionServiceNowBasicAuth</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNowOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: ActionConnectionServiceNow | IResolvable;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionServiceNow">ActionConnectionServiceNow</a> | cdktn.IResolvable

---


### ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference <a name="ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

new actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.resetKey">resetKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.resetVersionId">resetVersionId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.resetVersionStage">resetVersionStage</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetKey` <a name="resetKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.resetKey"></a>

```typescript
public resetKey(): void
```

##### `resetVersionId` <a name="resetVersionId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.resetVersionId"></a>

```typescript
public resetVersionId(): void
```

##### `resetVersionStage` <a name="resetVersionStage" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.resetVersionStage"></a>

```typescript
public resetVersionStage(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.property.keyInput">keyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.property.secretIdInput">secretIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.property.versionIdInput">versionIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.property.versionStageInput">versionStageInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.property.key">key</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.property.secretId">secretId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.property.versionId">versionId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.property.versionStage">versionStage</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManager">ActionConnectionSplitApiKeyApiKeyAwsSecretsManager</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `keyInput`<sup>Optional</sup> <a name="keyInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.property.keyInput"></a>

```typescript
public readonly keyInput: string;
```

- *Type:* string

---

##### `secretIdInput`<sup>Optional</sup> <a name="secretIdInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.property.secretIdInput"></a>

```typescript
public readonly secretIdInput: string;
```

- *Type:* string

---

##### `versionIdInput`<sup>Optional</sup> <a name="versionIdInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.property.versionIdInput"></a>

```typescript
public readonly versionIdInput: string;
```

- *Type:* string

---

##### `versionStageInput`<sup>Optional</sup> <a name="versionStageInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.property.versionStageInput"></a>

```typescript
public readonly versionStageInput: string;
```

- *Type:* string

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

---

##### `secretId`<sup>Required</sup> <a name="secretId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.property.secretId"></a>

```typescript
public readonly secretId: string;
```

- *Type:* string

---

##### `versionId`<sup>Required</sup> <a name="versionId" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.property.versionId"></a>

```typescript
public readonly versionId: string;
```

- *Type:* string

---

##### `versionStage`<sup>Required</sup> <a name="versionStage" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.property.versionStage"></a>

```typescript
public readonly versionStage: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | ActionConnectionSplitApiKeyApiKeyAwsSecretsManager;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManager">ActionConnectionSplitApiKeyApiKeyAwsSecretsManager</a>

---


### ActionConnectionSplitApiKeyOutputReference <a name="ActionConnectionSplitApiKeyOutputReference" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

new actionConnection.ActionConnectionSplitApiKeyOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.putApiKeyAwsSecretsManager">putApiKeyAwsSecretsManager</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.resetApiKey">resetApiKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.resetApiKeyAwsSecretsManager">resetApiKeyAwsSecretsManager</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putApiKeyAwsSecretsManager` <a name="putApiKeyAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.putApiKeyAwsSecretsManager"></a>

```typescript
public putApiKeyAwsSecretsManager(value: ActionConnectionSplitApiKeyApiKeyAwsSecretsManager): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.putApiKeyAwsSecretsManager.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManager">ActionConnectionSplitApiKeyApiKeyAwsSecretsManager</a>

---

##### `resetApiKey` <a name="resetApiKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.resetApiKey"></a>

```typescript
public resetApiKey(): void
```

##### `resetApiKeyAwsSecretsManager` <a name="resetApiKeyAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.resetApiKeyAwsSecretsManager"></a>

```typescript
public resetApiKeyAwsSecretsManager(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.property.apiKeyAwsSecretsManager">apiKeyAwsSecretsManager</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference">ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.property.apiKeyAwsSecretsManagerInput">apiKeyAwsSecretsManagerInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManager">ActionConnectionSplitApiKeyApiKeyAwsSecretsManager</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.property.apiKeyInput">apiKeyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.property.apiKey">apiKey</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKey">ActionConnectionSplitApiKey</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `apiKeyAwsSecretsManager`<sup>Required</sup> <a name="apiKeyAwsSecretsManager" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.property.apiKeyAwsSecretsManager"></a>

```typescript
public readonly apiKeyAwsSecretsManager: ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference">ActionConnectionSplitApiKeyApiKeyAwsSecretsManagerOutputReference</a>

---

##### `apiKeyAwsSecretsManagerInput`<sup>Optional</sup> <a name="apiKeyAwsSecretsManagerInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.property.apiKeyAwsSecretsManagerInput"></a>

```typescript
public readonly apiKeyAwsSecretsManagerInput: IResolvable | ActionConnectionSplitApiKeyApiKeyAwsSecretsManager;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyApiKeyAwsSecretsManager">ActionConnectionSplitApiKeyApiKeyAwsSecretsManager</a>

---

##### `apiKeyInput`<sup>Optional</sup> <a name="apiKeyInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.property.apiKeyInput"></a>

```typescript
public readonly apiKeyInput: string;
```

- *Type:* string

---

##### `apiKey`<sup>Required</sup> <a name="apiKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.property.apiKey"></a>

```typescript
public readonly apiKey: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | ActionConnectionSplitApiKey;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKey">ActionConnectionSplitApiKey</a>

---


### ActionConnectionSplitOutputReference <a name="ActionConnectionSplitOutputReference" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference.Initializer"></a>

```typescript
import { actionConnection } from '@cdktn/provider-datadog'

new actionConnection.ActionConnectionSplitOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference.putApiKey">putApiKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference.resetApiKey">resetApiKey</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putApiKey` <a name="putApiKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference.putApiKey"></a>

```typescript
public putApiKey(value: ActionConnectionSplitApiKey): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference.putApiKey.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKey">ActionConnectionSplitApiKey</a>

---

##### `resetApiKey` <a name="resetApiKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference.resetApiKey"></a>

```typescript
public resetApiKey(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference.property.apiKey">apiKey</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference">ActionConnectionSplitApiKeyOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference.property.apiKeyInput">apiKeyInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKey">ActionConnectionSplitApiKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplit">ActionConnectionSplit</a> \| cdktn.IResolvable</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `apiKey`<sup>Required</sup> <a name="apiKey" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference.property.apiKey"></a>

```typescript
public readonly apiKey: ActionConnectionSplitApiKeyOutputReference;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKeyOutputReference">ActionConnectionSplitApiKeyOutputReference</a>

---

##### `apiKeyInput`<sup>Optional</sup> <a name="apiKeyInput" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference.property.apiKeyInput"></a>

```typescript
public readonly apiKeyInput: IResolvable | ActionConnectionSplitApiKey;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplitApiKey">ActionConnectionSplitApiKey</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.actionConnection.ActionConnectionSplitOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: ActionConnectionSplit | IResolvable;
```

- *Type:* <a href="#@cdktn/provider-datadog.actionConnection.ActionConnectionSplit">ActionConnectionSplit</a> | cdktn.IResolvable

---



