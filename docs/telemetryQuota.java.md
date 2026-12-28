# `telemetryQuota` Submodule <a name="`telemetryQuota` Submodule" id="@cdktn/provider-datadog.telemetryQuota"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### TelemetryQuota <a name="TelemetryQuota" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota"></a>

- *Implements:* software.constructs.IConstruct, software.constructs.IDependable, io.cdktn.cdktn.ITerraformResource, io.cdktn.cdktn.ITerraformDependable, io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota | datadog_telemetry_quota}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.Initializer"></a>

```java
import io.cdktn.providers.datadog.telemetry_quota.TelemetryQuota;

TelemetryQuota.Builder.create(Construct scope, java.lang.String id)
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .granularity(java.lang.String)
    .limit(java.lang.Number)
    .name(java.lang.String)
    .origin(java.lang.String)
//  .droppingThreshold(java.lang.Number)
//  .enabled(java.lang.Boolean|IResolvable)
//  .notificationThresholds(IResolvable|java.util.List<TelemetryQuotaNotificationThresholds>)
//  .samplingRate(java.lang.Number)
//  .samplingThreshold(java.lang.Number)
    .build();
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.Initializer.parameter.scope">scope</a></code> | <code>software.constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.Initializer.parameter.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.Initializer.parameter.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.Initializer.parameter.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.Initializer.parameter.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.Initializer.parameter.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.Initializer.parameter.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.Initializer.parameter.granularity">granularity</a></code> | <code>java.lang.String</code> | The length of the quota window. Changing this value replaces the quota. Valid values are `daily`, `monthly`. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.Initializer.parameter.limit">limit</a></code> | <code>java.lang.Number</code> | The maximum number of events allowed in each quota window. Value must be between 1 and 1000000000000. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.Initializer.parameter.name">name</a></code> | <code>java.lang.String</code> | The name of the quota. At most 200 characters. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.Initializer.parameter.origin">origin</a></code> | <code>java.lang.String</code> | The telemetry source the quota applies to. Changing this value replaces the quota. Valid values are `logs`, `spans`, `metrics`. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.Initializer.parameter.droppingThreshold">droppingThreshold</a></code> | <code>java.lang.Number</code> | The percentage of the limit above which all events are dropped. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.Initializer.parameter.enabled">enabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Whether the quota is enforced. Defaults to `true`. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.Initializer.parameter.notificationThresholds">notificationThresholds</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholds">TelemetryQuotaNotificationThresholds</a>></code> | The usage percentages at which notifications are sent, and the targets that receive them. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.Initializer.parameter.samplingRate">samplingRate</a></code> | <code>java.lang.Number</code> | The percentage of events to keep while the quota is sampling. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.Initializer.parameter.samplingThreshold">samplingThreshold</a></code> | <code>java.lang.Number</code> | The percentage of the limit above which events are sampled. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.Initializer.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.Initializer.parameter.id"></a>

- *Type:* java.lang.String

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.Initializer.parameter.connection"></a>

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.Initializer.parameter.count"></a>

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.Initializer.parameter.dependsOn"></a>

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.Initializer.parameter.forEach"></a>

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.Initializer.parameter.lifecycle"></a>

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.Initializer.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.Initializer.parameter.provisioners"></a>

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `granularity`<sup>Required</sup> <a name="granularity" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.Initializer.parameter.granularity"></a>

- *Type:* java.lang.String

The length of the quota window. Changing this value replaces the quota. Valid values are `daily`, `monthly`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota#granularity | TelemetryQuota#granularity}

---

##### `limit`<sup>Required</sup> <a name="limit" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.Initializer.parameter.limit"></a>

- *Type:* java.lang.Number

The maximum number of events allowed in each quota window. Value must be between 1 and 1000000000000.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota#limit | TelemetryQuota#limit}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.Initializer.parameter.name"></a>

- *Type:* java.lang.String

The name of the quota. At most 200 characters.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota#name | TelemetryQuota#name}

---

##### `origin`<sup>Required</sup> <a name="origin" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.Initializer.parameter.origin"></a>

- *Type:* java.lang.String

The telemetry source the quota applies to. Changing this value replaces the quota. Valid values are `logs`, `spans`, `metrics`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota#origin | TelemetryQuota#origin}

---

##### `droppingThreshold`<sup>Optional</sup> <a name="droppingThreshold" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.Initializer.parameter.droppingThreshold"></a>

- *Type:* java.lang.Number

The percentage of the limit above which all events are dropped.

Must be greater than `sampling_threshold` when both are set. Removing it turns dropping off. Value must be between 1 and 150.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota#dropping_threshold | TelemetryQuota#dropping_threshold}

---

##### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.Initializer.parameter.enabled"></a>

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Whether the quota is enforced. Defaults to `true`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota#enabled | TelemetryQuota#enabled}

---

##### `notificationThresholds`<sup>Optional</sup> <a name="notificationThresholds" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.Initializer.parameter.notificationThresholds"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholds">TelemetryQuotaNotificationThresholds</a>>

The usage percentages at which notifications are sent, and the targets that receive them.

Updating this list replaces all of the quota's notification thresholds. At most 10 thresholds, each unique.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota#notification_thresholds | TelemetryQuota#notification_thresholds}

---

##### `samplingRate`<sup>Optional</sup> <a name="samplingRate" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.Initializer.parameter.samplingRate"></a>

- *Type:* java.lang.Number

The percentage of events to keep while the quota is sampling.

Must be set together with `sampling_threshold`. Not supported when `origin` is `metrics`. Removing it turns sampling off. Value must be between 1 and 99.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota#sampling_rate | TelemetryQuota#sampling_rate}

---

##### `samplingThreshold`<sup>Optional</sup> <a name="samplingThreshold" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.Initializer.parameter.samplingThreshold"></a>

- *Type:* java.lang.Number

The percentage of the limit above which events are sampled.

Must be set together with `sampling_rate`. Not supported when `origin` is `metrics`. Removing it turns sampling off. Value must be between 1 and 149.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota#sampling_threshold | TelemetryQuota#sampling_threshold}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.putNotificationThresholds">putNotificationThresholds</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.resetDroppingThreshold">resetDroppingThreshold</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.resetEnabled">resetEnabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.resetNotificationThresholds">resetNotificationThresholds</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.resetSamplingRate">resetSamplingRate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.resetSamplingThreshold">resetSamplingThreshold</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.with"></a>

```java
public IConstruct with(IMixin... mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.with.parameter.mixins"></a>

- *Type:* software.constructs.IMixin...

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.addOverride"></a>

```java
public void addOverride(java.lang.String path, java.lang.Object value)
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.addOverride.parameter.path"></a>

- *Type:* java.lang.String

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.addOverride.parameter.value"></a>

- *Type:* java.lang.Object

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.overrideLogicalId"></a>

```java
public void overrideLogicalId(java.lang.String newLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* java.lang.String

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.resetOverrideLogicalId"></a>

```java
public void resetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.toHclTerraform"></a>

```java
public java.lang.Object toHclTerraform()
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.toMetadata"></a>

```java
public java.lang.Object toMetadata()
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.toTerraform"></a>

```java
public java.lang.Object toTerraform()
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.addDependsOn"></a>

```java
public void addDependsOn(ITerraformDependable dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.addDependsOn.parameter.dependency"></a>

- *Type:* io.cdktn.cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.addMoveTarget"></a>

```java
public void addMoveTarget(java.lang.String moveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.addMoveTarget.parameter.moveTarget"></a>

- *Type:* java.lang.String

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.hasResourceMove"></a>

```java
public TerraformResourceMoveByTarget|TerraformResourceMoveById hasResourceMove()
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.importFrom"></a>

```java
public void importFrom(java.lang.String id)
public void importFrom(java.lang.String id, TerraformProvider provider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.importFrom.parameter.id"></a>

- *Type:* java.lang.String

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.importFrom.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.instanceFqn"></a>

```java
public java.lang.String instanceFqn(java.lang.String|java.lang.Number key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.instanceFqn.parameter.key"></a>

- *Type:* java.lang.String|java.lang.Number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.moveFromId"></a>

```java
public void moveFromId(java.lang.String id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.moveFromId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.moveTo"></a>

```java
public void moveTo(java.lang.String moveTarget)
public void moveTo(java.lang.String moveTarget, java.lang.String|java.lang.Number index)
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.moveTo.parameter.moveTarget"></a>

- *Type:* java.lang.String

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.moveTo.parameter.index"></a>

- *Type:* java.lang.String|java.lang.Number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.moveToId"></a>

```java
public void moveToId(java.lang.String id)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.moveToId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putNotificationThresholds` <a name="putNotificationThresholds" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.putNotificationThresholds"></a>

```java
public void putNotificationThresholds(IResolvable|java.util.List<TelemetryQuotaNotificationThresholds> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.putNotificationThresholds.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholds">TelemetryQuotaNotificationThresholds</a>>

---

##### `resetDroppingThreshold` <a name="resetDroppingThreshold" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.resetDroppingThreshold"></a>

```java
public void resetDroppingThreshold()
```

##### `resetEnabled` <a name="resetEnabled" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.resetEnabled"></a>

```java
public void resetEnabled()
```

##### `resetNotificationThresholds` <a name="resetNotificationThresholds" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.resetNotificationThresholds"></a>

```java
public void resetNotificationThresholds()
```

##### `resetSamplingRate` <a name="resetSamplingRate" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.resetSamplingRate"></a>

```java
public void resetSamplingRate()
```

##### `resetSamplingThreshold` <a name="resetSamplingThreshold" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.resetSamplingThreshold"></a>

```java
public void resetSamplingThreshold()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a TelemetryQuota resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.isConstruct"></a>

```java
import io.cdktn.providers.datadog.telemetry_quota.TelemetryQuota;

TelemetryQuota.isConstruct(java.lang.Object x)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.isConstruct.parameter.x"></a>

- *Type:* java.lang.Object

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.isTerraformElement"></a>

```java
import io.cdktn.providers.datadog.telemetry_quota.TelemetryQuota;

TelemetryQuota.isTerraformElement(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.isTerraformElement.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.isTerraformResource"></a>

```java
import io.cdktn.providers.datadog.telemetry_quota.TelemetryQuota;

TelemetryQuota.isTerraformResource(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.isTerraformResource.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.generateConfigForImport"></a>

```java
import io.cdktn.providers.datadog.telemetry_quota.TelemetryQuota;

TelemetryQuota.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId),TelemetryQuota.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId, TerraformProvider provider)
```

Generates CDKTN code for importing a TelemetryQuota resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.generateConfigForImport.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.generateConfigForImport.parameter.importToId"></a>

- *Type:* java.lang.String

The construct id used in the generated config for the TelemetryQuota to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.generateConfigForImport.parameter.importFromId"></a>

- *Type:* java.lang.String

The id of the existing TelemetryQuota that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.generateConfigForImport.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

? Optional instance of the provider where the TelemetryQuota to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.cdktfStack">cdktfStack</a></code> | <code>io.cdktn.cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.terraformResourceType">terraformResourceType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>io.cdktn.cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.dependsOn">dependsOn</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.createdAt">createdAt</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.createdBy">createdBy</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.id">id</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.notificationThresholds">notificationThresholds</a></code> | <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList">TelemetryQuotaNotificationThresholdsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.status">status</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.updatedAt">updatedAt</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.droppingThresholdInput">droppingThresholdInput</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.enabledInput">enabledInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.granularityInput">granularityInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.limitInput">limitInput</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.nameInput">nameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.notificationThresholdsInput">notificationThresholdsInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholds">TelemetryQuotaNotificationThresholds</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.originInput">originInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.samplingRateInput">samplingRateInput</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.samplingThresholdInput">samplingThresholdInput</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.droppingThreshold">droppingThreshold</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.enabled">enabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.granularity">granularity</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.limit">limit</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.name">name</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.origin">origin</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.samplingRate">samplingRate</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.samplingThreshold">samplingThreshold</a></code> | <code>java.lang.Number</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.cdktfStack"></a>

```java
public TerraformStack getCdktfStack();
```

- *Type:* io.cdktn.cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.friendlyUniqueId"></a>

```java
public java.lang.String getFriendlyUniqueId();
```

- *Type:* java.lang.String

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.terraformMetaArguments"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getTerraformMetaArguments();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.terraformResourceType"></a>

```java
public java.lang.String getTerraformResourceType();
```

- *Type:* java.lang.String

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.terraformGeneratorMetadata"></a>

```java
public TerraformProviderGeneratorMetadata getTerraformGeneratorMetadata();
```

- *Type:* io.cdktn.cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.dependsOn"></a>

```java
public java.util.List<java.lang.String> getDependsOn();
```

- *Type:* java.util.List<java.lang.String>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `createdAt`<sup>Required</sup> <a name="createdAt" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.createdAt"></a>

```java
public java.lang.String getCreatedAt();
```

- *Type:* java.lang.String

---

##### `createdBy`<sup>Required</sup> <a name="createdBy" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.createdBy"></a>

```java
public java.lang.String getCreatedBy();
```

- *Type:* java.lang.String

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

---

##### `notificationThresholds`<sup>Required</sup> <a name="notificationThresholds" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.notificationThresholds"></a>

```java
public TelemetryQuotaNotificationThresholdsList getNotificationThresholds();
```

- *Type:* <a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList">TelemetryQuotaNotificationThresholdsList</a>

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.status"></a>

```java
public java.lang.String getStatus();
```

- *Type:* java.lang.String

---

##### `updatedAt`<sup>Required</sup> <a name="updatedAt" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.updatedAt"></a>

```java
public java.lang.String getUpdatedAt();
```

- *Type:* java.lang.String

---

##### `droppingThresholdInput`<sup>Optional</sup> <a name="droppingThresholdInput" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.droppingThresholdInput"></a>

```java
public java.lang.Number getDroppingThresholdInput();
```

- *Type:* java.lang.Number

---

##### `enabledInput`<sup>Optional</sup> <a name="enabledInput" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.enabledInput"></a>

```java
public java.lang.Boolean|IResolvable getEnabledInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `granularityInput`<sup>Optional</sup> <a name="granularityInput" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.granularityInput"></a>

```java
public java.lang.String getGranularityInput();
```

- *Type:* java.lang.String

---

##### `limitInput`<sup>Optional</sup> <a name="limitInput" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.limitInput"></a>

```java
public java.lang.Number getLimitInput();
```

- *Type:* java.lang.Number

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.nameInput"></a>

```java
public java.lang.String getNameInput();
```

- *Type:* java.lang.String

---

##### `notificationThresholdsInput`<sup>Optional</sup> <a name="notificationThresholdsInput" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.notificationThresholdsInput"></a>

```java
public IResolvable|java.util.List<TelemetryQuotaNotificationThresholds> getNotificationThresholdsInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholds">TelemetryQuotaNotificationThresholds</a>>

---

##### `originInput`<sup>Optional</sup> <a name="originInput" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.originInput"></a>

```java
public java.lang.String getOriginInput();
```

- *Type:* java.lang.String

---

##### `samplingRateInput`<sup>Optional</sup> <a name="samplingRateInput" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.samplingRateInput"></a>

```java
public java.lang.Number getSamplingRateInput();
```

- *Type:* java.lang.Number

---

##### `samplingThresholdInput`<sup>Optional</sup> <a name="samplingThresholdInput" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.samplingThresholdInput"></a>

```java
public java.lang.Number getSamplingThresholdInput();
```

- *Type:* java.lang.Number

---

##### `droppingThreshold`<sup>Required</sup> <a name="droppingThreshold" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.droppingThreshold"></a>

```java
public java.lang.Number getDroppingThreshold();
```

- *Type:* java.lang.Number

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.enabled"></a>

```java
public java.lang.Boolean|IResolvable getEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `granularity`<sup>Required</sup> <a name="granularity" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.granularity"></a>

```java
public java.lang.String getGranularity();
```

- *Type:* java.lang.String

---

##### `limit`<sup>Required</sup> <a name="limit" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.limit"></a>

```java
public java.lang.Number getLimit();
```

- *Type:* java.lang.Number

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

---

##### `origin`<sup>Required</sup> <a name="origin" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.origin"></a>

```java
public java.lang.String getOrigin();
```

- *Type:* java.lang.String

---

##### `samplingRate`<sup>Required</sup> <a name="samplingRate" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.samplingRate"></a>

```java
public java.lang.Number getSamplingRate();
```

- *Type:* java.lang.Number

---

##### `samplingThreshold`<sup>Required</sup> <a name="samplingThreshold" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.samplingThreshold"></a>

```java
public java.lang.Number getSamplingThreshold();
```

- *Type:* java.lang.Number

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.tfResourceType">tfResourceType</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.tfResourceType"></a>

```java
public java.lang.String getTfResourceType();
```

- *Type:* java.lang.String

---

## Structs <a name="Structs" id="Structs"></a>

### TelemetryQuotaConfig <a name="TelemetryQuotaConfig" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.Initializer"></a>

```java
import io.cdktn.providers.datadog.telemetry_quota.TelemetryQuotaConfig;

TelemetryQuotaConfig.builder()
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .granularity(java.lang.String)
    .limit(java.lang.Number)
    .name(java.lang.String)
    .origin(java.lang.String)
//  .droppingThreshold(java.lang.Number)
//  .enabled(java.lang.Boolean|IResolvable)
//  .notificationThresholds(IResolvable|java.util.List<TelemetryQuotaNotificationThresholds>)
//  .samplingRate(java.lang.Number)
//  .samplingThreshold(java.lang.Number)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.granularity">granularity</a></code> | <code>java.lang.String</code> | The length of the quota window. Changing this value replaces the quota. Valid values are `daily`, `monthly`. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.limit">limit</a></code> | <code>java.lang.Number</code> | The maximum number of events allowed in each quota window. Value must be between 1 and 1000000000000. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.name">name</a></code> | <code>java.lang.String</code> | The name of the quota. At most 200 characters. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.origin">origin</a></code> | <code>java.lang.String</code> | The telemetry source the quota applies to. Changing this value replaces the quota. Valid values are `logs`, `spans`, `metrics`. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.droppingThreshold">droppingThreshold</a></code> | <code>java.lang.Number</code> | The percentage of the limit above which all events are dropped. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.enabled">enabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Whether the quota is enforced. Defaults to `true`. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.notificationThresholds">notificationThresholds</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholds">TelemetryQuotaNotificationThresholds</a>></code> | The usage percentages at which notifications are sent, and the targets that receive them. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.samplingRate">samplingRate</a></code> | <code>java.lang.Number</code> | The percentage of events to keep while the quota is sampling. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.samplingThreshold">samplingThreshold</a></code> | <code>java.lang.Number</code> | The percentage of the limit above which events are sampled. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.dependsOn"></a>

```java
public java.util.List<ITerraformDependable> getDependsOn();
```

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `granularity`<sup>Required</sup> <a name="granularity" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.granularity"></a>

```java
public java.lang.String getGranularity();
```

- *Type:* java.lang.String

The length of the quota window. Changing this value replaces the quota. Valid values are `daily`, `monthly`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota#granularity | TelemetryQuota#granularity}

---

##### `limit`<sup>Required</sup> <a name="limit" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.limit"></a>

```java
public java.lang.Number getLimit();
```

- *Type:* java.lang.Number

The maximum number of events allowed in each quota window. Value must be between 1 and 1000000000000.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota#limit | TelemetryQuota#limit}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

The name of the quota. At most 200 characters.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota#name | TelemetryQuota#name}

---

##### `origin`<sup>Required</sup> <a name="origin" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.origin"></a>

```java
public java.lang.String getOrigin();
```

- *Type:* java.lang.String

The telemetry source the quota applies to. Changing this value replaces the quota. Valid values are `logs`, `spans`, `metrics`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota#origin | TelemetryQuota#origin}

---

##### `droppingThreshold`<sup>Optional</sup> <a name="droppingThreshold" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.droppingThreshold"></a>

```java
public java.lang.Number getDroppingThreshold();
```

- *Type:* java.lang.Number

The percentage of the limit above which all events are dropped.

Must be greater than `sampling_threshold` when both are set. Removing it turns dropping off. Value must be between 1 and 150.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota#dropping_threshold | TelemetryQuota#dropping_threshold}

---

##### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.enabled"></a>

```java
public java.lang.Boolean|IResolvable getEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Whether the quota is enforced. Defaults to `true`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota#enabled | TelemetryQuota#enabled}

---

##### `notificationThresholds`<sup>Optional</sup> <a name="notificationThresholds" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.notificationThresholds"></a>

```java
public IResolvable|java.util.List<TelemetryQuotaNotificationThresholds> getNotificationThresholds();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholds">TelemetryQuotaNotificationThresholds</a>>

The usage percentages at which notifications are sent, and the targets that receive them.

Updating this list replaces all of the quota's notification thresholds. At most 10 thresholds, each unique.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota#notification_thresholds | TelemetryQuota#notification_thresholds}

---

##### `samplingRate`<sup>Optional</sup> <a name="samplingRate" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.samplingRate"></a>

```java
public java.lang.Number getSamplingRate();
```

- *Type:* java.lang.Number

The percentage of events to keep while the quota is sampling.

Must be set together with `sampling_threshold`. Not supported when `origin` is `metrics`. Removing it turns sampling off. Value must be between 1 and 99.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota#sampling_rate | TelemetryQuota#sampling_rate}

---

##### `samplingThreshold`<sup>Optional</sup> <a name="samplingThreshold" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.samplingThreshold"></a>

```java
public java.lang.Number getSamplingThreshold();
```

- *Type:* java.lang.Number

The percentage of the limit above which events are sampled.

Must be set together with `sampling_rate`. Not supported when `origin` is `metrics`. Removing it turns sampling off. Value must be between 1 and 149.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota#sampling_threshold | TelemetryQuota#sampling_threshold}

---

### TelemetryQuotaNotificationThresholds <a name="TelemetryQuotaNotificationThresholds" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholds"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholds.Initializer"></a>

```java
import io.cdktn.providers.datadog.telemetry_quota.TelemetryQuotaNotificationThresholds;

TelemetryQuotaNotificationThresholds.builder()
    .targets(java.util.List<java.lang.String>)
    .threshold(java.lang.Number)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholds.property.targets">targets</a></code> | <code>java.util.List<java.lang.String></code> | The notification targets, such as `@user@example.com` or `@slack-channel`. Between 1 and 10 targets, each at most 200 characters. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholds.property.threshold">threshold</a></code> | <code>java.lang.Number</code> | The percentage of the quota limit at which notifications are sent. Value must be between 0 and 150. |

---

##### `targets`<sup>Required</sup> <a name="targets" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholds.property.targets"></a>

```java
public java.util.List<java.lang.String> getTargets();
```

- *Type:* java.util.List<java.lang.String>

The notification targets, such as `@user@example.com` or `@slack-channel`. Between 1 and 10 targets, each at most 200 characters.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota#targets | TelemetryQuota#targets}

---

##### `threshold`<sup>Required</sup> <a name="threshold" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholds.property.threshold"></a>

```java
public java.lang.Number getThreshold();
```

- *Type:* java.lang.Number

The percentage of the quota limit at which notifications are sent. Value must be between 0 and 150.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota#threshold | TelemetryQuota#threshold}

---

## Classes <a name="Classes" id="Classes"></a>

### TelemetryQuotaNotificationThresholdsList <a name="TelemetryQuotaNotificationThresholdsList" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList"></a>

- *Implements:* io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.Initializer"></a>

```java
import io.cdktn.providers.datadog.telemetry_quota.TelemetryQuotaNotificationThresholdsList;

new TelemetryQuotaNotificationThresholdsList(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Boolean wrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.Initializer.parameter.wrapsSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.allWithMapKey"></a>

```java
public DynamicListTerraformIterator allWithMapKey(java.lang.String mapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* java.lang.String

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.get"></a>

```java
public TelemetryQuotaNotificationThresholdsOutputReference get(java.lang.Number index)
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.get.parameter.index"></a>

- *Type:* java.lang.Number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholds">TelemetryQuotaNotificationThresholds</a>></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.property.internalValue"></a>

```java
public IResolvable|java.util.List<TelemetryQuotaNotificationThresholds> getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholds">TelemetryQuotaNotificationThresholds</a>>

---


### TelemetryQuotaNotificationThresholdsOutputReference <a name="TelemetryQuotaNotificationThresholdsOutputReference" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.telemetry_quota.TelemetryQuotaNotificationThresholdsOutputReference;

new TelemetryQuotaNotificationThresholdsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Number complexObjectIndex, java.lang.Boolean complexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>java.lang.Number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* java.lang.Number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.property.targetsInput">targetsInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.property.thresholdInput">thresholdInput</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.property.targets">targets</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.property.threshold">threshold</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholds">TelemetryQuotaNotificationThresholds</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `targetsInput`<sup>Optional</sup> <a name="targetsInput" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.property.targetsInput"></a>

```java
public java.util.List<java.lang.String> getTargetsInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `thresholdInput`<sup>Optional</sup> <a name="thresholdInput" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.property.thresholdInput"></a>

```java
public java.lang.Number getThresholdInput();
```

- *Type:* java.lang.Number

---

##### `targets`<sup>Required</sup> <a name="targets" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.property.targets"></a>

```java
public java.util.List<java.lang.String> getTargets();
```

- *Type:* java.util.List<java.lang.String>

---

##### `threshold`<sup>Required</sup> <a name="threshold" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.property.threshold"></a>

```java
public java.lang.Number getThreshold();
```

- *Type:* java.lang.Number

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.property.internalValue"></a>

```java
public IResolvable|TelemetryQuotaNotificationThresholds getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholds">TelemetryQuotaNotificationThresholds</a>

---



