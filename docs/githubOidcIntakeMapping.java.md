# `githubOidcIntakeMapping` Submodule <a name="`githubOidcIntakeMapping` Submodule" id="@cdktn/provider-datadog.githubOidcIntakeMapping"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### GithubOidcIntakeMapping <a name="GithubOidcIntakeMapping" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping"></a>

- *Implements:* software.constructs.IConstruct, software.constructs.IDependable, io.cdktn.cdktn.ITerraformResource, io.cdktn.cdktn.ITerraformDependable, io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/github_oidc_intake_mapping | datadog_github_oidc_intake_mapping}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.Initializer"></a>

```java
import io.cdktn.providers.datadog.github_oidc_intake_mapping.GithubOidcIntakeMapping;

GithubOidcIntakeMapping.Builder.create(Construct scope, java.lang.String id)
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
//  .claimMatchers(GithubOidcIntakeMappingClaimMatchers)
    .build();
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.Initializer.parameter.scope">scope</a></code> | <code>software.constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.Initializer.parameter.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.Initializer.parameter.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.Initializer.parameter.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.Initializer.parameter.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.Initializer.parameter.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.Initializer.parameter.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.Initializer.parameter.claimMatchers">claimMatchers</a></code> | <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchers">GithubOidcIntakeMappingClaimMatchers</a></code> | claim_matchers block. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.Initializer.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.Initializer.parameter.id"></a>

- *Type:* java.lang.String

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.Initializer.parameter.connection"></a>

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.Initializer.parameter.count"></a>

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.Initializer.parameter.dependsOn"></a>

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.Initializer.parameter.forEach"></a>

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.Initializer.parameter.lifecycle"></a>

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.Initializer.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.Initializer.parameter.provisioners"></a>

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `claimMatchers`<sup>Optional</sup> <a name="claimMatchers" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.Initializer.parameter.claimMatchers"></a>

- *Type:* <a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchers">GithubOidcIntakeMappingClaimMatchers</a>

claim_matchers block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/github_oidc_intake_mapping#claim_matchers | GithubOidcIntakeMapping#claim_matchers}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.putClaimMatchers">putClaimMatchers</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.resetClaimMatchers">resetClaimMatchers</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.with"></a>

```java
public IConstruct with(IMixin... mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.with.parameter.mixins"></a>

- *Type:* software.constructs.IMixin...

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.addOverride"></a>

```java
public void addOverride(java.lang.String path, java.lang.Object value)
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.addOverride.parameter.path"></a>

- *Type:* java.lang.String

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.addOverride.parameter.value"></a>

- *Type:* java.lang.Object

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.overrideLogicalId"></a>

```java
public void overrideLogicalId(java.lang.String newLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* java.lang.String

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.resetOverrideLogicalId"></a>

```java
public void resetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.toHclTerraform"></a>

```java
public java.lang.Object toHclTerraform()
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.toMetadata"></a>

```java
public java.lang.Object toMetadata()
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.toTerraform"></a>

```java
public java.lang.Object toTerraform()
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.addDependsOn"></a>

```java
public void addDependsOn(ITerraformDependable dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.addDependsOn.parameter.dependency"></a>

- *Type:* io.cdktn.cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.addMoveTarget"></a>

```java
public void addMoveTarget(java.lang.String moveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.addMoveTarget.parameter.moveTarget"></a>

- *Type:* java.lang.String

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.hasResourceMove"></a>

```java
public TerraformResourceMoveByTarget|TerraformResourceMoveById hasResourceMove()
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.importFrom"></a>

```java
public void importFrom(java.lang.String id)
public void importFrom(java.lang.String id, TerraformProvider provider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.importFrom.parameter.id"></a>

- *Type:* java.lang.String

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.importFrom.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.instanceFqn"></a>

```java
public java.lang.String instanceFqn(java.lang.String|java.lang.Number key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.instanceFqn.parameter.key"></a>

- *Type:* java.lang.String|java.lang.Number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.moveFromId"></a>

```java
public void moveFromId(java.lang.String id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.moveFromId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.moveTo"></a>

```java
public void moveTo(java.lang.String moveTarget)
public void moveTo(java.lang.String moveTarget, java.lang.String|java.lang.Number index)
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.moveTo.parameter.moveTarget"></a>

- *Type:* java.lang.String

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.moveTo.parameter.index"></a>

- *Type:* java.lang.String|java.lang.Number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.moveToId"></a>

```java
public void moveToId(java.lang.String id)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.moveToId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putClaimMatchers` <a name="putClaimMatchers" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.putClaimMatchers"></a>

```java
public void putClaimMatchers(GithubOidcIntakeMappingClaimMatchers value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.putClaimMatchers.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchers">GithubOidcIntakeMappingClaimMatchers</a>

---

##### `resetClaimMatchers` <a name="resetClaimMatchers" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.resetClaimMatchers"></a>

```java
public void resetClaimMatchers()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a GithubOidcIntakeMapping resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.isConstruct"></a>

```java
import io.cdktn.providers.datadog.github_oidc_intake_mapping.GithubOidcIntakeMapping;

GithubOidcIntakeMapping.isConstruct(java.lang.Object x)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.isConstruct.parameter.x"></a>

- *Type:* java.lang.Object

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.isTerraformElement"></a>

```java
import io.cdktn.providers.datadog.github_oidc_intake_mapping.GithubOidcIntakeMapping;

GithubOidcIntakeMapping.isTerraformElement(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.isTerraformElement.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.isTerraformResource"></a>

```java
import io.cdktn.providers.datadog.github_oidc_intake_mapping.GithubOidcIntakeMapping;

GithubOidcIntakeMapping.isTerraformResource(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.isTerraformResource.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.generateConfigForImport"></a>

```java
import io.cdktn.providers.datadog.github_oidc_intake_mapping.GithubOidcIntakeMapping;

GithubOidcIntakeMapping.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId),GithubOidcIntakeMapping.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId, TerraformProvider provider)
```

Generates CDKTN code for importing a GithubOidcIntakeMapping resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.generateConfigForImport.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.generateConfigForImport.parameter.importToId"></a>

- *Type:* java.lang.String

The construct id used in the generated config for the GithubOidcIntakeMapping to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.generateConfigForImport.parameter.importFromId"></a>

- *Type:* java.lang.String

The id of the existing GithubOidcIntakeMapping that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/github_oidc_intake_mapping#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.generateConfigForImport.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

? Optional instance of the provider where the GithubOidcIntakeMapping to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.property.cdktfStack">cdktfStack</a></code> | <code>io.cdktn.cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.property.terraformResourceType">terraformResourceType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>io.cdktn.cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.property.dependsOn">dependsOn</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.property.claimMatchers">claimMatchers</a></code> | <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference">GithubOidcIntakeMappingClaimMatchersOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.property.id">id</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.property.claimMatchersInput">claimMatchersInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchers">GithubOidcIntakeMappingClaimMatchers</a></code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.property.cdktfStack"></a>

```java
public TerraformStack getCdktfStack();
```

- *Type:* io.cdktn.cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.property.friendlyUniqueId"></a>

```java
public java.lang.String getFriendlyUniqueId();
```

- *Type:* java.lang.String

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.property.terraformMetaArguments"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getTerraformMetaArguments();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.property.terraformResourceType"></a>

```java
public java.lang.String getTerraformResourceType();
```

- *Type:* java.lang.String

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.property.terraformGeneratorMetadata"></a>

```java
public TerraformProviderGeneratorMetadata getTerraformGeneratorMetadata();
```

- *Type:* io.cdktn.cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.property.dependsOn"></a>

```java
public java.util.List<java.lang.String> getDependsOn();
```

- *Type:* java.util.List<java.lang.String>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `claimMatchers`<sup>Required</sup> <a name="claimMatchers" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.property.claimMatchers"></a>

```java
public GithubOidcIntakeMappingClaimMatchersOutputReference getClaimMatchers();
```

- *Type:* <a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference">GithubOidcIntakeMappingClaimMatchersOutputReference</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

---

##### `claimMatchersInput`<sup>Optional</sup> <a name="claimMatchersInput" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.property.claimMatchersInput"></a>

```java
public IResolvable|GithubOidcIntakeMappingClaimMatchers getClaimMatchersInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchers">GithubOidcIntakeMappingClaimMatchers</a>

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.property.tfResourceType">tfResourceType</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMapping.property.tfResourceType"></a>

```java
public java.lang.String getTfResourceType();
```

- *Type:* java.lang.String

---

## Structs <a name="Structs" id="Structs"></a>

### GithubOidcIntakeMappingClaimMatchers <a name="GithubOidcIntakeMappingClaimMatchers" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchers"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchers.Initializer"></a>

```java
import io.cdktn.providers.datadog.github_oidc_intake_mapping.GithubOidcIntakeMappingClaimMatchers;

GithubOidcIntakeMappingClaimMatchers.builder()
    .sub(java.lang.String)
//  .actor(java.lang.String)
//  .actorId(java.lang.String)
//  .enterprise(java.lang.String)
//  .enterpriseId(java.lang.String)
//  .environment(java.lang.String)
//  .eventName(java.lang.String)
//  .jobWorkflowRef(java.lang.String)
//  .ref(java.lang.String)
//  .refType(java.lang.String)
//  .repository(java.lang.String)
//  .repositoryId(java.lang.String)
//  .repositoryOwner(java.lang.String)
//  .repositoryOwnerId(java.lang.String)
//  .repositoryVisibility(java.lang.String)
//  .runnerEnvironment(java.lang.String)
//  .workflow(java.lang.String)
//  .workflowRef(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchers.property.sub">sub</a></code> | <code>java.lang.String</code> | Regular expression matched against the required `sub` claim of the GitHub Actions OIDC token. |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchers.property.actor">actor</a></code> | <code>java.lang.String</code> | Regular expression matched against the `actor` claim of the GitHub Actions OIDC token. |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchers.property.actorId">actorId</a></code> | <code>java.lang.String</code> | Regular expression matched against the `actor_id` claim of the GitHub Actions OIDC token. |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchers.property.enterprise">enterprise</a></code> | <code>java.lang.String</code> | Regular expression matched against the `enterprise` claim of the GitHub Actions OIDC token. |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchers.property.enterpriseId">enterpriseId</a></code> | <code>java.lang.String</code> | Regular expression matched against the `enterprise_id` claim of the GitHub Actions OIDC token. |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchers.property.environment">environment</a></code> | <code>java.lang.String</code> | Regular expression matched against the `environment` claim of the GitHub Actions OIDC token. |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchers.property.eventName">eventName</a></code> | <code>java.lang.String</code> | Regular expression matched against the `event_name` claim of the GitHub Actions OIDC token. |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchers.property.jobWorkflowRef">jobWorkflowRef</a></code> | <code>java.lang.String</code> | Regular expression matched against the `job_workflow_ref` claim of the GitHub Actions OIDC token. |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchers.property.ref">ref</a></code> | <code>java.lang.String</code> | Regular expression matched against the `ref` claim of the GitHub Actions OIDC token. |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchers.property.refType">refType</a></code> | <code>java.lang.String</code> | Regular expression matched against the `ref_type` claim of the GitHub Actions OIDC token. |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchers.property.repository">repository</a></code> | <code>java.lang.String</code> | Regular expression matched against the `repository` claim of the GitHub Actions OIDC token. |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchers.property.repositoryId">repositoryId</a></code> | <code>java.lang.String</code> | Regular expression matched against the `repository_id` claim of the GitHub Actions OIDC token. |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchers.property.repositoryOwner">repositoryOwner</a></code> | <code>java.lang.String</code> | Regular expression matched against the `repository_owner` claim of the GitHub Actions OIDC token. |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchers.property.repositoryOwnerId">repositoryOwnerId</a></code> | <code>java.lang.String</code> | Regular expression matched against the `repository_owner_id` claim of the GitHub Actions OIDC token. |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchers.property.repositoryVisibility">repositoryVisibility</a></code> | <code>java.lang.String</code> | Regular expression matched against the `repository_visibility` claim of the GitHub Actions OIDC token. |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchers.property.runnerEnvironment">runnerEnvironment</a></code> | <code>java.lang.String</code> | Regular expression matched against the `runner_environment` claim of the GitHub Actions OIDC token. |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchers.property.workflow">workflow</a></code> | <code>java.lang.String</code> | Regular expression matched against the `workflow` claim of the GitHub Actions OIDC token. |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchers.property.workflowRef">workflowRef</a></code> | <code>java.lang.String</code> | Regular expression matched against the `workflow_ref` claim of the GitHub Actions OIDC token. |

---

##### `sub`<sup>Required</sup> <a name="sub" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchers.property.sub"></a>

```java
public java.lang.String getSub();
```

- *Type:* java.lang.String

Regular expression matched against the required `sub` claim of the GitHub Actions OIDC token.

It must start with the literal `repo:<OWNER>/` prefix; the owner cannot be a regex. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/github_oidc_intake_mapping#sub | GithubOidcIntakeMapping#sub}

---

##### `actor`<sup>Optional</sup> <a name="actor" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchers.property.actor"></a>

```java
public java.lang.String getActor();
```

- *Type:* java.lang.String

Regular expression matched against the `actor` claim of the GitHub Actions OIDC token.

String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/github_oidc_intake_mapping#actor | GithubOidcIntakeMapping#actor}

---

##### `actorId`<sup>Optional</sup> <a name="actorId" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchers.property.actorId"></a>

```java
public java.lang.String getActorId();
```

- *Type:* java.lang.String

Regular expression matched against the `actor_id` claim of the GitHub Actions OIDC token.

String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/github_oidc_intake_mapping#actor_id | GithubOidcIntakeMapping#actor_id}

---

##### `enterprise`<sup>Optional</sup> <a name="enterprise" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchers.property.enterprise"></a>

```java
public java.lang.String getEnterprise();
```

- *Type:* java.lang.String

Regular expression matched against the `enterprise` claim of the GitHub Actions OIDC token.

String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/github_oidc_intake_mapping#enterprise | GithubOidcIntakeMapping#enterprise}

---

##### `enterpriseId`<sup>Optional</sup> <a name="enterpriseId" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchers.property.enterpriseId"></a>

```java
public java.lang.String getEnterpriseId();
```

- *Type:* java.lang.String

Regular expression matched against the `enterprise_id` claim of the GitHub Actions OIDC token.

String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/github_oidc_intake_mapping#enterprise_id | GithubOidcIntakeMapping#enterprise_id}

---

##### `environment`<sup>Optional</sup> <a name="environment" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchers.property.environment"></a>

```java
public java.lang.String getEnvironment();
```

- *Type:* java.lang.String

Regular expression matched against the `environment` claim of the GitHub Actions OIDC token.

String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/github_oidc_intake_mapping#environment | GithubOidcIntakeMapping#environment}

---

##### `eventName`<sup>Optional</sup> <a name="eventName" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchers.property.eventName"></a>

```java
public java.lang.String getEventName();
```

- *Type:* java.lang.String

Regular expression matched against the `event_name` claim of the GitHub Actions OIDC token.

String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/github_oidc_intake_mapping#event_name | GithubOidcIntakeMapping#event_name}

---

##### `jobWorkflowRef`<sup>Optional</sup> <a name="jobWorkflowRef" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchers.property.jobWorkflowRef"></a>

```java
public java.lang.String getJobWorkflowRef();
```

- *Type:* java.lang.String

Regular expression matched against the `job_workflow_ref` claim of the GitHub Actions OIDC token.

String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/github_oidc_intake_mapping#job_workflow_ref | GithubOidcIntakeMapping#job_workflow_ref}

---

##### `ref`<sup>Optional</sup> <a name="ref" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchers.property.ref"></a>

```java
public java.lang.String getRef();
```

- *Type:* java.lang.String

Regular expression matched against the `ref` claim of the GitHub Actions OIDC token.

String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/github_oidc_intake_mapping#ref | GithubOidcIntakeMapping#ref}

---

##### `refType`<sup>Optional</sup> <a name="refType" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchers.property.refType"></a>

```java
public java.lang.String getRefType();
```

- *Type:* java.lang.String

Regular expression matched against the `ref_type` claim of the GitHub Actions OIDC token.

String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/github_oidc_intake_mapping#ref_type | GithubOidcIntakeMapping#ref_type}

---

##### `repository`<sup>Optional</sup> <a name="repository" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchers.property.repository"></a>

```java
public java.lang.String getRepository();
```

- *Type:* java.lang.String

Regular expression matched against the `repository` claim of the GitHub Actions OIDC token.

String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/github_oidc_intake_mapping#repository | GithubOidcIntakeMapping#repository}

---

##### `repositoryId`<sup>Optional</sup> <a name="repositoryId" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchers.property.repositoryId"></a>

```java
public java.lang.String getRepositoryId();
```

- *Type:* java.lang.String

Regular expression matched against the `repository_id` claim of the GitHub Actions OIDC token.

String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/github_oidc_intake_mapping#repository_id | GithubOidcIntakeMapping#repository_id}

---

##### `repositoryOwner`<sup>Optional</sup> <a name="repositoryOwner" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchers.property.repositoryOwner"></a>

```java
public java.lang.String getRepositoryOwner();
```

- *Type:* java.lang.String

Regular expression matched against the `repository_owner` claim of the GitHub Actions OIDC token.

String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/github_oidc_intake_mapping#repository_owner | GithubOidcIntakeMapping#repository_owner}

---

##### `repositoryOwnerId`<sup>Optional</sup> <a name="repositoryOwnerId" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchers.property.repositoryOwnerId"></a>

```java
public java.lang.String getRepositoryOwnerId();
```

- *Type:* java.lang.String

Regular expression matched against the `repository_owner_id` claim of the GitHub Actions OIDC token.

String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/github_oidc_intake_mapping#repository_owner_id | GithubOidcIntakeMapping#repository_owner_id}

---

##### `repositoryVisibility`<sup>Optional</sup> <a name="repositoryVisibility" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchers.property.repositoryVisibility"></a>

```java
public java.lang.String getRepositoryVisibility();
```

- *Type:* java.lang.String

Regular expression matched against the `repository_visibility` claim of the GitHub Actions OIDC token.

String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/github_oidc_intake_mapping#repository_visibility | GithubOidcIntakeMapping#repository_visibility}

---

##### `runnerEnvironment`<sup>Optional</sup> <a name="runnerEnvironment" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchers.property.runnerEnvironment"></a>

```java
public java.lang.String getRunnerEnvironment();
```

- *Type:* java.lang.String

Regular expression matched against the `runner_environment` claim of the GitHub Actions OIDC token.

String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/github_oidc_intake_mapping#runner_environment | GithubOidcIntakeMapping#runner_environment}

---

##### `workflow`<sup>Optional</sup> <a name="workflow" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchers.property.workflow"></a>

```java
public java.lang.String getWorkflow();
```

- *Type:* java.lang.String

Regular expression matched against the `workflow` claim of the GitHub Actions OIDC token.

String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/github_oidc_intake_mapping#workflow | GithubOidcIntakeMapping#workflow}

---

##### `workflowRef`<sup>Optional</sup> <a name="workflowRef" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchers.property.workflowRef"></a>

```java
public java.lang.String getWorkflowRef();
```

- *Type:* java.lang.String

Regular expression matched against the `workflow_ref` claim of the GitHub Actions OIDC token.

String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/github_oidc_intake_mapping#workflow_ref | GithubOidcIntakeMapping#workflow_ref}

---

### GithubOidcIntakeMappingConfig <a name="GithubOidcIntakeMappingConfig" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingConfig.Initializer"></a>

```java
import io.cdktn.providers.datadog.github_oidc_intake_mapping.GithubOidcIntakeMappingConfig;

GithubOidcIntakeMappingConfig.builder()
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
//  .claimMatchers(GithubOidcIntakeMappingClaimMatchers)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingConfig.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingConfig.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingConfig.property.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingConfig.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingConfig.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingConfig.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingConfig.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingConfig.property.claimMatchers">claimMatchers</a></code> | <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchers">GithubOidcIntakeMappingClaimMatchers</a></code> | claim_matchers block. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingConfig.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingConfig.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingConfig.property.dependsOn"></a>

```java
public java.util.List<ITerraformDependable> getDependsOn();
```

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingConfig.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingConfig.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingConfig.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingConfig.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `claimMatchers`<sup>Optional</sup> <a name="claimMatchers" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingConfig.property.claimMatchers"></a>

```java
public GithubOidcIntakeMappingClaimMatchers getClaimMatchers();
```

- *Type:* <a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchers">GithubOidcIntakeMappingClaimMatchers</a>

claim_matchers block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/github_oidc_intake_mapping#claim_matchers | GithubOidcIntakeMapping#claim_matchers}

---

## Classes <a name="Classes" id="Classes"></a>

### GithubOidcIntakeMappingClaimMatchersOutputReference <a name="GithubOidcIntakeMappingClaimMatchersOutputReference" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.github_oidc_intake_mapping.GithubOidcIntakeMappingClaimMatchersOutputReference;

new GithubOidcIntakeMappingClaimMatchersOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.resetActor">resetActor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.resetActorId">resetActorId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.resetEnterprise">resetEnterprise</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.resetEnterpriseId">resetEnterpriseId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.resetEnvironment">resetEnvironment</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.resetEventName">resetEventName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.resetJobWorkflowRef">resetJobWorkflowRef</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.resetRef">resetRef</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.resetRefType">resetRefType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.resetRepository">resetRepository</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.resetRepositoryId">resetRepositoryId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.resetRepositoryOwner">resetRepositoryOwner</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.resetRepositoryOwnerId">resetRepositoryOwnerId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.resetRepositoryVisibility">resetRepositoryVisibility</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.resetRunnerEnvironment">resetRunnerEnvironment</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.resetWorkflow">resetWorkflow</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.resetWorkflowRef">resetWorkflowRef</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetActor` <a name="resetActor" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.resetActor"></a>

```java
public void resetActor()
```

##### `resetActorId` <a name="resetActorId" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.resetActorId"></a>

```java
public void resetActorId()
```

##### `resetEnterprise` <a name="resetEnterprise" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.resetEnterprise"></a>

```java
public void resetEnterprise()
```

##### `resetEnterpriseId` <a name="resetEnterpriseId" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.resetEnterpriseId"></a>

```java
public void resetEnterpriseId()
```

##### `resetEnvironment` <a name="resetEnvironment" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.resetEnvironment"></a>

```java
public void resetEnvironment()
```

##### `resetEventName` <a name="resetEventName" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.resetEventName"></a>

```java
public void resetEventName()
```

##### `resetJobWorkflowRef` <a name="resetJobWorkflowRef" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.resetJobWorkflowRef"></a>

```java
public void resetJobWorkflowRef()
```

##### `resetRef` <a name="resetRef" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.resetRef"></a>

```java
public void resetRef()
```

##### `resetRefType` <a name="resetRefType" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.resetRefType"></a>

```java
public void resetRefType()
```

##### `resetRepository` <a name="resetRepository" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.resetRepository"></a>

```java
public void resetRepository()
```

##### `resetRepositoryId` <a name="resetRepositoryId" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.resetRepositoryId"></a>

```java
public void resetRepositoryId()
```

##### `resetRepositoryOwner` <a name="resetRepositoryOwner" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.resetRepositoryOwner"></a>

```java
public void resetRepositoryOwner()
```

##### `resetRepositoryOwnerId` <a name="resetRepositoryOwnerId" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.resetRepositoryOwnerId"></a>

```java
public void resetRepositoryOwnerId()
```

##### `resetRepositoryVisibility` <a name="resetRepositoryVisibility" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.resetRepositoryVisibility"></a>

```java
public void resetRepositoryVisibility()
```

##### `resetRunnerEnvironment` <a name="resetRunnerEnvironment" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.resetRunnerEnvironment"></a>

```java
public void resetRunnerEnvironment()
```

##### `resetWorkflow` <a name="resetWorkflow" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.resetWorkflow"></a>

```java
public void resetWorkflow()
```

##### `resetWorkflowRef` <a name="resetWorkflowRef" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.resetWorkflowRef"></a>

```java
public void resetWorkflowRef()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.actorIdInput">actorIdInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.actorInput">actorInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.enterpriseIdInput">enterpriseIdInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.enterpriseInput">enterpriseInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.environmentInput">environmentInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.eventNameInput">eventNameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.jobWorkflowRefInput">jobWorkflowRefInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.refInput">refInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.refTypeInput">refTypeInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.repositoryIdInput">repositoryIdInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.repositoryInput">repositoryInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.repositoryOwnerIdInput">repositoryOwnerIdInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.repositoryOwnerInput">repositoryOwnerInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.repositoryVisibilityInput">repositoryVisibilityInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.runnerEnvironmentInput">runnerEnvironmentInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.subInput">subInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.workflowInput">workflowInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.workflowRefInput">workflowRefInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.actor">actor</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.actorId">actorId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.enterprise">enterprise</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.enterpriseId">enterpriseId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.environment">environment</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.eventName">eventName</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.jobWorkflowRef">jobWorkflowRef</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.ref">ref</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.refType">refType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.repository">repository</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.repositoryId">repositoryId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.repositoryOwner">repositoryOwner</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.repositoryOwnerId">repositoryOwnerId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.repositoryVisibility">repositoryVisibility</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.runnerEnvironment">runnerEnvironment</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.sub">sub</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.workflow">workflow</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.workflowRef">workflowRef</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchers">GithubOidcIntakeMappingClaimMatchers</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `actorIdInput`<sup>Optional</sup> <a name="actorIdInput" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.actorIdInput"></a>

```java
public java.lang.String getActorIdInput();
```

- *Type:* java.lang.String

---

##### `actorInput`<sup>Optional</sup> <a name="actorInput" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.actorInput"></a>

```java
public java.lang.String getActorInput();
```

- *Type:* java.lang.String

---

##### `enterpriseIdInput`<sup>Optional</sup> <a name="enterpriseIdInput" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.enterpriseIdInput"></a>

```java
public java.lang.String getEnterpriseIdInput();
```

- *Type:* java.lang.String

---

##### `enterpriseInput`<sup>Optional</sup> <a name="enterpriseInput" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.enterpriseInput"></a>

```java
public java.lang.String getEnterpriseInput();
```

- *Type:* java.lang.String

---

##### `environmentInput`<sup>Optional</sup> <a name="environmentInput" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.environmentInput"></a>

```java
public java.lang.String getEnvironmentInput();
```

- *Type:* java.lang.String

---

##### `eventNameInput`<sup>Optional</sup> <a name="eventNameInput" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.eventNameInput"></a>

```java
public java.lang.String getEventNameInput();
```

- *Type:* java.lang.String

---

##### `jobWorkflowRefInput`<sup>Optional</sup> <a name="jobWorkflowRefInput" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.jobWorkflowRefInput"></a>

```java
public java.lang.String getJobWorkflowRefInput();
```

- *Type:* java.lang.String

---

##### `refInput`<sup>Optional</sup> <a name="refInput" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.refInput"></a>

```java
public java.lang.String getRefInput();
```

- *Type:* java.lang.String

---

##### `refTypeInput`<sup>Optional</sup> <a name="refTypeInput" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.refTypeInput"></a>

```java
public java.lang.String getRefTypeInput();
```

- *Type:* java.lang.String

---

##### `repositoryIdInput`<sup>Optional</sup> <a name="repositoryIdInput" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.repositoryIdInput"></a>

```java
public java.lang.String getRepositoryIdInput();
```

- *Type:* java.lang.String

---

##### `repositoryInput`<sup>Optional</sup> <a name="repositoryInput" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.repositoryInput"></a>

```java
public java.lang.String getRepositoryInput();
```

- *Type:* java.lang.String

---

##### `repositoryOwnerIdInput`<sup>Optional</sup> <a name="repositoryOwnerIdInput" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.repositoryOwnerIdInput"></a>

```java
public java.lang.String getRepositoryOwnerIdInput();
```

- *Type:* java.lang.String

---

##### `repositoryOwnerInput`<sup>Optional</sup> <a name="repositoryOwnerInput" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.repositoryOwnerInput"></a>

```java
public java.lang.String getRepositoryOwnerInput();
```

- *Type:* java.lang.String

---

##### `repositoryVisibilityInput`<sup>Optional</sup> <a name="repositoryVisibilityInput" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.repositoryVisibilityInput"></a>

```java
public java.lang.String getRepositoryVisibilityInput();
```

- *Type:* java.lang.String

---

##### `runnerEnvironmentInput`<sup>Optional</sup> <a name="runnerEnvironmentInput" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.runnerEnvironmentInput"></a>

```java
public java.lang.String getRunnerEnvironmentInput();
```

- *Type:* java.lang.String

---

##### `subInput`<sup>Optional</sup> <a name="subInput" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.subInput"></a>

```java
public java.lang.String getSubInput();
```

- *Type:* java.lang.String

---

##### `workflowInput`<sup>Optional</sup> <a name="workflowInput" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.workflowInput"></a>

```java
public java.lang.String getWorkflowInput();
```

- *Type:* java.lang.String

---

##### `workflowRefInput`<sup>Optional</sup> <a name="workflowRefInput" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.workflowRefInput"></a>

```java
public java.lang.String getWorkflowRefInput();
```

- *Type:* java.lang.String

---

##### `actor`<sup>Required</sup> <a name="actor" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.actor"></a>

```java
public java.lang.String getActor();
```

- *Type:* java.lang.String

---

##### `actorId`<sup>Required</sup> <a name="actorId" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.actorId"></a>

```java
public java.lang.String getActorId();
```

- *Type:* java.lang.String

---

##### `enterprise`<sup>Required</sup> <a name="enterprise" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.enterprise"></a>

```java
public java.lang.String getEnterprise();
```

- *Type:* java.lang.String

---

##### `enterpriseId`<sup>Required</sup> <a name="enterpriseId" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.enterpriseId"></a>

```java
public java.lang.String getEnterpriseId();
```

- *Type:* java.lang.String

---

##### `environment`<sup>Required</sup> <a name="environment" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.environment"></a>

```java
public java.lang.String getEnvironment();
```

- *Type:* java.lang.String

---

##### `eventName`<sup>Required</sup> <a name="eventName" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.eventName"></a>

```java
public java.lang.String getEventName();
```

- *Type:* java.lang.String

---

##### `jobWorkflowRef`<sup>Required</sup> <a name="jobWorkflowRef" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.jobWorkflowRef"></a>

```java
public java.lang.String getJobWorkflowRef();
```

- *Type:* java.lang.String

---

##### `ref`<sup>Required</sup> <a name="ref" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.ref"></a>

```java
public java.lang.String getRef();
```

- *Type:* java.lang.String

---

##### `refType`<sup>Required</sup> <a name="refType" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.refType"></a>

```java
public java.lang.String getRefType();
```

- *Type:* java.lang.String

---

##### `repository`<sup>Required</sup> <a name="repository" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.repository"></a>

```java
public java.lang.String getRepository();
```

- *Type:* java.lang.String

---

##### `repositoryId`<sup>Required</sup> <a name="repositoryId" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.repositoryId"></a>

```java
public java.lang.String getRepositoryId();
```

- *Type:* java.lang.String

---

##### `repositoryOwner`<sup>Required</sup> <a name="repositoryOwner" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.repositoryOwner"></a>

```java
public java.lang.String getRepositoryOwner();
```

- *Type:* java.lang.String

---

##### `repositoryOwnerId`<sup>Required</sup> <a name="repositoryOwnerId" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.repositoryOwnerId"></a>

```java
public java.lang.String getRepositoryOwnerId();
```

- *Type:* java.lang.String

---

##### `repositoryVisibility`<sup>Required</sup> <a name="repositoryVisibility" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.repositoryVisibility"></a>

```java
public java.lang.String getRepositoryVisibility();
```

- *Type:* java.lang.String

---

##### `runnerEnvironment`<sup>Required</sup> <a name="runnerEnvironment" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.runnerEnvironment"></a>

```java
public java.lang.String getRunnerEnvironment();
```

- *Type:* java.lang.String

---

##### `sub`<sup>Required</sup> <a name="sub" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.sub"></a>

```java
public java.lang.String getSub();
```

- *Type:* java.lang.String

---

##### `workflow`<sup>Required</sup> <a name="workflow" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.workflow"></a>

```java
public java.lang.String getWorkflow();
```

- *Type:* java.lang.String

---

##### `workflowRef`<sup>Required</sup> <a name="workflowRef" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.workflowRef"></a>

```java
public java.lang.String getWorkflowRef();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchersOutputReference.property.internalValue"></a>

```java
public IResolvable|GithubOidcIntakeMappingClaimMatchers getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.githubOidcIntakeMapping.GithubOidcIntakeMappingClaimMatchers">GithubOidcIntakeMappingClaimMatchers</a>

---



