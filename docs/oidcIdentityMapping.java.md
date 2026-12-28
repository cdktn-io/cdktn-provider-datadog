# `oidcIdentityMapping` Submodule <a name="`oidcIdentityMapping` Submodule" id="@cdktn/provider-datadog.oidcIdentityMapping"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### OidcIdentityMapping <a name="OidcIdentityMapping" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping"></a>

- *Implements:* software.constructs.IConstruct, software.constructs.IDependable, io.cdktn.cdktn.ITerraformResource, io.cdktn.cdktn.ITerraformDependable, io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_identity_mapping | datadog_oidc_identity_mapping}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.Initializer"></a>

```java
import io.cdktn.providers.datadog.oidc_identity_mapping.OidcIdentityMapping;

OidcIdentityMapping.Builder.create(Construct scope, java.lang.String id)
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .accountUuid(java.lang.String)
    .providerId(java.lang.String)
//  .claimMatchers(IResolvable|java.util.List<OidcIdentityMappingClaimMatchers>)
//  .identityPattern(java.lang.String)
    .build();
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.Initializer.parameter.scope">scope</a></code> | <code>software.constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.Initializer.parameter.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.Initializer.parameter.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.Initializer.parameter.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.Initializer.parameter.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.Initializer.parameter.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.Initializer.parameter.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.Initializer.parameter.accountUuid">accountUuid</a></code> | <code>java.lang.String</code> | UUID of the Datadog user or service account to authenticate as. |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.Initializer.parameter.providerId">providerId</a></code> | <code>java.lang.String</code> | UUID of the registered Custom OIDC provider. |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.Initializer.parameter.claimMatchers">claimMatchers</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchers">OidcIdentityMappingClaimMatchers</a>></code> | Every claim condition must match. Supply claim_matchers or identity_pattern, but not both. |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.Initializer.parameter.identityPattern">identityPattern</a></code> | <code>java.lang.String</code> | Legacy glob pattern matched against the provider identity claim. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.Initializer.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.Initializer.parameter.id"></a>

- *Type:* java.lang.String

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.Initializer.parameter.connection"></a>

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.Initializer.parameter.count"></a>

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.Initializer.parameter.dependsOn"></a>

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.Initializer.parameter.forEach"></a>

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.Initializer.parameter.lifecycle"></a>

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.Initializer.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.Initializer.parameter.provisioners"></a>

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `accountUuid`<sup>Required</sup> <a name="accountUuid" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.Initializer.parameter.accountUuid"></a>

- *Type:* java.lang.String

UUID of the Datadog user or service account to authenticate as.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_identity_mapping#account_uuid | OidcIdentityMapping#account_uuid}

---

##### `providerId`<sup>Required</sup> <a name="providerId" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.Initializer.parameter.providerId"></a>

- *Type:* java.lang.String

UUID of the registered Custom OIDC provider.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_identity_mapping#provider_id | OidcIdentityMapping#provider_id}

---

##### `claimMatchers`<sup>Optional</sup> <a name="claimMatchers" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.Initializer.parameter.claimMatchers"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchers">OidcIdentityMappingClaimMatchers</a>>

Every claim condition must match. Supply claim_matchers or identity_pattern, but not both.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_identity_mapping#claim_matchers | OidcIdentityMapping#claim_matchers}

---

##### `identityPattern`<sup>Optional</sup> <a name="identityPattern" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.Initializer.parameter.identityPattern"></a>

- *Type:* java.lang.String

Legacy glob pattern matched against the provider identity claim.

Supply this or claim_matchers, but not both. Prefer claim_matchers with exact mode for a single Kubernetes service account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_identity_mapping#identity_pattern | OidcIdentityMapping#identity_pattern}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.putClaimMatchers">putClaimMatchers</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.resetClaimMatchers">resetClaimMatchers</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.resetIdentityPattern">resetIdentityPattern</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.with"></a>

```java
public IConstruct with(IMixin... mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.with.parameter.mixins"></a>

- *Type:* software.constructs.IMixin...

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.addOverride"></a>

```java
public void addOverride(java.lang.String path, java.lang.Object value)
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.addOverride.parameter.path"></a>

- *Type:* java.lang.String

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.addOverride.parameter.value"></a>

- *Type:* java.lang.Object

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.overrideLogicalId"></a>

```java
public void overrideLogicalId(java.lang.String newLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* java.lang.String

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.resetOverrideLogicalId"></a>

```java
public void resetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.toHclTerraform"></a>

```java
public java.lang.Object toHclTerraform()
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.toMetadata"></a>

```java
public java.lang.Object toMetadata()
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.toTerraform"></a>

```java
public java.lang.Object toTerraform()
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.addDependsOn"></a>

```java
public void addDependsOn(ITerraformDependable dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.addDependsOn.parameter.dependency"></a>

- *Type:* io.cdktn.cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.addMoveTarget"></a>

```java
public void addMoveTarget(java.lang.String moveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.addMoveTarget.parameter.moveTarget"></a>

- *Type:* java.lang.String

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.hasResourceMove"></a>

```java
public TerraformResourceMoveByTarget|TerraformResourceMoveById hasResourceMove()
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.importFrom"></a>

```java
public void importFrom(java.lang.String id)
public void importFrom(java.lang.String id, TerraformProvider provider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.importFrom.parameter.id"></a>

- *Type:* java.lang.String

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.importFrom.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.instanceFqn"></a>

```java
public java.lang.String instanceFqn(java.lang.String|java.lang.Number key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.instanceFqn.parameter.key"></a>

- *Type:* java.lang.String|java.lang.Number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.moveFromId"></a>

```java
public void moveFromId(java.lang.String id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.moveFromId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.moveTo"></a>

```java
public void moveTo(java.lang.String moveTarget)
public void moveTo(java.lang.String moveTarget, java.lang.String|java.lang.Number index)
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.moveTo.parameter.moveTarget"></a>

- *Type:* java.lang.String

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.moveTo.parameter.index"></a>

- *Type:* java.lang.String|java.lang.Number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.moveToId"></a>

```java
public void moveToId(java.lang.String id)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.moveToId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putClaimMatchers` <a name="putClaimMatchers" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.putClaimMatchers"></a>

```java
public void putClaimMatchers(IResolvable|java.util.List<OidcIdentityMappingClaimMatchers> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.putClaimMatchers.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchers">OidcIdentityMappingClaimMatchers</a>>

---

##### `resetClaimMatchers` <a name="resetClaimMatchers" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.resetClaimMatchers"></a>

```java
public void resetClaimMatchers()
```

##### `resetIdentityPattern` <a name="resetIdentityPattern" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.resetIdentityPattern"></a>

```java
public void resetIdentityPattern()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a OidcIdentityMapping resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.isConstruct"></a>

```java
import io.cdktn.providers.datadog.oidc_identity_mapping.OidcIdentityMapping;

OidcIdentityMapping.isConstruct(java.lang.Object x)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.isConstruct.parameter.x"></a>

- *Type:* java.lang.Object

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.isTerraformElement"></a>

```java
import io.cdktn.providers.datadog.oidc_identity_mapping.OidcIdentityMapping;

OidcIdentityMapping.isTerraformElement(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.isTerraformElement.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.isTerraformResource"></a>

```java
import io.cdktn.providers.datadog.oidc_identity_mapping.OidcIdentityMapping;

OidcIdentityMapping.isTerraformResource(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.isTerraformResource.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.generateConfigForImport"></a>

```java
import io.cdktn.providers.datadog.oidc_identity_mapping.OidcIdentityMapping;

OidcIdentityMapping.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId),OidcIdentityMapping.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId, TerraformProvider provider)
```

Generates CDKTN code for importing a OidcIdentityMapping resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.generateConfigForImport.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.generateConfigForImport.parameter.importToId"></a>

- *Type:* java.lang.String

The construct id used in the generated config for the OidcIdentityMapping to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.generateConfigForImport.parameter.importFromId"></a>

- *Type:* java.lang.String

The id of the existing OidcIdentityMapping that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_identity_mapping#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.generateConfigForImport.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

? Optional instance of the provider where the OidcIdentityMapping to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.property.cdktfStack">cdktfStack</a></code> | <code>io.cdktn.cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.property.terraformResourceType">terraformResourceType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>io.cdktn.cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.property.dependsOn">dependsOn</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.property.accountIdentifier">accountIdentifier</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.property.claimMatchers">claimMatchers</a></code> | <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersList">OidcIdentityMappingClaimMatchersList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.property.createdAt">createdAt</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.property.createdBy">createdBy</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.property.id">id</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.property.accountUuidInput">accountUuidInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.property.claimMatchersInput">claimMatchersInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchers">OidcIdentityMappingClaimMatchers</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.property.identityPatternInput">identityPatternInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.property.providerIdInput">providerIdInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.property.accountUuid">accountUuid</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.property.identityPattern">identityPattern</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.property.providerId">providerId</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.property.cdktfStack"></a>

```java
public TerraformStack getCdktfStack();
```

- *Type:* io.cdktn.cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.property.friendlyUniqueId"></a>

```java
public java.lang.String getFriendlyUniqueId();
```

- *Type:* java.lang.String

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.property.terraformMetaArguments"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getTerraformMetaArguments();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.property.terraformResourceType"></a>

```java
public java.lang.String getTerraformResourceType();
```

- *Type:* java.lang.String

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.property.terraformGeneratorMetadata"></a>

```java
public TerraformProviderGeneratorMetadata getTerraformGeneratorMetadata();
```

- *Type:* io.cdktn.cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.property.dependsOn"></a>

```java
public java.util.List<java.lang.String> getDependsOn();
```

- *Type:* java.util.List<java.lang.String>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `accountIdentifier`<sup>Required</sup> <a name="accountIdentifier" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.property.accountIdentifier"></a>

```java
public java.lang.String getAccountIdentifier();
```

- *Type:* java.lang.String

---

##### `claimMatchers`<sup>Required</sup> <a name="claimMatchers" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.property.claimMatchers"></a>

```java
public OidcIdentityMappingClaimMatchersList getClaimMatchers();
```

- *Type:* <a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersList">OidcIdentityMappingClaimMatchersList</a>

---

##### `createdAt`<sup>Required</sup> <a name="createdAt" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.property.createdAt"></a>

```java
public java.lang.String getCreatedAt();
```

- *Type:* java.lang.String

---

##### `createdBy`<sup>Required</sup> <a name="createdBy" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.property.createdBy"></a>

```java
public java.lang.String getCreatedBy();
```

- *Type:* java.lang.String

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

---

##### `accountUuidInput`<sup>Optional</sup> <a name="accountUuidInput" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.property.accountUuidInput"></a>

```java
public java.lang.String getAccountUuidInput();
```

- *Type:* java.lang.String

---

##### `claimMatchersInput`<sup>Optional</sup> <a name="claimMatchersInput" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.property.claimMatchersInput"></a>

```java
public IResolvable|java.util.List<OidcIdentityMappingClaimMatchers> getClaimMatchersInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchers">OidcIdentityMappingClaimMatchers</a>>

---

##### `identityPatternInput`<sup>Optional</sup> <a name="identityPatternInput" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.property.identityPatternInput"></a>

```java
public java.lang.String getIdentityPatternInput();
```

- *Type:* java.lang.String

---

##### `providerIdInput`<sup>Optional</sup> <a name="providerIdInput" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.property.providerIdInput"></a>

```java
public java.lang.String getProviderIdInput();
```

- *Type:* java.lang.String

---

##### `accountUuid`<sup>Required</sup> <a name="accountUuid" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.property.accountUuid"></a>

```java
public java.lang.String getAccountUuid();
```

- *Type:* java.lang.String

---

##### `identityPattern`<sup>Required</sup> <a name="identityPattern" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.property.identityPattern"></a>

```java
public java.lang.String getIdentityPattern();
```

- *Type:* java.lang.String

---

##### `providerId`<sup>Required</sup> <a name="providerId" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.property.providerId"></a>

```java
public java.lang.String getProviderId();
```

- *Type:* java.lang.String

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.property.tfResourceType">tfResourceType</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMapping.property.tfResourceType"></a>

```java
public java.lang.String getTfResourceType();
```

- *Type:* java.lang.String

---

## Structs <a name="Structs" id="Structs"></a>

### OidcIdentityMappingClaimMatchers <a name="OidcIdentityMappingClaimMatchers" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchers"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchers.Initializer"></a>

```java
import io.cdktn.providers.datadog.oidc_identity_mapping.OidcIdentityMappingClaimMatchers;

OidcIdentityMappingClaimMatchers.builder()
    .claim(java.lang.String)
    .values(java.util.List<java.lang.String>)
//  .mode(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchers.property.claim">claim</a></code> | <code>java.lang.String</code> | Name of the token claim. |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchers.property.values">values</a></code> | <code>java.util.List<java.lang.String></code> | Accepted values for this claim. |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchers.property.mode">mode</a></code> | <code>java.lang.String</code> | Case-sensitive matching mode. |

---

##### `claim`<sup>Required</sup> <a name="claim" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchers.property.claim"></a>

```java
public java.lang.String getClaim();
```

- *Type:* java.lang.String

Name of the token claim.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_identity_mapping#claim | OidcIdentityMapping#claim}

---

##### `values`<sup>Required</sup> <a name="values" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchers.property.values"></a>

```java
public java.util.List<java.lang.String> getValues();
```

- *Type:* java.util.List<java.lang.String>

Accepted values for this claim.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_identity_mapping#values | OidcIdentityMapping#values}

---

##### `mode`<sup>Optional</sup> <a name="mode" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchers.property.mode"></a>

```java
public java.lang.String getMode();
```

- *Type:* java.lang.String

Case-sensitive matching mode.

Exact compares strings. Glob matches the entire value: * matches any number of characters, including /, and ? matches one character. Other characters are literal; escaping is not supported. Valid values are `exact`, `glob`. Defaults to `"exact"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_identity_mapping#mode | OidcIdentityMapping#mode}

---

### OidcIdentityMappingConfig <a name="OidcIdentityMappingConfig" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingConfig.Initializer"></a>

```java
import io.cdktn.providers.datadog.oidc_identity_mapping.OidcIdentityMappingConfig;

OidcIdentityMappingConfig.builder()
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .accountUuid(java.lang.String)
    .providerId(java.lang.String)
//  .claimMatchers(IResolvable|java.util.List<OidcIdentityMappingClaimMatchers>)
//  .identityPattern(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingConfig.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingConfig.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingConfig.property.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingConfig.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingConfig.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingConfig.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingConfig.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingConfig.property.accountUuid">accountUuid</a></code> | <code>java.lang.String</code> | UUID of the Datadog user or service account to authenticate as. |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingConfig.property.providerId">providerId</a></code> | <code>java.lang.String</code> | UUID of the registered Custom OIDC provider. |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingConfig.property.claimMatchers">claimMatchers</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchers">OidcIdentityMappingClaimMatchers</a>></code> | Every claim condition must match. Supply claim_matchers or identity_pattern, but not both. |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingConfig.property.identityPattern">identityPattern</a></code> | <code>java.lang.String</code> | Legacy glob pattern matched against the provider identity claim. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingConfig.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingConfig.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingConfig.property.dependsOn"></a>

```java
public java.util.List<ITerraformDependable> getDependsOn();
```

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingConfig.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingConfig.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingConfig.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingConfig.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `accountUuid`<sup>Required</sup> <a name="accountUuid" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingConfig.property.accountUuid"></a>

```java
public java.lang.String getAccountUuid();
```

- *Type:* java.lang.String

UUID of the Datadog user or service account to authenticate as.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_identity_mapping#account_uuid | OidcIdentityMapping#account_uuid}

---

##### `providerId`<sup>Required</sup> <a name="providerId" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingConfig.property.providerId"></a>

```java
public java.lang.String getProviderId();
```

- *Type:* java.lang.String

UUID of the registered Custom OIDC provider.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_identity_mapping#provider_id | OidcIdentityMapping#provider_id}

---

##### `claimMatchers`<sup>Optional</sup> <a name="claimMatchers" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingConfig.property.claimMatchers"></a>

```java
public IResolvable|java.util.List<OidcIdentityMappingClaimMatchers> getClaimMatchers();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchers">OidcIdentityMappingClaimMatchers</a>>

Every claim condition must match. Supply claim_matchers or identity_pattern, but not both.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_identity_mapping#claim_matchers | OidcIdentityMapping#claim_matchers}

---

##### `identityPattern`<sup>Optional</sup> <a name="identityPattern" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingConfig.property.identityPattern"></a>

```java
public java.lang.String getIdentityPattern();
```

- *Type:* java.lang.String

Legacy glob pattern matched against the provider identity claim.

Supply this or claim_matchers, but not both. Prefer claim_matchers with exact mode for a single Kubernetes service account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/oidc_identity_mapping#identity_pattern | OidcIdentityMapping#identity_pattern}

---

## Classes <a name="Classes" id="Classes"></a>

### OidcIdentityMappingClaimMatchersList <a name="OidcIdentityMappingClaimMatchersList" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersList"></a>

- *Implements:* io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersList.Initializer"></a>

```java
import io.cdktn.providers.datadog.oidc_identity_mapping.OidcIdentityMappingClaimMatchersList;

new OidcIdentityMappingClaimMatchersList(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Boolean wrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersList.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersList.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersList.Initializer.parameter.wrapsSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersList.allWithMapKey"></a>

```java
public DynamicListTerraformIterator allWithMapKey(java.lang.String mapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* java.lang.String

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersList.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersList.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersList.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersList.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersList.get"></a>

```java
public OidcIdentityMappingClaimMatchersOutputReference get(java.lang.Number index)
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersList.get.parameter.index"></a>

- *Type:* java.lang.Number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersList.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersList.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersList.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchers">OidcIdentityMappingClaimMatchers</a>></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersList.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersList.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersList.property.internalValue"></a>

```java
public IResolvable|java.util.List<OidcIdentityMappingClaimMatchers> getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchers">OidcIdentityMappingClaimMatchers</a>>

---


### OidcIdentityMappingClaimMatchersOutputReference <a name="OidcIdentityMappingClaimMatchersOutputReference" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.oidc_identity_mapping.OidcIdentityMappingClaimMatchersOutputReference;

new OidcIdentityMappingClaimMatchersOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Number complexObjectIndex, java.lang.Boolean complexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>java.lang.Number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* java.lang.Number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.resetMode">resetMode</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetMode` <a name="resetMode" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.resetMode"></a>

```java
public void resetMode()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.property.claimInput">claimInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.property.modeInput">modeInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.property.valuesInput">valuesInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.property.claim">claim</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.property.mode">mode</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.property.values">values</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchers">OidcIdentityMappingClaimMatchers</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `claimInput`<sup>Optional</sup> <a name="claimInput" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.property.claimInput"></a>

```java
public java.lang.String getClaimInput();
```

- *Type:* java.lang.String

---

##### `modeInput`<sup>Optional</sup> <a name="modeInput" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.property.modeInput"></a>

```java
public java.lang.String getModeInput();
```

- *Type:* java.lang.String

---

##### `valuesInput`<sup>Optional</sup> <a name="valuesInput" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.property.valuesInput"></a>

```java
public java.util.List<java.lang.String> getValuesInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `claim`<sup>Required</sup> <a name="claim" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.property.claim"></a>

```java
public java.lang.String getClaim();
```

- *Type:* java.lang.String

---

##### `mode`<sup>Required</sup> <a name="mode" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.property.mode"></a>

```java
public java.lang.String getMode();
```

- *Type:* java.lang.String

---

##### `values`<sup>Required</sup> <a name="values" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.property.values"></a>

```java
public java.util.List<java.lang.String> getValues();
```

- *Type:* java.util.List<java.lang.String>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchersOutputReference.property.internalValue"></a>

```java
public IResolvable|OidcIdentityMappingClaimMatchers getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.oidcIdentityMapping.OidcIdentityMappingClaimMatchers">OidcIdentityMappingClaimMatchers</a>

---



