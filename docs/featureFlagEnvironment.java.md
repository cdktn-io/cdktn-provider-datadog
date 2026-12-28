# `featureFlagEnvironment` Submodule <a name="`featureFlagEnvironment` Submodule" id="@cdktn/provider-datadog.featureFlagEnvironment"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### FeatureFlagEnvironment <a name="FeatureFlagEnvironment" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment"></a>

- *Implements:* software.constructs.IConstruct, software.constructs.IDependable, io.cdktn.cdktn.ITerraformResource, io.cdktn.cdktn.ITerraformDependable, io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag_environment | datadog_feature_flag_environment}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.Initializer"></a>

```java
import io.cdktn.providers.datadog.feature_flag_environment.FeatureFlagEnvironment;

FeatureFlagEnvironment.Builder.create(Construct scope, java.lang.String id)
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .name(java.lang.String)
    .queries(java.util.List<java.lang.String>)
//  .isProduction(java.lang.Boolean|IResolvable)
//  .observeFullEvaluationData(java.lang.Boolean|IResolvable)
//  .requireFeatureFlagApproval(java.lang.Boolean|IResolvable)
//  .subjectAuthorizationOidcProviderId(java.lang.String)
//  .subjectAuthorizationState(java.lang.String)
    .build();
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.Initializer.parameter.scope">scope</a></code> | <code>software.constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.Initializer.parameter.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.Initializer.parameter.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.Initializer.parameter.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.Initializer.parameter.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.Initializer.parameter.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.Initializer.parameter.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.Initializer.parameter.name">name</a></code> | <code>java.lang.String</code> | The name of the environment. |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.Initializer.parameter.queries">queries</a></code> | <code>java.util.List<java.lang.String></code> | List of queries to define the environment scope. |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.Initializer.parameter.isProduction">isProduction</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Indicates whether this is a production environment. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.Initializer.parameter.observeFullEvaluationData">observeFullEvaluationData</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Indicates whether feature flag evaluation events include original targeting identifiers and full evaluation context. |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.Initializer.parameter.requireFeatureFlagApproval">requireFeatureFlagApproval</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Indicates whether feature flag changes require approval in this environment. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.Initializer.parameter.subjectAuthorizationOidcProviderId">subjectAuthorizationOidcProviderId</a></code> | <code>java.lang.String</code> | The associated Custom OIDC provider ID, or `null` when no provider is associated. |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.Initializer.parameter.subjectAuthorizationState">subjectAuthorizationState</a></code> | <code>java.lang.String</code> | Whether assignment requests for this environment require subject authorization. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.Initializer.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.Initializer.parameter.id"></a>

- *Type:* java.lang.String

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.Initializer.parameter.connection"></a>

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.Initializer.parameter.count"></a>

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.Initializer.parameter.dependsOn"></a>

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.Initializer.parameter.forEach"></a>

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.Initializer.parameter.lifecycle"></a>

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.Initializer.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.Initializer.parameter.provisioners"></a>

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.Initializer.parameter.name"></a>

- *Type:* java.lang.String

The name of the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag_environment#name | FeatureFlagEnvironment#name}

---

##### `queries`<sup>Required</sup> <a name="queries" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.Initializer.parameter.queries"></a>

- *Type:* java.util.List<java.lang.String>

List of queries to define the environment scope.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag_environment#queries | FeatureFlagEnvironment#queries}

---

##### `isProduction`<sup>Optional</sup> <a name="isProduction" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.Initializer.parameter.isProduction"></a>

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Indicates whether this is a production environment. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag_environment#is_production | FeatureFlagEnvironment#is_production}

---

##### `observeFullEvaluationData`<sup>Optional</sup> <a name="observeFullEvaluationData" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.Initializer.parameter.observeFullEvaluationData"></a>

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Indicates whether feature flag evaluation events include original targeting identifiers and full evaluation context.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag_environment#observe_full_evaluation_data | FeatureFlagEnvironment#observe_full_evaluation_data}

---

##### `requireFeatureFlagApproval`<sup>Optional</sup> <a name="requireFeatureFlagApproval" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.Initializer.parameter.requireFeatureFlagApproval"></a>

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Indicates whether feature flag changes require approval in this environment. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag_environment#require_feature_flag_approval | FeatureFlagEnvironment#require_feature_flag_approval}

---

##### `subjectAuthorizationOidcProviderId`<sup>Optional</sup> <a name="subjectAuthorizationOidcProviderId" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.Initializer.parameter.subjectAuthorizationOidcProviderId"></a>

- *Type:* java.lang.String

The associated Custom OIDC provider ID, or `null` when no provider is associated.

Disabled environments may retain a provider association.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag_environment#subject_authorization_oidc_provider_id | FeatureFlagEnvironment#subject_authorization_oidc_provider_id}

---

##### `subjectAuthorizationState`<sup>Optional</sup> <a name="subjectAuthorizationState" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.Initializer.parameter.subjectAuthorizationState"></a>

- *Type:* java.lang.String

Whether assignment requests for this environment require subject authorization.

Allowed values are `disabled` and `enabled`. Enabling requires a provider ID formatted as a nonzero UUID. If omitted on create, defaults to `disabled`. If omitted on update, the stored state is preserved. `null` is not accepted. This setting applies only to the current Datadog site and is not copied to other sites. Before you enable it, configure an eligible Custom OIDC provider in the same organization and site, and verify that the provider's keys are published. Assignment requests fail when the required verification configuration is unavailable. Valid values are `disabled`, `enabled`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag_environment#subject_authorization_state | FeatureFlagEnvironment#subject_authorization_state}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.resetIsProduction">resetIsProduction</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.resetObserveFullEvaluationData">resetObserveFullEvaluationData</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.resetRequireFeatureFlagApproval">resetRequireFeatureFlagApproval</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.resetSubjectAuthorizationOidcProviderId">resetSubjectAuthorizationOidcProviderId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.resetSubjectAuthorizationState">resetSubjectAuthorizationState</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.with"></a>

```java
public IConstruct with(IMixin... mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.with.parameter.mixins"></a>

- *Type:* software.constructs.IMixin...

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.addOverride"></a>

```java
public void addOverride(java.lang.String path, java.lang.Object value)
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.addOverride.parameter.path"></a>

- *Type:* java.lang.String

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.addOverride.parameter.value"></a>

- *Type:* java.lang.Object

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.overrideLogicalId"></a>

```java
public void overrideLogicalId(java.lang.String newLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* java.lang.String

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.resetOverrideLogicalId"></a>

```java
public void resetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.toHclTerraform"></a>

```java
public java.lang.Object toHclTerraform()
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.toMetadata"></a>

```java
public java.lang.Object toMetadata()
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.toTerraform"></a>

```java
public java.lang.Object toTerraform()
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.addDependsOn"></a>

```java
public void addDependsOn(ITerraformDependable dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.addDependsOn.parameter.dependency"></a>

- *Type:* io.cdktn.cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.addMoveTarget"></a>

```java
public void addMoveTarget(java.lang.String moveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.addMoveTarget.parameter.moveTarget"></a>

- *Type:* java.lang.String

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.hasResourceMove"></a>

```java
public TerraformResourceMoveByTarget|TerraformResourceMoveById hasResourceMove()
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.importFrom"></a>

```java
public void importFrom(java.lang.String id)
public void importFrom(java.lang.String id, TerraformProvider provider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.importFrom.parameter.id"></a>

- *Type:* java.lang.String

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.importFrom.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.instanceFqn"></a>

```java
public java.lang.String instanceFqn(java.lang.String|java.lang.Number key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.instanceFqn.parameter.key"></a>

- *Type:* java.lang.String|java.lang.Number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.moveFromId"></a>

```java
public void moveFromId(java.lang.String id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.moveFromId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.moveTo"></a>

```java
public void moveTo(java.lang.String moveTarget)
public void moveTo(java.lang.String moveTarget, java.lang.String|java.lang.Number index)
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.moveTo.parameter.moveTarget"></a>

- *Type:* java.lang.String

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.moveTo.parameter.index"></a>

- *Type:* java.lang.String|java.lang.Number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.moveToId"></a>

```java
public void moveToId(java.lang.String id)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.moveToId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `resetIsProduction` <a name="resetIsProduction" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.resetIsProduction"></a>

```java
public void resetIsProduction()
```

##### `resetObserveFullEvaluationData` <a name="resetObserveFullEvaluationData" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.resetObserveFullEvaluationData"></a>

```java
public void resetObserveFullEvaluationData()
```

##### `resetRequireFeatureFlagApproval` <a name="resetRequireFeatureFlagApproval" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.resetRequireFeatureFlagApproval"></a>

```java
public void resetRequireFeatureFlagApproval()
```

##### `resetSubjectAuthorizationOidcProviderId` <a name="resetSubjectAuthorizationOidcProviderId" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.resetSubjectAuthorizationOidcProviderId"></a>

```java
public void resetSubjectAuthorizationOidcProviderId()
```

##### `resetSubjectAuthorizationState` <a name="resetSubjectAuthorizationState" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.resetSubjectAuthorizationState"></a>

```java
public void resetSubjectAuthorizationState()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a FeatureFlagEnvironment resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.isConstruct"></a>

```java
import io.cdktn.providers.datadog.feature_flag_environment.FeatureFlagEnvironment;

FeatureFlagEnvironment.isConstruct(java.lang.Object x)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.isConstruct.parameter.x"></a>

- *Type:* java.lang.Object

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.isTerraformElement"></a>

```java
import io.cdktn.providers.datadog.feature_flag_environment.FeatureFlagEnvironment;

FeatureFlagEnvironment.isTerraformElement(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.isTerraformElement.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.isTerraformResource"></a>

```java
import io.cdktn.providers.datadog.feature_flag_environment.FeatureFlagEnvironment;

FeatureFlagEnvironment.isTerraformResource(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.isTerraformResource.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.generateConfigForImport"></a>

```java
import io.cdktn.providers.datadog.feature_flag_environment.FeatureFlagEnvironment;

FeatureFlagEnvironment.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId),FeatureFlagEnvironment.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId, TerraformProvider provider)
```

Generates CDKTN code for importing a FeatureFlagEnvironment resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.generateConfigForImport.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.generateConfigForImport.parameter.importToId"></a>

- *Type:* java.lang.String

The construct id used in the generated config for the FeatureFlagEnvironment to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.generateConfigForImport.parameter.importFromId"></a>

- *Type:* java.lang.String

The id of the existing FeatureFlagEnvironment that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag_environment#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.generateConfigForImport.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

? Optional instance of the provider where the FeatureFlagEnvironment to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.cdktfStack">cdktfStack</a></code> | <code>io.cdktn.cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.terraformResourceType">terraformResourceType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>io.cdktn.cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.dependsOn">dependsOn</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.createdAt">createdAt</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.id">id</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.terraformManaged">terraformManaged</a></code> | <code>io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.updatedAt">updatedAt</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.isProductionInput">isProductionInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.nameInput">nameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.observeFullEvaluationDataInput">observeFullEvaluationDataInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.queriesInput">queriesInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.requireFeatureFlagApprovalInput">requireFeatureFlagApprovalInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.subjectAuthorizationOidcProviderIdInput">subjectAuthorizationOidcProviderIdInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.subjectAuthorizationStateInput">subjectAuthorizationStateInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.isProduction">isProduction</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.name">name</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.observeFullEvaluationData">observeFullEvaluationData</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.queries">queries</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.requireFeatureFlagApproval">requireFeatureFlagApproval</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.subjectAuthorizationOidcProviderId">subjectAuthorizationOidcProviderId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.subjectAuthorizationState">subjectAuthorizationState</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.cdktfStack"></a>

```java
public TerraformStack getCdktfStack();
```

- *Type:* io.cdktn.cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.friendlyUniqueId"></a>

```java
public java.lang.String getFriendlyUniqueId();
```

- *Type:* java.lang.String

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.terraformMetaArguments"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getTerraformMetaArguments();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.terraformResourceType"></a>

```java
public java.lang.String getTerraformResourceType();
```

- *Type:* java.lang.String

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.terraformGeneratorMetadata"></a>

```java
public TerraformProviderGeneratorMetadata getTerraformGeneratorMetadata();
```

- *Type:* io.cdktn.cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.dependsOn"></a>

```java
public java.util.List<java.lang.String> getDependsOn();
```

- *Type:* java.util.List<java.lang.String>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `createdAt`<sup>Required</sup> <a name="createdAt" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.createdAt"></a>

```java
public java.lang.String getCreatedAt();
```

- *Type:* java.lang.String

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

---

##### `terraformManaged`<sup>Required</sup> <a name="terraformManaged" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.terraformManaged"></a>

```java
public IResolvable getTerraformManaged();
```

- *Type:* io.cdktn.cdktn.IResolvable

---

##### `updatedAt`<sup>Required</sup> <a name="updatedAt" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.updatedAt"></a>

```java
public java.lang.String getUpdatedAt();
```

- *Type:* java.lang.String

---

##### `isProductionInput`<sup>Optional</sup> <a name="isProductionInput" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.isProductionInput"></a>

```java
public java.lang.Boolean|IResolvable getIsProductionInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.nameInput"></a>

```java
public java.lang.String getNameInput();
```

- *Type:* java.lang.String

---

##### `observeFullEvaluationDataInput`<sup>Optional</sup> <a name="observeFullEvaluationDataInput" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.observeFullEvaluationDataInput"></a>

```java
public java.lang.Boolean|IResolvable getObserveFullEvaluationDataInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `queriesInput`<sup>Optional</sup> <a name="queriesInput" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.queriesInput"></a>

```java
public java.util.List<java.lang.String> getQueriesInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `requireFeatureFlagApprovalInput`<sup>Optional</sup> <a name="requireFeatureFlagApprovalInput" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.requireFeatureFlagApprovalInput"></a>

```java
public java.lang.Boolean|IResolvable getRequireFeatureFlagApprovalInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `subjectAuthorizationOidcProviderIdInput`<sup>Optional</sup> <a name="subjectAuthorizationOidcProviderIdInput" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.subjectAuthorizationOidcProviderIdInput"></a>

```java
public java.lang.String getSubjectAuthorizationOidcProviderIdInput();
```

- *Type:* java.lang.String

---

##### `subjectAuthorizationStateInput`<sup>Optional</sup> <a name="subjectAuthorizationStateInput" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.subjectAuthorizationStateInput"></a>

```java
public java.lang.String getSubjectAuthorizationStateInput();
```

- *Type:* java.lang.String

---

##### `isProduction`<sup>Required</sup> <a name="isProduction" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.isProduction"></a>

```java
public java.lang.Boolean|IResolvable getIsProduction();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

---

##### `observeFullEvaluationData`<sup>Required</sup> <a name="observeFullEvaluationData" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.observeFullEvaluationData"></a>

```java
public java.lang.Boolean|IResolvable getObserveFullEvaluationData();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `queries`<sup>Required</sup> <a name="queries" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.queries"></a>

```java
public java.util.List<java.lang.String> getQueries();
```

- *Type:* java.util.List<java.lang.String>

---

##### `requireFeatureFlagApproval`<sup>Required</sup> <a name="requireFeatureFlagApproval" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.requireFeatureFlagApproval"></a>

```java
public java.lang.Boolean|IResolvable getRequireFeatureFlagApproval();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `subjectAuthorizationOidcProviderId`<sup>Required</sup> <a name="subjectAuthorizationOidcProviderId" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.subjectAuthorizationOidcProviderId"></a>

```java
public java.lang.String getSubjectAuthorizationOidcProviderId();
```

- *Type:* java.lang.String

---

##### `subjectAuthorizationState`<sup>Required</sup> <a name="subjectAuthorizationState" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.subjectAuthorizationState"></a>

```java
public java.lang.String getSubjectAuthorizationState();
```

- *Type:* java.lang.String

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.tfResourceType">tfResourceType</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.tfResourceType"></a>

```java
public java.lang.String getTfResourceType();
```

- *Type:* java.lang.String

---

## Structs <a name="Structs" id="Structs"></a>

### FeatureFlagEnvironmentConfig <a name="FeatureFlagEnvironmentConfig" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig.Initializer"></a>

```java
import io.cdktn.providers.datadog.feature_flag_environment.FeatureFlagEnvironmentConfig;

FeatureFlagEnvironmentConfig.builder()
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .name(java.lang.String)
    .queries(java.util.List<java.lang.String>)
//  .isProduction(java.lang.Boolean|IResolvable)
//  .observeFullEvaluationData(java.lang.Boolean|IResolvable)
//  .requireFeatureFlagApproval(java.lang.Boolean|IResolvable)
//  .subjectAuthorizationOidcProviderId(java.lang.String)
//  .subjectAuthorizationState(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig.property.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig.property.name">name</a></code> | <code>java.lang.String</code> | The name of the environment. |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig.property.queries">queries</a></code> | <code>java.util.List<java.lang.String></code> | List of queries to define the environment scope. |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig.property.isProduction">isProduction</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Indicates whether this is a production environment. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig.property.observeFullEvaluationData">observeFullEvaluationData</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Indicates whether feature flag evaluation events include original targeting identifiers and full evaluation context. |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig.property.requireFeatureFlagApproval">requireFeatureFlagApproval</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Indicates whether feature flag changes require approval in this environment. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig.property.subjectAuthorizationOidcProviderId">subjectAuthorizationOidcProviderId</a></code> | <code>java.lang.String</code> | The associated Custom OIDC provider ID, or `null` when no provider is associated. |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig.property.subjectAuthorizationState">subjectAuthorizationState</a></code> | <code>java.lang.String</code> | Whether assignment requests for this environment require subject authorization. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig.property.dependsOn"></a>

```java
public java.util.List<ITerraformDependable> getDependsOn();
```

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

The name of the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag_environment#name | FeatureFlagEnvironment#name}

---

##### `queries`<sup>Required</sup> <a name="queries" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig.property.queries"></a>

```java
public java.util.List<java.lang.String> getQueries();
```

- *Type:* java.util.List<java.lang.String>

List of queries to define the environment scope.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag_environment#queries | FeatureFlagEnvironment#queries}

---

##### `isProduction`<sup>Optional</sup> <a name="isProduction" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig.property.isProduction"></a>

```java
public java.lang.Boolean|IResolvable getIsProduction();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Indicates whether this is a production environment. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag_environment#is_production | FeatureFlagEnvironment#is_production}

---

##### `observeFullEvaluationData`<sup>Optional</sup> <a name="observeFullEvaluationData" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig.property.observeFullEvaluationData"></a>

```java
public java.lang.Boolean|IResolvable getObserveFullEvaluationData();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Indicates whether feature flag evaluation events include original targeting identifiers and full evaluation context.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag_environment#observe_full_evaluation_data | FeatureFlagEnvironment#observe_full_evaluation_data}

---

##### `requireFeatureFlagApproval`<sup>Optional</sup> <a name="requireFeatureFlagApproval" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig.property.requireFeatureFlagApproval"></a>

```java
public java.lang.Boolean|IResolvable getRequireFeatureFlagApproval();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Indicates whether feature flag changes require approval in this environment. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag_environment#require_feature_flag_approval | FeatureFlagEnvironment#require_feature_flag_approval}

---

##### `subjectAuthorizationOidcProviderId`<sup>Optional</sup> <a name="subjectAuthorizationOidcProviderId" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig.property.subjectAuthorizationOidcProviderId"></a>

```java
public java.lang.String getSubjectAuthorizationOidcProviderId();
```

- *Type:* java.lang.String

The associated Custom OIDC provider ID, or `null` when no provider is associated.

Disabled environments may retain a provider association.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag_environment#subject_authorization_oidc_provider_id | FeatureFlagEnvironment#subject_authorization_oidc_provider_id}

---

##### `subjectAuthorizationState`<sup>Optional</sup> <a name="subjectAuthorizationState" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig.property.subjectAuthorizationState"></a>

```java
public java.lang.String getSubjectAuthorizationState();
```

- *Type:* java.lang.String

Whether assignment requests for this environment require subject authorization.

Allowed values are `disabled` and `enabled`. Enabling requires a provider ID formatted as a nonzero UUID. If omitted on create, defaults to `disabled`. If omitted on update, the stored state is preserved. `null` is not accepted. This setting applies only to the current Datadog site and is not copied to other sites. Before you enable it, configure an eligible Custom OIDC provider in the same organization and site, and verify that the provider's keys are published. Assignment requests fail when the required verification configuration is unavailable. Valid values are `disabled`, `enabled`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag_environment#subject_authorization_state | FeatureFlagEnvironment#subject_authorization_state}

---



