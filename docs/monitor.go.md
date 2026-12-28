# `monitor` Submodule <a name="`monitor` Submodule" id="@cdktn/provider-datadog.monitor"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### Monitor <a name="Monitor" id="@cdktn/provider-datadog.monitor.Monitor"></a>

- *Implements:* github.com/aws/constructs-go/constructs/v10.IConstruct, github.com/aws/constructs-go/constructs/v10.IDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformResource, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor | datadog_monitor}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.monitor.Monitor.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

monitor.NewMonitor(scope Construct, id *string, config MonitorConfig) Monitor
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.Initializer.parameter.scope">scope</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.Initializer.parameter.id">id</a></code> | <code>*string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorConfig">MonitorConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.monitor.Monitor.Initializer.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.monitor.Monitor.Initializer.parameter.id"></a>

- *Type:* *string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-datadog.monitor.Monitor.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorConfig">MonitorConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.putAssets">PutAssets</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.putMonitorThresholds">PutMonitorThresholds</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.putMonitorThresholdWindows">PutMonitorThresholdWindows</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.putSchedulingOptions">PutSchedulingOptions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.putVariables">PutVariables</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.resetAssets">ResetAssets</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.resetDraftStatus">ResetDraftStatus</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.resetEnableLogsSample">ResetEnableLogsSample</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.resetEnableSamples">ResetEnableSamples</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.resetEscalationMessage">ResetEscalationMessage</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.resetEvaluationDelay">ResetEvaluationDelay</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.resetForceDelete">ResetForceDelete</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.resetGroupbySimpleMonitor">ResetGroupbySimpleMonitor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.resetGroupRetentionDuration">ResetGroupRetentionDuration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.resetId">ResetId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.resetIgnoreTagKeys">ResetIgnoreTagKeys</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.resetIncludeTags">ResetIncludeTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.resetMonitorThresholds">ResetMonitorThresholds</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.resetMonitorThresholdWindows">ResetMonitorThresholdWindows</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.resetNewGroupDelay">ResetNewGroupDelay</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.resetNewHostDelay">ResetNewHostDelay</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.resetNoDataTimeframe">ResetNoDataTimeframe</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.resetNotificationPresetName">ResetNotificationPresetName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.resetNotifyAudit">ResetNotifyAudit</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.resetNotifyBy">ResetNotifyBy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.resetNotifyNoData">ResetNotifyNoData</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.resetOnMissingData">ResetOnMissingData</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.resetPriority">ResetPriority</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.resetRenotifyInterval">ResetRenotifyInterval</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.resetRenotifyOccurrences">ResetRenotifyOccurrences</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.resetRenotifyStatuses">ResetRenotifyStatuses</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.resetRequireFullWindow">ResetRequireFullWindow</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.resetRestrictedRoles">ResetRestrictedRoles</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.resetSchedulingOptions">ResetSchedulingOptions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.resetTags">ResetTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.resetTimeoutH">ResetTimeoutH</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.resetValidate">ResetValidate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.resetVariables">ResetVariables</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.monitor.Monitor.toString"></a>

```go
func ToString() *string
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-datadog.monitor.Monitor.with"></a>

```go
func With(mixins ...IMixin) IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.monitor.Monitor.with.parameter.mixins"></a>

- *Type:* ...github.com/aws/constructs-go/constructs/v10.IMixin

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-datadog.monitor.Monitor.addOverride"></a>

```go
func AddOverride(path *string, value interface{})
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.monitor.Monitor.addOverride.parameter.path"></a>

- *Type:* *string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.monitor.Monitor.addOverride.parameter.value"></a>

- *Type:* interface{}

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-datadog.monitor.Monitor.overrideLogicalId"></a>

```go
func OverrideLogicalId(newLogicalId *string)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.monitor.Monitor.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* *string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-datadog.monitor.Monitor.resetOverrideLogicalId"></a>

```go
func ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-datadog.monitor.Monitor.toHclTerraform"></a>

```go
func ToHclTerraform() interface{}
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-datadog.monitor.Monitor.toMetadata"></a>

```go
func ToMetadata() interface{}
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-datadog.monitor.Monitor.toTerraform"></a>

```go
func ToTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-datadog.monitor.Monitor.addDependsOn"></a>

```go
func AddDependsOn(dependency ITerraformDependable)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.monitor.Monitor.addDependsOn.parameter.dependency"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-datadog.monitor.Monitor.addMoveTarget"></a>

```go
func AddMoveTarget(moveTarget *string)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.monitor.Monitor.addMoveTarget.parameter.moveTarget"></a>

- *Type:* *string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.monitor.Monitor.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.Monitor.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.monitor.Monitor.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.Monitor.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.monitor.Monitor.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.Monitor.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.monitor.Monitor.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.Monitor.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.monitor.Monitor.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.Monitor.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.monitor.Monitor.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.Monitor.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.monitor.Monitor.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.Monitor.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.monitor.Monitor.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.Monitor.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.monitor.Monitor.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.Monitor.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-datadog.monitor.Monitor.hasResourceMove"></a>

```go
func HasResourceMove() interface{}
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-datadog.monitor.Monitor.importFrom"></a>

```go
func ImportFrom(id *string, provider TerraformProvider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.monitor.Monitor.importFrom.parameter.id"></a>

- *Type:* *string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.monitor.Monitor.importFrom.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-datadog.monitor.Monitor.instanceFqn"></a>

```go
func InstanceFqn(key interface{}) *string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.monitor.Monitor.instanceFqn.parameter.key"></a>

- *Type:* interface{}

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.monitor.Monitor.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.Monitor.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-datadog.monitor.Monitor.moveFromId"></a>

```go
func MoveFromId(id *string)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.monitor.Monitor.moveFromId.parameter.id"></a>

- *Type:* *string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-datadog.monitor.Monitor.moveTo"></a>

```go
func MoveTo(moveTarget *string, index interface{})
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.monitor.Monitor.moveTo.parameter.moveTarget"></a>

- *Type:* *string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.monitor.Monitor.moveTo.parameter.index"></a>

- *Type:* interface{}

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-datadog.monitor.Monitor.moveToId"></a>

```go
func MoveToId(id *string)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.monitor.Monitor.moveToId.parameter.id"></a>

- *Type:* *string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `PutAssets` <a name="PutAssets" id="@cdktn/provider-datadog.monitor.Monitor.putAssets"></a>

```go
func PutAssets(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.monitor.Monitor.putAssets.parameter.value"></a>

- *Type:* interface{}

---

##### `PutMonitorThresholds` <a name="PutMonitorThresholds" id="@cdktn/provider-datadog.monitor.Monitor.putMonitorThresholds"></a>

```go
func PutMonitorThresholds(value MonitorMonitorThresholds)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.monitor.Monitor.putMonitorThresholds.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholds">MonitorMonitorThresholds</a>

---

##### `PutMonitorThresholdWindows` <a name="PutMonitorThresholdWindows" id="@cdktn/provider-datadog.monitor.Monitor.putMonitorThresholdWindows"></a>

```go
func PutMonitorThresholdWindows(value MonitorMonitorThresholdWindows)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.monitor.Monitor.putMonitorThresholdWindows.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindows">MonitorMonitorThresholdWindows</a>

---

##### `PutSchedulingOptions` <a name="PutSchedulingOptions" id="@cdktn/provider-datadog.monitor.Monitor.putSchedulingOptions"></a>

```go
func PutSchedulingOptions(value MonitorSchedulingOptions)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.monitor.Monitor.putSchedulingOptions.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptions">MonitorSchedulingOptions</a>

---

##### `PutVariables` <a name="PutVariables" id="@cdktn/provider-datadog.monitor.Monitor.putVariables"></a>

```go
func PutVariables(value MonitorVariables)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.monitor.Monitor.putVariables.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariables">MonitorVariables</a>

---

##### `ResetAssets` <a name="ResetAssets" id="@cdktn/provider-datadog.monitor.Monitor.resetAssets"></a>

```go
func ResetAssets()
```

##### `ResetDraftStatus` <a name="ResetDraftStatus" id="@cdktn/provider-datadog.monitor.Monitor.resetDraftStatus"></a>

```go
func ResetDraftStatus()
```

##### `ResetEnableLogsSample` <a name="ResetEnableLogsSample" id="@cdktn/provider-datadog.monitor.Monitor.resetEnableLogsSample"></a>

```go
func ResetEnableLogsSample()
```

##### `ResetEnableSamples` <a name="ResetEnableSamples" id="@cdktn/provider-datadog.monitor.Monitor.resetEnableSamples"></a>

```go
func ResetEnableSamples()
```

##### `ResetEscalationMessage` <a name="ResetEscalationMessage" id="@cdktn/provider-datadog.monitor.Monitor.resetEscalationMessage"></a>

```go
func ResetEscalationMessage()
```

##### `ResetEvaluationDelay` <a name="ResetEvaluationDelay" id="@cdktn/provider-datadog.monitor.Monitor.resetEvaluationDelay"></a>

```go
func ResetEvaluationDelay()
```

##### `ResetForceDelete` <a name="ResetForceDelete" id="@cdktn/provider-datadog.monitor.Monitor.resetForceDelete"></a>

```go
func ResetForceDelete()
```

##### `ResetGroupbySimpleMonitor` <a name="ResetGroupbySimpleMonitor" id="@cdktn/provider-datadog.monitor.Monitor.resetGroupbySimpleMonitor"></a>

```go
func ResetGroupbySimpleMonitor()
```

##### `ResetGroupRetentionDuration` <a name="ResetGroupRetentionDuration" id="@cdktn/provider-datadog.monitor.Monitor.resetGroupRetentionDuration"></a>

```go
func ResetGroupRetentionDuration()
```

##### `ResetId` <a name="ResetId" id="@cdktn/provider-datadog.monitor.Monitor.resetId"></a>

```go
func ResetId()
```

##### `ResetIgnoreTagKeys` <a name="ResetIgnoreTagKeys" id="@cdktn/provider-datadog.monitor.Monitor.resetIgnoreTagKeys"></a>

```go
func ResetIgnoreTagKeys()
```

##### `ResetIncludeTags` <a name="ResetIncludeTags" id="@cdktn/provider-datadog.monitor.Monitor.resetIncludeTags"></a>

```go
func ResetIncludeTags()
```

##### `ResetMonitorThresholds` <a name="ResetMonitorThresholds" id="@cdktn/provider-datadog.monitor.Monitor.resetMonitorThresholds"></a>

```go
func ResetMonitorThresholds()
```

##### `ResetMonitorThresholdWindows` <a name="ResetMonitorThresholdWindows" id="@cdktn/provider-datadog.monitor.Monitor.resetMonitorThresholdWindows"></a>

```go
func ResetMonitorThresholdWindows()
```

##### `ResetNewGroupDelay` <a name="ResetNewGroupDelay" id="@cdktn/provider-datadog.monitor.Monitor.resetNewGroupDelay"></a>

```go
func ResetNewGroupDelay()
```

##### `ResetNewHostDelay` <a name="ResetNewHostDelay" id="@cdktn/provider-datadog.monitor.Monitor.resetNewHostDelay"></a>

```go
func ResetNewHostDelay()
```

##### `ResetNoDataTimeframe` <a name="ResetNoDataTimeframe" id="@cdktn/provider-datadog.monitor.Monitor.resetNoDataTimeframe"></a>

```go
func ResetNoDataTimeframe()
```

##### `ResetNotificationPresetName` <a name="ResetNotificationPresetName" id="@cdktn/provider-datadog.monitor.Monitor.resetNotificationPresetName"></a>

```go
func ResetNotificationPresetName()
```

##### `ResetNotifyAudit` <a name="ResetNotifyAudit" id="@cdktn/provider-datadog.monitor.Monitor.resetNotifyAudit"></a>

```go
func ResetNotifyAudit()
```

##### `ResetNotifyBy` <a name="ResetNotifyBy" id="@cdktn/provider-datadog.monitor.Monitor.resetNotifyBy"></a>

```go
func ResetNotifyBy()
```

##### `ResetNotifyNoData` <a name="ResetNotifyNoData" id="@cdktn/provider-datadog.monitor.Monitor.resetNotifyNoData"></a>

```go
func ResetNotifyNoData()
```

##### `ResetOnMissingData` <a name="ResetOnMissingData" id="@cdktn/provider-datadog.monitor.Monitor.resetOnMissingData"></a>

```go
func ResetOnMissingData()
```

##### `ResetPriority` <a name="ResetPriority" id="@cdktn/provider-datadog.monitor.Monitor.resetPriority"></a>

```go
func ResetPriority()
```

##### `ResetRenotifyInterval` <a name="ResetRenotifyInterval" id="@cdktn/provider-datadog.monitor.Monitor.resetRenotifyInterval"></a>

```go
func ResetRenotifyInterval()
```

##### `ResetRenotifyOccurrences` <a name="ResetRenotifyOccurrences" id="@cdktn/provider-datadog.monitor.Monitor.resetRenotifyOccurrences"></a>

```go
func ResetRenotifyOccurrences()
```

##### `ResetRenotifyStatuses` <a name="ResetRenotifyStatuses" id="@cdktn/provider-datadog.monitor.Monitor.resetRenotifyStatuses"></a>

```go
func ResetRenotifyStatuses()
```

##### `ResetRequireFullWindow` <a name="ResetRequireFullWindow" id="@cdktn/provider-datadog.monitor.Monitor.resetRequireFullWindow"></a>

```go
func ResetRequireFullWindow()
```

##### `ResetRestrictedRoles` <a name="ResetRestrictedRoles" id="@cdktn/provider-datadog.monitor.Monitor.resetRestrictedRoles"></a>

```go
func ResetRestrictedRoles()
```

##### `ResetSchedulingOptions` <a name="ResetSchedulingOptions" id="@cdktn/provider-datadog.monitor.Monitor.resetSchedulingOptions"></a>

```go
func ResetSchedulingOptions()
```

##### `ResetTags` <a name="ResetTags" id="@cdktn/provider-datadog.monitor.Monitor.resetTags"></a>

```go
func ResetTags()
```

##### `ResetTimeoutH` <a name="ResetTimeoutH" id="@cdktn/provider-datadog.monitor.Monitor.resetTimeoutH"></a>

```go
func ResetTimeoutH()
```

##### `ResetValidate` <a name="ResetValidate" id="@cdktn/provider-datadog.monitor.Monitor.resetValidate"></a>

```go
func ResetValidate()
```

##### `ResetVariables` <a name="ResetVariables" id="@cdktn/provider-datadog.monitor.Monitor.resetVariables"></a>

```go
func ResetVariables()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a Monitor resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-datadog.monitor.Monitor.isConstruct"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

monitor.Monitor_IsConstruct(x interface{}) *bool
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.monitor.Monitor.isConstruct.parameter.x"></a>

- *Type:* interface{}

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-datadog.monitor.Monitor.isTerraformElement"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

monitor.Monitor_IsTerraformElement(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.monitor.Monitor.isTerraformElement.parameter.x"></a>

- *Type:* interface{}

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-datadog.monitor.Monitor.isTerraformResource"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

monitor.Monitor_IsTerraformResource(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.monitor.Monitor.isTerraformResource.parameter.x"></a>

- *Type:* interface{}

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-datadog.monitor.Monitor.generateConfigForImport"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

monitor.Monitor_GenerateConfigForImport(scope Construct, importToId *string, importFromId *string, provider TerraformProvider) ImportableResource
```

Generates CDKTN code for importing a Monitor resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.monitor.Monitor.generateConfigForImport.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.monitor.Monitor.generateConfigForImport.parameter.importToId"></a>

- *Type:* *string

The construct id used in the generated config for the Monitor to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.monitor.Monitor.generateConfigForImport.parameter.importFromId"></a>

- *Type:* *string

The id of the existing Monitor that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.monitor.Monitor.generateConfigForImport.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

? Optional instance of the provider where the Monitor to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.node">Node</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.cdktfStack">CdktfStack</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>*map[string]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.terraformResourceType">TerraformResourceType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.dependsOn">DependsOn</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.assets">Assets</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorAssetsList">MonitorAssetsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.monitorThresholds">MonitorThresholds</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference">MonitorMonitorThresholdsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.monitorThresholdWindows">MonitorThresholdWindows</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference">MonitorMonitorThresholdWindowsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.schedulingOptions">SchedulingOptions</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference">MonitorSchedulingOptionsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.variables">Variables</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference">MonitorVariablesOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.assetsInput">AssetsInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.draftStatusInput">DraftStatusInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.enableLogsSampleInput">EnableLogsSampleInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.enableSamplesInput">EnableSamplesInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.escalationMessageInput">EscalationMessageInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.evaluationDelayInput">EvaluationDelayInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.forceDeleteInput">ForceDeleteInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.groupbySimpleMonitorInput">GroupbySimpleMonitorInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.groupRetentionDurationInput">GroupRetentionDurationInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.idInput">IdInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.ignoreTagKeysInput">IgnoreTagKeysInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.includeTagsInput">IncludeTagsInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.messageInput">MessageInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.monitorThresholdsInput">MonitorThresholdsInput</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholds">MonitorMonitorThresholds</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.monitorThresholdWindowsInput">MonitorThresholdWindowsInput</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindows">MonitorMonitorThresholdWindows</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.newGroupDelayInput">NewGroupDelayInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.newHostDelayInput">NewHostDelayInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.noDataTimeframeInput">NoDataTimeframeInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.notificationPresetNameInput">NotificationPresetNameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.notifyAuditInput">NotifyAuditInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.notifyByInput">NotifyByInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.notifyNoDataInput">NotifyNoDataInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.onMissingDataInput">OnMissingDataInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.priorityInput">PriorityInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.queryInput">QueryInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.renotifyIntervalInput">RenotifyIntervalInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.renotifyOccurrencesInput">RenotifyOccurrencesInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.renotifyStatusesInput">RenotifyStatusesInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.requireFullWindowInput">RequireFullWindowInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.restrictedRolesInput">RestrictedRolesInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.schedulingOptionsInput">SchedulingOptionsInput</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptions">MonitorSchedulingOptions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.tagsInput">TagsInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.timeoutHInput">TimeoutHInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.typeInput">TypeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.validateInput">ValidateInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.variablesInput">VariablesInput</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariables">MonitorVariables</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.draftStatus">DraftStatus</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.enableLogsSample">EnableLogsSample</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.enableSamples">EnableSamples</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.escalationMessage">EscalationMessage</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.evaluationDelay">EvaluationDelay</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.forceDelete">ForceDelete</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.groupbySimpleMonitor">GroupbySimpleMonitor</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.groupRetentionDuration">GroupRetentionDuration</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.id">Id</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.ignoreTagKeys">IgnoreTagKeys</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.includeTags">IncludeTags</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.message">Message</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.name">Name</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.newGroupDelay">NewGroupDelay</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.newHostDelay">NewHostDelay</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.noDataTimeframe">NoDataTimeframe</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.notificationPresetName">NotificationPresetName</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.notifyAudit">NotifyAudit</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.notifyBy">NotifyBy</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.notifyNoData">NotifyNoData</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.onMissingData">OnMissingData</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.priority">Priority</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.query">Query</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.renotifyInterval">RenotifyInterval</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.renotifyOccurrences">RenotifyOccurrences</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.renotifyStatuses">RenotifyStatuses</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.requireFullWindow">RequireFullWindow</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.restrictedRoles">RestrictedRoles</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.tags">Tags</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.timeoutH">TimeoutH</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.type">Type</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.validate">Validate</a></code> | <code>interface{}</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-datadog.monitor.Monitor.property.node"></a>

```go
func Node() Node
```

- *Type:* github.com/aws/constructs-go/constructs/v10.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-datadog.monitor.Monitor.property.cdktfStack"></a>

```go
func CdktfStack() TerraformStack
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.monitor.Monitor.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-datadog.monitor.Monitor.property.friendlyUniqueId"></a>

```go
func FriendlyUniqueId() *string
```

- *Type:* *string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-datadog.monitor.Monitor.property.terraformMetaArguments"></a>

```go
func TerraformMetaArguments() *map[string]interface{}
```

- *Type:* *map[string]interface{}

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-datadog.monitor.Monitor.property.terraformResourceType"></a>

```go
func TerraformResourceType() *string
```

- *Type:* *string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-datadog.monitor.Monitor.property.terraformGeneratorMetadata"></a>

```go
func TerraformGeneratorMetadata() TerraformProviderGeneratorMetadata
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.monitor.Monitor.property.connection"></a>

```go
func Connection() interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.monitor.Monitor.property.count"></a>

```go
func Count() interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.monitor.Monitor.property.dependsOn"></a>

```go
func DependsOn() *[]*string
```

- *Type:* *[]*string

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.monitor.Monitor.property.forEach"></a>

```go
func ForEach() ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.monitor.Monitor.property.lifecycle"></a>

```go
func Lifecycle() TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.monitor.Monitor.property.provider"></a>

```go
func Provider() TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.monitor.Monitor.property.provisioners"></a>

```go
func Provisioners() *[]interface{}
```

- *Type:* *[]interface{}

---

##### `Assets`<sup>Required</sup> <a name="Assets" id="@cdktn/provider-datadog.monitor.Monitor.property.assets"></a>

```go
func Assets() MonitorAssetsList
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorAssetsList">MonitorAssetsList</a>

---

##### `MonitorThresholds`<sup>Required</sup> <a name="MonitorThresholds" id="@cdktn/provider-datadog.monitor.Monitor.property.monitorThresholds"></a>

```go
func MonitorThresholds() MonitorMonitorThresholdsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference">MonitorMonitorThresholdsOutputReference</a>

---

##### `MonitorThresholdWindows`<sup>Required</sup> <a name="MonitorThresholdWindows" id="@cdktn/provider-datadog.monitor.Monitor.property.monitorThresholdWindows"></a>

```go
func MonitorThresholdWindows() MonitorMonitorThresholdWindowsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference">MonitorMonitorThresholdWindowsOutputReference</a>

---

##### `SchedulingOptions`<sup>Required</sup> <a name="SchedulingOptions" id="@cdktn/provider-datadog.monitor.Monitor.property.schedulingOptions"></a>

```go
func SchedulingOptions() MonitorSchedulingOptionsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference">MonitorSchedulingOptionsOutputReference</a>

---

##### `Variables`<sup>Required</sup> <a name="Variables" id="@cdktn/provider-datadog.monitor.Monitor.property.variables"></a>

```go
func Variables() MonitorVariablesOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference">MonitorVariablesOutputReference</a>

---

##### `AssetsInput`<sup>Optional</sup> <a name="AssetsInput" id="@cdktn/provider-datadog.monitor.Monitor.property.assetsInput"></a>

```go
func AssetsInput() interface{}
```

- *Type:* interface{}

---

##### `DraftStatusInput`<sup>Optional</sup> <a name="DraftStatusInput" id="@cdktn/provider-datadog.monitor.Monitor.property.draftStatusInput"></a>

```go
func DraftStatusInput() *string
```

- *Type:* *string

---

##### `EnableLogsSampleInput`<sup>Optional</sup> <a name="EnableLogsSampleInput" id="@cdktn/provider-datadog.monitor.Monitor.property.enableLogsSampleInput"></a>

```go
func EnableLogsSampleInput() interface{}
```

- *Type:* interface{}

---

##### `EnableSamplesInput`<sup>Optional</sup> <a name="EnableSamplesInput" id="@cdktn/provider-datadog.monitor.Monitor.property.enableSamplesInput"></a>

```go
func EnableSamplesInput() interface{}
```

- *Type:* interface{}

---

##### `EscalationMessageInput`<sup>Optional</sup> <a name="EscalationMessageInput" id="@cdktn/provider-datadog.monitor.Monitor.property.escalationMessageInput"></a>

```go
func EscalationMessageInput() *string
```

- *Type:* *string

---

##### `EvaluationDelayInput`<sup>Optional</sup> <a name="EvaluationDelayInput" id="@cdktn/provider-datadog.monitor.Monitor.property.evaluationDelayInput"></a>

```go
func EvaluationDelayInput() *f64
```

- *Type:* *f64

---

##### `ForceDeleteInput`<sup>Optional</sup> <a name="ForceDeleteInput" id="@cdktn/provider-datadog.monitor.Monitor.property.forceDeleteInput"></a>

```go
func ForceDeleteInput() interface{}
```

- *Type:* interface{}

---

##### `GroupbySimpleMonitorInput`<sup>Optional</sup> <a name="GroupbySimpleMonitorInput" id="@cdktn/provider-datadog.monitor.Monitor.property.groupbySimpleMonitorInput"></a>

```go
func GroupbySimpleMonitorInput() interface{}
```

- *Type:* interface{}

---

##### `GroupRetentionDurationInput`<sup>Optional</sup> <a name="GroupRetentionDurationInput" id="@cdktn/provider-datadog.monitor.Monitor.property.groupRetentionDurationInput"></a>

```go
func GroupRetentionDurationInput() *string
```

- *Type:* *string

---

##### `IdInput`<sup>Optional</sup> <a name="IdInput" id="@cdktn/provider-datadog.monitor.Monitor.property.idInput"></a>

```go
func IdInput() *string
```

- *Type:* *string

---

##### `IgnoreTagKeysInput`<sup>Optional</sup> <a name="IgnoreTagKeysInput" id="@cdktn/provider-datadog.monitor.Monitor.property.ignoreTagKeysInput"></a>

```go
func IgnoreTagKeysInput() *[]*string
```

- *Type:* *[]*string

---

##### `IncludeTagsInput`<sup>Optional</sup> <a name="IncludeTagsInput" id="@cdktn/provider-datadog.monitor.Monitor.property.includeTagsInput"></a>

```go
func IncludeTagsInput() interface{}
```

- *Type:* interface{}

---

##### `MessageInput`<sup>Optional</sup> <a name="MessageInput" id="@cdktn/provider-datadog.monitor.Monitor.property.messageInput"></a>

```go
func MessageInput() *string
```

- *Type:* *string

---

##### `MonitorThresholdsInput`<sup>Optional</sup> <a name="MonitorThresholdsInput" id="@cdktn/provider-datadog.monitor.Monitor.property.monitorThresholdsInput"></a>

```go
func MonitorThresholdsInput() MonitorMonitorThresholds
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholds">MonitorMonitorThresholds</a>

---

##### `MonitorThresholdWindowsInput`<sup>Optional</sup> <a name="MonitorThresholdWindowsInput" id="@cdktn/provider-datadog.monitor.Monitor.property.monitorThresholdWindowsInput"></a>

```go
func MonitorThresholdWindowsInput() MonitorMonitorThresholdWindows
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindows">MonitorMonitorThresholdWindows</a>

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-datadog.monitor.Monitor.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `NewGroupDelayInput`<sup>Optional</sup> <a name="NewGroupDelayInput" id="@cdktn/provider-datadog.monitor.Monitor.property.newGroupDelayInput"></a>

```go
func NewGroupDelayInput() *f64
```

- *Type:* *f64

---

##### `NewHostDelayInput`<sup>Optional</sup> <a name="NewHostDelayInput" id="@cdktn/provider-datadog.monitor.Monitor.property.newHostDelayInput"></a>

```go
func NewHostDelayInput() *f64
```

- *Type:* *f64

---

##### `NoDataTimeframeInput`<sup>Optional</sup> <a name="NoDataTimeframeInput" id="@cdktn/provider-datadog.monitor.Monitor.property.noDataTimeframeInput"></a>

```go
func NoDataTimeframeInput() *f64
```

- *Type:* *f64

---

##### `NotificationPresetNameInput`<sup>Optional</sup> <a name="NotificationPresetNameInput" id="@cdktn/provider-datadog.monitor.Monitor.property.notificationPresetNameInput"></a>

```go
func NotificationPresetNameInput() *string
```

- *Type:* *string

---

##### `NotifyAuditInput`<sup>Optional</sup> <a name="NotifyAuditInput" id="@cdktn/provider-datadog.monitor.Monitor.property.notifyAuditInput"></a>

```go
func NotifyAuditInput() interface{}
```

- *Type:* interface{}

---

##### `NotifyByInput`<sup>Optional</sup> <a name="NotifyByInput" id="@cdktn/provider-datadog.monitor.Monitor.property.notifyByInput"></a>

```go
func NotifyByInput() *[]*string
```

- *Type:* *[]*string

---

##### `NotifyNoDataInput`<sup>Optional</sup> <a name="NotifyNoDataInput" id="@cdktn/provider-datadog.monitor.Monitor.property.notifyNoDataInput"></a>

```go
func NotifyNoDataInput() interface{}
```

- *Type:* interface{}

---

##### `OnMissingDataInput`<sup>Optional</sup> <a name="OnMissingDataInput" id="@cdktn/provider-datadog.monitor.Monitor.property.onMissingDataInput"></a>

```go
func OnMissingDataInput() *string
```

- *Type:* *string

---

##### `PriorityInput`<sup>Optional</sup> <a name="PriorityInput" id="@cdktn/provider-datadog.monitor.Monitor.property.priorityInput"></a>

```go
func PriorityInput() *string
```

- *Type:* *string

---

##### `QueryInput`<sup>Optional</sup> <a name="QueryInput" id="@cdktn/provider-datadog.monitor.Monitor.property.queryInput"></a>

```go
func QueryInput() *string
```

- *Type:* *string

---

##### `RenotifyIntervalInput`<sup>Optional</sup> <a name="RenotifyIntervalInput" id="@cdktn/provider-datadog.monitor.Monitor.property.renotifyIntervalInput"></a>

```go
func RenotifyIntervalInput() *f64
```

- *Type:* *f64

---

##### `RenotifyOccurrencesInput`<sup>Optional</sup> <a name="RenotifyOccurrencesInput" id="@cdktn/provider-datadog.monitor.Monitor.property.renotifyOccurrencesInput"></a>

```go
func RenotifyOccurrencesInput() *f64
```

- *Type:* *f64

---

##### `RenotifyStatusesInput`<sup>Optional</sup> <a name="RenotifyStatusesInput" id="@cdktn/provider-datadog.monitor.Monitor.property.renotifyStatusesInput"></a>

```go
func RenotifyStatusesInput() *[]*string
```

- *Type:* *[]*string

---

##### `RequireFullWindowInput`<sup>Optional</sup> <a name="RequireFullWindowInput" id="@cdktn/provider-datadog.monitor.Monitor.property.requireFullWindowInput"></a>

```go
func RequireFullWindowInput() interface{}
```

- *Type:* interface{}

---

##### `RestrictedRolesInput`<sup>Optional</sup> <a name="RestrictedRolesInput" id="@cdktn/provider-datadog.monitor.Monitor.property.restrictedRolesInput"></a>

```go
func RestrictedRolesInput() *[]*string
```

- *Type:* *[]*string

---

##### `SchedulingOptionsInput`<sup>Optional</sup> <a name="SchedulingOptionsInput" id="@cdktn/provider-datadog.monitor.Monitor.property.schedulingOptionsInput"></a>

```go
func SchedulingOptionsInput() MonitorSchedulingOptions
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptions">MonitorSchedulingOptions</a>

---

##### `TagsInput`<sup>Optional</sup> <a name="TagsInput" id="@cdktn/provider-datadog.monitor.Monitor.property.tagsInput"></a>

```go
func TagsInput() *[]*string
```

- *Type:* *[]*string

---

##### `TimeoutHInput`<sup>Optional</sup> <a name="TimeoutHInput" id="@cdktn/provider-datadog.monitor.Monitor.property.timeoutHInput"></a>

```go
func TimeoutHInput() *f64
```

- *Type:* *f64

---

##### `TypeInput`<sup>Optional</sup> <a name="TypeInput" id="@cdktn/provider-datadog.monitor.Monitor.property.typeInput"></a>

```go
func TypeInput() *string
```

- *Type:* *string

---

##### `ValidateInput`<sup>Optional</sup> <a name="ValidateInput" id="@cdktn/provider-datadog.monitor.Monitor.property.validateInput"></a>

```go
func ValidateInput() interface{}
```

- *Type:* interface{}

---

##### `VariablesInput`<sup>Optional</sup> <a name="VariablesInput" id="@cdktn/provider-datadog.monitor.Monitor.property.variablesInput"></a>

```go
func VariablesInput() MonitorVariables
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariables">MonitorVariables</a>

---

##### `DraftStatus`<sup>Required</sup> <a name="DraftStatus" id="@cdktn/provider-datadog.monitor.Monitor.property.draftStatus"></a>

```go
func DraftStatus() *string
```

- *Type:* *string

---

##### `EnableLogsSample`<sup>Required</sup> <a name="EnableLogsSample" id="@cdktn/provider-datadog.monitor.Monitor.property.enableLogsSample"></a>

```go
func EnableLogsSample() interface{}
```

- *Type:* interface{}

---

##### `EnableSamples`<sup>Required</sup> <a name="EnableSamples" id="@cdktn/provider-datadog.monitor.Monitor.property.enableSamples"></a>

```go
func EnableSamples() interface{}
```

- *Type:* interface{}

---

##### `EscalationMessage`<sup>Required</sup> <a name="EscalationMessage" id="@cdktn/provider-datadog.monitor.Monitor.property.escalationMessage"></a>

```go
func EscalationMessage() *string
```

- *Type:* *string

---

##### `EvaluationDelay`<sup>Required</sup> <a name="EvaluationDelay" id="@cdktn/provider-datadog.monitor.Monitor.property.evaluationDelay"></a>

```go
func EvaluationDelay() *f64
```

- *Type:* *f64

---

##### `ForceDelete`<sup>Required</sup> <a name="ForceDelete" id="@cdktn/provider-datadog.monitor.Monitor.property.forceDelete"></a>

```go
func ForceDelete() interface{}
```

- *Type:* interface{}

---

##### `GroupbySimpleMonitor`<sup>Required</sup> <a name="GroupbySimpleMonitor" id="@cdktn/provider-datadog.monitor.Monitor.property.groupbySimpleMonitor"></a>

```go
func GroupbySimpleMonitor() interface{}
```

- *Type:* interface{}

---

##### `GroupRetentionDuration`<sup>Required</sup> <a name="GroupRetentionDuration" id="@cdktn/provider-datadog.monitor.Monitor.property.groupRetentionDuration"></a>

```go
func GroupRetentionDuration() *string
```

- *Type:* *string

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.monitor.Monitor.property.id"></a>

```go
func Id() *string
```

- *Type:* *string

---

##### `IgnoreTagKeys`<sup>Required</sup> <a name="IgnoreTagKeys" id="@cdktn/provider-datadog.monitor.Monitor.property.ignoreTagKeys"></a>

```go
func IgnoreTagKeys() *[]*string
```

- *Type:* *[]*string

---

##### `IncludeTags`<sup>Required</sup> <a name="IncludeTags" id="@cdktn/provider-datadog.monitor.Monitor.property.includeTags"></a>

```go
func IncludeTags() interface{}
```

- *Type:* interface{}

---

##### `Message`<sup>Required</sup> <a name="Message" id="@cdktn/provider-datadog.monitor.Monitor.property.message"></a>

```go
func Message() *string
```

- *Type:* *string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.monitor.Monitor.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

##### `NewGroupDelay`<sup>Required</sup> <a name="NewGroupDelay" id="@cdktn/provider-datadog.monitor.Monitor.property.newGroupDelay"></a>

```go
func NewGroupDelay() *f64
```

- *Type:* *f64

---

##### `NewHostDelay`<sup>Required</sup> <a name="NewHostDelay" id="@cdktn/provider-datadog.monitor.Monitor.property.newHostDelay"></a>

```go
func NewHostDelay() *f64
```

- *Type:* *f64

---

##### `NoDataTimeframe`<sup>Required</sup> <a name="NoDataTimeframe" id="@cdktn/provider-datadog.monitor.Monitor.property.noDataTimeframe"></a>

```go
func NoDataTimeframe() *f64
```

- *Type:* *f64

---

##### `NotificationPresetName`<sup>Required</sup> <a name="NotificationPresetName" id="@cdktn/provider-datadog.monitor.Monitor.property.notificationPresetName"></a>

```go
func NotificationPresetName() *string
```

- *Type:* *string

---

##### `NotifyAudit`<sup>Required</sup> <a name="NotifyAudit" id="@cdktn/provider-datadog.monitor.Monitor.property.notifyAudit"></a>

```go
func NotifyAudit() interface{}
```

- *Type:* interface{}

---

##### `NotifyBy`<sup>Required</sup> <a name="NotifyBy" id="@cdktn/provider-datadog.monitor.Monitor.property.notifyBy"></a>

```go
func NotifyBy() *[]*string
```

- *Type:* *[]*string

---

##### `NotifyNoData`<sup>Required</sup> <a name="NotifyNoData" id="@cdktn/provider-datadog.monitor.Monitor.property.notifyNoData"></a>

```go
func NotifyNoData() interface{}
```

- *Type:* interface{}

---

##### `OnMissingData`<sup>Required</sup> <a name="OnMissingData" id="@cdktn/provider-datadog.monitor.Monitor.property.onMissingData"></a>

```go
func OnMissingData() *string
```

- *Type:* *string

---

##### `Priority`<sup>Required</sup> <a name="Priority" id="@cdktn/provider-datadog.monitor.Monitor.property.priority"></a>

```go
func Priority() *string
```

- *Type:* *string

---

##### `Query`<sup>Required</sup> <a name="Query" id="@cdktn/provider-datadog.monitor.Monitor.property.query"></a>

```go
func Query() *string
```

- *Type:* *string

---

##### `RenotifyInterval`<sup>Required</sup> <a name="RenotifyInterval" id="@cdktn/provider-datadog.monitor.Monitor.property.renotifyInterval"></a>

```go
func RenotifyInterval() *f64
```

- *Type:* *f64

---

##### `RenotifyOccurrences`<sup>Required</sup> <a name="RenotifyOccurrences" id="@cdktn/provider-datadog.monitor.Monitor.property.renotifyOccurrences"></a>

```go
func RenotifyOccurrences() *f64
```

- *Type:* *f64

---

##### `RenotifyStatuses`<sup>Required</sup> <a name="RenotifyStatuses" id="@cdktn/provider-datadog.monitor.Monitor.property.renotifyStatuses"></a>

```go
func RenotifyStatuses() *[]*string
```

- *Type:* *[]*string

---

##### `RequireFullWindow`<sup>Required</sup> <a name="RequireFullWindow" id="@cdktn/provider-datadog.monitor.Monitor.property.requireFullWindow"></a>

```go
func RequireFullWindow() interface{}
```

- *Type:* interface{}

---

##### `RestrictedRoles`<sup>Required</sup> <a name="RestrictedRoles" id="@cdktn/provider-datadog.monitor.Monitor.property.restrictedRoles"></a>

```go
func RestrictedRoles() *[]*string
```

- *Type:* *[]*string

---

##### `Tags`<sup>Required</sup> <a name="Tags" id="@cdktn/provider-datadog.monitor.Monitor.property.tags"></a>

```go
func Tags() *[]*string
```

- *Type:* *[]*string

---

##### `TimeoutH`<sup>Required</sup> <a name="TimeoutH" id="@cdktn/provider-datadog.monitor.Monitor.property.timeoutH"></a>

```go
func TimeoutH() *f64
```

- *Type:* *f64

---

##### `Type`<sup>Required</sup> <a name="Type" id="@cdktn/provider-datadog.monitor.Monitor.property.type"></a>

```go
func Type() *string
```

- *Type:* *string

---

##### `Validate`<sup>Required</sup> <a name="Validate" id="@cdktn/provider-datadog.monitor.Monitor.property.validate"></a>

```go
func Validate() interface{}
```

- *Type:* interface{}

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.Monitor.property.tfResourceType">TfResourceType</a></code> | <code>*string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-datadog.monitor.Monitor.property.tfResourceType"></a>

```go
func TfResourceType() *string
```

- *Type:* *string

---

## Structs <a name="Structs" id="Structs"></a>

### MonitorAssets <a name="MonitorAssets" id="@cdktn/provider-datadog.monitor.MonitorAssets"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.monitor.MonitorAssets.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

&monitor.MonitorAssets {
	Category: *string,
	Name: *string,
	Url: *string,
	ResourceKey: *string,
	ResourceType: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorAssets.property.category">Category</a></code> | <code>*string</code> | Type of asset the entity represents on a monitor. Valid values are `runbook`. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorAssets.property.name">Name</a></code> | <code>*string</code> | Name for the monitor asset. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorAssets.property.url">Url</a></code> | <code>*string</code> | URL for the asset. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorAssets.property.resourceKey">ResourceKey</a></code> | <code>*string</code> | Identifier of the internal Datadog resource that this asset represents. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorAssets.property.resourceType">ResourceType</a></code> | <code>*string</code> | Type of internal Datadog resource associated with a monitor asset. Valid values are `notebook`. |

---

##### `Category`<sup>Required</sup> <a name="Category" id="@cdktn/provider-datadog.monitor.MonitorAssets.property.category"></a>

```go
Category *string
```

- *Type:* *string

Type of asset the entity represents on a monitor. Valid values are `runbook`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#category | Monitor#category}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.monitor.MonitorAssets.property.name"></a>

```go
Name *string
```

- *Type:* *string

Name for the monitor asset.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#name | Monitor#name}

---

##### `Url`<sup>Required</sup> <a name="Url" id="@cdktn/provider-datadog.monitor.MonitorAssets.property.url"></a>

```go
Url *string
```

- *Type:* *string

URL for the asset.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#url | Monitor#url}

---

##### `ResourceKey`<sup>Optional</sup> <a name="ResourceKey" id="@cdktn/provider-datadog.monitor.MonitorAssets.property.resourceKey"></a>

```go
ResourceKey *string
```

- *Type:* *string

Identifier of the internal Datadog resource that this asset represents.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#resource_key | Monitor#resource_key}

---

##### `ResourceType`<sup>Optional</sup> <a name="ResourceType" id="@cdktn/provider-datadog.monitor.MonitorAssets.property.resourceType"></a>

```go
ResourceType *string
```

- *Type:* *string

Type of internal Datadog resource associated with a monitor asset. Valid values are `notebook`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#resource_type | Monitor#resource_type}

---

### MonitorConfig <a name="MonitorConfig" id="@cdktn/provider-datadog.monitor.MonitorConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.monitor.MonitorConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

&monitor.MonitorConfig {
	Connection: interface{},
	Count: interface{},
	DependsOn: *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable,
	ForEach: github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator,
	Lifecycle: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle,
	Provider: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider,
	Provisioners: *[]interface{},
	Message: *string,
	Name: *string,
	Query: *string,
	Type: *string,
	Assets: interface{},
	DraftStatus: *string,
	EnableLogsSample: interface{},
	EnableSamples: interface{},
	EscalationMessage: *string,
	EvaluationDelay: *f64,
	ForceDelete: interface{},
	GroupbySimpleMonitor: interface{},
	GroupRetentionDuration: *string,
	Id: *string,
	IgnoreTagKeys: *[]*string,
	IncludeTags: interface{},
	MonitorThresholds: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18.monitor.MonitorMonitorThresholds,
	MonitorThresholdWindows: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18.monitor.MonitorMonitorThresholdWindows,
	NewGroupDelay: *f64,
	NewHostDelay: *f64,
	NoDataTimeframe: *f64,
	NotificationPresetName: *string,
	NotifyAudit: interface{},
	NotifyBy: *[]*string,
	NotifyNoData: interface{},
	OnMissingData: *string,
	Priority: *string,
	RenotifyInterval: *f64,
	RenotifyOccurrences: *f64,
	RenotifyStatuses: *[]*string,
	RequireFullWindow: interface{},
	RestrictedRoles: *[]*string,
	SchedulingOptions: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18.monitor.MonitorSchedulingOptions,
	Tags: *[]*string,
	TimeoutH: *f64,
	Validate: interface{},
	Variables: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18.monitor.MonitorVariables,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorConfig.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorConfig.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorConfig.property.dependsOn">DependsOn</a></code> | <code>*[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorConfig.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorConfig.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorConfig.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorConfig.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorConfig.property.message">Message</a></code> | <code>*string</code> | A message to include with notifications for this monitor. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorConfig.property.name">Name</a></code> | <code>*string</code> | Name of Datadog monitor. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorConfig.property.query">Query</a></code> | <code>*string</code> | The monitor query to notify on. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorConfig.property.type">Type</a></code> | <code>*string</code> | The type of the monitor. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorConfig.property.assets">Assets</a></code> | <code>interface{}</code> | assets block. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorConfig.property.draftStatus">DraftStatus</a></code> | <code>*string</code> | Indicates whether the monitor is in a draft or published state. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorConfig.property.enableLogsSample">EnableLogsSample</a></code> | <code>interface{}</code> | A boolean indicating whether or not to include a list of log values which triggered the alert. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorConfig.property.enableSamples">EnableSamples</a></code> | <code>interface{}</code> | Whether or not a list of samples which triggered the alert is included. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorConfig.property.escalationMessage">EscalationMessage</a></code> | <code>*string</code> | A message to include with a re-notification. Supports the `@username` notification allowed elsewhere. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorConfig.property.evaluationDelay">EvaluationDelay</a></code> | <code>*f64</code> | (Only applies to metric alert) Time (in seconds) to delay evaluation, as a non-negative integer. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorConfig.property.forceDelete">ForceDelete</a></code> | <code>interface{}</code> | A boolean indicating whether this monitor can be deleted even if it’s referenced by other resources (e.g. SLO, composite monitor). |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorConfig.property.groupbySimpleMonitor">GroupbySimpleMonitor</a></code> | <code>interface{}</code> | Whether or not to trigger one alert if any source breaches a threshold. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorConfig.property.groupRetentionDuration">GroupRetentionDuration</a></code> | <code>*string</code> | The time span after which groups with missing data are dropped from the monitor state. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorConfig.property.id">Id</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#id \| Monitor#id}. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorConfig.property.ignoreTagKeys">IgnoreTagKeys</a></code> | <code>*[]*string</code> | Tag keys whose drift Terraform should ignore. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorConfig.property.includeTags">IncludeTags</a></code> | <code>interface{}</code> | A boolean indicating whether notifications from this monitor automatically insert its triggering tags into the title. Defaults to `true`. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorConfig.property.monitorThresholds">MonitorThresholds</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholds">MonitorMonitorThresholds</a></code> | monitor_thresholds block. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorConfig.property.monitorThresholdWindows">MonitorThresholdWindows</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindows">MonitorMonitorThresholdWindows</a></code> | monitor_threshold_windows block. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorConfig.property.newGroupDelay">NewGroupDelay</a></code> | <code>*f64</code> | The time (in seconds) to skip evaluations for new groups. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorConfig.property.newHostDelay">NewHostDelay</a></code> | <code>*f64</code> | **Deprecated**. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorConfig.property.noDataTimeframe">NoDataTimeframe</a></code> | <code>*f64</code> | The number of minutes before a monitor will notify when data stops reporting. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorConfig.property.notificationPresetName">NotificationPresetName</a></code> | <code>*string</code> | Toggles the display of additional content sent in the monitor notification. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorConfig.property.notifyAudit">NotifyAudit</a></code> | <code>interface{}</code> | A boolean indicating whether tagged users will be notified on changes to this monitor. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorConfig.property.notifyBy">NotifyBy</a></code> | <code>*[]*string</code> | Controls what granularity a monitor alerts on. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorConfig.property.notifyNoData">NotifyNoData</a></code> | <code>interface{}</code> | A boolean indicating whether this monitor will notify when data stops reporting. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorConfig.property.onMissingData">OnMissingData</a></code> | <code>*string</code> | Controls how groups or monitors are treated if an evaluation does not return any data points. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorConfig.property.priority">Priority</a></code> | <code>*string</code> | Integer from 1 (high) to 5 (low) indicating alert severity. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorConfig.property.renotifyInterval">RenotifyInterval</a></code> | <code>*f64</code> | The number of minutes after the last notification before a monitor will re-notify on the current status. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorConfig.property.renotifyOccurrences">RenotifyOccurrences</a></code> | <code>*f64</code> | The number of re-notification messages that should be sent on the current status. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorConfig.property.renotifyStatuses">RenotifyStatuses</a></code> | <code>*[]*string</code> | The types of statuses for which re-notification messages should be sent. Valid values are `alert`, `warn`, `no data`. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorConfig.property.requireFullWindow">RequireFullWindow</a></code> | <code>interface{}</code> | A boolean indicating whether this monitor needs a full window of data before it's evaluated. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorConfig.property.restrictedRoles">RestrictedRoles</a></code> | <code>*[]*string</code> | A list of unique role identifiers to define which roles are allowed to edit the monitor. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorConfig.property.schedulingOptions">SchedulingOptions</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptions">MonitorSchedulingOptions</a></code> | scheduling_options block. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorConfig.property.tags">Tags</a></code> | <code>*[]*string</code> | A list of tags to associate with your monitor. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorConfig.property.timeoutH">TimeoutH</a></code> | <code>*f64</code> | The number of hours of the monitor not reporting data before it automatically resolves from a triggered state. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorConfig.property.validate">Validate</a></code> | <code>interface{}</code> | If set to `false`, skip the validation call done during plan. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorConfig.property.variables">Variables</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariables">MonitorVariables</a></code> | variables block. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.monitor.MonitorConfig.property.connection"></a>

```go
Connection interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.monitor.MonitorConfig.property.count"></a>

```go
Count interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.monitor.MonitorConfig.property.dependsOn"></a>

```go
DependsOn *[]ITerraformDependable
```

- *Type:* *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.monitor.MonitorConfig.property.forEach"></a>

```go
ForEach ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.monitor.MonitorConfig.property.lifecycle"></a>

```go
Lifecycle TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.monitor.MonitorConfig.property.provider"></a>

```go
Provider TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.monitor.MonitorConfig.property.provisioners"></a>

```go
Provisioners *[]interface{}
```

- *Type:* *[]interface{}

---

##### `Message`<sup>Required</sup> <a name="Message" id="@cdktn/provider-datadog.monitor.MonitorConfig.property.message"></a>

```go
Message *string
```

- *Type:* *string

A message to include with notifications for this monitor.

Email notifications can be sent to specific users by using the same `@username` notation as events.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#message | Monitor#message}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.monitor.MonitorConfig.property.name"></a>

```go
Name *string
```

- *Type:* *string

Name of Datadog monitor.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#name | Monitor#name}

---

##### `Query`<sup>Required</sup> <a name="Query" id="@cdktn/provider-datadog.monitor.MonitorConfig.property.query"></a>

```go
Query *string
```

- *Type:* *string

The monitor query to notify on.

Note this is not the same query you see in the UI and the syntax is different depending on the monitor type, please see the [API Reference](https://docs.datadoghq.com/api/v1/monitors/#create-a-monitor) for details. `terraform plan` will validate query contents unless `validate` is set to `false`.

**Note:** APM latency data is now available as Distribution Metrics. Existing monitors have been migrated automatically but all terraformed monitors can still use the existing metrics. We strongly recommend updating monitor definitions to query the new metrics. To learn more, or to see examples of how to update your terraform definitions to utilize the new distribution metrics, see the [detailed doc](https://docs.datadoghq.com/tracing/guide/ddsketch_trace_metrics/).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#query | Monitor#query}

---

##### `Type`<sup>Required</sup> <a name="Type" id="@cdktn/provider-datadog.monitor.MonitorConfig.property.type"></a>

```go
Type *string
```

- *Type:* *string

The type of the monitor.

The mapping from these types to the types found in the Datadog Web UI can be found in the Datadog API [documentation page](https://docs.datadoghq.com/api/v1/monitors/#create-a-monitor). Note: The monitor type cannot be changed after a monitor is created. Valid values are `composite`, `event alert`, `log alert`, `metric alert`, `process alert`, `query alert`, `rum alert`, `service check`, `synthetics alert`, `trace-analytics alert`, `slo alert`, `event-v2 alert`, `audit alert`, `ci-pipelines alert`, `ci-tests alert`, `error-tracking alert`, `database-monitoring alert`, `network-performance alert`, `cost alert`, `data-quality alert`, `network-path alert`, `data-jobs alert`, `llm-observability alert`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#type | Monitor#type}

---

##### `Assets`<sup>Optional</sup> <a name="Assets" id="@cdktn/provider-datadog.monitor.MonitorConfig.property.assets"></a>

```go
Assets interface{}
```

- *Type:* interface{}

assets block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#assets | Monitor#assets}

---

##### `DraftStatus`<sup>Optional</sup> <a name="DraftStatus" id="@cdktn/provider-datadog.monitor.MonitorConfig.property.draftStatus"></a>

```go
DraftStatus *string
```

- *Type:* *string

Indicates whether the monitor is in a draft or published state.

When set to `draft`, the monitor appears as Draft and does not send notifications. When set to `published`, the monitor is active, and it evaluates conditions and sends notifications as configured. Valid values are `draft`, `published`. Defaults to `"published"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#draft_status | Monitor#draft_status}

---

##### `EnableLogsSample`<sup>Optional</sup> <a name="EnableLogsSample" id="@cdktn/provider-datadog.monitor.MonitorConfig.property.enableLogsSample"></a>

```go
EnableLogsSample interface{}
```

- *Type:* interface{}

A boolean indicating whether or not to include a list of log values which triggered the alert.

This is only used by log monitors. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#enable_logs_sample | Monitor#enable_logs_sample}

---

##### `EnableSamples`<sup>Optional</sup> <a name="EnableSamples" id="@cdktn/provider-datadog.monitor.MonitorConfig.property.enableSamples"></a>

```go
EnableSamples interface{}
```

- *Type:* interface{}

Whether or not a list of samples which triggered the alert is included.

This is only used by CI Test and Pipeline monitors.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#enable_samples | Monitor#enable_samples}

---

##### `EscalationMessage`<sup>Optional</sup> <a name="EscalationMessage" id="@cdktn/provider-datadog.monitor.MonitorConfig.property.escalationMessage"></a>

```go
EscalationMessage *string
```

- *Type:* *string

A message to include with a re-notification. Supports the `@username` notification allowed elsewhere.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#escalation_message | Monitor#escalation_message}

---

##### `EvaluationDelay`<sup>Optional</sup> <a name="EvaluationDelay" id="@cdktn/provider-datadog.monitor.MonitorConfig.property.evaluationDelay"></a>

```go
EvaluationDelay *f64
```

- *Type:* *f64

(Only applies to metric alert) Time (in seconds) to delay evaluation, as a non-negative integer.

For example, if the value is set to `300` (5min), the `timeframe` is set to `last_5m` and the time is 7:00, the monitor will evaluate data from 6:50 to 6:55. This is useful for AWS CloudWatch and other backfilled metrics to ensure the monitor will always have data during evaluation.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#evaluation_delay | Monitor#evaluation_delay}

---

##### `ForceDelete`<sup>Optional</sup> <a name="ForceDelete" id="@cdktn/provider-datadog.monitor.MonitorConfig.property.forceDelete"></a>

```go
ForceDelete interface{}
```

- *Type:* interface{}

A boolean indicating whether this monitor can be deleted even if it’s referenced by other resources (e.g. SLO, composite monitor).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#force_delete | Monitor#force_delete}

---

##### `GroupbySimpleMonitor`<sup>Optional</sup> <a name="GroupbySimpleMonitor" id="@cdktn/provider-datadog.monitor.MonitorConfig.property.groupbySimpleMonitor"></a>

```go
GroupbySimpleMonitor interface{}
```

- *Type:* interface{}

Whether or not to trigger one alert if any source breaches a threshold.

This is only used by log monitors. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#groupby_simple_monitor | Monitor#groupby_simple_monitor}

---

##### `GroupRetentionDuration`<sup>Optional</sup> <a name="GroupRetentionDuration" id="@cdktn/provider-datadog.monitor.MonitorConfig.property.groupRetentionDuration"></a>

```go
GroupRetentionDuration *string
```

- *Type:* *string

The time span after which groups with missing data are dropped from the monitor state.

The minimum value is one hour, and the maximum value is 72 hours. Example values are: 60m, 1h, and 2d. This option is only available for APM Trace Analytics, Audit Trail, CI, Error Tracking, Event, Logs, and RUM monitors.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#group_retention_duration | Monitor#group_retention_duration}

---

##### `Id`<sup>Optional</sup> <a name="Id" id="@cdktn/provider-datadog.monitor.MonitorConfig.property.id"></a>

```go
Id *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#id | Monitor#id}.

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

##### `IgnoreTagKeys`<sup>Optional</sup> <a name="IgnoreTagKeys" id="@cdktn/provider-datadog.monitor.MonitorConfig.property.ignoreTagKeys"></a>

```go
IgnoreTagKeys *[]*string
```

- *Type:* *[]*string

Tag keys whose drift Terraform should ignore.

Use this to keep specific tags managed outside Terraform (for example, by the Datadog UI or a tagging service) without `terraform plan` reporting drift on every run. Other tags are still managed normally. Any `:value` suffix is ignored. Merged with the provider's `ignore_tag_keys` for this resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#ignore_tag_keys | Monitor#ignore_tag_keys}

---

##### `IncludeTags`<sup>Optional</sup> <a name="IncludeTags" id="@cdktn/provider-datadog.monitor.MonitorConfig.property.includeTags"></a>

```go
IncludeTags interface{}
```

- *Type:* interface{}

A boolean indicating whether notifications from this monitor automatically insert its triggering tags into the title. Defaults to `true`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#include_tags | Monitor#include_tags}

---

##### `MonitorThresholds`<sup>Optional</sup> <a name="MonitorThresholds" id="@cdktn/provider-datadog.monitor.MonitorConfig.property.monitorThresholds"></a>

```go
MonitorThresholds MonitorMonitorThresholds
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholds">MonitorMonitorThresholds</a>

monitor_thresholds block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#monitor_thresholds | Monitor#monitor_thresholds}

---

##### `MonitorThresholdWindows`<sup>Optional</sup> <a name="MonitorThresholdWindows" id="@cdktn/provider-datadog.monitor.MonitorConfig.property.monitorThresholdWindows"></a>

```go
MonitorThresholdWindows MonitorMonitorThresholdWindows
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindows">MonitorMonitorThresholdWindows</a>

monitor_threshold_windows block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#monitor_threshold_windows | Monitor#monitor_threshold_windows}

---

##### `NewGroupDelay`<sup>Optional</sup> <a name="NewGroupDelay" id="@cdktn/provider-datadog.monitor.MonitorConfig.property.newGroupDelay"></a>

```go
NewGroupDelay *f64
```

- *Type:* *f64

The time (in seconds) to skip evaluations for new groups.

`new_group_delay` overrides `new_host_delay` if it is set to a nonzero value.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#new_group_delay | Monitor#new_group_delay}

---

##### `NewHostDelay`<sup>Optional</sup> <a name="NewHostDelay" id="@cdktn/provider-datadog.monitor.MonitorConfig.property.newHostDelay"></a>

```go
NewHostDelay *f64
```

- *Type:* *f64

**Deprecated**.

See `new_group_delay`. Time (in seconds) to allow a host to boot and applications to fully start before starting the evaluation of monitor results. Should be a non-negative integer. This value is ignored for simple monitors and monitors not grouped by host. The only case when this should be used is to override the default and set `new_host_delay` to zero for monitors grouped by host. **Deprecated.** Use `new_group_delay` except when setting `new_host_delay` to zero. Defaults to `300`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#new_host_delay | Monitor#new_host_delay}

---

##### `NoDataTimeframe`<sup>Optional</sup> <a name="NoDataTimeframe" id="@cdktn/provider-datadog.monitor.MonitorConfig.property.noDataTimeframe"></a>

```go
NoDataTimeframe *f64
```

- *Type:* *f64

The number of minutes before a monitor will notify when data stops reporting.

We recommend at least 2x the monitor timeframe for metric alerts or 2 minutes for service checks. Defaults to `10`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#no_data_timeframe | Monitor#no_data_timeframe}

---

##### `NotificationPresetName`<sup>Optional</sup> <a name="NotificationPresetName" id="@cdktn/provider-datadog.monitor.MonitorConfig.property.notificationPresetName"></a>

```go
NotificationPresetName *string
```

- *Type:* *string

Toggles the display of additional content sent in the monitor notification.

Valid values are `show_all`, `hide_query`, `hide_handles`, `hide_all`, `hide_query_and_handles`, `show_only_snapshot`, `hide_handles_and_footer`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#notification_preset_name | Monitor#notification_preset_name}

---

##### `NotifyAudit`<sup>Optional</sup> <a name="NotifyAudit" id="@cdktn/provider-datadog.monitor.MonitorConfig.property.notifyAudit"></a>

```go
NotifyAudit interface{}
```

- *Type:* interface{}

A boolean indicating whether tagged users will be notified on changes to this monitor. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#notify_audit | Monitor#notify_audit}

---

##### `NotifyBy`<sup>Optional</sup> <a name="NotifyBy" id="@cdktn/provider-datadog.monitor.MonitorConfig.property.notifyBy"></a>

```go
NotifyBy *[]*string
```

- *Type:* *[]*string

Controls what granularity a monitor alerts on.

Only available for monitors with groupings. For instance, a monitor grouped by `cluster`, `namespace`, and `pod` can be configured to only notify on each new `cluster` violating the alert conditions by setting `notify_by` to `['cluster']`. Tags mentioned in `notify_by` must be a proper subset of the grouping tags in the query. For example, a query grouped by `cluster` and `namespace` cannot notify on `region` because `region` is not part of the grouping tags; furthermore, the same query cannot set `notify_by` to `['cluster', 'namespace']` because that is not a proper subset. Setting `notify_by` to `[*]` configures the monitor to notify as a simple-alert.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#notify_by | Monitor#notify_by}

---

##### `NotifyNoData`<sup>Optional</sup> <a name="NotifyNoData" id="@cdktn/provider-datadog.monitor.MonitorConfig.property.notifyNoData"></a>

```go
NotifyNoData interface{}
```

- *Type:* interface{}

A boolean indicating whether this monitor will notify when data stops reporting. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#notify_no_data | Monitor#notify_no_data}

---

##### `OnMissingData`<sup>Optional</sup> <a name="OnMissingData" id="@cdktn/provider-datadog.monitor.MonitorConfig.property.onMissingData"></a>

```go
OnMissingData *string
```

- *Type:* *string

Controls how groups or monitors are treated if an evaluation does not return any data points.

The default option results in different behavior depending on the monitor query type. For monitors using `Count` queries, an empty monitor evaluation is treated as 0 and is compared to the threshold conditions. For monitors using any query type other than `Count`, for example `Gauge`, `Measure`, or `Rate`, the monitor shows the last known status. This option is not available for Service Check, Composite, or SLO monitors. Valid values are: `show_no_data`, `show_and_notify_no_data`, `resolve`, and `default`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#on_missing_data | Monitor#on_missing_data}

---

##### `Priority`<sup>Optional</sup> <a name="Priority" id="@cdktn/provider-datadog.monitor.MonitorConfig.property.priority"></a>

```go
Priority *string
```

- *Type:* *string

Integer from 1 (high) to 5 (low) indicating alert severity.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#priority | Monitor#priority}

---

##### `RenotifyInterval`<sup>Optional</sup> <a name="RenotifyInterval" id="@cdktn/provider-datadog.monitor.MonitorConfig.property.renotifyInterval"></a>

```go
RenotifyInterval *f64
```

- *Type:* *f64

The number of minutes after the last notification before a monitor will re-notify on the current status.

It will only re-notify if it's not resolved.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#renotify_interval | Monitor#renotify_interval}

---

##### `RenotifyOccurrences`<sup>Optional</sup> <a name="RenotifyOccurrences" id="@cdktn/provider-datadog.monitor.MonitorConfig.property.renotifyOccurrences"></a>

```go
RenotifyOccurrences *f64
```

- *Type:* *f64

The number of re-notification messages that should be sent on the current status.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#renotify_occurrences | Monitor#renotify_occurrences}

---

##### `RenotifyStatuses`<sup>Optional</sup> <a name="RenotifyStatuses" id="@cdktn/provider-datadog.monitor.MonitorConfig.property.renotifyStatuses"></a>

```go
RenotifyStatuses *[]*string
```

- *Type:* *[]*string

The types of statuses for which re-notification messages should be sent. Valid values are `alert`, `warn`, `no data`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#renotify_statuses | Monitor#renotify_statuses}

---

##### `RequireFullWindow`<sup>Optional</sup> <a name="RequireFullWindow" id="@cdktn/provider-datadog.monitor.MonitorConfig.property.requireFullWindow"></a>

```go
RequireFullWindow interface{}
```

- *Type:* interface{}

A boolean indicating whether this monitor needs a full window of data before it's evaluated.

Datadog strongly recommends you set this to `false` for sparse metrics, otherwise some evaluations may be skipped. If there's a custom_schedule set, `require_full_window` must be false and will be ignored. Defaults to `true`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#require_full_window | Monitor#require_full_window}

---

##### `RestrictedRoles`<sup>Optional</sup> <a name="RestrictedRoles" id="@cdktn/provider-datadog.monitor.MonitorConfig.property.restrictedRoles"></a>

```go
RestrictedRoles *[]*string
```

- *Type:* *[]*string

A list of unique role identifiers to define which roles are allowed to edit the monitor.

Editing a monitor includes any updates to the monitor configuration, monitor deletion, and muting of the monitor for any amount of time. Roles unique identifiers can be pulled from the [Roles API](https://docs.datadoghq.com/api/latest/roles/#list-roles) in the `data.id` field. **Deprecated.** Use `datadog_restriction_policy` resource to manage permission.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#restricted_roles | Monitor#restricted_roles}

---

##### `SchedulingOptions`<sup>Optional</sup> <a name="SchedulingOptions" id="@cdktn/provider-datadog.monitor.MonitorConfig.property.schedulingOptions"></a>

```go
SchedulingOptions MonitorSchedulingOptions
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptions">MonitorSchedulingOptions</a>

scheduling_options block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#scheduling_options | Monitor#scheduling_options}

---

##### `Tags`<sup>Optional</sup> <a name="Tags" id="@cdktn/provider-datadog.monitor.MonitorConfig.property.tags"></a>

```go
Tags *[]*string
```

- *Type:* *[]*string

A list of tags to associate with your monitor.

This can help you categorize and filter monitors in the manage monitors page of the UI. Note: it's not currently possible to filter by these tags when querying via the API

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#tags | Monitor#tags}

---

##### `TimeoutH`<sup>Optional</sup> <a name="TimeoutH" id="@cdktn/provider-datadog.monitor.MonitorConfig.property.timeoutH"></a>

```go
TimeoutH *f64
```

- *Type:* *f64

The number of hours of the monitor not reporting data before it automatically resolves from a triggered state.

The minimum allowed value is 0 hours. The maximum allowed value is 24 hours.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#timeout_h | Monitor#timeout_h}

---

##### `Validate`<sup>Optional</sup> <a name="Validate" id="@cdktn/provider-datadog.monitor.MonitorConfig.property.validate"></a>

```go
Validate interface{}
```

- *Type:* interface{}

If set to `false`, skip the validation call done during plan.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#validate | Monitor#validate}

---

##### `Variables`<sup>Optional</sup> <a name="Variables" id="@cdktn/provider-datadog.monitor.MonitorConfig.property.variables"></a>

```go
Variables MonitorVariables
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariables">MonitorVariables</a>

variables block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#variables | Monitor#variables}

---

### MonitorMonitorThresholds <a name="MonitorMonitorThresholds" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholds"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholds.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

&monitor.MonitorMonitorThresholds {
	Critical: *string,
	CriticalQuery: *string,
	CriticalRecovery: *string,
	CriticalRecoveryQuery: *string,
	Ok: *string,
	Unknown: *string,
	Warning: *string,
	WarningRecovery: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholds.property.critical">Critical</a></code> | <code>*string</code> | The monitor `CRITICAL` threshold. Must be a number. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholds.property.criticalQuery">CriticalQuery</a></code> | <code>*string</code> | Query evaluated as a dynamic `CRITICAL` threshold. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholds.property.criticalRecovery">CriticalRecovery</a></code> | <code>*string</code> | The monitor `CRITICAL` recovery threshold. Must be a number. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholds.property.criticalRecoveryQuery">CriticalRecoveryQuery</a></code> | <code>*string</code> | Query evaluated as a dynamic `CRITICAL` recovery threshold. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholds.property.ok">Ok</a></code> | <code>*string</code> | The monitor `OK` threshold. Only supported in monitor type `service check`. Must be a number. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholds.property.unknown">Unknown</a></code> | <code>*string</code> | The monitor `UNKNOWN` threshold. Only supported in monitor type `service check`. Must be a number. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholds.property.warning">Warning</a></code> | <code>*string</code> | The monitor `WARNING` threshold. Must be a number. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholds.property.warningRecovery">WarningRecovery</a></code> | <code>*string</code> | The monitor `WARNING` recovery threshold. Must be a number. |

---

##### `Critical`<sup>Optional</sup> <a name="Critical" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholds.property.critical"></a>

```go
Critical *string
```

- *Type:* *string

The monitor `CRITICAL` threshold. Must be a number.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#critical | Monitor#critical}

---

##### `CriticalQuery`<sup>Optional</sup> <a name="CriticalQuery" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholds.property.criticalQuery"></a>

```go
CriticalQuery *string
```

- *Type:* *string

Query evaluated as a dynamic `CRITICAL` threshold.

Only supported on metric monitors with a formula query and `options['variables']`. Cannot be combined with static thresholds. This field is in preview.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#critical_query | Monitor#critical_query}

---

##### `CriticalRecovery`<sup>Optional</sup> <a name="CriticalRecovery" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholds.property.criticalRecovery"></a>

```go
CriticalRecovery *string
```

- *Type:* *string

The monitor `CRITICAL` recovery threshold. Must be a number.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#critical_recovery | Monitor#critical_recovery}

---

##### `CriticalRecoveryQuery`<sup>Optional</sup> <a name="CriticalRecoveryQuery" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholds.property.criticalRecoveryQuery"></a>

```go
CriticalRecoveryQuery *string
```

- *Type:* *string

Query evaluated as a dynamic `CRITICAL` recovery threshold.

Only supported on metric monitors with a formula query and `options['variables']`. Cannot be combined with static thresholds. This field is in preview.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#critical_recovery_query | Monitor#critical_recovery_query}

---

##### `Ok`<sup>Optional</sup> <a name="Ok" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholds.property.ok"></a>

```go
Ok *string
```

- *Type:* *string

The monitor `OK` threshold. Only supported in monitor type `service check`. Must be a number.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#ok | Monitor#ok}

---

##### `Unknown`<sup>Optional</sup> <a name="Unknown" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholds.property.unknown"></a>

```go
Unknown *string
```

- *Type:* *string

The monitor `UNKNOWN` threshold. Only supported in monitor type `service check`. Must be a number.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#unknown | Monitor#unknown}

---

##### `Warning`<sup>Optional</sup> <a name="Warning" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholds.property.warning"></a>

```go
Warning *string
```

- *Type:* *string

The monitor `WARNING` threshold. Must be a number.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#warning | Monitor#warning}

---

##### `WarningRecovery`<sup>Optional</sup> <a name="WarningRecovery" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholds.property.warningRecovery"></a>

```go
WarningRecovery *string
```

- *Type:* *string

The monitor `WARNING` recovery threshold. Must be a number.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#warning_recovery | Monitor#warning_recovery}

---

### MonitorMonitorThresholdWindows <a name="MonitorMonitorThresholdWindows" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindows"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindows.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

&monitor.MonitorMonitorThresholdWindows {
	RecoveryWindow: *string,
	TriggerWindow: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindows.property.recoveryWindow">RecoveryWindow</a></code> | <code>*string</code> | Describes how long an anomalous metric must be normal before the alert recovers. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindows.property.triggerWindow">TriggerWindow</a></code> | <code>*string</code> | Describes how long a metric must be anomalous before an alert triggers. |

---

##### `RecoveryWindow`<sup>Optional</sup> <a name="RecoveryWindow" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindows.property.recoveryWindow"></a>

```go
RecoveryWindow *string
```

- *Type:* *string

Describes how long an anomalous metric must be normal before the alert recovers.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#recovery_window | Monitor#recovery_window}

---

##### `TriggerWindow`<sup>Optional</sup> <a name="TriggerWindow" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindows.property.triggerWindow"></a>

```go
TriggerWindow *string
```

- *Type:* *string

Describes how long a metric must be anomalous before an alert triggers.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#trigger_window | Monitor#trigger_window}

---

### MonitorSchedulingOptions <a name="MonitorSchedulingOptions" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptions.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

&monitor.MonitorSchedulingOptions {
	CustomSchedule: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18.monitor.MonitorSchedulingOptionsCustomSchedule,
	EvaluationWindow: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18.monitor.MonitorSchedulingOptionsEvaluationWindow,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptions.property.customSchedule">CustomSchedule</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomSchedule">MonitorSchedulingOptionsCustomSchedule</a></code> | custom_schedule block. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptions.property.evaluationWindow">EvaluationWindow</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindow">MonitorSchedulingOptionsEvaluationWindow</a></code> | evaluation_window block. |

---

##### `CustomSchedule`<sup>Optional</sup> <a name="CustomSchedule" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptions.property.customSchedule"></a>

```go
CustomSchedule MonitorSchedulingOptionsCustomSchedule
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomSchedule">MonitorSchedulingOptionsCustomSchedule</a>

custom_schedule block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#custom_schedule | Monitor#custom_schedule}

---

##### `EvaluationWindow`<sup>Optional</sup> <a name="EvaluationWindow" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptions.property.evaluationWindow"></a>

```go
EvaluationWindow MonitorSchedulingOptionsEvaluationWindow
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindow">MonitorSchedulingOptionsEvaluationWindow</a>

evaluation_window block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#evaluation_window | Monitor#evaluation_window}

---

### MonitorSchedulingOptionsCustomSchedule <a name="MonitorSchedulingOptionsCustomSchedule" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomSchedule"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomSchedule.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

&monitor.MonitorSchedulingOptionsCustomSchedule {
	Recurrence: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18.monitor.MonitorSchedulingOptionsCustomScheduleRecurrence,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomSchedule.property.recurrence">Recurrence</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrence">MonitorSchedulingOptionsCustomScheduleRecurrence</a></code> | recurrence block. |

---

##### `Recurrence`<sup>Required</sup> <a name="Recurrence" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomSchedule.property.recurrence"></a>

```go
Recurrence MonitorSchedulingOptionsCustomScheduleRecurrence
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrence">MonitorSchedulingOptionsCustomScheduleRecurrence</a>

recurrence block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#recurrence | Monitor#recurrence}

---

### MonitorSchedulingOptionsCustomScheduleRecurrence <a name="MonitorSchedulingOptionsCustomScheduleRecurrence" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrence"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrence.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

&monitor.MonitorSchedulingOptionsCustomScheduleRecurrence {
	Rrule: *string,
	Timezone: *string,
	Start: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrence.property.rrule">Rrule</a></code> | <code>*string</code> | Must be a valid `rrule`. See API docs for supported fields. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrence.property.timezone">Timezone</a></code> | <code>*string</code> | 'tz database' format. Example: `America/New_York` or `UTC`. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrence.property.start">Start</a></code> | <code>*string</code> | Time to start recurrence cycle. Similar to DTSTART. Expected format 'YYYY-MM-DDThh:mm:ss'. |

---

##### `Rrule`<sup>Required</sup> <a name="Rrule" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrence.property.rrule"></a>

```go
Rrule *string
```

- *Type:* *string

Must be a valid `rrule`. See API docs for supported fields.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#rrule | Monitor#rrule}

---

##### `Timezone`<sup>Required</sup> <a name="Timezone" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrence.property.timezone"></a>

```go
Timezone *string
```

- *Type:* *string

'tz database' format. Example: `America/New_York` or `UTC`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#timezone | Monitor#timezone}

---

##### `Start`<sup>Optional</sup> <a name="Start" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrence.property.start"></a>

```go
Start *string
```

- *Type:* *string

Time to start recurrence cycle. Similar to DTSTART. Expected format 'YYYY-MM-DDThh:mm:ss'.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#start | Monitor#start}

---

### MonitorSchedulingOptionsEvaluationWindow <a name="MonitorSchedulingOptionsEvaluationWindow" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindow"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindow.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

&monitor.MonitorSchedulingOptionsEvaluationWindow {
	DayStarts: *string,
	HourStarts: *f64,
	MonthStarts: *f64,
	Timezone: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindow.property.dayStarts">DayStarts</a></code> | <code>*string</code> | The time of the day at which a one day cumulative evaluation window starts. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindow.property.hourStarts">HourStarts</a></code> | <code>*f64</code> | The minute of the hour at which a one hour cumulative evaluation window starts. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindow.property.monthStarts">MonthStarts</a></code> | <code>*f64</code> | The day of the month at which a one month cumulative evaluation window starts. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindow.property.timezone">Timezone</a></code> | <code>*string</code> | The timezone for the cumulative evaluation window start time. |

---

##### `DayStarts`<sup>Optional</sup> <a name="DayStarts" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindow.property.dayStarts"></a>

```go
DayStarts *string
```

- *Type:* *string

The time of the day at which a one day cumulative evaluation window starts.

Must be defined in UTC time in `HH:mm` format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#day_starts | Monitor#day_starts}

---

##### `HourStarts`<sup>Optional</sup> <a name="HourStarts" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindow.property.hourStarts"></a>

```go
HourStarts *f64
```

- *Type:* *f64

The minute of the hour at which a one hour cumulative evaluation window starts.

Must be between 0 and 59.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#hour_starts | Monitor#hour_starts}

---

##### `MonthStarts`<sup>Optional</sup> <a name="MonthStarts" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindow.property.monthStarts"></a>

```go
MonthStarts *f64
```

- *Type:* *f64

The day of the month at which a one month cumulative evaluation window starts.

Must be a value of 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#month_starts | Monitor#month_starts}

---

##### `Timezone`<sup>Optional</sup> <a name="Timezone" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindow.property.timezone"></a>

```go
Timezone *string
```

- *Type:* *string

The timezone for the cumulative evaluation window start time.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#timezone | Monitor#timezone}

---

### MonitorVariables <a name="MonitorVariables" id="@cdktn/provider-datadog.monitor.MonitorVariables"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.monitor.MonitorVariables.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

&monitor.MonitorVariables {
	AggregateAugmentedQuery: interface{},
	AggregateFilteredQuery: interface{},
	CloudCostQuery: interface{},
	DataJobsQuery: interface{},
	DataQualityQuery: interface{},
	EventQuery: interface{},
	MetricQuery: interface{},
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariables.property.aggregateAugmentedQuery">AggregateAugmentedQuery</a></code> | <code>interface{}</code> | aggregate_augmented_query block. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariables.property.aggregateFilteredQuery">AggregateFilteredQuery</a></code> | <code>interface{}</code> | aggregate_filtered_query block. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariables.property.cloudCostQuery">CloudCostQuery</a></code> | <code>interface{}</code> | cloud_cost_query block. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariables.property.dataJobsQuery">DataJobsQuery</a></code> | <code>interface{}</code> | data_jobs_query block. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariables.property.dataQualityQuery">DataQualityQuery</a></code> | <code>interface{}</code> | data_quality_query block. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariables.property.eventQuery">EventQuery</a></code> | <code>interface{}</code> | event_query block. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariables.property.metricQuery">MetricQuery</a></code> | <code>interface{}</code> | metric_query block. |

---

##### `AggregateAugmentedQuery`<sup>Optional</sup> <a name="AggregateAugmentedQuery" id="@cdktn/provider-datadog.monitor.MonitorVariables.property.aggregateAugmentedQuery"></a>

```go
AggregateAugmentedQuery interface{}
```

- *Type:* interface{}

aggregate_augmented_query block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#aggregate_augmented_query | Monitor#aggregate_augmented_query}

---

##### `AggregateFilteredQuery`<sup>Optional</sup> <a name="AggregateFilteredQuery" id="@cdktn/provider-datadog.monitor.MonitorVariables.property.aggregateFilteredQuery"></a>

```go
AggregateFilteredQuery interface{}
```

- *Type:* interface{}

aggregate_filtered_query block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#aggregate_filtered_query | Monitor#aggregate_filtered_query}

---

##### `CloudCostQuery`<sup>Optional</sup> <a name="CloudCostQuery" id="@cdktn/provider-datadog.monitor.MonitorVariables.property.cloudCostQuery"></a>

```go
CloudCostQuery interface{}
```

- *Type:* interface{}

cloud_cost_query block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#cloud_cost_query | Monitor#cloud_cost_query}

---

##### `DataJobsQuery`<sup>Optional</sup> <a name="DataJobsQuery" id="@cdktn/provider-datadog.monitor.MonitorVariables.property.dataJobsQuery"></a>

```go
DataJobsQuery interface{}
```

- *Type:* interface{}

data_jobs_query block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#data_jobs_query | Monitor#data_jobs_query}

---

##### `DataQualityQuery`<sup>Optional</sup> <a name="DataQualityQuery" id="@cdktn/provider-datadog.monitor.MonitorVariables.property.dataQualityQuery"></a>

```go
DataQualityQuery interface{}
```

- *Type:* interface{}

data_quality_query block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#data_quality_query | Monitor#data_quality_query}

---

##### `EventQuery`<sup>Optional</sup> <a name="EventQuery" id="@cdktn/provider-datadog.monitor.MonitorVariables.property.eventQuery"></a>

```go
EventQuery interface{}
```

- *Type:* interface{}

event_query block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#event_query | Monitor#event_query}

---

##### `MetricQuery`<sup>Optional</sup> <a name="MetricQuery" id="@cdktn/provider-datadog.monitor.MonitorVariables.property.metricQuery"></a>

```go
MetricQuery interface{}
```

- *Type:* interface{}

metric_query block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#metric_query | Monitor#metric_query}

---

### MonitorVariablesAggregateAugmentedQuery <a name="MonitorVariablesAggregateAugmentedQuery" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQuery"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQuery.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

&monitor.MonitorVariablesAggregateAugmentedQuery {
	Compute: interface{},
	DataSource: *string,
	GroupBy: interface{},
	JoinCondition: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18.monitor.MonitorVariablesAggregateAugmentedQueryJoinCondition,
	AugmentEventQuery: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18.monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQuery,
	AugmentReferenceTable: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18.monitor.MonitorVariablesAggregateAugmentedQueryAugmentReferenceTable,
	BaseEventQuery: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18.monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQuery,
	BaseMetricsQuery: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18.monitor.MonitorVariablesAggregateAugmentedQueryBaseMetricsQuery,
	Name: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQuery.property.compute">Compute</a></code> | <code>interface{}</code> | compute block. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQuery.property.dataSource">DataSource</a></code> | <code>*string</code> | The data source for aggregate-augmented composite queries. Must be `aggregate_augmented_query`. Valid values are `aggregate_augmented_query`. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQuery.property.groupBy">GroupBy</a></code> | <code>interface{}</code> | group_by block. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQuery.property.joinCondition">JoinCondition</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinCondition">MonitorVariablesAggregateAugmentedQueryJoinCondition</a></code> | join_condition block. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQuery.property.augmentEventQuery">AugmentEventQuery</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQuery">MonitorVariablesAggregateAugmentedQueryAugmentEventQuery</a></code> | augment_event_query block. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQuery.property.augmentReferenceTable">AugmentReferenceTable</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentReferenceTable">MonitorVariablesAggregateAugmentedQueryAugmentReferenceTable</a></code> | augment_reference_table block. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQuery.property.baseEventQuery">BaseEventQuery</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQuery">MonitorVariablesAggregateAugmentedQueryBaseEventQuery</a></code> | base_event_query block. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQuery.property.baseMetricsQuery">BaseMetricsQuery</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseMetricsQuery">MonitorVariablesAggregateAugmentedQueryBaseMetricsQuery</a></code> | base_metrics_query block. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQuery.property.name">Name</a></code> | <code>*string</code> | Name of the query for use in formulas. |

---

##### `Compute`<sup>Required</sup> <a name="Compute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQuery.property.compute"></a>

```go
Compute interface{}
```

- *Type:* interface{}

compute block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#compute | Monitor#compute}

---

##### `DataSource`<sup>Required</sup> <a name="DataSource" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQuery.property.dataSource"></a>

```go
DataSource *string
```

- *Type:* *string

The data source for aggregate-augmented composite queries. Must be `aggregate_augmented_query`. Valid values are `aggregate_augmented_query`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#data_source | Monitor#data_source}

---

##### `GroupBy`<sup>Required</sup> <a name="GroupBy" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQuery.property.groupBy"></a>

```go
GroupBy interface{}
```

- *Type:* interface{}

group_by block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#group_by | Monitor#group_by}

---

##### `JoinCondition`<sup>Required</sup> <a name="JoinCondition" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQuery.property.joinCondition"></a>

```go
JoinCondition MonitorVariablesAggregateAugmentedQueryJoinCondition
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinCondition">MonitorVariablesAggregateAugmentedQueryJoinCondition</a>

join_condition block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#join_condition | Monitor#join_condition}

---

##### `AugmentEventQuery`<sup>Optional</sup> <a name="AugmentEventQuery" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQuery.property.augmentEventQuery"></a>

```go
AugmentEventQuery MonitorVariablesAggregateAugmentedQueryAugmentEventQuery
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQuery">MonitorVariablesAggregateAugmentedQueryAugmentEventQuery</a>

augment_event_query block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#augment_event_query | Monitor#augment_event_query}

---

##### `AugmentReferenceTable`<sup>Optional</sup> <a name="AugmentReferenceTable" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQuery.property.augmentReferenceTable"></a>

```go
AugmentReferenceTable MonitorVariablesAggregateAugmentedQueryAugmentReferenceTable
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentReferenceTable">MonitorVariablesAggregateAugmentedQueryAugmentReferenceTable</a>

augment_reference_table block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#augment_reference_table | Monitor#augment_reference_table}

---

##### `BaseEventQuery`<sup>Optional</sup> <a name="BaseEventQuery" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQuery.property.baseEventQuery"></a>

```go
BaseEventQuery MonitorVariablesAggregateAugmentedQueryBaseEventQuery
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQuery">MonitorVariablesAggregateAugmentedQueryBaseEventQuery</a>

base_event_query block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#base_event_query | Monitor#base_event_query}

---

##### `BaseMetricsQuery`<sup>Optional</sup> <a name="BaseMetricsQuery" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQuery.property.baseMetricsQuery"></a>

```go
BaseMetricsQuery MonitorVariablesAggregateAugmentedQueryBaseMetricsQuery
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseMetricsQuery">MonitorVariablesAggregateAugmentedQueryBaseMetricsQuery</a>

base_metrics_query block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#base_metrics_query | Monitor#base_metrics_query}

---

##### `Name`<sup>Optional</sup> <a name="Name" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQuery.property.name"></a>

```go
Name *string
```

- *Type:* *string

Name of the query for use in formulas.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#name | Monitor#name}

---

### MonitorVariablesAggregateAugmentedQueryAugmentEventQuery <a name="MonitorVariablesAggregateAugmentedQueryAugmentEventQuery" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQuery"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQuery.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

&monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQuery {
	Compute: interface{},
	DataSource: *string,
	Name: *string,
	Search: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18.monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQuerySearch,
	GroupBy: interface{},
	Indexes: *[]*string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQuery.property.compute">Compute</a></code> | <code>interface{}</code> | compute block. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQuery.property.dataSource">DataSource</a></code> | <code>*string</code> | The data source for event platform-based queries. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQuery.property.name">Name</a></code> | <code>*string</code> | The name of query for use in formulas. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQuery.property.search">Search</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQuerySearch">MonitorVariablesAggregateAugmentedQueryAugmentEventQuerySearch</a></code> | search block. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQuery.property.groupBy">GroupBy</a></code> | <code>interface{}</code> | group_by block. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQuery.property.indexes">Indexes</a></code> | <code>*[]*string</code> | An array of index names to query in the stream. |

---

##### `Compute`<sup>Required</sup> <a name="Compute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQuery.property.compute"></a>

```go
Compute interface{}
```

- *Type:* interface{}

compute block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#compute | Monitor#compute}

---

##### `DataSource`<sup>Required</sup> <a name="DataSource" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQuery.property.dataSource"></a>

```go
DataSource *string
```

- *Type:* *string

The data source for event platform-based queries.

Valid values are `rum`, `ci_pipelines`, `ci_tests`, `audit`, `events`, `logs`, `spans`, `database_queries`, `network`, `network_path`, `llm_observability`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#data_source | Monitor#data_source}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQuery.property.name"></a>

```go
Name *string
```

- *Type:* *string

The name of query for use in formulas.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#name | Monitor#name}

---

##### `Search`<sup>Required</sup> <a name="Search" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQuery.property.search"></a>

```go
Search MonitorVariablesAggregateAugmentedQueryAugmentEventQuerySearch
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQuerySearch">MonitorVariablesAggregateAugmentedQueryAugmentEventQuerySearch</a>

search block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#search | Monitor#search}

---

##### `GroupBy`<sup>Optional</sup> <a name="GroupBy" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQuery.property.groupBy"></a>

```go
GroupBy interface{}
```

- *Type:* interface{}

group_by block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#group_by | Monitor#group_by}

---

##### `Indexes`<sup>Optional</sup> <a name="Indexes" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQuery.property.indexes"></a>

```go
Indexes *[]*string
```

- *Type:* *[]*string

An array of index names to query in the stream.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#indexes | Monitor#indexes}

---

### MonitorVariablesAggregateAugmentedQueryAugmentEventQueryCompute <a name="MonitorVariablesAggregateAugmentedQueryAugmentEventQueryCompute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQueryCompute"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQueryCompute.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

&monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQueryCompute {
	Aggregation: *string,
	Interval: *f64,
	Metric: *string,
	Name: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQueryCompute.property.aggregation">Aggregation</a></code> | <code>*string</code> | The aggregation methods for event platform queries. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQueryCompute.property.interval">Interval</a></code> | <code>*f64</code> | A time interval in milliseconds. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQueryCompute.property.metric">Metric</a></code> | <code>*string</code> | The measurable attribute to compute. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQueryCompute.property.name">Name</a></code> | <code>*string</code> | The name assigned to this aggregation when multiple aggregations are defined for a query. |

---

##### `Aggregation`<sup>Required</sup> <a name="Aggregation" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQueryCompute.property.aggregation"></a>

```go
Aggregation *string
```

- *Type:* *string

The aggregation methods for event platform queries.

Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#aggregation | Monitor#aggregation}

---

##### `Interval`<sup>Optional</sup> <a name="Interval" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQueryCompute.property.interval"></a>

```go
Interval *f64
```

- *Type:* *f64

A time interval in milliseconds.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#interval | Monitor#interval}

---

##### `Metric`<sup>Optional</sup> <a name="Metric" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQueryCompute.property.metric"></a>

```go
Metric *string
```

- *Type:* *string

The measurable attribute to compute.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#metric | Monitor#metric}

---

##### `Name`<sup>Optional</sup> <a name="Name" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQueryCompute.property.name"></a>

```go
Name *string
```

- *Type:* *string

The name assigned to this aggregation when multiple aggregations are defined for a query.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#name | Monitor#name}

---

### MonitorVariablesAggregateAugmentedQueryAugmentEventQueryGroupBy <a name="MonitorVariablesAggregateAugmentedQueryAugmentEventQueryGroupBy" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQueryGroupBy"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQueryGroupBy.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

&monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQueryGroupBy {
	Facet: *string,
	Limit: *f64,
	Sort: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18.monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQueryGroupBySort,
	Source: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQueryGroupBy.property.facet">Facet</a></code> | <code>*string</code> | The event facet. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQueryGroupBy.property.limit">Limit</a></code> | <code>*f64</code> | The number of groups to return. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQueryGroupBy.property.sort">Sort</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQueryGroupBySort">MonitorVariablesAggregateAugmentedQueryAugmentEventQueryGroupBySort</a></code> | sort block. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQueryGroupBy.property.source">Source</a></code> | <code>*string</code> | For composite aggregate-augmented queries, identifies which sub-query this group-by facet refers to (for example `filter_query`). |

---

##### `Facet`<sup>Required</sup> <a name="Facet" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQueryGroupBy.property.facet"></a>

```go
Facet *string
```

- *Type:* *string

The event facet.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#facet | Monitor#facet}

---

##### `Limit`<sup>Optional</sup> <a name="Limit" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQueryGroupBy.property.limit"></a>

```go
Limit *f64
```

- *Type:* *f64

The number of groups to return.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#limit | Monitor#limit}

---

##### `Sort`<sup>Optional</sup> <a name="Sort" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQueryGroupBy.property.sort"></a>

```go
Sort MonitorVariablesAggregateAugmentedQueryAugmentEventQueryGroupBySort
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQueryGroupBySort">MonitorVariablesAggregateAugmentedQueryAugmentEventQueryGroupBySort</a>

sort block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#sort | Monitor#sort}

---

##### `Source`<sup>Optional</sup> <a name="Source" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQueryGroupBy.property.source"></a>

```go
Source *string
```

- *Type:* *string

For composite aggregate-augmented queries, identifies which sub-query this group-by facet refers to (for example `filter_query`).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#source | Monitor#source}

---

### MonitorVariablesAggregateAugmentedQueryAugmentEventQueryGroupBySort <a name="MonitorVariablesAggregateAugmentedQueryAugmentEventQueryGroupBySort" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQueryGroupBySort"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQueryGroupBySort.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

&monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQueryGroupBySort {
	Aggregation: *string,
	Metric: *string,
	Order: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQueryGroupBySort.property.aggregation">Aggregation</a></code> | <code>*string</code> | The aggregation methods for the event platform queries. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQueryGroupBySort.property.metric">Metric</a></code> | <code>*string</code> | The metric used for sorting group by results. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQueryGroupBySort.property.order">Order</a></code> | <code>*string</code> | Direction of sort. Valid values are `asc`, `desc`. |

---

##### `Aggregation`<sup>Required</sup> <a name="Aggregation" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQueryGroupBySort.property.aggregation"></a>

```go
Aggregation *string
```

- *Type:* *string

The aggregation methods for the event platform queries.

Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#aggregation | Monitor#aggregation}

---

##### `Metric`<sup>Optional</sup> <a name="Metric" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQueryGroupBySort.property.metric"></a>

```go
Metric *string
```

- *Type:* *string

The metric used for sorting group by results.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#metric | Monitor#metric}

---

##### `Order`<sup>Optional</sup> <a name="Order" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQueryGroupBySort.property.order"></a>

```go
Order *string
```

- *Type:* *string

Direction of sort. Valid values are `asc`, `desc`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#order | Monitor#order}

---

### MonitorVariablesAggregateAugmentedQueryAugmentEventQuerySearch <a name="MonitorVariablesAggregateAugmentedQueryAugmentEventQuerySearch" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQuerySearch"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQuerySearch.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

&monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQuerySearch {
	Query: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQuerySearch.property.query">Query</a></code> | <code>*string</code> | The events search string. |

---

##### `Query`<sup>Required</sup> <a name="Query" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQuerySearch.property.query"></a>

```go
Query *string
```

- *Type:* *string

The events search string.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#query | Monitor#query}

---

### MonitorVariablesAggregateAugmentedQueryAugmentReferenceTable <a name="MonitorVariablesAggregateAugmentedQueryAugmentReferenceTable" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentReferenceTable"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentReferenceTable.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

&monitor.MonitorVariablesAggregateAugmentedQueryAugmentReferenceTable {
	DataSource: *string,
	TableName: *string,
	Columns: interface{},
	Name: *string,
	QueryFilter: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentReferenceTable.property.dataSource">DataSource</a></code> | <code>*string</code> | Must be `reference_table`. Valid values are `reference_table`. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentReferenceTable.property.tableName">TableName</a></code> | <code>*string</code> | Name of the reference table. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentReferenceTable.property.columns">Columns</a></code> | <code>interface{}</code> | columns block. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentReferenceTable.property.name">Name</a></code> | <code>*string</code> | Name of the augment sub-query. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentReferenceTable.property.queryFilter">QueryFilter</a></code> | <code>*string</code> | Optional filter expression for the reference table query. |

---

##### `DataSource`<sup>Required</sup> <a name="DataSource" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentReferenceTable.property.dataSource"></a>

```go
DataSource *string
```

- *Type:* *string

Must be `reference_table`. Valid values are `reference_table`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#data_source | Monitor#data_source}

---

##### `TableName`<sup>Required</sup> <a name="TableName" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentReferenceTable.property.tableName"></a>

```go
TableName *string
```

- *Type:* *string

Name of the reference table.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#table_name | Monitor#table_name}

---

##### `Columns`<sup>Optional</sup> <a name="Columns" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentReferenceTable.property.columns"></a>

```go
Columns interface{}
```

- *Type:* interface{}

columns block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#columns | Monitor#columns}

---

##### `Name`<sup>Optional</sup> <a name="Name" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentReferenceTable.property.name"></a>

```go
Name *string
```

- *Type:* *string

Name of the augment sub-query.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#name | Monitor#name}

---

##### `QueryFilter`<sup>Optional</sup> <a name="QueryFilter" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentReferenceTable.property.queryFilter"></a>

```go
QueryFilter *string
```

- *Type:* *string

Optional filter expression for the reference table query.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#query_filter | Monitor#query_filter}

---

### MonitorVariablesAggregateAugmentedQueryAugmentReferenceTableColumns <a name="MonitorVariablesAggregateAugmentedQueryAugmentReferenceTableColumns" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentReferenceTableColumns"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentReferenceTableColumns.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

&monitor.MonitorVariablesAggregateAugmentedQueryAugmentReferenceTableColumns {
	Name: *string,
	Alias: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentReferenceTableColumns.property.name">Name</a></code> | <code>*string</code> | Reference table column name. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentReferenceTableColumns.property.alias">Alias</a></code> | <code>*string</code> | Optional alias for the column. |

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentReferenceTableColumns.property.name"></a>

```go
Name *string
```

- *Type:* *string

Reference table column name.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#name | Monitor#name}

---

##### `Alias`<sup>Optional</sup> <a name="Alias" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentReferenceTableColumns.property.alias"></a>

```go
Alias *string
```

- *Type:* *string

Optional alias for the column.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#alias | Monitor#alias}

---

### MonitorVariablesAggregateAugmentedQueryBaseEventQuery <a name="MonitorVariablesAggregateAugmentedQueryBaseEventQuery" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQuery"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQuery.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

&monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQuery {
	Compute: interface{},
	DataSource: *string,
	Name: *string,
	Search: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18.monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQuerySearch,
	GroupBy: interface{},
	Indexes: *[]*string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQuery.property.compute">Compute</a></code> | <code>interface{}</code> | compute block. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQuery.property.dataSource">DataSource</a></code> | <code>*string</code> | The data source for event platform-based queries. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQuery.property.name">Name</a></code> | <code>*string</code> | The name of query for use in formulas. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQuery.property.search">Search</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQuerySearch">MonitorVariablesAggregateAugmentedQueryBaseEventQuerySearch</a></code> | search block. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQuery.property.groupBy">GroupBy</a></code> | <code>interface{}</code> | group_by block. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQuery.property.indexes">Indexes</a></code> | <code>*[]*string</code> | An array of index names to query in the stream. |

---

##### `Compute`<sup>Required</sup> <a name="Compute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQuery.property.compute"></a>

```go
Compute interface{}
```

- *Type:* interface{}

compute block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#compute | Monitor#compute}

---

##### `DataSource`<sup>Required</sup> <a name="DataSource" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQuery.property.dataSource"></a>

```go
DataSource *string
```

- *Type:* *string

The data source for event platform-based queries.

Valid values are `rum`, `ci_pipelines`, `ci_tests`, `audit`, `events`, `logs`, `spans`, `database_queries`, `network`, `network_path`, `llm_observability`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#data_source | Monitor#data_source}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQuery.property.name"></a>

```go
Name *string
```

- *Type:* *string

The name of query for use in formulas.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#name | Monitor#name}

---

##### `Search`<sup>Required</sup> <a name="Search" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQuery.property.search"></a>

```go
Search MonitorVariablesAggregateAugmentedQueryBaseEventQuerySearch
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQuerySearch">MonitorVariablesAggregateAugmentedQueryBaseEventQuerySearch</a>

search block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#search | Monitor#search}

---

##### `GroupBy`<sup>Optional</sup> <a name="GroupBy" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQuery.property.groupBy"></a>

```go
GroupBy interface{}
```

- *Type:* interface{}

group_by block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#group_by | Monitor#group_by}

---

##### `Indexes`<sup>Optional</sup> <a name="Indexes" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQuery.property.indexes"></a>

```go
Indexes *[]*string
```

- *Type:* *[]*string

An array of index names to query in the stream.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#indexes | Monitor#indexes}

---

### MonitorVariablesAggregateAugmentedQueryBaseEventQueryCompute <a name="MonitorVariablesAggregateAugmentedQueryBaseEventQueryCompute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQueryCompute"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQueryCompute.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

&monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQueryCompute {
	Aggregation: *string,
	Interval: *f64,
	Metric: *string,
	Name: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQueryCompute.property.aggregation">Aggregation</a></code> | <code>*string</code> | The aggregation methods for event platform queries. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQueryCompute.property.interval">Interval</a></code> | <code>*f64</code> | A time interval in milliseconds. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQueryCompute.property.metric">Metric</a></code> | <code>*string</code> | The measurable attribute to compute. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQueryCompute.property.name">Name</a></code> | <code>*string</code> | The name assigned to this aggregation when multiple aggregations are defined for a query. |

---

##### `Aggregation`<sup>Required</sup> <a name="Aggregation" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQueryCompute.property.aggregation"></a>

```go
Aggregation *string
```

- *Type:* *string

The aggregation methods for event platform queries.

Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#aggregation | Monitor#aggregation}

---

##### `Interval`<sup>Optional</sup> <a name="Interval" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQueryCompute.property.interval"></a>

```go
Interval *f64
```

- *Type:* *f64

A time interval in milliseconds.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#interval | Monitor#interval}

---

##### `Metric`<sup>Optional</sup> <a name="Metric" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQueryCompute.property.metric"></a>

```go
Metric *string
```

- *Type:* *string

The measurable attribute to compute.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#metric | Monitor#metric}

---

##### `Name`<sup>Optional</sup> <a name="Name" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQueryCompute.property.name"></a>

```go
Name *string
```

- *Type:* *string

The name assigned to this aggregation when multiple aggregations are defined for a query.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#name | Monitor#name}

---

### MonitorVariablesAggregateAugmentedQueryBaseEventQueryGroupBy <a name="MonitorVariablesAggregateAugmentedQueryBaseEventQueryGroupBy" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQueryGroupBy"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQueryGroupBy.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

&monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQueryGroupBy {
	Facet: *string,
	Limit: *f64,
	Sort: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18.monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQueryGroupBySort,
	Source: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQueryGroupBy.property.facet">Facet</a></code> | <code>*string</code> | The event facet. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQueryGroupBy.property.limit">Limit</a></code> | <code>*f64</code> | The number of groups to return. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQueryGroupBy.property.sort">Sort</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQueryGroupBySort">MonitorVariablesAggregateAugmentedQueryBaseEventQueryGroupBySort</a></code> | sort block. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQueryGroupBy.property.source">Source</a></code> | <code>*string</code> | For composite aggregate-augmented queries, identifies which sub-query this group-by facet refers to (for example `filter_query`). |

---

##### `Facet`<sup>Required</sup> <a name="Facet" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQueryGroupBy.property.facet"></a>

```go
Facet *string
```

- *Type:* *string

The event facet.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#facet | Monitor#facet}

---

##### `Limit`<sup>Optional</sup> <a name="Limit" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQueryGroupBy.property.limit"></a>

```go
Limit *f64
```

- *Type:* *f64

The number of groups to return.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#limit | Monitor#limit}

---

##### `Sort`<sup>Optional</sup> <a name="Sort" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQueryGroupBy.property.sort"></a>

```go
Sort MonitorVariablesAggregateAugmentedQueryBaseEventQueryGroupBySort
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQueryGroupBySort">MonitorVariablesAggregateAugmentedQueryBaseEventQueryGroupBySort</a>

sort block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#sort | Monitor#sort}

---

##### `Source`<sup>Optional</sup> <a name="Source" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQueryGroupBy.property.source"></a>

```go
Source *string
```

- *Type:* *string

For composite aggregate-augmented queries, identifies which sub-query this group-by facet refers to (for example `filter_query`).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#source | Monitor#source}

---

### MonitorVariablesAggregateAugmentedQueryBaseEventQueryGroupBySort <a name="MonitorVariablesAggregateAugmentedQueryBaseEventQueryGroupBySort" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQueryGroupBySort"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQueryGroupBySort.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

&monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQueryGroupBySort {
	Aggregation: *string,
	Metric: *string,
	Order: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQueryGroupBySort.property.aggregation">Aggregation</a></code> | <code>*string</code> | The aggregation methods for the event platform queries. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQueryGroupBySort.property.metric">Metric</a></code> | <code>*string</code> | The metric used for sorting group by results. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQueryGroupBySort.property.order">Order</a></code> | <code>*string</code> | Direction of sort. Valid values are `asc`, `desc`. |

---

##### `Aggregation`<sup>Required</sup> <a name="Aggregation" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQueryGroupBySort.property.aggregation"></a>

```go
Aggregation *string
```

- *Type:* *string

The aggregation methods for the event platform queries.

Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#aggregation | Monitor#aggregation}

---

##### `Metric`<sup>Optional</sup> <a name="Metric" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQueryGroupBySort.property.metric"></a>

```go
Metric *string
```

- *Type:* *string

The metric used for sorting group by results.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#metric | Monitor#metric}

---

##### `Order`<sup>Optional</sup> <a name="Order" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQueryGroupBySort.property.order"></a>

```go
Order *string
```

- *Type:* *string

Direction of sort. Valid values are `asc`, `desc`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#order | Monitor#order}

---

### MonitorVariablesAggregateAugmentedQueryBaseEventQuerySearch <a name="MonitorVariablesAggregateAugmentedQueryBaseEventQuerySearch" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQuerySearch"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQuerySearch.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

&monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQuerySearch {
	Query: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQuerySearch.property.query">Query</a></code> | <code>*string</code> | The events search string. |

---

##### `Query`<sup>Required</sup> <a name="Query" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQuerySearch.property.query"></a>

```go
Query *string
```

- *Type:* *string

The events search string.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#query | Monitor#query}

---

### MonitorVariablesAggregateAugmentedQueryBaseMetricsQuery <a name="MonitorVariablesAggregateAugmentedQueryBaseMetricsQuery" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseMetricsQuery"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseMetricsQuery.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

&monitor.MonitorVariablesAggregateAugmentedQueryBaseMetricsQuery {
	DataSource: *string,
	Query: *string,
	Aggregator: *string,
	Name: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseMetricsQuery.property.dataSource">DataSource</a></code> | <code>*string</code> | The data source for metrics queries. Valid values are `metrics`, `cloud_cost`, `datadog_usage`. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseMetricsQuery.property.query">Query</a></code> | <code>*string</code> | The metrics query definition. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseMetricsQuery.property.aggregator">Aggregator</a></code> | <code>*string</code> | The aggregation method for metrics queries. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseMetricsQuery.property.name">Name</a></code> | <code>*string</code> | The name of the query for use in formulas. |

---

##### `DataSource`<sup>Required</sup> <a name="DataSource" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseMetricsQuery.property.dataSource"></a>

```go
DataSource *string
```

- *Type:* *string

The data source for metrics queries. Valid values are `metrics`, `cloud_cost`, `datadog_usage`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#data_source | Monitor#data_source}

---

##### `Query`<sup>Required</sup> <a name="Query" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseMetricsQuery.property.query"></a>

```go
Query *string
```

- *Type:* *string

The metrics query definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#query | Monitor#query}

---

##### `Aggregator`<sup>Optional</sup> <a name="Aggregator" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseMetricsQuery.property.aggregator"></a>

```go
Aggregator *string
```

- *Type:* *string

The aggregation method for metrics queries.

Valid values are `avg`, `min`, `max`, `sum`, `last`, `mean`, `area`, `l2norm`, `percentile`, `stddev`, `count_unique`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#aggregator | Monitor#aggregator}

---

##### `Name`<sup>Optional</sup> <a name="Name" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseMetricsQuery.property.name"></a>

```go
Name *string
```

- *Type:* *string

The name of the query for use in formulas.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#name | Monitor#name}

---

### MonitorVariablesAggregateAugmentedQueryCompute <a name="MonitorVariablesAggregateAugmentedQueryCompute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryCompute"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryCompute.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

&monitor.MonitorVariablesAggregateAugmentedQueryCompute {
	Aggregation: *string,
	Interval: *f64,
	Metric: *string,
	Name: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryCompute.property.aggregation">Aggregation</a></code> | <code>*string</code> | The aggregation methods for compute steps. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryCompute.property.interval">Interval</a></code> | <code>*f64</code> | A time interval in milliseconds. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryCompute.property.metric">Metric</a></code> | <code>*string</code> | The measurable attribute to compute. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryCompute.property.name">Name</a></code> | <code>*string</code> | The name assigned to this aggregation when multiple aggregations are defined. |

---

##### `Aggregation`<sup>Required</sup> <a name="Aggregation" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryCompute.property.aggregation"></a>

```go
Aggregation *string
```

- *Type:* *string

The aggregation methods for compute steps.

Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#aggregation | Monitor#aggregation}

---

##### `Interval`<sup>Optional</sup> <a name="Interval" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryCompute.property.interval"></a>

```go
Interval *f64
```

- *Type:* *f64

A time interval in milliseconds.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#interval | Monitor#interval}

---

##### `Metric`<sup>Optional</sup> <a name="Metric" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryCompute.property.metric"></a>

```go
Metric *string
```

- *Type:* *string

The measurable attribute to compute.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#metric | Monitor#metric}

---

##### `Name`<sup>Optional</sup> <a name="Name" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryCompute.property.name"></a>

```go
Name *string
```

- *Type:* *string

The name assigned to this aggregation when multiple aggregations are defined.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#name | Monitor#name}

---

### MonitorVariablesAggregateAugmentedQueryGroupBy <a name="MonitorVariablesAggregateAugmentedQueryGroupBy" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryGroupBy"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryGroupBy.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

&monitor.MonitorVariablesAggregateAugmentedQueryGroupBy {
	Facet: *string,
	Limit: *f64,
	Sort: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18.monitor.MonitorVariablesAggregateAugmentedQueryGroupBySort,
	Source: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryGroupBy.property.facet">Facet</a></code> | <code>*string</code> | The facet to group by. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryGroupBy.property.limit">Limit</a></code> | <code>*f64</code> | The number of groups to return. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryGroupBy.property.sort">Sort</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryGroupBySort">MonitorVariablesAggregateAugmentedQueryGroupBySort</a></code> | sort block. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryGroupBy.property.source">Source</a></code> | <code>*string</code> | Identifies which sub-query this facet refers to (for example `filter_query`). |

---

##### `Facet`<sup>Required</sup> <a name="Facet" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryGroupBy.property.facet"></a>

```go
Facet *string
```

- *Type:* *string

The facet to group by.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#facet | Monitor#facet}

---

##### `Limit`<sup>Optional</sup> <a name="Limit" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryGroupBy.property.limit"></a>

```go
Limit *f64
```

- *Type:* *f64

The number of groups to return.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#limit | Monitor#limit}

---

##### `Sort`<sup>Optional</sup> <a name="Sort" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryGroupBy.property.sort"></a>

```go
Sort MonitorVariablesAggregateAugmentedQueryGroupBySort
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryGroupBySort">MonitorVariablesAggregateAugmentedQueryGroupBySort</a>

sort block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#sort | Monitor#sort}

---

##### `Source`<sup>Optional</sup> <a name="Source" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryGroupBy.property.source"></a>

```go
Source *string
```

- *Type:* *string

Identifies which sub-query this facet refers to (for example `filter_query`).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#source | Monitor#source}

---

### MonitorVariablesAggregateAugmentedQueryGroupBySort <a name="MonitorVariablesAggregateAugmentedQueryGroupBySort" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryGroupBySort"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryGroupBySort.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

&monitor.MonitorVariablesAggregateAugmentedQueryGroupBySort {
	Aggregation: *string,
	Metric: *string,
	Order: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryGroupBySort.property.aggregation">Aggregation</a></code> | <code>*string</code> | The aggregation methods for sorting. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryGroupBySort.property.metric">Metric</a></code> | <code>*string</code> | The metric used for sorting group by results. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryGroupBySort.property.order">Order</a></code> | <code>*string</code> | Direction of sort. Valid values are `asc`, `desc`. |

---

##### `Aggregation`<sup>Required</sup> <a name="Aggregation" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryGroupBySort.property.aggregation"></a>

```go
Aggregation *string
```

- *Type:* *string

The aggregation methods for sorting.

Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#aggregation | Monitor#aggregation}

---

##### `Metric`<sup>Optional</sup> <a name="Metric" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryGroupBySort.property.metric"></a>

```go
Metric *string
```

- *Type:* *string

The metric used for sorting group by results.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#metric | Monitor#metric}

---

##### `Order`<sup>Optional</sup> <a name="Order" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryGroupBySort.property.order"></a>

```go
Order *string
```

- *Type:* *string

Direction of sort. Valid values are `asc`, `desc`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#order | Monitor#order}

---

### MonitorVariablesAggregateAugmentedQueryJoinCondition <a name="MonitorVariablesAggregateAugmentedQueryJoinCondition" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinCondition"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinCondition.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

&monitor.MonitorVariablesAggregateAugmentedQueryJoinCondition {
	AugmentAttribute: *string,
	BaseAttribute: *string,
	JoinType: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinCondition.property.augmentAttribute">AugmentAttribute</a></code> | <code>*string</code> | Attribute from the augment query to join on. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinCondition.property.baseAttribute">BaseAttribute</a></code> | <code>*string</code> | Attribute from the base query to join on. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinCondition.property.joinType">JoinType</a></code> | <code>*string</code> | Join type (for example `inner`). Valid values are `inner`, `left`. |

---

##### `AugmentAttribute`<sup>Required</sup> <a name="AugmentAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinCondition.property.augmentAttribute"></a>

```go
AugmentAttribute *string
```

- *Type:* *string

Attribute from the augment query to join on.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#augment_attribute | Monitor#augment_attribute}

---

##### `BaseAttribute`<sup>Required</sup> <a name="BaseAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinCondition.property.baseAttribute"></a>

```go
BaseAttribute *string
```

- *Type:* *string

Attribute from the base query to join on.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#base_attribute | Monitor#base_attribute}

---

##### `JoinType`<sup>Required</sup> <a name="JoinType" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinCondition.property.joinType"></a>

```go
JoinType *string
```

- *Type:* *string

Join type (for example `inner`). Valid values are `inner`, `left`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#join_type | Monitor#join_type}

---

### MonitorVariablesAggregateFilteredQuery <a name="MonitorVariablesAggregateFilteredQuery" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQuery"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQuery.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

&monitor.MonitorVariablesAggregateFilteredQuery {
	DataSource: *string,
	Filters: interface{},
	BaseEventQuery: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQuery,
	BaseMetricsQuery: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQuery,
	Compute: interface{},
	FilterEventQuery: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18.monitor.MonitorVariablesAggregateFilteredQueryFilterEventQuery,
	FilterReferenceTable: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTable,
	GroupBy: interface{},
	Name: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQuery.property.dataSource">DataSource</a></code> | <code>*string</code> | The data source for aggregate-filtered composite queries. Must be `aggregate_filtered_query`. Valid values are `aggregate_filtered_query`. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQuery.property.filters">Filters</a></code> | <code>interface{}</code> | filters block. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQuery.property.baseEventQuery">BaseEventQuery</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQuery">MonitorVariablesAggregateFilteredQueryBaseEventQuery</a></code> | base_event_query block. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQuery.property.baseMetricsQuery">BaseMetricsQuery</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQuery">MonitorVariablesAggregateFilteredQueryBaseMetricsQuery</a></code> | base_metrics_query block. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQuery.property.compute">Compute</a></code> | <code>interface{}</code> | compute block. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQuery.property.filterEventQuery">FilterEventQuery</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterEventQuery">MonitorVariablesAggregateFilteredQueryFilterEventQuery</a></code> | filter_event_query block. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQuery.property.filterReferenceTable">FilterReferenceTable</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTable">MonitorVariablesAggregateFilteredQueryFilterReferenceTable</a></code> | filter_reference_table block. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQuery.property.groupBy">GroupBy</a></code> | <code>interface{}</code> | group_by block. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQuery.property.name">Name</a></code> | <code>*string</code> | Name of the query for use in formulas. |

---

##### `DataSource`<sup>Required</sup> <a name="DataSource" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQuery.property.dataSource"></a>

```go
DataSource *string
```

- *Type:* *string

The data source for aggregate-filtered composite queries. Must be `aggregate_filtered_query`. Valid values are `aggregate_filtered_query`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#data_source | Monitor#data_source}

---

##### `Filters`<sup>Required</sup> <a name="Filters" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQuery.property.filters"></a>

```go
Filters interface{}
```

- *Type:* interface{}

filters block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#filters | Monitor#filters}

---

##### `BaseEventQuery`<sup>Optional</sup> <a name="BaseEventQuery" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQuery.property.baseEventQuery"></a>

```go
BaseEventQuery MonitorVariablesAggregateFilteredQueryBaseEventQuery
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQuery">MonitorVariablesAggregateFilteredQueryBaseEventQuery</a>

base_event_query block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#base_event_query | Monitor#base_event_query}

---

##### `BaseMetricsQuery`<sup>Optional</sup> <a name="BaseMetricsQuery" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQuery.property.baseMetricsQuery"></a>

```go
BaseMetricsQuery MonitorVariablesAggregateFilteredQueryBaseMetricsQuery
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQuery">MonitorVariablesAggregateFilteredQueryBaseMetricsQuery</a>

base_metrics_query block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#base_metrics_query | Monitor#base_metrics_query}

---

##### `Compute`<sup>Optional</sup> <a name="Compute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQuery.property.compute"></a>

```go
Compute interface{}
```

- *Type:* interface{}

compute block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#compute | Monitor#compute}

---

##### `FilterEventQuery`<sup>Optional</sup> <a name="FilterEventQuery" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQuery.property.filterEventQuery"></a>

```go
FilterEventQuery MonitorVariablesAggregateFilteredQueryFilterEventQuery
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterEventQuery">MonitorVariablesAggregateFilteredQueryFilterEventQuery</a>

filter_event_query block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#filter_event_query | Monitor#filter_event_query}

---

##### `FilterReferenceTable`<sup>Optional</sup> <a name="FilterReferenceTable" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQuery.property.filterReferenceTable"></a>

```go
FilterReferenceTable MonitorVariablesAggregateFilteredQueryFilterReferenceTable
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTable">MonitorVariablesAggregateFilteredQueryFilterReferenceTable</a>

filter_reference_table block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#filter_reference_table | Monitor#filter_reference_table}

---

##### `GroupBy`<sup>Optional</sup> <a name="GroupBy" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQuery.property.groupBy"></a>

```go
GroupBy interface{}
```

- *Type:* interface{}

group_by block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#group_by | Monitor#group_by}

---

##### `Name`<sup>Optional</sup> <a name="Name" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQuery.property.name"></a>

```go
Name *string
```

- *Type:* *string

Name of the query for use in formulas.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#name | Monitor#name}

---

### MonitorVariablesAggregateFilteredQueryBaseEventQuery <a name="MonitorVariablesAggregateFilteredQueryBaseEventQuery" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQuery"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQuery.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

&monitor.MonitorVariablesAggregateFilteredQueryBaseEventQuery {
	Compute: interface{},
	DataSource: *string,
	Name: *string,
	Search: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQuerySearch,
	GroupBy: interface{},
	Indexes: *[]*string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQuery.property.compute">Compute</a></code> | <code>interface{}</code> | compute block. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQuery.property.dataSource">DataSource</a></code> | <code>*string</code> | The data source for event platform-based queries. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQuery.property.name">Name</a></code> | <code>*string</code> | The name of query for use in formulas. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQuery.property.search">Search</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQuerySearch">MonitorVariablesAggregateFilteredQueryBaseEventQuerySearch</a></code> | search block. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQuery.property.groupBy">GroupBy</a></code> | <code>interface{}</code> | group_by block. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQuery.property.indexes">Indexes</a></code> | <code>*[]*string</code> | An array of index names to query in the stream. |

---

##### `Compute`<sup>Required</sup> <a name="Compute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQuery.property.compute"></a>

```go
Compute interface{}
```

- *Type:* interface{}

compute block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#compute | Monitor#compute}

---

##### `DataSource`<sup>Required</sup> <a name="DataSource" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQuery.property.dataSource"></a>

```go
DataSource *string
```

- *Type:* *string

The data source for event platform-based queries.

Valid values are `rum`, `ci_pipelines`, `ci_tests`, `audit`, `events`, `logs`, `spans`, `database_queries`, `network`, `network_path`, `llm_observability`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#data_source | Monitor#data_source}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQuery.property.name"></a>

```go
Name *string
```

- *Type:* *string

The name of query for use in formulas.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#name | Monitor#name}

---

##### `Search`<sup>Required</sup> <a name="Search" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQuery.property.search"></a>

```go
Search MonitorVariablesAggregateFilteredQueryBaseEventQuerySearch
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQuerySearch">MonitorVariablesAggregateFilteredQueryBaseEventQuerySearch</a>

search block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#search | Monitor#search}

---

##### `GroupBy`<sup>Optional</sup> <a name="GroupBy" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQuery.property.groupBy"></a>

```go
GroupBy interface{}
```

- *Type:* interface{}

group_by block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#group_by | Monitor#group_by}

---

##### `Indexes`<sup>Optional</sup> <a name="Indexes" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQuery.property.indexes"></a>

```go
Indexes *[]*string
```

- *Type:* *[]*string

An array of index names to query in the stream.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#indexes | Monitor#indexes}

---

### MonitorVariablesAggregateFilteredQueryBaseEventQueryCompute <a name="MonitorVariablesAggregateFilteredQueryBaseEventQueryCompute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryCompute"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryCompute.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

&monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryCompute {
	Aggregation: *string,
	Interval: *f64,
	Metric: *string,
	Name: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryCompute.property.aggregation">Aggregation</a></code> | <code>*string</code> | The aggregation methods for event platform queries. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryCompute.property.interval">Interval</a></code> | <code>*f64</code> | A time interval in milliseconds. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryCompute.property.metric">Metric</a></code> | <code>*string</code> | The measurable attribute to compute. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryCompute.property.name">Name</a></code> | <code>*string</code> | The name assigned to this aggregation when multiple aggregations are defined for a query. |

---

##### `Aggregation`<sup>Required</sup> <a name="Aggregation" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryCompute.property.aggregation"></a>

```go
Aggregation *string
```

- *Type:* *string

The aggregation methods for event platform queries.

Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#aggregation | Monitor#aggregation}

---

##### `Interval`<sup>Optional</sup> <a name="Interval" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryCompute.property.interval"></a>

```go
Interval *f64
```

- *Type:* *f64

A time interval in milliseconds.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#interval | Monitor#interval}

---

##### `Metric`<sup>Optional</sup> <a name="Metric" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryCompute.property.metric"></a>

```go
Metric *string
```

- *Type:* *string

The measurable attribute to compute.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#metric | Monitor#metric}

---

##### `Name`<sup>Optional</sup> <a name="Name" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryCompute.property.name"></a>

```go
Name *string
```

- *Type:* *string

The name assigned to this aggregation when multiple aggregations are defined for a query.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#name | Monitor#name}

---

### MonitorVariablesAggregateFilteredQueryBaseEventQueryGroupBy <a name="MonitorVariablesAggregateFilteredQueryBaseEventQueryGroupBy" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryGroupBy"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryGroupBy.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

&monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryGroupBy {
	Facet: *string,
	Limit: *f64,
	Sort: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryGroupBySort,
	Source: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryGroupBy.property.facet">Facet</a></code> | <code>*string</code> | The event facet. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryGroupBy.property.limit">Limit</a></code> | <code>*f64</code> | The number of groups to return. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryGroupBy.property.sort">Sort</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryGroupBySort">MonitorVariablesAggregateFilteredQueryBaseEventQueryGroupBySort</a></code> | sort block. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryGroupBy.property.source">Source</a></code> | <code>*string</code> | For composite aggregate-augmented queries, identifies which sub-query this group-by facet refers to (for example `filter_query`). |

---

##### `Facet`<sup>Required</sup> <a name="Facet" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryGroupBy.property.facet"></a>

```go
Facet *string
```

- *Type:* *string

The event facet.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#facet | Monitor#facet}

---

##### `Limit`<sup>Optional</sup> <a name="Limit" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryGroupBy.property.limit"></a>

```go
Limit *f64
```

- *Type:* *f64

The number of groups to return.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#limit | Monitor#limit}

---

##### `Sort`<sup>Optional</sup> <a name="Sort" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryGroupBy.property.sort"></a>

```go
Sort MonitorVariablesAggregateFilteredQueryBaseEventQueryGroupBySort
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryGroupBySort">MonitorVariablesAggregateFilteredQueryBaseEventQueryGroupBySort</a>

sort block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#sort | Monitor#sort}

---

##### `Source`<sup>Optional</sup> <a name="Source" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryGroupBy.property.source"></a>

```go
Source *string
```

- *Type:* *string

For composite aggregate-augmented queries, identifies which sub-query this group-by facet refers to (for example `filter_query`).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#source | Monitor#source}

---

### MonitorVariablesAggregateFilteredQueryBaseEventQueryGroupBySort <a name="MonitorVariablesAggregateFilteredQueryBaseEventQueryGroupBySort" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryGroupBySort"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryGroupBySort.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

&monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryGroupBySort {
	Aggregation: *string,
	Metric: *string,
	Order: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryGroupBySort.property.aggregation">Aggregation</a></code> | <code>*string</code> | The aggregation methods for the event platform queries. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryGroupBySort.property.metric">Metric</a></code> | <code>*string</code> | The metric used for sorting group by results. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryGroupBySort.property.order">Order</a></code> | <code>*string</code> | Direction of sort. Valid values are `asc`, `desc`. |

---

##### `Aggregation`<sup>Required</sup> <a name="Aggregation" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryGroupBySort.property.aggregation"></a>

```go
Aggregation *string
```

- *Type:* *string

The aggregation methods for the event platform queries.

Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#aggregation | Monitor#aggregation}

---

##### `Metric`<sup>Optional</sup> <a name="Metric" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryGroupBySort.property.metric"></a>

```go
Metric *string
```

- *Type:* *string

The metric used for sorting group by results.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#metric | Monitor#metric}

---

##### `Order`<sup>Optional</sup> <a name="Order" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryGroupBySort.property.order"></a>

```go
Order *string
```

- *Type:* *string

Direction of sort. Valid values are `asc`, `desc`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#order | Monitor#order}

---

### MonitorVariablesAggregateFilteredQueryBaseEventQuerySearch <a name="MonitorVariablesAggregateFilteredQueryBaseEventQuerySearch" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQuerySearch"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQuerySearch.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

&monitor.MonitorVariablesAggregateFilteredQueryBaseEventQuerySearch {
	Query: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQuerySearch.property.query">Query</a></code> | <code>*string</code> | The events search string. |

---

##### `Query`<sup>Required</sup> <a name="Query" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQuerySearch.property.query"></a>

```go
Query *string
```

- *Type:* *string

The events search string.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#query | Monitor#query}

---

### MonitorVariablesAggregateFilteredQueryBaseMetricsQuery <a name="MonitorVariablesAggregateFilteredQueryBaseMetricsQuery" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQuery"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQuery.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

&monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQuery {
	DataSource: *string,
	Query: *string,
	Aggregator: *string,
	Name: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQuery.property.dataSource">DataSource</a></code> | <code>*string</code> | The data source for metrics queries. Valid values are `metrics`, `cloud_cost`, `datadog_usage`. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQuery.property.query">Query</a></code> | <code>*string</code> | The metrics query definition. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQuery.property.aggregator">Aggregator</a></code> | <code>*string</code> | The aggregation method for metrics queries. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQuery.property.name">Name</a></code> | <code>*string</code> | The name of the query for use in formulas. |

---

##### `DataSource`<sup>Required</sup> <a name="DataSource" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQuery.property.dataSource"></a>

```go
DataSource *string
```

- *Type:* *string

The data source for metrics queries. Valid values are `metrics`, `cloud_cost`, `datadog_usage`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#data_source | Monitor#data_source}

---

##### `Query`<sup>Required</sup> <a name="Query" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQuery.property.query"></a>

```go
Query *string
```

- *Type:* *string

The metrics query definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#query | Monitor#query}

---

##### `Aggregator`<sup>Optional</sup> <a name="Aggregator" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQuery.property.aggregator"></a>

```go
Aggregator *string
```

- *Type:* *string

The aggregation method for metrics queries.

Valid values are `avg`, `min`, `max`, `sum`, `last`, `mean`, `area`, `l2norm`, `percentile`, `stddev`, `count_unique`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#aggregator | Monitor#aggregator}

---

##### `Name`<sup>Optional</sup> <a name="Name" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQuery.property.name"></a>

```go
Name *string
```

- *Type:* *string

The name of the query for use in formulas.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#name | Monitor#name}

---

### MonitorVariablesAggregateFilteredQueryCompute <a name="MonitorVariablesAggregateFilteredQueryCompute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryCompute"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryCompute.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

&monitor.MonitorVariablesAggregateFilteredQueryCompute {
	Aggregation: *string,
	Interval: *f64,
	Metric: *string,
	Name: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryCompute.property.aggregation">Aggregation</a></code> | <code>*string</code> | The aggregation methods for compute steps. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryCompute.property.interval">Interval</a></code> | <code>*f64</code> | A time interval in milliseconds. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryCompute.property.metric">Metric</a></code> | <code>*string</code> | The measurable attribute to compute. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryCompute.property.name">Name</a></code> | <code>*string</code> | The name assigned to this aggregation when multiple aggregations are defined. |

---

##### `Aggregation`<sup>Required</sup> <a name="Aggregation" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryCompute.property.aggregation"></a>

```go
Aggregation *string
```

- *Type:* *string

The aggregation methods for compute steps.

Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#aggregation | Monitor#aggregation}

---

##### `Interval`<sup>Optional</sup> <a name="Interval" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryCompute.property.interval"></a>

```go
Interval *f64
```

- *Type:* *f64

A time interval in milliseconds.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#interval | Monitor#interval}

---

##### `Metric`<sup>Optional</sup> <a name="Metric" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryCompute.property.metric"></a>

```go
Metric *string
```

- *Type:* *string

The measurable attribute to compute.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#metric | Monitor#metric}

---

##### `Name`<sup>Optional</sup> <a name="Name" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryCompute.property.name"></a>

```go
Name *string
```

- *Type:* *string

The name assigned to this aggregation when multiple aggregations are defined.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#name | Monitor#name}

---

### MonitorVariablesAggregateFilteredQueryFilterEventQuery <a name="MonitorVariablesAggregateFilteredQueryFilterEventQuery" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterEventQuery"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterEventQuery.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

&monitor.MonitorVariablesAggregateFilteredQueryFilterEventQuery {
	Compute: interface{},
	DataSource: *string,
	Name: *string,
	Search: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18.monitor.MonitorVariablesAggregateFilteredQueryFilterEventQuerySearch,
	GroupBy: interface{},
	Indexes: *[]*string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterEventQuery.property.compute">Compute</a></code> | <code>interface{}</code> | compute block. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterEventQuery.property.dataSource">DataSource</a></code> | <code>*string</code> | The data source for event platform-based queries. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterEventQuery.property.name">Name</a></code> | <code>*string</code> | The name of query for use in formulas. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterEventQuery.property.search">Search</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterEventQuerySearch">MonitorVariablesAggregateFilteredQueryFilterEventQuerySearch</a></code> | search block. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterEventQuery.property.groupBy">GroupBy</a></code> | <code>interface{}</code> | group_by block. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterEventQuery.property.indexes">Indexes</a></code> | <code>*[]*string</code> | An array of index names to query in the stream. |

---

##### `Compute`<sup>Required</sup> <a name="Compute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterEventQuery.property.compute"></a>

```go
Compute interface{}
```

- *Type:* interface{}

compute block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#compute | Monitor#compute}

---

##### `DataSource`<sup>Required</sup> <a name="DataSource" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterEventQuery.property.dataSource"></a>

```go
DataSource *string
```

- *Type:* *string

The data source for event platform-based queries.

Valid values are `rum`, `ci_pipelines`, `ci_tests`, `audit`, `events`, `logs`, `spans`, `database_queries`, `network`, `network_path`, `llm_observability`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#data_source | Monitor#data_source}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterEventQuery.property.name"></a>

```go
Name *string
```

- *Type:* *string

The name of query for use in formulas.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#name | Monitor#name}

---

##### `Search`<sup>Required</sup> <a name="Search" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterEventQuery.property.search"></a>

```go
Search MonitorVariablesAggregateFilteredQueryFilterEventQuerySearch
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterEventQuerySearch">MonitorVariablesAggregateFilteredQueryFilterEventQuerySearch</a>

search block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#search | Monitor#search}

---

##### `GroupBy`<sup>Optional</sup> <a name="GroupBy" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterEventQuery.property.groupBy"></a>

```go
GroupBy interface{}
```

- *Type:* interface{}

group_by block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#group_by | Monitor#group_by}

---

##### `Indexes`<sup>Optional</sup> <a name="Indexes" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterEventQuery.property.indexes"></a>

```go
Indexes *[]*string
```

- *Type:* *[]*string

An array of index names to query in the stream.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#indexes | Monitor#indexes}

---

### MonitorVariablesAggregateFilteredQueryFilterEventQueryCompute <a name="MonitorVariablesAggregateFilteredQueryFilterEventQueryCompute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterEventQueryCompute"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterEventQueryCompute.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

&monitor.MonitorVariablesAggregateFilteredQueryFilterEventQueryCompute {
	Aggregation: *string,
	Interval: *f64,
	Metric: *string,
	Name: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterEventQueryCompute.property.aggregation">Aggregation</a></code> | <code>*string</code> | The aggregation methods for event platform queries. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterEventQueryCompute.property.interval">Interval</a></code> | <code>*f64</code> | A time interval in milliseconds. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterEventQueryCompute.property.metric">Metric</a></code> | <code>*string</code> | The measurable attribute to compute. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterEventQueryCompute.property.name">Name</a></code> | <code>*string</code> | The name assigned to this aggregation when multiple aggregations are defined for a query. |

---

##### `Aggregation`<sup>Required</sup> <a name="Aggregation" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterEventQueryCompute.property.aggregation"></a>

```go
Aggregation *string
```

- *Type:* *string

The aggregation methods for event platform queries.

Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#aggregation | Monitor#aggregation}

---

##### `Interval`<sup>Optional</sup> <a name="Interval" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterEventQueryCompute.property.interval"></a>

```go
Interval *f64
```

- *Type:* *f64

A time interval in milliseconds.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#interval | Monitor#interval}

---

##### `Metric`<sup>Optional</sup> <a name="Metric" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterEventQueryCompute.property.metric"></a>

```go
Metric *string
```

- *Type:* *string

The measurable attribute to compute.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#metric | Monitor#metric}

---

##### `Name`<sup>Optional</sup> <a name="Name" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterEventQueryCompute.property.name"></a>

```go
Name *string
```

- *Type:* *string

The name assigned to this aggregation when multiple aggregations are defined for a query.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#name | Monitor#name}

---

### MonitorVariablesAggregateFilteredQueryFilterEventQueryGroupBy <a name="MonitorVariablesAggregateFilteredQueryFilterEventQueryGroupBy" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterEventQueryGroupBy"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterEventQueryGroupBy.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

&monitor.MonitorVariablesAggregateFilteredQueryFilterEventQueryGroupBy {
	Facet: *string,
	Limit: *f64,
	Sort: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18.monitor.MonitorVariablesAggregateFilteredQueryFilterEventQueryGroupBySort,
	Source: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterEventQueryGroupBy.property.facet">Facet</a></code> | <code>*string</code> | The event facet. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterEventQueryGroupBy.property.limit">Limit</a></code> | <code>*f64</code> | The number of groups to return. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterEventQueryGroupBy.property.sort">Sort</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterEventQueryGroupBySort">MonitorVariablesAggregateFilteredQueryFilterEventQueryGroupBySort</a></code> | sort block. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterEventQueryGroupBy.property.source">Source</a></code> | <code>*string</code> | For composite aggregate-augmented queries, identifies which sub-query this group-by facet refers to (for example `filter_query`). |

---

##### `Facet`<sup>Required</sup> <a name="Facet" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterEventQueryGroupBy.property.facet"></a>

```go
Facet *string
```

- *Type:* *string

The event facet.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#facet | Monitor#facet}

---

##### `Limit`<sup>Optional</sup> <a name="Limit" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterEventQueryGroupBy.property.limit"></a>

```go
Limit *f64
```

- *Type:* *f64

The number of groups to return.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#limit | Monitor#limit}

---

##### `Sort`<sup>Optional</sup> <a name="Sort" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterEventQueryGroupBy.property.sort"></a>

```go
Sort MonitorVariablesAggregateFilteredQueryFilterEventQueryGroupBySort
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterEventQueryGroupBySort">MonitorVariablesAggregateFilteredQueryFilterEventQueryGroupBySort</a>

sort block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#sort | Monitor#sort}

---

##### `Source`<sup>Optional</sup> <a name="Source" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterEventQueryGroupBy.property.source"></a>

```go
Source *string
```

- *Type:* *string

For composite aggregate-augmented queries, identifies which sub-query this group-by facet refers to (for example `filter_query`).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#source | Monitor#source}

---

### MonitorVariablesAggregateFilteredQueryFilterEventQueryGroupBySort <a name="MonitorVariablesAggregateFilteredQueryFilterEventQueryGroupBySort" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterEventQueryGroupBySort"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterEventQueryGroupBySort.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

&monitor.MonitorVariablesAggregateFilteredQueryFilterEventQueryGroupBySort {
	Aggregation: *string,
	Metric: *string,
	Order: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterEventQueryGroupBySort.property.aggregation">Aggregation</a></code> | <code>*string</code> | The aggregation methods for the event platform queries. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterEventQueryGroupBySort.property.metric">Metric</a></code> | <code>*string</code> | The metric used for sorting group by results. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterEventQueryGroupBySort.property.order">Order</a></code> | <code>*string</code> | Direction of sort. Valid values are `asc`, `desc`. |

---

##### `Aggregation`<sup>Required</sup> <a name="Aggregation" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterEventQueryGroupBySort.property.aggregation"></a>

```go
Aggregation *string
```

- *Type:* *string

The aggregation methods for the event platform queries.

Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#aggregation | Monitor#aggregation}

---

##### `Metric`<sup>Optional</sup> <a name="Metric" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterEventQueryGroupBySort.property.metric"></a>

```go
Metric *string
```

- *Type:* *string

The metric used for sorting group by results.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#metric | Monitor#metric}

---

##### `Order`<sup>Optional</sup> <a name="Order" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterEventQueryGroupBySort.property.order"></a>

```go
Order *string
```

- *Type:* *string

Direction of sort. Valid values are `asc`, `desc`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#order | Monitor#order}

---

### MonitorVariablesAggregateFilteredQueryFilterEventQuerySearch <a name="MonitorVariablesAggregateFilteredQueryFilterEventQuerySearch" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterEventQuerySearch"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterEventQuerySearch.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

&monitor.MonitorVariablesAggregateFilteredQueryFilterEventQuerySearch {
	Query: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterEventQuerySearch.property.query">Query</a></code> | <code>*string</code> | The events search string. |

---

##### `Query`<sup>Required</sup> <a name="Query" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterEventQuerySearch.property.query"></a>

```go
Query *string
```

- *Type:* *string

The events search string.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#query | Monitor#query}

---

### MonitorVariablesAggregateFilteredQueryFilterReferenceTable <a name="MonitorVariablesAggregateFilteredQueryFilterReferenceTable" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTable"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTable.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

&monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTable {
	DataSource: *string,
	TableName: *string,
	Columns: interface{},
	Name: *string,
	QueryFilter: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTable.property.dataSource">DataSource</a></code> | <code>*string</code> | Must be `reference_table`. Valid values are `reference_table`. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTable.property.tableName">TableName</a></code> | <code>*string</code> | Name of the reference table. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTable.property.columns">Columns</a></code> | <code>interface{}</code> | columns block. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTable.property.name">Name</a></code> | <code>*string</code> | Name of the filter sub-query. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTable.property.queryFilter">QueryFilter</a></code> | <code>*string</code> | Optional filter expression for the reference table query. |

---

##### `DataSource`<sup>Required</sup> <a name="DataSource" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTable.property.dataSource"></a>

```go
DataSource *string
```

- *Type:* *string

Must be `reference_table`. Valid values are `reference_table`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#data_source | Monitor#data_source}

---

##### `TableName`<sup>Required</sup> <a name="TableName" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTable.property.tableName"></a>

```go
TableName *string
```

- *Type:* *string

Name of the reference table.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#table_name | Monitor#table_name}

---

##### `Columns`<sup>Optional</sup> <a name="Columns" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTable.property.columns"></a>

```go
Columns interface{}
```

- *Type:* interface{}

columns block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#columns | Monitor#columns}

---

##### `Name`<sup>Optional</sup> <a name="Name" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTable.property.name"></a>

```go
Name *string
```

- *Type:* *string

Name of the filter sub-query.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#name | Monitor#name}

---

##### `QueryFilter`<sup>Optional</sup> <a name="QueryFilter" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTable.property.queryFilter"></a>

```go
QueryFilter *string
```

- *Type:* *string

Optional filter expression for the reference table query.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#query_filter | Monitor#query_filter}

---

### MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumns <a name="MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumns" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumns"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumns.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

&monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumns {
	Name: *string,
	Alias: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumns.property.name">Name</a></code> | <code>*string</code> | Reference table column name. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumns.property.alias">Alias</a></code> | <code>*string</code> | Optional alias for the column. |

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumns.property.name"></a>

```go
Name *string
```

- *Type:* *string

Reference table column name.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#name | Monitor#name}

---

##### `Alias`<sup>Optional</sup> <a name="Alias" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumns.property.alias"></a>

```go
Alias *string
```

- *Type:* *string

Optional alias for the column.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#alias | Monitor#alias}

---

### MonitorVariablesAggregateFilteredQueryFilters <a name="MonitorVariablesAggregateFilteredQueryFilters" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilters"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilters.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

&monitor.MonitorVariablesAggregateFilteredQueryFilters {
	BaseAttribute: *string,
	FilterAttribute: *string,
	Exclude: interface{},
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilters.property.baseAttribute">BaseAttribute</a></code> | <code>*string</code> | Attribute from the base query to filter on. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilters.property.filterAttribute">FilterAttribute</a></code> | <code>*string</code> | Attribute from the filter query to match against. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilters.property.exclude">Exclude</a></code> | <code>interface{}</code> | When true, exclude matching records instead of including them. |

---

##### `BaseAttribute`<sup>Required</sup> <a name="BaseAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilters.property.baseAttribute"></a>

```go
BaseAttribute *string
```

- *Type:* *string

Attribute from the base query to filter on.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#base_attribute | Monitor#base_attribute}

---

##### `FilterAttribute`<sup>Required</sup> <a name="FilterAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilters.property.filterAttribute"></a>

```go
FilterAttribute *string
```

- *Type:* *string

Attribute from the filter query to match against.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#filter_attribute | Monitor#filter_attribute}

---

##### `Exclude`<sup>Optional</sup> <a name="Exclude" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilters.property.exclude"></a>

```go
Exclude interface{}
```

- *Type:* interface{}

When true, exclude matching records instead of including them.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#exclude | Monitor#exclude}

---

### MonitorVariablesAggregateFilteredQueryGroupBy <a name="MonitorVariablesAggregateFilteredQueryGroupBy" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryGroupBy"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryGroupBy.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

&monitor.MonitorVariablesAggregateFilteredQueryGroupBy {
	Facet: *string,
	Limit: *f64,
	Sort: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18.monitor.MonitorVariablesAggregateFilteredQueryGroupBySort,
	Source: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryGroupBy.property.facet">Facet</a></code> | <code>*string</code> | The facet to group by. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryGroupBy.property.limit">Limit</a></code> | <code>*f64</code> | The number of groups to return. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryGroupBy.property.sort">Sort</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryGroupBySort">MonitorVariablesAggregateFilteredQueryGroupBySort</a></code> | sort block. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryGroupBy.property.source">Source</a></code> | <code>*string</code> | Identifies which sub-query this facet refers to (for example `filter_query`). |

---

##### `Facet`<sup>Required</sup> <a name="Facet" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryGroupBy.property.facet"></a>

```go
Facet *string
```

- *Type:* *string

The facet to group by.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#facet | Monitor#facet}

---

##### `Limit`<sup>Optional</sup> <a name="Limit" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryGroupBy.property.limit"></a>

```go
Limit *f64
```

- *Type:* *f64

The number of groups to return.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#limit | Monitor#limit}

---

##### `Sort`<sup>Optional</sup> <a name="Sort" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryGroupBy.property.sort"></a>

```go
Sort MonitorVariablesAggregateFilteredQueryGroupBySort
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryGroupBySort">MonitorVariablesAggregateFilteredQueryGroupBySort</a>

sort block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#sort | Monitor#sort}

---

##### `Source`<sup>Optional</sup> <a name="Source" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryGroupBy.property.source"></a>

```go
Source *string
```

- *Type:* *string

Identifies which sub-query this facet refers to (for example `filter_query`).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#source | Monitor#source}

---

### MonitorVariablesAggregateFilteredQueryGroupBySort <a name="MonitorVariablesAggregateFilteredQueryGroupBySort" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryGroupBySort"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryGroupBySort.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

&monitor.MonitorVariablesAggregateFilteredQueryGroupBySort {
	Aggregation: *string,
	Metric: *string,
	Order: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryGroupBySort.property.aggregation">Aggregation</a></code> | <code>*string</code> | The aggregation methods for sorting. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryGroupBySort.property.metric">Metric</a></code> | <code>*string</code> | The metric used for sorting group by results. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryGroupBySort.property.order">Order</a></code> | <code>*string</code> | Direction of sort. Valid values are `asc`, `desc`. |

---

##### `Aggregation`<sup>Required</sup> <a name="Aggregation" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryGroupBySort.property.aggregation"></a>

```go
Aggregation *string
```

- *Type:* *string

The aggregation methods for sorting.

Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#aggregation | Monitor#aggregation}

---

##### `Metric`<sup>Optional</sup> <a name="Metric" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryGroupBySort.property.metric"></a>

```go
Metric *string
```

- *Type:* *string

The metric used for sorting group by results.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#metric | Monitor#metric}

---

##### `Order`<sup>Optional</sup> <a name="Order" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryGroupBySort.property.order"></a>

```go
Order *string
```

- *Type:* *string

Direction of sort. Valid values are `asc`, `desc`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#order | Monitor#order}

---

### MonitorVariablesCloudCostQuery <a name="MonitorVariablesCloudCostQuery" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQuery"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQuery.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

&monitor.MonitorVariablesCloudCostQuery {
	Aggregator: *string,
	DataSource: *string,
	Name: *string,
	Query: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQuery.property.aggregator">Aggregator</a></code> | <code>*string</code> | The aggregation methods available for cloud cost queries. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQuery.property.dataSource">DataSource</a></code> | <code>*string</code> | The data source for cloud cost queries. Valid values are `cloud_cost`, `datadog_usage`, `metrics`. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQuery.property.name">Name</a></code> | <code>*string</code> | The name of the query for use in formulas. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQuery.property.query">Query</a></code> | <code>*string</code> | The cloud cost query definition. |

---

##### `Aggregator`<sup>Required</sup> <a name="Aggregator" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQuery.property.aggregator"></a>

```go
Aggregator *string
```

- *Type:* *string

The aggregation methods available for cloud cost queries.

Valid values are `avg`, `sum`, `max`, `min`, `last`, `area`, `l2norm`, `percentile`, `stddev`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#aggregator | Monitor#aggregator}

---

##### `DataSource`<sup>Required</sup> <a name="DataSource" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQuery.property.dataSource"></a>

```go
DataSource *string
```

- *Type:* *string

The data source for cloud cost queries. Valid values are `cloud_cost`, `datadog_usage`, `metrics`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#data_source | Monitor#data_source}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQuery.property.name"></a>

```go
Name *string
```

- *Type:* *string

The name of the query for use in formulas.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#name | Monitor#name}

---

##### `Query`<sup>Required</sup> <a name="Query" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQuery.property.query"></a>

```go
Query *string
```

- *Type:* *string

The cloud cost query definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#query | Monitor#query}

---

### MonitorVariablesDataJobsQuery <a name="MonitorVariablesDataJobsQuery" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQuery"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQuery.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

&monitor.MonitorVariablesDataJobsQuery {
	JobsQuery: *string,
	JobType: *string,
	Name: *string,
	QueryDialect: *string,
	MonitorOptions: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18.monitor.MonitorVariablesDataJobsQueryMonitorOptions,
	RunFilter: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQuery.property.jobsQuery">JobsQuery</a></code> | <code>*string</code> | Filter expression used to select the jobs to monitor. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQuery.property.jobType">JobType</a></code> | <code>*string</code> | The type of job being monitored. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQuery.property.name">Name</a></code> | <code>*string</code> | Name of the query for use in formulas. Must be `run_query`. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQuery.property.queryDialect">QueryDialect</a></code> | <code>*string</code> | Query dialect for data jobs queries. Valid values are `metric` and `aastra`. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQuery.property.monitorOptions">MonitorOptions</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptions">MonitorVariablesDataJobsQueryMonitorOptions</a></code> | monitor_options block. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQuery.property.runFilter">RunFilter</a></code> | <code>*string</code> | Filter on individual runs, using metrics filter syntax, for example `env:prod`. Only supported with the `aastra` query dialect. |

---

##### `JobsQuery`<sup>Required</sup> <a name="JobsQuery" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQuery.property.jobsQuery"></a>

```go
JobsQuery *string
```

- *Type:* *string

Filter expression used to select the jobs to monitor.

A metric tag filter such as `job_name:smoke*` with the `metric` dialect, or an Aastra entity search such as `search for databricks_job where `@team:data-eng` ` with the `aastra` dialect.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#jobs_query | Monitor#jobs_query}

---

##### `JobType`<sup>Required</sup> <a name="JobType" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQuery.property.jobType"></a>

```go
JobType *string
```

- *Type:* *string

The type of job being monitored.

Valid values include `databricks.job`, `spark.application`, `airflow.dag`, `dbt.job`, `glue.job`, `adf.pipeline`. The `aastra` dialect also accepts `airflow.job`, `dbt.model`, `dbt.test`. Custom job types are supported with the `custom.ol.` prefix.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#job_type | Monitor#job_type}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQuery.property.name"></a>

```go
Name *string
```

- *Type:* *string

Name of the query for use in formulas. Must be `run_query`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#name | Monitor#name}

---

##### `QueryDialect`<sup>Required</sup> <a name="QueryDialect" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQuery.property.queryDialect"></a>

```go
QueryDialect *string
```

- *Type:* *string

Query dialect for data jobs queries. Valid values are `metric` and `aastra`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#query_dialect | Monitor#query_dialect}

---

##### `MonitorOptions`<sup>Optional</sup> <a name="MonitorOptions" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQuery.property.monitorOptions"></a>

```go
MonitorOptions MonitorVariablesDataJobsQueryMonitorOptions
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptions">MonitorVariablesDataJobsQueryMonitorOptions</a>

monitor_options block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#monitor_options | Monitor#monitor_options}

---

##### `RunFilter`<sup>Optional</sup> <a name="RunFilter" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQuery.property.runFilter"></a>

```go
RunFilter *string
```

- *Type:* *string

Filter on individual runs, using metrics filter syntax, for example `env:prod`. Only supported with the `aastra` query dialect.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#run_filter | Monitor#run_filter}

---

### MonitorVariablesDataJobsQueryMonitorOptions <a name="MonitorVariablesDataJobsQueryMonitorOptions" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptions.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

&monitor.MonitorVariablesDataJobsQueryMonitorOptions {
	AlertOnEveryFailure: interface{},
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptions.property.alertOnEveryFailure">AlertOnEveryFailure</a></code> | <code>interface{}</code> | Deprecated compatibility option retained for existing configurations. |

---

##### `AlertOnEveryFailure`<sup>Optional</sup> <a name="AlertOnEveryFailure" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptions.property.alertOnEveryFailure"></a>

```go
AlertOnEveryFailure interface{}
```

- *Type:* interface{}

Deprecated compatibility option retained for existing configurations.

Has no effect without organization-level enablement; contact Datadog Support before new use. Preserve existing values until a coordinated migration is available. Alert separately for each failed run instead of on the count of trailing failures. Only supported for `failed_runs` monitors with the `aastra` query dialect, a `> 0` threshold with no warning threshold, an evaluation window of at most two days, and renotification disabled. **Deprecated.** Retained for compatibility. Contact Datadog Support before new use; organization-level enablement is required. Preserve existing values until a coordinated migration is available.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#alert_on_every_failure | Monitor#alert_on_every_failure}

---

### MonitorVariablesDataQualityQuery <a name="MonitorVariablesDataQualityQuery" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQuery"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQuery.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

&monitor.MonitorVariablesDataQualityQuery {
	DataSource: *string,
	Filter: *string,
	Measure: *string,
	Name: *string,
	GroupBy: *[]*string,
	MonitorOptions: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18.monitor.MonitorVariablesDataQualityQueryMonitorOptions,
	RunFilter: *string,
	SchemaVersion: *string,
	Scope: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQuery.property.dataSource">DataSource</a></code> | <code>*string</code> | The data source for data quality queries. Valid value is `data_quality_metrics`. Valid values are `data_quality_metrics`. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQuery.property.filter">Filter</a></code> | <code>*string</code> | Filter expression used to match on data entities. Uses Aastra query syntax. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQuery.property.measure">Measure</a></code> | <code>*string</code> | The measure to query. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQuery.property.name">Name</a></code> | <code>*string</code> | The name of the query for use in formulas. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQuery.property.groupBy">GroupBy</a></code> | <code>*[]*string</code> | Optional grouping fields for aggregation. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQuery.property.monitorOptions">MonitorOptions</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptions">MonitorVariablesDataQualityQueryMonitorOptions</a></code> | monitor_options block. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQuery.property.runFilter">RunFilter</a></code> | <code>*string</code> | Filter on individual runs, using metrics filter syntax, for example `env:prod`. Only supported by `data-jobs alert` job duration monitors. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQuery.property.schemaVersion">SchemaVersion</a></code> | <code>*string</code> | Schema version for the data quality query. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQuery.property.scope">Scope</a></code> | <code>*string</code> | Optional scoping expression to further filter metrics. |

---

##### `DataSource`<sup>Required</sup> <a name="DataSource" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQuery.property.dataSource"></a>

```go
DataSource *string
```

- *Type:* *string

The data source for data quality queries. Valid value is `data_quality_metrics`. Valid values are `data_quality_metrics`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#data_source | Monitor#data_source}

---

##### `Filter`<sup>Required</sup> <a name="Filter" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQuery.property.filter"></a>

```go
Filter *string
```

- *Type:* *string

Filter expression used to match on data entities. Uses Aastra query syntax.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#filter | Monitor#filter}

---

##### `Measure`<sup>Required</sup> <a name="Measure" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQuery.property.measure"></a>

```go
Measure *string
```

- *Type:* *string

The measure to query.

Common values include `bytes`, `cardinality`, `custom`, `freshness`, `max`, `mean`, `min`, `nullness`, `percent_negative`, `percent_zero`, `row_count`, `stddev`, `sum`, `uniqueness`. `data-jobs alert` job duration monitors use `duration`. Additional values may be supported.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#measure | Monitor#measure}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQuery.property.name"></a>

```go
Name *string
```

- *Type:* *string

The name of the query for use in formulas.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#name | Monitor#name}

---

##### `GroupBy`<sup>Optional</sup> <a name="GroupBy" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQuery.property.groupBy"></a>

```go
GroupBy *[]*string
```

- *Type:* *[]*string

Optional grouping fields for aggregation.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#group_by | Monitor#group_by}

---

##### `MonitorOptions`<sup>Optional</sup> <a name="MonitorOptions" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQuery.property.monitorOptions"></a>

```go
MonitorOptions MonitorVariablesDataQualityQueryMonitorOptions
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptions">MonitorVariablesDataQualityQueryMonitorOptions</a>

monitor_options block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#monitor_options | Monitor#monitor_options}

---

##### `RunFilter`<sup>Optional</sup> <a name="RunFilter" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQuery.property.runFilter"></a>

```go
RunFilter *string
```

- *Type:* *string

Filter on individual runs, using metrics filter syntax, for example `env:prod`. Only supported by `data-jobs alert` job duration monitors.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#run_filter | Monitor#run_filter}

---

##### `SchemaVersion`<sup>Optional</sup> <a name="SchemaVersion" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQuery.property.schemaVersion"></a>

```go
SchemaVersion *string
```

- *Type:* *string

Schema version for the data quality query.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#schema_version | Monitor#schema_version}

---

##### `Scope`<sup>Optional</sup> <a name="Scope" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQuery.property.scope"></a>

```go
Scope *string
```

- *Type:* *string

Optional scoping expression to further filter metrics.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#scope | Monitor#scope}

---

### MonitorVariablesDataQualityQueryMonitorOptions <a name="MonitorVariablesDataQualityQueryMonitorOptions" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptions.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

&monitor.MonitorVariablesDataQualityQueryMonitorOptions {
	ConsecutiveRuns: *f64,
	CrontabOverride: *string,
	CustomSql: *string,
	CustomWhere: *string,
	DetectionType: *string,
	GroupByColumns: *[]*string,
	ModelConfiguration: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfiguration,
	ModelTypeOverride: *string,
	Sensitivity: *f64,
	SourceToTargetConfig: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfig,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptions.property.consecutiveRuns">ConsecutiveRuns</a></code> | <code>*f64</code> | Number of consecutive runs that must breach before a `data-jobs alert` job duration monitor alerts. Defaults to `1`. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptions.property.crontabOverride">CrontabOverride</a></code> | <code>*string</code> | Crontab expression to override the default schedule. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptions.property.customSql">CustomSql</a></code> | <code>*string</code> | Custom SQL query for the monitor. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptions.property.customWhere">CustomWhere</a></code> | <code>*string</code> | Custom WHERE clause for the query. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptions.property.detectionType">DetectionType</a></code> | <code>*string</code> | How a `data-jobs alert` job duration monitor detects a breach. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptions.property.groupByColumns">GroupByColumns</a></code> | <code>*[]*string</code> | Columns to group results by. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptions.property.modelConfiguration">ModelConfiguration</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfiguration">MonitorVariablesDataQualityQueryMonitorOptionsModelConfiguration</a></code> | model_configuration block. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptions.property.modelTypeOverride">ModelTypeOverride</a></code> | <code>*string</code> | Override for the model type. Valid values are `freshness`, `percentage`, `any`. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptions.property.sensitivity">Sensitivity</a></code> | <code>*f64</code> | Sensitivity of the anomaly detection model, expressed as a multiplier on the width of the predicted bounds. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptions.property.sourceToTargetConfig">SourceToTargetConfig</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfig">MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfig</a></code> | source_to_target_config block. |

---

##### `ConsecutiveRuns`<sup>Optional</sup> <a name="ConsecutiveRuns" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptions.property.consecutiveRuns"></a>

```go
ConsecutiveRuns *f64
```

- *Type:* *f64

Number of consecutive runs that must breach before a `data-jobs alert` job duration monitor alerts. Defaults to `1`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#consecutive_runs | Monitor#consecutive_runs}

---

##### `CrontabOverride`<sup>Optional</sup> <a name="CrontabOverride" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptions.property.crontabOverride"></a>

```go
CrontabOverride *string
```

- *Type:* *string

Crontab expression to override the default schedule.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#crontab_override | Monitor#crontab_override}

---

##### `CustomSql`<sup>Optional</sup> <a name="CustomSql" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptions.property.customSql"></a>

```go
CustomSql *string
```

- *Type:* *string

Custom SQL query for the monitor.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#custom_sql | Monitor#custom_sql}

---

##### `CustomWhere`<sup>Optional</sup> <a name="CustomWhere" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptions.property.customWhere"></a>

```go
CustomWhere *string
```

- *Type:* *string

Custom WHERE clause for the query.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#custom_where | Monitor#custom_where}

---

##### `DetectionType`<sup>Optional</sup> <a name="DetectionType" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptions.property.detectionType"></a>

```go
DetectionType *string
```

- *Type:* *string

How a `data-jobs alert` job duration monitor detects a breach.

Must match the `.detection()` call in the monitor query. Valid values are `static`, `anomaly`. Required for job duration monitors.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#detection_type | Monitor#detection_type}

---

##### `GroupByColumns`<sup>Optional</sup> <a name="GroupByColumns" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptions.property.groupByColumns"></a>

```go
GroupByColumns *[]*string
```

- *Type:* *[]*string

Columns to group results by.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#group_by_columns | Monitor#group_by_columns}

---

##### `ModelConfiguration`<sup>Optional</sup> <a name="ModelConfiguration" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptions.property.modelConfiguration"></a>

```go
ModelConfiguration MonitorVariablesDataQualityQueryMonitorOptionsModelConfiguration
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfiguration">MonitorVariablesDataQualityQueryMonitorOptionsModelConfiguration</a>

model_configuration block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#model_configuration | Monitor#model_configuration}

---

##### `ModelTypeOverride`<sup>Optional</sup> <a name="ModelTypeOverride" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptions.property.modelTypeOverride"></a>

```go
ModelTypeOverride *string
```

- *Type:* *string

Override for the model type. Valid values are `freshness`, `percentage`, `any`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#model_type_override | Monitor#model_type_override}

---

##### `Sensitivity`<sup>Optional</sup> <a name="Sensitivity" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptions.property.sensitivity"></a>

```go
Sensitivity *f64
```

- *Type:* *f64

Sensitivity of the anomaly detection model, expressed as a multiplier on the width of the predicted bounds.

Higher values widen the bounds and produce fewer alerts; lower values tighten them and produce more alerts. Defaults to `3.0`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#sensitivity | Monitor#sensitivity}

---

##### `SourceToTargetConfig`<sup>Optional</sup> <a name="SourceToTargetConfig" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptions.property.sourceToTargetConfig"></a>

```go
SourceToTargetConfig MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfig
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfig">MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfig</a>

source_to_target_config block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#source_to_target_config | Monitor#source_to_target_config}

---

### MonitorVariablesDataQualityQueryMonitorOptionsModelConfiguration <a name="MonitorVariablesDataQualityQueryMonitorOptionsModelConfiguration" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfiguration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfiguration.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

&monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfiguration {
	AutoResolveDays: *f64,
	EnableFlatlineDetection: interface{},
	Function: *string,
	MinLowerBoundSize: *f64,
	MinUpperBoundSize: *f64,
	ModelBoundsOverride: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfiguration.property.autoResolveDays">AutoResolveDays</a></code> | <code>*f64</code> | Number of days after which an open alert is automatically resolved. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfiguration.property.enableFlatlineDetection">EnableFlatlineDetection</a></code> | <code>interface{}</code> | Whether to alert when the measure stops changing entirely. Defaults to `true`. Defaults to `true`. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfiguration.property.function">Function</a></code> | <code>*string</code> | Function applied to the measure before it is compared against the predicted bounds. Valid values are `DIFF`, `DIFF_PERCENT`. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfiguration.property.minLowerBoundSize">MinLowerBoundSize</a></code> | <code>*f64</code> | Minimum distance between the predicted value and the lower bound. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfiguration.property.minUpperBoundSize">MinUpperBoundSize</a></code> | <code>*f64</code> | Minimum distance between the predicted value and the upper bound. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfiguration.property.modelBoundsOverride">ModelBoundsOverride</a></code> | <code>*string</code> | Restricts which predicted bound the monitor alerts on. |

---

##### `AutoResolveDays`<sup>Optional</sup> <a name="AutoResolveDays" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfiguration.property.autoResolveDays"></a>

```go
AutoResolveDays *f64
```

- *Type:* *f64

Number of days after which an open alert is automatically resolved.

When unset, alerts stay open until the measure returns within bounds.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#auto_resolve_days | Monitor#auto_resolve_days}

---

##### `EnableFlatlineDetection`<sup>Optional</sup> <a name="EnableFlatlineDetection" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfiguration.property.enableFlatlineDetection"></a>

```go
EnableFlatlineDetection interface{}
```

- *Type:* interface{}

Whether to alert when the measure stops changing entirely. Defaults to `true`. Defaults to `true`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#enable_flatline_detection | Monitor#enable_flatline_detection}

---

##### `Function`<sup>Optional</sup> <a name="Function" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfiguration.property.function"></a>

```go
Function *string
```

- *Type:* *string

Function applied to the measure before it is compared against the predicted bounds. Valid values are `DIFF`, `DIFF_PERCENT`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#function | Monitor#function}

---

##### `MinLowerBoundSize`<sup>Optional</sup> <a name="MinLowerBoundSize" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfiguration.property.minLowerBoundSize"></a>

```go
MinLowerBoundSize *f64
```

- *Type:* *f64

Minimum distance between the predicted value and the lower bound.

Widening the lower bound to at least this size suppresses alerts on small downward deviations. When unset, no minimum is enforced.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#min_lower_bound_size | Monitor#min_lower_bound_size}

---

##### `MinUpperBoundSize`<sup>Optional</sup> <a name="MinUpperBoundSize" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfiguration.property.minUpperBoundSize"></a>

```go
MinUpperBoundSize *f64
```

- *Type:* *f64

Minimum distance between the predicted value and the upper bound.

Widening the upper bound to at least this size suppresses alerts on small upward deviations. When unset, no minimum is enforced.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#min_upper_bound_size | Monitor#min_upper_bound_size}

---

##### `ModelBoundsOverride`<sup>Optional</sup> <a name="ModelBoundsOverride" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfiguration.property.modelBoundsOverride"></a>

```go
ModelBoundsOverride *string
```

- *Type:* *string

Restricts which predicted bound the monitor alerts on.

When unset, the monitor alerts on both. Valid values are `UPPER_ONLY`, `LOWER_ONLY`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#model_bounds_override | Monitor#model_bounds_override}

---

### MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfig <a name="MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfig" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

&monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfig {
	DiffType: *string,
	EntityType: *string,
	Source: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSource,
	Target: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigTarget,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfig.property.diffType">DiffType</a></code> | <code>*string</code> | How the difference between the source and target measures is computed. Valid values are `absolute`, `diff_percent`. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfig.property.entityType">EntityType</a></code> | <code>*string</code> | Type of the data entities being compared. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfig.property.source">Source</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSource">MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSource</a></code> | source block. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfig.property.target">Target</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigTarget">MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigTarget</a></code> | target block. |

---

##### `DiffType`<sup>Required</sup> <a name="DiffType" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfig.property.diffType"></a>

```go
DiffType *string
```

- *Type:* *string

How the difference between the source and target measures is computed. Valid values are `absolute`, `diff_percent`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#diff_type | Monitor#diff_type}

---

##### `EntityType`<sup>Required</sup> <a name="EntityType" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfig.property.entityType"></a>

```go
EntityType *string
```

- *Type:* *string

Type of the data entities being compared.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#entity_type | Monitor#entity_type}

---

##### `Source`<sup>Required</sup> <a name="Source" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfig.property.source"></a>

```go
Source MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSource
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSource">MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSource</a>

source block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#source | Monitor#source}

---

##### `Target`<sup>Required</sup> <a name="Target" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfig.property.target"></a>

```go
Target MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigTarget
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigTarget">MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigTarget</a>

target block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#target | Monitor#target}

---

### MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSource <a name="MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSource" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSource"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSource.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

&monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSource {
	EntityId: *string,
	EntityType: *string,
	CustomSql: *string,
	CustomWhere: *string,
	GroupByColumns: *[]*string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSource.property.entityId">EntityId</a></code> | <code>*string</code> | Identifier of the data entity to measure. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSource.property.entityType">EntityType</a></code> | <code>*string</code> | Type of the data entity to measure. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSource.property.customSql">CustomSql</a></code> | <code>*string</code> | Custom SQL query used to compute the measure for this entity. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSource.property.customWhere">CustomWhere</a></code> | <code>*string</code> | Custom WHERE clause applied when computing the measure for this entity. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSource.property.groupByColumns">GroupByColumns</a></code> | <code>*[]*string</code> | Columns to group results by when computing the measure for this entity. |

---

##### `EntityId`<sup>Required</sup> <a name="EntityId" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSource.property.entityId"></a>

```go
EntityId *string
```

- *Type:* *string

Identifier of the data entity to measure.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#entity_id | Monitor#entity_id}

---

##### `EntityType`<sup>Required</sup> <a name="EntityType" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSource.property.entityType"></a>

```go
EntityType *string
```

- *Type:* *string

Type of the data entity to measure.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#entity_type | Monitor#entity_type}

---

##### `CustomSql`<sup>Optional</sup> <a name="CustomSql" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSource.property.customSql"></a>

```go
CustomSql *string
```

- *Type:* *string

Custom SQL query used to compute the measure for this entity.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#custom_sql | Monitor#custom_sql}

---

##### `CustomWhere`<sup>Optional</sup> <a name="CustomWhere" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSource.property.customWhere"></a>

```go
CustomWhere *string
```

- *Type:* *string

Custom WHERE clause applied when computing the measure for this entity.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#custom_where | Monitor#custom_where}

---

##### `GroupByColumns`<sup>Optional</sup> <a name="GroupByColumns" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSource.property.groupByColumns"></a>

```go
GroupByColumns *[]*string
```

- *Type:* *[]*string

Columns to group results by when computing the measure for this entity.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#group_by_columns | Monitor#group_by_columns}

---

### MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigTarget <a name="MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigTarget" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigTarget"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigTarget.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

&monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigTarget {
	EntityId: *string,
	EntityType: *string,
	CustomSql: *string,
	CustomWhere: *string,
	GroupByColumns: *[]*string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigTarget.property.entityId">EntityId</a></code> | <code>*string</code> | Identifier of the data entity to measure. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigTarget.property.entityType">EntityType</a></code> | <code>*string</code> | Type of the data entity to measure. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigTarget.property.customSql">CustomSql</a></code> | <code>*string</code> | Custom SQL query used to compute the measure for this entity. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigTarget.property.customWhere">CustomWhere</a></code> | <code>*string</code> | Custom WHERE clause applied when computing the measure for this entity. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigTarget.property.groupByColumns">GroupByColumns</a></code> | <code>*[]*string</code> | Columns to group results by when computing the measure for this entity. |

---

##### `EntityId`<sup>Required</sup> <a name="EntityId" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigTarget.property.entityId"></a>

```go
EntityId *string
```

- *Type:* *string

Identifier of the data entity to measure.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#entity_id | Monitor#entity_id}

---

##### `EntityType`<sup>Required</sup> <a name="EntityType" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigTarget.property.entityType"></a>

```go
EntityType *string
```

- *Type:* *string

Type of the data entity to measure.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#entity_type | Monitor#entity_type}

---

##### `CustomSql`<sup>Optional</sup> <a name="CustomSql" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigTarget.property.customSql"></a>

```go
CustomSql *string
```

- *Type:* *string

Custom SQL query used to compute the measure for this entity.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#custom_sql | Monitor#custom_sql}

---

##### `CustomWhere`<sup>Optional</sup> <a name="CustomWhere" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigTarget.property.customWhere"></a>

```go
CustomWhere *string
```

- *Type:* *string

Custom WHERE clause applied when computing the measure for this entity.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#custom_where | Monitor#custom_where}

---

##### `GroupByColumns`<sup>Optional</sup> <a name="GroupByColumns" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigTarget.property.groupByColumns"></a>

```go
GroupByColumns *[]*string
```

- *Type:* *[]*string

Columns to group results by when computing the measure for this entity.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#group_by_columns | Monitor#group_by_columns}

---

### MonitorVariablesEventQuery <a name="MonitorVariablesEventQuery" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQuery"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQuery.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

&monitor.MonitorVariablesEventQuery {
	Compute: interface{},
	DataSource: *string,
	Name: *string,
	Search: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18.monitor.MonitorVariablesEventQuerySearch,
	GroupBy: interface{},
	Indexes: *[]*string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQuery.property.compute">Compute</a></code> | <code>interface{}</code> | compute block. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQuery.property.dataSource">DataSource</a></code> | <code>*string</code> | The data source for event platform-based queries. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQuery.property.name">Name</a></code> | <code>*string</code> | The name of query for use in formulas. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQuery.property.search">Search</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearch">MonitorVariablesEventQuerySearch</a></code> | search block. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQuery.property.groupBy">GroupBy</a></code> | <code>interface{}</code> | group_by block. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQuery.property.indexes">Indexes</a></code> | <code>*[]*string</code> | An array of index names to query in the stream. |

---

##### `Compute`<sup>Required</sup> <a name="Compute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQuery.property.compute"></a>

```go
Compute interface{}
```

- *Type:* interface{}

compute block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#compute | Monitor#compute}

---

##### `DataSource`<sup>Required</sup> <a name="DataSource" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQuery.property.dataSource"></a>

```go
DataSource *string
```

- *Type:* *string

The data source for event platform-based queries.

Valid values are `rum`, `ci_pipelines`, `ci_tests`, `audit`, `events`, `logs`, `spans`, `database_queries`, `network`, `network_path`, `llm_observability`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#data_source | Monitor#data_source}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQuery.property.name"></a>

```go
Name *string
```

- *Type:* *string

The name of query for use in formulas.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#name | Monitor#name}

---

##### `Search`<sup>Required</sup> <a name="Search" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQuery.property.search"></a>

```go
Search MonitorVariablesEventQuerySearch
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearch">MonitorVariablesEventQuerySearch</a>

search block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#search | Monitor#search}

---

##### `GroupBy`<sup>Optional</sup> <a name="GroupBy" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQuery.property.groupBy"></a>

```go
GroupBy interface{}
```

- *Type:* interface{}

group_by block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#group_by | Monitor#group_by}

---

##### `Indexes`<sup>Optional</sup> <a name="Indexes" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQuery.property.indexes"></a>

```go
Indexes *[]*string
```

- *Type:* *[]*string

An array of index names to query in the stream.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#indexes | Monitor#indexes}

---

### MonitorVariablesEventQueryCompute <a name="MonitorVariablesEventQueryCompute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryCompute"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryCompute.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

&monitor.MonitorVariablesEventQueryCompute {
	Aggregation: *string,
	Interval: *f64,
	Metric: *string,
	Name: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryCompute.property.aggregation">Aggregation</a></code> | <code>*string</code> | The aggregation methods for event platform queries. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryCompute.property.interval">Interval</a></code> | <code>*f64</code> | A time interval in milliseconds. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryCompute.property.metric">Metric</a></code> | <code>*string</code> | The measurable attribute to compute. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryCompute.property.name">Name</a></code> | <code>*string</code> | The name assigned to this aggregation when multiple aggregations are defined for a query. |

---

##### `Aggregation`<sup>Required</sup> <a name="Aggregation" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryCompute.property.aggregation"></a>

```go
Aggregation *string
```

- *Type:* *string

The aggregation methods for event platform queries.

Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#aggregation | Monitor#aggregation}

---

##### `Interval`<sup>Optional</sup> <a name="Interval" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryCompute.property.interval"></a>

```go
Interval *f64
```

- *Type:* *f64

A time interval in milliseconds.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#interval | Monitor#interval}

---

##### `Metric`<sup>Optional</sup> <a name="Metric" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryCompute.property.metric"></a>

```go
Metric *string
```

- *Type:* *string

The measurable attribute to compute.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#metric | Monitor#metric}

---

##### `Name`<sup>Optional</sup> <a name="Name" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryCompute.property.name"></a>

```go
Name *string
```

- *Type:* *string

The name assigned to this aggregation when multiple aggregations are defined for a query.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#name | Monitor#name}

---

### MonitorVariablesEventQueryGroupBy <a name="MonitorVariablesEventQueryGroupBy" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBy"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBy.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

&monitor.MonitorVariablesEventQueryGroupBy {
	Facet: *string,
	Limit: *f64,
	Sort: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18.monitor.MonitorVariablesEventQueryGroupBySort,
	Source: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBy.property.facet">Facet</a></code> | <code>*string</code> | The event facet. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBy.property.limit">Limit</a></code> | <code>*f64</code> | The number of groups to return. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBy.property.sort">Sort</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySort">MonitorVariablesEventQueryGroupBySort</a></code> | sort block. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBy.property.source">Source</a></code> | <code>*string</code> | For composite aggregate-augmented queries, identifies which sub-query this group-by facet refers to (for example `filter_query`). |

---

##### `Facet`<sup>Required</sup> <a name="Facet" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBy.property.facet"></a>

```go
Facet *string
```

- *Type:* *string

The event facet.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#facet | Monitor#facet}

---

##### `Limit`<sup>Optional</sup> <a name="Limit" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBy.property.limit"></a>

```go
Limit *f64
```

- *Type:* *f64

The number of groups to return.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#limit | Monitor#limit}

---

##### `Sort`<sup>Optional</sup> <a name="Sort" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBy.property.sort"></a>

```go
Sort MonitorVariablesEventQueryGroupBySort
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySort">MonitorVariablesEventQueryGroupBySort</a>

sort block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#sort | Monitor#sort}

---

##### `Source`<sup>Optional</sup> <a name="Source" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBy.property.source"></a>

```go
Source *string
```

- *Type:* *string

For composite aggregate-augmented queries, identifies which sub-query this group-by facet refers to (for example `filter_query`).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#source | Monitor#source}

---

### MonitorVariablesEventQueryGroupBySort <a name="MonitorVariablesEventQueryGroupBySort" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySort"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySort.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

&monitor.MonitorVariablesEventQueryGroupBySort {
	Aggregation: *string,
	Metric: *string,
	Order: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySort.property.aggregation">Aggregation</a></code> | <code>*string</code> | The aggregation methods for the event platform queries. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySort.property.metric">Metric</a></code> | <code>*string</code> | The metric used for sorting group by results. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySort.property.order">Order</a></code> | <code>*string</code> | Direction of sort. Valid values are `asc`, `desc`. |

---

##### `Aggregation`<sup>Required</sup> <a name="Aggregation" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySort.property.aggregation"></a>

```go
Aggregation *string
```

- *Type:* *string

The aggregation methods for the event platform queries.

Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#aggregation | Monitor#aggregation}

---

##### `Metric`<sup>Optional</sup> <a name="Metric" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySort.property.metric"></a>

```go
Metric *string
```

- *Type:* *string

The metric used for sorting group by results.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#metric | Monitor#metric}

---

##### `Order`<sup>Optional</sup> <a name="Order" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySort.property.order"></a>

```go
Order *string
```

- *Type:* *string

Direction of sort. Valid values are `asc`, `desc`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#order | Monitor#order}

---

### MonitorVariablesEventQuerySearch <a name="MonitorVariablesEventQuerySearch" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearch"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearch.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

&monitor.MonitorVariablesEventQuerySearch {
	Query: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearch.property.query">Query</a></code> | <code>*string</code> | The events search string. |

---

##### `Query`<sup>Required</sup> <a name="Query" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearch.property.query"></a>

```go
Query *string
```

- *Type:* *string

The events search string.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#query | Monitor#query}

---

### MonitorVariablesMetricQuery <a name="MonitorVariablesMetricQuery" id="@cdktn/provider-datadog.monitor.MonitorVariablesMetricQuery"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.monitor.MonitorVariablesMetricQuery.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

&monitor.MonitorVariablesMetricQuery {
	DataSource: *string,
	Name: *string,
	Query: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesMetricQuery.property.dataSource">DataSource</a></code> | <code>*string</code> | The data source for metrics queries. Valid values are `metrics`. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesMetricQuery.property.name">Name</a></code> | <code>*string</code> | The name of the query for use in formulas. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesMetricQuery.property.query">Query</a></code> | <code>*string</code> | The metrics query definition. |

---

##### `DataSource`<sup>Required</sup> <a name="DataSource" id="@cdktn/provider-datadog.monitor.MonitorVariablesMetricQuery.property.dataSource"></a>

```go
DataSource *string
```

- *Type:* *string

The data source for metrics queries. Valid values are `metrics`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#data_source | Monitor#data_source}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.monitor.MonitorVariablesMetricQuery.property.name"></a>

```go
Name *string
```

- *Type:* *string

The name of the query for use in formulas.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#name | Monitor#name}

---

##### `Query`<sup>Required</sup> <a name="Query" id="@cdktn/provider-datadog.monitor.MonitorVariablesMetricQuery.property.query"></a>

```go
Query *string
```

- *Type:* *string

The metrics query definition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/monitor#query | Monitor#query}

---

## Classes <a name="Classes" id="Classes"></a>

### MonitorAssetsList <a name="MonitorAssetsList" id="@cdktn/provider-datadog.monitor.MonitorAssetsList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.monitor.MonitorAssetsList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

monitor.NewMonitorAssetsList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) MonitorAssetsList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorAssetsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorAssetsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorAssetsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.monitor.MonitorAssetsList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorAssetsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-datadog.monitor.MonitorAssetsList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorAssetsList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorAssetsList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorAssetsList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorAssetsList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorAssetsList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-datadog.monitor.MonitorAssetsList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-datadog.monitor.MonitorAssetsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.monitor.MonitorAssetsList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.monitor.MonitorAssetsList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.monitor.MonitorAssetsList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.monitor.MonitorAssetsList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-datadog.monitor.MonitorAssetsList.get"></a>

```go
func Get(index *f64) MonitorAssetsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-datadog.monitor.MonitorAssetsList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorAssetsList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorAssetsList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorAssetsList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.monitor.MonitorAssetsList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.monitor.MonitorAssetsList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.monitor.MonitorAssetsList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### MonitorAssetsOutputReference <a name="MonitorAssetsOutputReference" id="@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

monitor.NewMonitorAssetsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) MonitorAssetsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.resetResourceKey">ResetResourceKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.resetResourceType">ResetResourceType</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetResourceKey` <a name="ResetResourceKey" id="@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.resetResourceKey"></a>

```go
func ResetResourceKey()
```

##### `ResetResourceType` <a name="ResetResourceType" id="@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.resetResourceType"></a>

```go
func ResetResourceType()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.property.categoryInput">CategoryInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.property.resourceKeyInput">ResourceKeyInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.property.resourceTypeInput">ResourceTypeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.property.urlInput">UrlInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.property.category">Category</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.property.name">Name</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.property.resourceKey">ResourceKey</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.property.resourceType">ResourceType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.property.url">Url</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `CategoryInput`<sup>Optional</sup> <a name="CategoryInput" id="@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.property.categoryInput"></a>

```go
func CategoryInput() *string
```

- *Type:* *string

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `ResourceKeyInput`<sup>Optional</sup> <a name="ResourceKeyInput" id="@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.property.resourceKeyInput"></a>

```go
func ResourceKeyInput() *string
```

- *Type:* *string

---

##### `ResourceTypeInput`<sup>Optional</sup> <a name="ResourceTypeInput" id="@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.property.resourceTypeInput"></a>

```go
func ResourceTypeInput() *string
```

- *Type:* *string

---

##### `UrlInput`<sup>Optional</sup> <a name="UrlInput" id="@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.property.urlInput"></a>

```go
func UrlInput() *string
```

- *Type:* *string

---

##### `Category`<sup>Required</sup> <a name="Category" id="@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.property.category"></a>

```go
func Category() *string
```

- *Type:* *string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

##### `ResourceKey`<sup>Required</sup> <a name="ResourceKey" id="@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.property.resourceKey"></a>

```go
func ResourceKey() *string
```

- *Type:* *string

---

##### `ResourceType`<sup>Required</sup> <a name="ResourceType" id="@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.property.resourceType"></a>

```go
func ResourceType() *string
```

- *Type:* *string

---

##### `Url`<sup>Required</sup> <a name="Url" id="@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.property.url"></a>

```go
func Url() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.monitor.MonitorAssetsOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### MonitorMonitorThresholdsOutputReference <a name="MonitorMonitorThresholdsOutputReference" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

monitor.NewMonitorMonitorThresholdsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) MonitorMonitorThresholdsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.resetCritical">ResetCritical</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.resetCriticalQuery">ResetCriticalQuery</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.resetCriticalRecovery">ResetCriticalRecovery</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.resetCriticalRecoveryQuery">ResetCriticalRecoveryQuery</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.resetOk">ResetOk</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.resetUnknown">ResetUnknown</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.resetWarning">ResetWarning</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.resetWarningRecovery">ResetWarningRecovery</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetCritical` <a name="ResetCritical" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.resetCritical"></a>

```go
func ResetCritical()
```

##### `ResetCriticalQuery` <a name="ResetCriticalQuery" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.resetCriticalQuery"></a>

```go
func ResetCriticalQuery()
```

##### `ResetCriticalRecovery` <a name="ResetCriticalRecovery" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.resetCriticalRecovery"></a>

```go
func ResetCriticalRecovery()
```

##### `ResetCriticalRecoveryQuery` <a name="ResetCriticalRecoveryQuery" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.resetCriticalRecoveryQuery"></a>

```go
func ResetCriticalRecoveryQuery()
```

##### `ResetOk` <a name="ResetOk" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.resetOk"></a>

```go
func ResetOk()
```

##### `ResetUnknown` <a name="ResetUnknown" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.resetUnknown"></a>

```go
func ResetUnknown()
```

##### `ResetWarning` <a name="ResetWarning" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.resetWarning"></a>

```go
func ResetWarning()
```

##### `ResetWarningRecovery` <a name="ResetWarningRecovery" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.resetWarningRecovery"></a>

```go
func ResetWarningRecovery()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.property.criticalInput">CriticalInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.property.criticalQueryInput">CriticalQueryInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.property.criticalRecoveryInput">CriticalRecoveryInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.property.criticalRecoveryQueryInput">CriticalRecoveryQueryInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.property.okInput">OkInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.property.unknownInput">UnknownInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.property.warningInput">WarningInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.property.warningRecoveryInput">WarningRecoveryInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.property.critical">Critical</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.property.criticalQuery">CriticalQuery</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.property.criticalRecovery">CriticalRecovery</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.property.criticalRecoveryQuery">CriticalRecoveryQuery</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.property.ok">Ok</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.property.unknown">Unknown</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.property.warning">Warning</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.property.warningRecovery">WarningRecovery</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholds">MonitorMonitorThresholds</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `CriticalInput`<sup>Optional</sup> <a name="CriticalInput" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.property.criticalInput"></a>

```go
func CriticalInput() *string
```

- *Type:* *string

---

##### `CriticalQueryInput`<sup>Optional</sup> <a name="CriticalQueryInput" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.property.criticalQueryInput"></a>

```go
func CriticalQueryInput() *string
```

- *Type:* *string

---

##### `CriticalRecoveryInput`<sup>Optional</sup> <a name="CriticalRecoveryInput" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.property.criticalRecoveryInput"></a>

```go
func CriticalRecoveryInput() *string
```

- *Type:* *string

---

##### `CriticalRecoveryQueryInput`<sup>Optional</sup> <a name="CriticalRecoveryQueryInput" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.property.criticalRecoveryQueryInput"></a>

```go
func CriticalRecoveryQueryInput() *string
```

- *Type:* *string

---

##### `OkInput`<sup>Optional</sup> <a name="OkInput" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.property.okInput"></a>

```go
func OkInput() *string
```

- *Type:* *string

---

##### `UnknownInput`<sup>Optional</sup> <a name="UnknownInput" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.property.unknownInput"></a>

```go
func UnknownInput() *string
```

- *Type:* *string

---

##### `WarningInput`<sup>Optional</sup> <a name="WarningInput" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.property.warningInput"></a>

```go
func WarningInput() *string
```

- *Type:* *string

---

##### `WarningRecoveryInput`<sup>Optional</sup> <a name="WarningRecoveryInput" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.property.warningRecoveryInput"></a>

```go
func WarningRecoveryInput() *string
```

- *Type:* *string

---

##### `Critical`<sup>Required</sup> <a name="Critical" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.property.critical"></a>

```go
func Critical() *string
```

- *Type:* *string

---

##### `CriticalQuery`<sup>Required</sup> <a name="CriticalQuery" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.property.criticalQuery"></a>

```go
func CriticalQuery() *string
```

- *Type:* *string

---

##### `CriticalRecovery`<sup>Required</sup> <a name="CriticalRecovery" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.property.criticalRecovery"></a>

```go
func CriticalRecovery() *string
```

- *Type:* *string

---

##### `CriticalRecoveryQuery`<sup>Required</sup> <a name="CriticalRecoveryQuery" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.property.criticalRecoveryQuery"></a>

```go
func CriticalRecoveryQuery() *string
```

- *Type:* *string

---

##### `Ok`<sup>Required</sup> <a name="Ok" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.property.ok"></a>

```go
func Ok() *string
```

- *Type:* *string

---

##### `Unknown`<sup>Required</sup> <a name="Unknown" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.property.unknown"></a>

```go
func Unknown() *string
```

- *Type:* *string

---

##### `Warning`<sup>Required</sup> <a name="Warning" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.property.warning"></a>

```go
func Warning() *string
```

- *Type:* *string

---

##### `WarningRecovery`<sup>Required</sup> <a name="WarningRecovery" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.property.warningRecovery"></a>

```go
func WarningRecovery() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdsOutputReference.property.internalValue"></a>

```go
func InternalValue() MonitorMonitorThresholds
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholds">MonitorMonitorThresholds</a>

---


### MonitorMonitorThresholdWindowsOutputReference <a name="MonitorMonitorThresholdWindowsOutputReference" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

monitor.NewMonitorMonitorThresholdWindowsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) MonitorMonitorThresholdWindowsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference.resetRecoveryWindow">ResetRecoveryWindow</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference.resetTriggerWindow">ResetTriggerWindow</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetRecoveryWindow` <a name="ResetRecoveryWindow" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference.resetRecoveryWindow"></a>

```go
func ResetRecoveryWindow()
```

##### `ResetTriggerWindow` <a name="ResetTriggerWindow" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference.resetTriggerWindow"></a>

```go
func ResetTriggerWindow()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference.property.recoveryWindowInput">RecoveryWindowInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference.property.triggerWindowInput">TriggerWindowInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference.property.recoveryWindow">RecoveryWindow</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference.property.triggerWindow">TriggerWindow</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindows">MonitorMonitorThresholdWindows</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `RecoveryWindowInput`<sup>Optional</sup> <a name="RecoveryWindowInput" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference.property.recoveryWindowInput"></a>

```go
func RecoveryWindowInput() *string
```

- *Type:* *string

---

##### `TriggerWindowInput`<sup>Optional</sup> <a name="TriggerWindowInput" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference.property.triggerWindowInput"></a>

```go
func TriggerWindowInput() *string
```

- *Type:* *string

---

##### `RecoveryWindow`<sup>Required</sup> <a name="RecoveryWindow" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference.property.recoveryWindow"></a>

```go
func RecoveryWindow() *string
```

- *Type:* *string

---

##### `TriggerWindow`<sup>Required</sup> <a name="TriggerWindow" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference.property.triggerWindow"></a>

```go
func TriggerWindow() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindowsOutputReference.property.internalValue"></a>

```go
func InternalValue() MonitorMonitorThresholdWindows
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorMonitorThresholdWindows">MonitorMonitorThresholdWindows</a>

---


### MonitorSchedulingOptionsCustomScheduleOutputReference <a name="MonitorSchedulingOptionsCustomScheduleOutputReference" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

monitor.NewMonitorSchedulingOptionsCustomScheduleOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) MonitorSchedulingOptionsCustomScheduleOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleOutputReference.putRecurrence">PutRecurrence</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutRecurrence` <a name="PutRecurrence" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleOutputReference.putRecurrence"></a>

```go
func PutRecurrence(value MonitorSchedulingOptionsCustomScheduleRecurrence)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleOutputReference.putRecurrence.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrence">MonitorSchedulingOptionsCustomScheduleRecurrence</a>

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleOutputReference.property.recurrence">Recurrence</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference">MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleOutputReference.property.recurrenceInput">RecurrenceInput</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrence">MonitorSchedulingOptionsCustomScheduleRecurrence</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomSchedule">MonitorSchedulingOptionsCustomSchedule</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Recurrence`<sup>Required</sup> <a name="Recurrence" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleOutputReference.property.recurrence"></a>

```go
func Recurrence() MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference">MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference</a>

---

##### `RecurrenceInput`<sup>Optional</sup> <a name="RecurrenceInput" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleOutputReference.property.recurrenceInput"></a>

```go
func RecurrenceInput() MonitorSchedulingOptionsCustomScheduleRecurrence
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrence">MonitorSchedulingOptionsCustomScheduleRecurrence</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleOutputReference.property.internalValue"></a>

```go
func InternalValue() MonitorSchedulingOptionsCustomSchedule
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomSchedule">MonitorSchedulingOptionsCustomSchedule</a>

---


### MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference <a name="MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

monitor.NewMonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.resetStart">ResetStart</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetStart` <a name="ResetStart" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.resetStart"></a>

```go
func ResetStart()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.property.rruleInput">RruleInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.property.startInput">StartInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.property.timezoneInput">TimezoneInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.property.rrule">Rrule</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.property.start">Start</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.property.timezone">Timezone</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrence">MonitorSchedulingOptionsCustomScheduleRecurrence</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `RruleInput`<sup>Optional</sup> <a name="RruleInput" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.property.rruleInput"></a>

```go
func RruleInput() *string
```

- *Type:* *string

---

##### `StartInput`<sup>Optional</sup> <a name="StartInput" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.property.startInput"></a>

```go
func StartInput() *string
```

- *Type:* *string

---

##### `TimezoneInput`<sup>Optional</sup> <a name="TimezoneInput" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.property.timezoneInput"></a>

```go
func TimezoneInput() *string
```

- *Type:* *string

---

##### `Rrule`<sup>Required</sup> <a name="Rrule" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.property.rrule"></a>

```go
func Rrule() *string
```

- *Type:* *string

---

##### `Start`<sup>Required</sup> <a name="Start" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.property.start"></a>

```go
func Start() *string
```

- *Type:* *string

---

##### `Timezone`<sup>Required</sup> <a name="Timezone" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.property.timezone"></a>

```go
func Timezone() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrenceOutputReference.property.internalValue"></a>

```go
func InternalValue() MonitorSchedulingOptionsCustomScheduleRecurrence
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleRecurrence">MonitorSchedulingOptionsCustomScheduleRecurrence</a>

---


### MonitorSchedulingOptionsEvaluationWindowOutputReference <a name="MonitorSchedulingOptionsEvaluationWindowOutputReference" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

monitor.NewMonitorSchedulingOptionsEvaluationWindowOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) MonitorSchedulingOptionsEvaluationWindowOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.resetDayStarts">ResetDayStarts</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.resetHourStarts">ResetHourStarts</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.resetMonthStarts">ResetMonthStarts</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.resetTimezone">ResetTimezone</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetDayStarts` <a name="ResetDayStarts" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.resetDayStarts"></a>

```go
func ResetDayStarts()
```

##### `ResetHourStarts` <a name="ResetHourStarts" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.resetHourStarts"></a>

```go
func ResetHourStarts()
```

##### `ResetMonthStarts` <a name="ResetMonthStarts" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.resetMonthStarts"></a>

```go
func ResetMonthStarts()
```

##### `ResetTimezone` <a name="ResetTimezone" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.resetTimezone"></a>

```go
func ResetTimezone()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.property.dayStartsInput">DayStartsInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.property.hourStartsInput">HourStartsInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.property.monthStartsInput">MonthStartsInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.property.timezoneInput">TimezoneInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.property.dayStarts">DayStarts</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.property.hourStarts">HourStarts</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.property.monthStarts">MonthStarts</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.property.timezone">Timezone</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindow">MonitorSchedulingOptionsEvaluationWindow</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `DayStartsInput`<sup>Optional</sup> <a name="DayStartsInput" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.property.dayStartsInput"></a>

```go
func DayStartsInput() *string
```

- *Type:* *string

---

##### `HourStartsInput`<sup>Optional</sup> <a name="HourStartsInput" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.property.hourStartsInput"></a>

```go
func HourStartsInput() *f64
```

- *Type:* *f64

---

##### `MonthStartsInput`<sup>Optional</sup> <a name="MonthStartsInput" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.property.monthStartsInput"></a>

```go
func MonthStartsInput() *f64
```

- *Type:* *f64

---

##### `TimezoneInput`<sup>Optional</sup> <a name="TimezoneInput" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.property.timezoneInput"></a>

```go
func TimezoneInput() *string
```

- *Type:* *string

---

##### `DayStarts`<sup>Required</sup> <a name="DayStarts" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.property.dayStarts"></a>

```go
func DayStarts() *string
```

- *Type:* *string

---

##### `HourStarts`<sup>Required</sup> <a name="HourStarts" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.property.hourStarts"></a>

```go
func HourStarts() *f64
```

- *Type:* *f64

---

##### `MonthStarts`<sup>Required</sup> <a name="MonthStarts" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.property.monthStarts"></a>

```go
func MonthStarts() *f64
```

- *Type:* *f64

---

##### `Timezone`<sup>Required</sup> <a name="Timezone" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.property.timezone"></a>

```go
func Timezone() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference.property.internalValue"></a>

```go
func InternalValue() MonitorSchedulingOptionsEvaluationWindow
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindow">MonitorSchedulingOptionsEvaluationWindow</a>

---


### MonitorSchedulingOptionsOutputReference <a name="MonitorSchedulingOptionsOutputReference" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

monitor.NewMonitorSchedulingOptionsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) MonitorSchedulingOptionsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.putCustomSchedule">PutCustomSchedule</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.putEvaluationWindow">PutEvaluationWindow</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.resetCustomSchedule">ResetCustomSchedule</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.resetEvaluationWindow">ResetEvaluationWindow</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutCustomSchedule` <a name="PutCustomSchedule" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.putCustomSchedule"></a>

```go
func PutCustomSchedule(value MonitorSchedulingOptionsCustomSchedule)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.putCustomSchedule.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomSchedule">MonitorSchedulingOptionsCustomSchedule</a>

---

##### `PutEvaluationWindow` <a name="PutEvaluationWindow" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.putEvaluationWindow"></a>

```go
func PutEvaluationWindow(value MonitorSchedulingOptionsEvaluationWindow)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.putEvaluationWindow.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindow">MonitorSchedulingOptionsEvaluationWindow</a>

---

##### `ResetCustomSchedule` <a name="ResetCustomSchedule" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.resetCustomSchedule"></a>

```go
func ResetCustomSchedule()
```

##### `ResetEvaluationWindow` <a name="ResetEvaluationWindow" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.resetEvaluationWindow"></a>

```go
func ResetEvaluationWindow()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.property.customSchedule">CustomSchedule</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleOutputReference">MonitorSchedulingOptionsCustomScheduleOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.property.evaluationWindow">EvaluationWindow</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference">MonitorSchedulingOptionsEvaluationWindowOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.property.customScheduleInput">CustomScheduleInput</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomSchedule">MonitorSchedulingOptionsCustomSchedule</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.property.evaluationWindowInput">EvaluationWindowInput</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindow">MonitorSchedulingOptionsEvaluationWindow</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptions">MonitorSchedulingOptions</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `CustomSchedule`<sup>Required</sup> <a name="CustomSchedule" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.property.customSchedule"></a>

```go
func CustomSchedule() MonitorSchedulingOptionsCustomScheduleOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomScheduleOutputReference">MonitorSchedulingOptionsCustomScheduleOutputReference</a>

---

##### `EvaluationWindow`<sup>Required</sup> <a name="EvaluationWindow" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.property.evaluationWindow"></a>

```go
func EvaluationWindow() MonitorSchedulingOptionsEvaluationWindowOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindowOutputReference">MonitorSchedulingOptionsEvaluationWindowOutputReference</a>

---

##### `CustomScheduleInput`<sup>Optional</sup> <a name="CustomScheduleInput" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.property.customScheduleInput"></a>

```go
func CustomScheduleInput() MonitorSchedulingOptionsCustomSchedule
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsCustomSchedule">MonitorSchedulingOptionsCustomSchedule</a>

---

##### `EvaluationWindowInput`<sup>Optional</sup> <a name="EvaluationWindowInput" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.property.evaluationWindowInput"></a>

```go
func EvaluationWindowInput() MonitorSchedulingOptionsEvaluationWindow
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsEvaluationWindow">MonitorSchedulingOptionsEvaluationWindow</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.monitor.MonitorSchedulingOptionsOutputReference.property.internalValue"></a>

```go
func InternalValue() MonitorSchedulingOptions
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorSchedulingOptions">MonitorSchedulingOptions</a>

---


### MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference <a name="MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

monitor.NewMonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference.property.augmentAttributeInput">AugmentAttributeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference.property.baseAttributeInput">BaseAttributeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference.property.joinTypeInput">JoinTypeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference.property.augmentAttribute">AugmentAttribute</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference.property.baseAttribute">BaseAttribute</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference.property.joinType">JoinType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinCondition">MonitorVariablesAggregateAugmentedQueryJoinCondition</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `AugmentAttributeInput`<sup>Optional</sup> <a name="AugmentAttributeInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference.property.augmentAttributeInput"></a>

```go
func AugmentAttributeInput() *string
```

- *Type:* *string

---

##### `BaseAttributeInput`<sup>Optional</sup> <a name="BaseAttributeInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference.property.baseAttributeInput"></a>

```go
func BaseAttributeInput() *string
```

- *Type:* *string

---

##### `JoinTypeInput`<sup>Optional</sup> <a name="JoinTypeInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference.property.joinTypeInput"></a>

```go
func JoinTypeInput() *string
```

- *Type:* *string

---

##### `AugmentAttribute`<sup>Required</sup> <a name="AugmentAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference.property.augmentAttribute"></a>

```go
func AugmentAttribute() *string
```

- *Type:* *string

---

##### `BaseAttribute`<sup>Required</sup> <a name="BaseAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference.property.baseAttribute"></a>

```go
func BaseAttribute() *string
```

- *Type:* *string

---

##### `JoinType`<sup>Required</sup> <a name="JoinType" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference.property.joinType"></a>

```go
func JoinType() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference.property.internalValue"></a>

```go
func InternalValue() MonitorVariablesAggregateAugmentedQueryJoinCondition
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinCondition">MonitorVariablesAggregateAugmentedQueryJoinCondition</a>

---


### MonitorVariablesAggregateAugmentedQueryList <a name="MonitorVariablesAggregateAugmentedQueryList" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

monitor.NewMonitorVariablesAggregateAugmentedQueryList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) MonitorVariablesAggregateAugmentedQueryList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryList.get"></a>

```go
func Get(index *f64) MonitorVariablesAggregateAugmentedQueryOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### MonitorVariablesAggregateAugmentedQueryOutputReference <a name="MonitorVariablesAggregateAugmentedQueryOutputReference" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

monitor.NewMonitorVariablesAggregateAugmentedQueryOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) MonitorVariablesAggregateAugmentedQueryOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.putAugmentEventQuery">PutAugmentEventQuery</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.putAugmentReferenceTable">PutAugmentReferenceTable</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.putBaseEventQuery">PutBaseEventQuery</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.putBaseMetricsQuery">PutBaseMetricsQuery</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.putCompute">PutCompute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.putGroupBy">PutGroupBy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.putJoinCondition">PutJoinCondition</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.resetAugmentEventQuery">ResetAugmentEventQuery</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.resetAugmentReferenceTable">ResetAugmentReferenceTable</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.resetBaseEventQuery">ResetBaseEventQuery</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.resetBaseMetricsQuery">ResetBaseMetricsQuery</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.resetName">ResetName</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutAugmentEventQuery` <a name="PutAugmentEventQuery" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.putAugmentEventQuery"></a>

```go
func PutAugmentEventQuery(value MonitorVariablesAggregateAugmentedQueryAugmentEventQuery)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.putAugmentEventQuery.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQuery">MonitorVariablesAggregateAugmentedQueryAugmentEventQuery</a>

---

##### `PutAugmentReferenceTable` <a name="PutAugmentReferenceTable" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.putAugmentReferenceTable"></a>

```go
func PutAugmentReferenceTable(value MonitorVariablesAggregateAugmentedQueryAugmentReferenceTable)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.putAugmentReferenceTable.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentReferenceTable">MonitorVariablesAggregateAugmentedQueryAugmentReferenceTable</a>

---

##### `PutBaseEventQuery` <a name="PutBaseEventQuery" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.putBaseEventQuery"></a>

```go
func PutBaseEventQuery(value MonitorVariablesAggregateAugmentedQueryBaseEventQuery)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.putBaseEventQuery.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQuery">MonitorVariablesAggregateAugmentedQueryBaseEventQuery</a>

---

##### `PutBaseMetricsQuery` <a name="PutBaseMetricsQuery" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.putBaseMetricsQuery"></a>

```go
func PutBaseMetricsQuery(value MonitorVariablesAggregateAugmentedQueryBaseMetricsQuery)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.putBaseMetricsQuery.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseMetricsQuery">MonitorVariablesAggregateAugmentedQueryBaseMetricsQuery</a>

---

##### `PutCompute` <a name="PutCompute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.putCompute"></a>

```go
func PutCompute(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.putCompute.parameter.value"></a>

- *Type:* interface{}

---

##### `PutGroupBy` <a name="PutGroupBy" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.putGroupBy"></a>

```go
func PutGroupBy(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.putGroupBy.parameter.value"></a>

- *Type:* interface{}

---

##### `PutJoinCondition` <a name="PutJoinCondition" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.putJoinCondition"></a>

```go
func PutJoinCondition(value MonitorVariablesAggregateAugmentedQueryJoinCondition)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.putJoinCondition.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinCondition">MonitorVariablesAggregateAugmentedQueryJoinCondition</a>

---

##### `ResetAugmentEventQuery` <a name="ResetAugmentEventQuery" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.resetAugmentEventQuery"></a>

```go
func ResetAugmentEventQuery()
```

##### `ResetAugmentReferenceTable` <a name="ResetAugmentReferenceTable" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.resetAugmentReferenceTable"></a>

```go
func ResetAugmentReferenceTable()
```

##### `ResetBaseEventQuery` <a name="ResetBaseEventQuery" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.resetBaseEventQuery"></a>

```go
func ResetBaseEventQuery()
```

##### `ResetBaseMetricsQuery` <a name="ResetBaseMetricsQuery" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.resetBaseMetricsQuery"></a>

```go
func ResetBaseMetricsQuery()
```

##### `ResetName` <a name="ResetName" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.resetName"></a>

```go
func ResetName()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.property.augmentEventQuery">AugmentEventQuery</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference">MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.property.augmentReferenceTable">AugmentReferenceTable</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference">MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.property.baseEventQuery">BaseEventQuery</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference">MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.property.baseMetricsQuery">BaseMetricsQuery</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference">MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.property.compute">Compute</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeList">MonitorVariablesEventQueryComputeList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.property.groupBy">GroupBy</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByList">MonitorVariablesEventQueryGroupByList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.property.joinCondition">JoinCondition</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference">MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.property.augmentEventQueryInput">AugmentEventQueryInput</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQuery">MonitorVariablesAggregateAugmentedQueryAugmentEventQuery</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.property.augmentReferenceTableInput">AugmentReferenceTableInput</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentReferenceTable">MonitorVariablesAggregateAugmentedQueryAugmentReferenceTable</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.property.baseEventQueryInput">BaseEventQueryInput</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQuery">MonitorVariablesAggregateAugmentedQueryBaseEventQuery</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.property.baseMetricsQueryInput">BaseMetricsQueryInput</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseMetricsQuery">MonitorVariablesAggregateAugmentedQueryBaseMetricsQuery</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.property.computeInput">ComputeInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.property.dataSourceInput">DataSourceInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.property.groupByInput">GroupByInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.property.joinConditionInput">JoinConditionInput</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinCondition">MonitorVariablesAggregateAugmentedQueryJoinCondition</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.property.dataSource">DataSource</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.property.name">Name</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `AugmentEventQuery`<sup>Required</sup> <a name="AugmentEventQuery" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.property.augmentEventQuery"></a>

```go
func AugmentEventQuery() MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference">MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference</a>

---

##### `AugmentReferenceTable`<sup>Required</sup> <a name="AugmentReferenceTable" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.property.augmentReferenceTable"></a>

```go
func AugmentReferenceTable() MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference">MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference</a>

---

##### `BaseEventQuery`<sup>Required</sup> <a name="BaseEventQuery" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.property.baseEventQuery"></a>

```go
func BaseEventQuery() MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference">MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference</a>

---

##### `BaseMetricsQuery`<sup>Required</sup> <a name="BaseMetricsQuery" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.property.baseMetricsQuery"></a>

```go
func BaseMetricsQuery() MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference">MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference</a>

---

##### `Compute`<sup>Required</sup> <a name="Compute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.property.compute"></a>

```go
func Compute() MonitorVariablesEventQueryComputeList
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeList">MonitorVariablesEventQueryComputeList</a>

---

##### `GroupBy`<sup>Required</sup> <a name="GroupBy" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.property.groupBy"></a>

```go
func GroupBy() MonitorVariablesEventQueryGroupByList
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByList">MonitorVariablesEventQueryGroupByList</a>

---

##### `JoinCondition`<sup>Required</sup> <a name="JoinCondition" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.property.joinCondition"></a>

```go
func JoinCondition() MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference">MonitorVariablesAggregateAugmentedQueryJoinConditionOutputReference</a>

---

##### `AugmentEventQueryInput`<sup>Optional</sup> <a name="AugmentEventQueryInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.property.augmentEventQueryInput"></a>

```go
func AugmentEventQueryInput() MonitorVariablesAggregateAugmentedQueryAugmentEventQuery
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentEventQuery">MonitorVariablesAggregateAugmentedQueryAugmentEventQuery</a>

---

##### `AugmentReferenceTableInput`<sup>Optional</sup> <a name="AugmentReferenceTableInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.property.augmentReferenceTableInput"></a>

```go
func AugmentReferenceTableInput() MonitorVariablesAggregateAugmentedQueryAugmentReferenceTable
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryAugmentReferenceTable">MonitorVariablesAggregateAugmentedQueryAugmentReferenceTable</a>

---

##### `BaseEventQueryInput`<sup>Optional</sup> <a name="BaseEventQueryInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.property.baseEventQueryInput"></a>

```go
func BaseEventQueryInput() MonitorVariablesAggregateAugmentedQueryBaseEventQuery
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseEventQuery">MonitorVariablesAggregateAugmentedQueryBaseEventQuery</a>

---

##### `BaseMetricsQueryInput`<sup>Optional</sup> <a name="BaseMetricsQueryInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.property.baseMetricsQueryInput"></a>

```go
func BaseMetricsQueryInput() MonitorVariablesAggregateAugmentedQueryBaseMetricsQuery
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryBaseMetricsQuery">MonitorVariablesAggregateAugmentedQueryBaseMetricsQuery</a>

---

##### `ComputeInput`<sup>Optional</sup> <a name="ComputeInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.property.computeInput"></a>

```go
func ComputeInput() interface{}
```

- *Type:* interface{}

---

##### `DataSourceInput`<sup>Optional</sup> <a name="DataSourceInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.property.dataSourceInput"></a>

```go
func DataSourceInput() *string
```

- *Type:* *string

---

##### `GroupByInput`<sup>Optional</sup> <a name="GroupByInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.property.groupByInput"></a>

```go
func GroupByInput() interface{}
```

- *Type:* interface{}

---

##### `JoinConditionInput`<sup>Optional</sup> <a name="JoinConditionInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.property.joinConditionInput"></a>

```go
func JoinConditionInput() MonitorVariablesAggregateAugmentedQueryJoinCondition
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryJoinCondition">MonitorVariablesAggregateAugmentedQueryJoinCondition</a>

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `DataSource`<sup>Required</sup> <a name="DataSource" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.property.dataSource"></a>

```go
func DataSource() *string
```

- *Type:* *string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference <a name="MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

monitor.NewMonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.putCompute">PutCompute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.putGroupBy">PutGroupBy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.putSearch">PutSearch</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.resetGroupBy">ResetGroupBy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.resetIndexes">ResetIndexes</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutCompute` <a name="PutCompute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.putCompute"></a>

```go
func PutCompute(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.putCompute.parameter.value"></a>

- *Type:* interface{}

---

##### `PutGroupBy` <a name="PutGroupBy" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.putGroupBy"></a>

```go
func PutGroupBy(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.putGroupBy.parameter.value"></a>

- *Type:* interface{}

---

##### `PutSearch` <a name="PutSearch" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.putSearch"></a>

```go
func PutSearch(value MonitorVariablesAggregateFilteredQueryBaseEventQuerySearch)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.putSearch.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQuerySearch">MonitorVariablesAggregateFilteredQueryBaseEventQuerySearch</a>

---

##### `ResetGroupBy` <a name="ResetGroupBy" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.resetGroupBy"></a>

```go
func ResetGroupBy()
```

##### `ResetIndexes` <a name="ResetIndexes" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.resetIndexes"></a>

```go
func ResetIndexes()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.property.compute">Compute</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeList">MonitorVariablesEventQueryComputeList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.property.groupBy">GroupBy</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByList">MonitorVariablesEventQueryGroupByList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.property.search">Search</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearchOutputReference">MonitorVariablesEventQuerySearchOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.property.computeInput">ComputeInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.property.dataSourceInput">DataSourceInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.property.groupByInput">GroupByInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.property.indexesInput">IndexesInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.property.searchInput">SearchInput</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQuerySearch">MonitorVariablesAggregateFilteredQueryBaseEventQuerySearch</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.property.dataSource">DataSource</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.property.indexes">Indexes</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.property.name">Name</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQuery">MonitorVariablesAggregateFilteredQueryBaseEventQuery</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Compute`<sup>Required</sup> <a name="Compute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.property.compute"></a>

```go
func Compute() MonitorVariablesEventQueryComputeList
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeList">MonitorVariablesEventQueryComputeList</a>

---

##### `GroupBy`<sup>Required</sup> <a name="GroupBy" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.property.groupBy"></a>

```go
func GroupBy() MonitorVariablesEventQueryGroupByList
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByList">MonitorVariablesEventQueryGroupByList</a>

---

##### `Search`<sup>Required</sup> <a name="Search" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.property.search"></a>

```go
func Search() MonitorVariablesEventQuerySearchOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearchOutputReference">MonitorVariablesEventQuerySearchOutputReference</a>

---

##### `ComputeInput`<sup>Optional</sup> <a name="ComputeInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.property.computeInput"></a>

```go
func ComputeInput() interface{}
```

- *Type:* interface{}

---

##### `DataSourceInput`<sup>Optional</sup> <a name="DataSourceInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.property.dataSourceInput"></a>

```go
func DataSourceInput() *string
```

- *Type:* *string

---

##### `GroupByInput`<sup>Optional</sup> <a name="GroupByInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.property.groupByInput"></a>

```go
func GroupByInput() interface{}
```

- *Type:* interface{}

---

##### `IndexesInput`<sup>Optional</sup> <a name="IndexesInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.property.indexesInput"></a>

```go
func IndexesInput() *[]*string
```

- *Type:* *[]*string

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `SearchInput`<sup>Optional</sup> <a name="SearchInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.property.searchInput"></a>

```go
func SearchInput() MonitorVariablesAggregateFilteredQueryBaseEventQuerySearch
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQuerySearch">MonitorVariablesAggregateFilteredQueryBaseEventQuerySearch</a>

---

##### `DataSource`<sup>Required</sup> <a name="DataSource" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.property.dataSource"></a>

```go
func DataSource() *string
```

- *Type:* *string

---

##### `Indexes`<sup>Required</sup> <a name="Indexes" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.property.indexes"></a>

```go
func Indexes() *[]*string
```

- *Type:* *[]*string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference.property.internalValue"></a>

```go
func InternalValue() MonitorVariablesAggregateFilteredQueryBaseEventQuery
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQuery">MonitorVariablesAggregateFilteredQueryBaseEventQuery</a>

---


### MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference <a name="MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

monitor.NewMonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.resetAggregator">ResetAggregator</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.resetName">ResetName</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetAggregator` <a name="ResetAggregator" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.resetAggregator"></a>

```go
func ResetAggregator()
```

##### `ResetName` <a name="ResetName" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.resetName"></a>

```go
func ResetName()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.property.aggregatorInput">AggregatorInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.property.dataSourceInput">DataSourceInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.property.queryInput">QueryInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.property.aggregator">Aggregator</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.property.dataSource">DataSource</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.property.name">Name</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.property.query">Query</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQuery">MonitorVariablesAggregateFilteredQueryBaseMetricsQuery</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `AggregatorInput`<sup>Optional</sup> <a name="AggregatorInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.property.aggregatorInput"></a>

```go
func AggregatorInput() *string
```

- *Type:* *string

---

##### `DataSourceInput`<sup>Optional</sup> <a name="DataSourceInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.property.dataSourceInput"></a>

```go
func DataSourceInput() *string
```

- *Type:* *string

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `QueryInput`<sup>Optional</sup> <a name="QueryInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.property.queryInput"></a>

```go
func QueryInput() *string
```

- *Type:* *string

---

##### `Aggregator`<sup>Required</sup> <a name="Aggregator" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.property.aggregator"></a>

```go
func Aggregator() *string
```

- *Type:* *string

---

##### `DataSource`<sup>Required</sup> <a name="DataSource" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.property.dataSource"></a>

```go
func DataSource() *string
```

- *Type:* *string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

##### `Query`<sup>Required</sup> <a name="Query" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.property.query"></a>

```go
func Query() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference.property.internalValue"></a>

```go
func InternalValue() MonitorVariablesAggregateFilteredQueryBaseMetricsQuery
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQuery">MonitorVariablesAggregateFilteredQueryBaseMetricsQuery</a>

---


### MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsList <a name="MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsList" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

monitor.NewMonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsList.get"></a>

```go
func Get(index *f64) MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference <a name="MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

monitor.NewMonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.resetAlias">ResetAlias</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetAlias` <a name="ResetAlias" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.resetAlias"></a>

```go
func ResetAlias()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.property.aliasInput">AliasInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.property.alias">Alias</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.property.name">Name</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `AliasInput`<sup>Optional</sup> <a name="AliasInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.property.aliasInput"></a>

```go
func AliasInput() *string
```

- *Type:* *string

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `Alias`<sup>Required</sup> <a name="Alias" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.property.alias"></a>

```go
func Alias() *string
```

- *Type:* *string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference <a name="MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

monitor.NewMonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.putColumns">PutColumns</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.resetColumns">ResetColumns</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.resetName">ResetName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.resetQueryFilter">ResetQueryFilter</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutColumns` <a name="PutColumns" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.putColumns"></a>

```go
func PutColumns(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.putColumns.parameter.value"></a>

- *Type:* interface{}

---

##### `ResetColumns` <a name="ResetColumns" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.resetColumns"></a>

```go
func ResetColumns()
```

##### `ResetName` <a name="ResetName" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.resetName"></a>

```go
func ResetName()
```

##### `ResetQueryFilter` <a name="ResetQueryFilter" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.resetQueryFilter"></a>

```go
func ResetQueryFilter()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.property.columns">Columns</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsList">MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.property.columnsInput">ColumnsInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.property.dataSourceInput">DataSourceInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.property.queryFilterInput">QueryFilterInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.property.tableNameInput">TableNameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.property.dataSource">DataSource</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.property.name">Name</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.property.queryFilter">QueryFilter</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.property.tableName">TableName</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTable">MonitorVariablesAggregateFilteredQueryFilterReferenceTable</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Columns`<sup>Required</sup> <a name="Columns" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.property.columns"></a>

```go
func Columns() MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsList
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsList">MonitorVariablesAggregateFilteredQueryFilterReferenceTableColumnsList</a>

---

##### `ColumnsInput`<sup>Optional</sup> <a name="ColumnsInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.property.columnsInput"></a>

```go
func ColumnsInput() interface{}
```

- *Type:* interface{}

---

##### `DataSourceInput`<sup>Optional</sup> <a name="DataSourceInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.property.dataSourceInput"></a>

```go
func DataSourceInput() *string
```

- *Type:* *string

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `QueryFilterInput`<sup>Optional</sup> <a name="QueryFilterInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.property.queryFilterInput"></a>

```go
func QueryFilterInput() *string
```

- *Type:* *string

---

##### `TableNameInput`<sup>Optional</sup> <a name="TableNameInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.property.tableNameInput"></a>

```go
func TableNameInput() *string
```

- *Type:* *string

---

##### `DataSource`<sup>Required</sup> <a name="DataSource" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.property.dataSource"></a>

```go
func DataSource() *string
```

- *Type:* *string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

##### `QueryFilter`<sup>Required</sup> <a name="QueryFilter" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.property.queryFilter"></a>

```go
func QueryFilter() *string
```

- *Type:* *string

---

##### `TableName`<sup>Required</sup> <a name="TableName" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.property.tableName"></a>

```go
func TableName() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference.property.internalValue"></a>

```go
func InternalValue() MonitorVariablesAggregateFilteredQueryFilterReferenceTable
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTable">MonitorVariablesAggregateFilteredQueryFilterReferenceTable</a>

---


### MonitorVariablesAggregateFilteredQueryFiltersList <a name="MonitorVariablesAggregateFilteredQueryFiltersList" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

monitor.NewMonitorVariablesAggregateFilteredQueryFiltersList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) MonitorVariablesAggregateFilteredQueryFiltersList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersList.get"></a>

```go
func Get(index *f64) MonitorVariablesAggregateFilteredQueryFiltersOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### MonitorVariablesAggregateFilteredQueryFiltersOutputReference <a name="MonitorVariablesAggregateFilteredQueryFiltersOutputReference" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

monitor.NewMonitorVariablesAggregateFilteredQueryFiltersOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) MonitorVariablesAggregateFilteredQueryFiltersOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.resetExclude">ResetExclude</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetExclude` <a name="ResetExclude" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.resetExclude"></a>

```go
func ResetExclude()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.property.baseAttributeInput">BaseAttributeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.property.excludeInput">ExcludeInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.property.filterAttributeInput">FilterAttributeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.property.baseAttribute">BaseAttribute</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.property.exclude">Exclude</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.property.filterAttribute">FilterAttribute</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `BaseAttributeInput`<sup>Optional</sup> <a name="BaseAttributeInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.property.baseAttributeInput"></a>

```go
func BaseAttributeInput() *string
```

- *Type:* *string

---

##### `ExcludeInput`<sup>Optional</sup> <a name="ExcludeInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.property.excludeInput"></a>

```go
func ExcludeInput() interface{}
```

- *Type:* interface{}

---

##### `FilterAttributeInput`<sup>Optional</sup> <a name="FilterAttributeInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.property.filterAttributeInput"></a>

```go
func FilterAttributeInput() *string
```

- *Type:* *string

---

##### `BaseAttribute`<sup>Required</sup> <a name="BaseAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.property.baseAttribute"></a>

```go
func BaseAttribute() *string
```

- *Type:* *string

---

##### `Exclude`<sup>Required</sup> <a name="Exclude" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.property.exclude"></a>

```go
func Exclude() interface{}
```

- *Type:* interface{}

---

##### `FilterAttribute`<sup>Required</sup> <a name="FilterAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.property.filterAttribute"></a>

```go
func FilterAttribute() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### MonitorVariablesAggregateFilteredQueryList <a name="MonitorVariablesAggregateFilteredQueryList" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

monitor.NewMonitorVariablesAggregateFilteredQueryList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) MonitorVariablesAggregateFilteredQueryList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryList.get"></a>

```go
func Get(index *f64) MonitorVariablesAggregateFilteredQueryOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### MonitorVariablesAggregateFilteredQueryOutputReference <a name="MonitorVariablesAggregateFilteredQueryOutputReference" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

monitor.NewMonitorVariablesAggregateFilteredQueryOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) MonitorVariablesAggregateFilteredQueryOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.putBaseEventQuery">PutBaseEventQuery</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.putBaseMetricsQuery">PutBaseMetricsQuery</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.putCompute">PutCompute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.putFilterEventQuery">PutFilterEventQuery</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.putFilterReferenceTable">PutFilterReferenceTable</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.putFilters">PutFilters</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.putGroupBy">PutGroupBy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.resetBaseEventQuery">ResetBaseEventQuery</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.resetBaseMetricsQuery">ResetBaseMetricsQuery</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.resetCompute">ResetCompute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.resetFilterEventQuery">ResetFilterEventQuery</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.resetFilterReferenceTable">ResetFilterReferenceTable</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.resetGroupBy">ResetGroupBy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.resetName">ResetName</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutBaseEventQuery` <a name="PutBaseEventQuery" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.putBaseEventQuery"></a>

```go
func PutBaseEventQuery(value MonitorVariablesAggregateFilteredQueryBaseEventQuery)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.putBaseEventQuery.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQuery">MonitorVariablesAggregateFilteredQueryBaseEventQuery</a>

---

##### `PutBaseMetricsQuery` <a name="PutBaseMetricsQuery" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.putBaseMetricsQuery"></a>

```go
func PutBaseMetricsQuery(value MonitorVariablesAggregateFilteredQueryBaseMetricsQuery)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.putBaseMetricsQuery.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQuery">MonitorVariablesAggregateFilteredQueryBaseMetricsQuery</a>

---

##### `PutCompute` <a name="PutCompute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.putCompute"></a>

```go
func PutCompute(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.putCompute.parameter.value"></a>

- *Type:* interface{}

---

##### `PutFilterEventQuery` <a name="PutFilterEventQuery" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.putFilterEventQuery"></a>

```go
func PutFilterEventQuery(value MonitorVariablesAggregateFilteredQueryFilterEventQuery)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.putFilterEventQuery.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterEventQuery">MonitorVariablesAggregateFilteredQueryFilterEventQuery</a>

---

##### `PutFilterReferenceTable` <a name="PutFilterReferenceTable" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.putFilterReferenceTable"></a>

```go
func PutFilterReferenceTable(value MonitorVariablesAggregateFilteredQueryFilterReferenceTable)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.putFilterReferenceTable.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTable">MonitorVariablesAggregateFilteredQueryFilterReferenceTable</a>

---

##### `PutFilters` <a name="PutFilters" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.putFilters"></a>

```go
func PutFilters(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.putFilters.parameter.value"></a>

- *Type:* interface{}

---

##### `PutGroupBy` <a name="PutGroupBy" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.putGroupBy"></a>

```go
func PutGroupBy(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.putGroupBy.parameter.value"></a>

- *Type:* interface{}

---

##### `ResetBaseEventQuery` <a name="ResetBaseEventQuery" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.resetBaseEventQuery"></a>

```go
func ResetBaseEventQuery()
```

##### `ResetBaseMetricsQuery` <a name="ResetBaseMetricsQuery" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.resetBaseMetricsQuery"></a>

```go
func ResetBaseMetricsQuery()
```

##### `ResetCompute` <a name="ResetCompute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.resetCompute"></a>

```go
func ResetCompute()
```

##### `ResetFilterEventQuery` <a name="ResetFilterEventQuery" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.resetFilterEventQuery"></a>

```go
func ResetFilterEventQuery()
```

##### `ResetFilterReferenceTable` <a name="ResetFilterReferenceTable" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.resetFilterReferenceTable"></a>

```go
func ResetFilterReferenceTable()
```

##### `ResetGroupBy` <a name="ResetGroupBy" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.resetGroupBy"></a>

```go
func ResetGroupBy()
```

##### `ResetName` <a name="ResetName" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.resetName"></a>

```go
func ResetName()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.property.baseEventQuery">BaseEventQuery</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference">MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.property.baseMetricsQuery">BaseMetricsQuery</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference">MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.property.compute">Compute</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeList">MonitorVariablesEventQueryComputeList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.property.filterEventQuery">FilterEventQuery</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference">MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.property.filterReferenceTable">FilterReferenceTable</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference">MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.property.filters">Filters</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersList">MonitorVariablesAggregateFilteredQueryFiltersList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.property.groupBy">GroupBy</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByList">MonitorVariablesEventQueryGroupByList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.property.baseEventQueryInput">BaseEventQueryInput</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQuery">MonitorVariablesAggregateFilteredQueryBaseEventQuery</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.property.baseMetricsQueryInput">BaseMetricsQueryInput</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQuery">MonitorVariablesAggregateFilteredQueryBaseMetricsQuery</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.property.computeInput">ComputeInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.property.dataSourceInput">DataSourceInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.property.filterEventQueryInput">FilterEventQueryInput</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterEventQuery">MonitorVariablesAggregateFilteredQueryFilterEventQuery</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.property.filterReferenceTableInput">FilterReferenceTableInput</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTable">MonitorVariablesAggregateFilteredQueryFilterReferenceTable</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.property.filtersInput">FiltersInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.property.groupByInput">GroupByInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.property.dataSource">DataSource</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.property.name">Name</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `BaseEventQuery`<sup>Required</sup> <a name="BaseEventQuery" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.property.baseEventQuery"></a>

```go
func BaseEventQuery() MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference">MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference</a>

---

##### `BaseMetricsQuery`<sup>Required</sup> <a name="BaseMetricsQuery" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.property.baseMetricsQuery"></a>

```go
func BaseMetricsQuery() MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference">MonitorVariablesAggregateFilteredQueryBaseMetricsQueryOutputReference</a>

---

##### `Compute`<sup>Required</sup> <a name="Compute" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.property.compute"></a>

```go
func Compute() MonitorVariablesEventQueryComputeList
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeList">MonitorVariablesEventQueryComputeList</a>

---

##### `FilterEventQuery`<sup>Required</sup> <a name="FilterEventQuery" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.property.filterEventQuery"></a>

```go
func FilterEventQuery() MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference">MonitorVariablesAggregateFilteredQueryBaseEventQueryOutputReference</a>

---

##### `FilterReferenceTable`<sup>Required</sup> <a name="FilterReferenceTable" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.property.filterReferenceTable"></a>

```go
func FilterReferenceTable() MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference">MonitorVariablesAggregateFilteredQueryFilterReferenceTableOutputReference</a>

---

##### `Filters`<sup>Required</sup> <a name="Filters" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.property.filters"></a>

```go
func Filters() MonitorVariablesAggregateFilteredQueryFiltersList
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFiltersList">MonitorVariablesAggregateFilteredQueryFiltersList</a>

---

##### `GroupBy`<sup>Required</sup> <a name="GroupBy" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.property.groupBy"></a>

```go
func GroupBy() MonitorVariablesEventQueryGroupByList
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByList">MonitorVariablesEventQueryGroupByList</a>

---

##### `BaseEventQueryInput`<sup>Optional</sup> <a name="BaseEventQueryInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.property.baseEventQueryInput"></a>

```go
func BaseEventQueryInput() MonitorVariablesAggregateFilteredQueryBaseEventQuery
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseEventQuery">MonitorVariablesAggregateFilteredQueryBaseEventQuery</a>

---

##### `BaseMetricsQueryInput`<sup>Optional</sup> <a name="BaseMetricsQueryInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.property.baseMetricsQueryInput"></a>

```go
func BaseMetricsQueryInput() MonitorVariablesAggregateFilteredQueryBaseMetricsQuery
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryBaseMetricsQuery">MonitorVariablesAggregateFilteredQueryBaseMetricsQuery</a>

---

##### `ComputeInput`<sup>Optional</sup> <a name="ComputeInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.property.computeInput"></a>

```go
func ComputeInput() interface{}
```

- *Type:* interface{}

---

##### `DataSourceInput`<sup>Optional</sup> <a name="DataSourceInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.property.dataSourceInput"></a>

```go
func DataSourceInput() *string
```

- *Type:* *string

---

##### `FilterEventQueryInput`<sup>Optional</sup> <a name="FilterEventQueryInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.property.filterEventQueryInput"></a>

```go
func FilterEventQueryInput() MonitorVariablesAggregateFilteredQueryFilterEventQuery
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterEventQuery">MonitorVariablesAggregateFilteredQueryFilterEventQuery</a>

---

##### `FilterReferenceTableInput`<sup>Optional</sup> <a name="FilterReferenceTableInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.property.filterReferenceTableInput"></a>

```go
func FilterReferenceTableInput() MonitorVariablesAggregateFilteredQueryFilterReferenceTable
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryFilterReferenceTable">MonitorVariablesAggregateFilteredQueryFilterReferenceTable</a>

---

##### `FiltersInput`<sup>Optional</sup> <a name="FiltersInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.property.filtersInput"></a>

```go
func FiltersInput() interface{}
```

- *Type:* interface{}

---

##### `GroupByInput`<sup>Optional</sup> <a name="GroupByInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.property.groupByInput"></a>

```go
func GroupByInput() interface{}
```

- *Type:* interface{}

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `DataSource`<sup>Required</sup> <a name="DataSource" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.property.dataSource"></a>

```go
func DataSource() *string
```

- *Type:* *string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### MonitorVariablesCloudCostQueryList <a name="MonitorVariablesCloudCostQueryList" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

monitor.NewMonitorVariablesCloudCostQueryList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) MonitorVariablesCloudCostQueryList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryList.get"></a>

```go
func Get(index *f64) MonitorVariablesCloudCostQueryOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### MonitorVariablesCloudCostQueryOutputReference <a name="MonitorVariablesCloudCostQueryOutputReference" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

monitor.NewMonitorVariablesCloudCostQueryOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) MonitorVariablesCloudCostQueryOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.property.aggregatorInput">AggregatorInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.property.dataSourceInput">DataSourceInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.property.queryInput">QueryInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.property.aggregator">Aggregator</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.property.dataSource">DataSource</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.property.name">Name</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.property.query">Query</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `AggregatorInput`<sup>Optional</sup> <a name="AggregatorInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.property.aggregatorInput"></a>

```go
func AggregatorInput() *string
```

- *Type:* *string

---

##### `DataSourceInput`<sup>Optional</sup> <a name="DataSourceInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.property.dataSourceInput"></a>

```go
func DataSourceInput() *string
```

- *Type:* *string

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `QueryInput`<sup>Optional</sup> <a name="QueryInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.property.queryInput"></a>

```go
func QueryInput() *string
```

- *Type:* *string

---

##### `Aggregator`<sup>Required</sup> <a name="Aggregator" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.property.aggregator"></a>

```go
func Aggregator() *string
```

- *Type:* *string

---

##### `DataSource`<sup>Required</sup> <a name="DataSource" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.property.dataSource"></a>

```go
func DataSource() *string
```

- *Type:* *string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

##### `Query`<sup>Required</sup> <a name="Query" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.property.query"></a>

```go
func Query() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### MonitorVariablesDataJobsQueryList <a name="MonitorVariablesDataJobsQueryList" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

monitor.NewMonitorVariablesDataJobsQueryList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) MonitorVariablesDataJobsQueryList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryList.get"></a>

```go
func Get(index *f64) MonitorVariablesDataJobsQueryOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### MonitorVariablesDataJobsQueryMonitorOptionsOutputReference <a name="MonitorVariablesDataJobsQueryMonitorOptionsOutputReference" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptionsOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptionsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

monitor.NewMonitorVariablesDataJobsQueryMonitorOptionsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) MonitorVariablesDataJobsQueryMonitorOptionsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptionsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptionsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptionsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptionsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptionsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptionsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptionsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptionsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptionsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptionsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptionsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptionsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptionsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptionsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptionsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptionsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptionsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptionsOutputReference.resetAlertOnEveryFailure">ResetAlertOnEveryFailure</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptionsOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptionsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptionsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptionsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptionsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptionsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptionsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptionsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptionsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptionsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptionsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptionsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptionsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptionsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptionsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptionsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptionsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptionsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptionsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptionsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptionsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptionsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptionsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptionsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetAlertOnEveryFailure` <a name="ResetAlertOnEveryFailure" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptionsOutputReference.resetAlertOnEveryFailure"></a>

```go
func ResetAlertOnEveryFailure()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptionsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptionsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptionsOutputReference.property.alertOnEveryFailureInput">AlertOnEveryFailureInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptionsOutputReference.property.alertOnEveryFailure">AlertOnEveryFailure</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptionsOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptions">MonitorVariablesDataJobsQueryMonitorOptions</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptionsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptionsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `AlertOnEveryFailureInput`<sup>Optional</sup> <a name="AlertOnEveryFailureInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptionsOutputReference.property.alertOnEveryFailureInput"></a>

```go
func AlertOnEveryFailureInput() interface{}
```

- *Type:* interface{}

---

##### `AlertOnEveryFailure`<sup>Required</sup> <a name="AlertOnEveryFailure" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptionsOutputReference.property.alertOnEveryFailure"></a>

```go
func AlertOnEveryFailure() interface{}
```

- *Type:* interface{}

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptionsOutputReference.property.internalValue"></a>

```go
func InternalValue() MonitorVariablesDataJobsQueryMonitorOptions
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptions">MonitorVariablesDataJobsQueryMonitorOptions</a>

---


### MonitorVariablesDataJobsQueryOutputReference <a name="MonitorVariablesDataJobsQueryOutputReference" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

monitor.NewMonitorVariablesDataJobsQueryOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) MonitorVariablesDataJobsQueryOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.putMonitorOptions">PutMonitorOptions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.resetMonitorOptions">ResetMonitorOptions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.resetRunFilter">ResetRunFilter</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutMonitorOptions` <a name="PutMonitorOptions" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.putMonitorOptions"></a>

```go
func PutMonitorOptions(value MonitorVariablesDataJobsQueryMonitorOptions)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.putMonitorOptions.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptions">MonitorVariablesDataJobsQueryMonitorOptions</a>

---

##### `ResetMonitorOptions` <a name="ResetMonitorOptions" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.resetMonitorOptions"></a>

```go
func ResetMonitorOptions()
```

##### `ResetRunFilter` <a name="ResetRunFilter" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.resetRunFilter"></a>

```go
func ResetRunFilter()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.property.monitorOptions">MonitorOptions</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptionsOutputReference">MonitorVariablesDataJobsQueryMonitorOptionsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.property.jobsQueryInput">JobsQueryInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.property.jobTypeInput">JobTypeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.property.monitorOptionsInput">MonitorOptionsInput</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptions">MonitorVariablesDataJobsQueryMonitorOptions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.property.queryDialectInput">QueryDialectInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.property.runFilterInput">RunFilterInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.property.jobsQuery">JobsQuery</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.property.jobType">JobType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.property.name">Name</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.property.queryDialect">QueryDialect</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.property.runFilter">RunFilter</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `MonitorOptions`<sup>Required</sup> <a name="MonitorOptions" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.property.monitorOptions"></a>

```go
func MonitorOptions() MonitorVariablesDataJobsQueryMonitorOptionsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptionsOutputReference">MonitorVariablesDataJobsQueryMonitorOptionsOutputReference</a>

---

##### `JobsQueryInput`<sup>Optional</sup> <a name="JobsQueryInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.property.jobsQueryInput"></a>

```go
func JobsQueryInput() *string
```

- *Type:* *string

---

##### `JobTypeInput`<sup>Optional</sup> <a name="JobTypeInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.property.jobTypeInput"></a>

```go
func JobTypeInput() *string
```

- *Type:* *string

---

##### `MonitorOptionsInput`<sup>Optional</sup> <a name="MonitorOptionsInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.property.monitorOptionsInput"></a>

```go
func MonitorOptionsInput() MonitorVariablesDataJobsQueryMonitorOptions
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryMonitorOptions">MonitorVariablesDataJobsQueryMonitorOptions</a>

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `QueryDialectInput`<sup>Optional</sup> <a name="QueryDialectInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.property.queryDialectInput"></a>

```go
func QueryDialectInput() *string
```

- *Type:* *string

---

##### `RunFilterInput`<sup>Optional</sup> <a name="RunFilterInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.property.runFilterInput"></a>

```go
func RunFilterInput() *string
```

- *Type:* *string

---

##### `JobsQuery`<sup>Required</sup> <a name="JobsQuery" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.property.jobsQuery"></a>

```go
func JobsQuery() *string
```

- *Type:* *string

---

##### `JobType`<sup>Required</sup> <a name="JobType" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.property.jobType"></a>

```go
func JobType() *string
```

- *Type:* *string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

##### `QueryDialect`<sup>Required</sup> <a name="QueryDialect" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.property.queryDialect"></a>

```go
func QueryDialect() *string
```

- *Type:* *string

---

##### `RunFilter`<sup>Required</sup> <a name="RunFilter" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.property.runFilter"></a>

```go
func RunFilter() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### MonitorVariablesDataQualityQueryList <a name="MonitorVariablesDataQualityQueryList" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

monitor.NewMonitorVariablesDataQualityQueryList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) MonitorVariablesDataQualityQueryList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryList.get"></a>

```go
func Get(index *f64) MonitorVariablesDataQualityQueryOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference <a name="MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

monitor.NewMonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.resetAutoResolveDays">ResetAutoResolveDays</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.resetEnableFlatlineDetection">ResetEnableFlatlineDetection</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.resetFunction">ResetFunction</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.resetMinLowerBoundSize">ResetMinLowerBoundSize</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.resetMinUpperBoundSize">ResetMinUpperBoundSize</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.resetModelBoundsOverride">ResetModelBoundsOverride</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetAutoResolveDays` <a name="ResetAutoResolveDays" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.resetAutoResolveDays"></a>

```go
func ResetAutoResolveDays()
```

##### `ResetEnableFlatlineDetection` <a name="ResetEnableFlatlineDetection" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.resetEnableFlatlineDetection"></a>

```go
func ResetEnableFlatlineDetection()
```

##### `ResetFunction` <a name="ResetFunction" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.resetFunction"></a>

```go
func ResetFunction()
```

##### `ResetMinLowerBoundSize` <a name="ResetMinLowerBoundSize" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.resetMinLowerBoundSize"></a>

```go
func ResetMinLowerBoundSize()
```

##### `ResetMinUpperBoundSize` <a name="ResetMinUpperBoundSize" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.resetMinUpperBoundSize"></a>

```go
func ResetMinUpperBoundSize()
```

##### `ResetModelBoundsOverride` <a name="ResetModelBoundsOverride" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.resetModelBoundsOverride"></a>

```go
func ResetModelBoundsOverride()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.property.autoResolveDaysInput">AutoResolveDaysInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.property.enableFlatlineDetectionInput">EnableFlatlineDetectionInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.property.functionInput">FunctionInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.property.minLowerBoundSizeInput">MinLowerBoundSizeInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.property.minUpperBoundSizeInput">MinUpperBoundSizeInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.property.modelBoundsOverrideInput">ModelBoundsOverrideInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.property.autoResolveDays">AutoResolveDays</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.property.enableFlatlineDetection">EnableFlatlineDetection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.property.function">Function</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.property.minLowerBoundSize">MinLowerBoundSize</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.property.minUpperBoundSize">MinUpperBoundSize</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.property.modelBoundsOverride">ModelBoundsOverride</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfiguration">MonitorVariablesDataQualityQueryMonitorOptionsModelConfiguration</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `AutoResolveDaysInput`<sup>Optional</sup> <a name="AutoResolveDaysInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.property.autoResolveDaysInput"></a>

```go
func AutoResolveDaysInput() *f64
```

- *Type:* *f64

---

##### `EnableFlatlineDetectionInput`<sup>Optional</sup> <a name="EnableFlatlineDetectionInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.property.enableFlatlineDetectionInput"></a>

```go
func EnableFlatlineDetectionInput() interface{}
```

- *Type:* interface{}

---

##### `FunctionInput`<sup>Optional</sup> <a name="FunctionInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.property.functionInput"></a>

```go
func FunctionInput() *string
```

- *Type:* *string

---

##### `MinLowerBoundSizeInput`<sup>Optional</sup> <a name="MinLowerBoundSizeInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.property.minLowerBoundSizeInput"></a>

```go
func MinLowerBoundSizeInput() *f64
```

- *Type:* *f64

---

##### `MinUpperBoundSizeInput`<sup>Optional</sup> <a name="MinUpperBoundSizeInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.property.minUpperBoundSizeInput"></a>

```go
func MinUpperBoundSizeInput() *f64
```

- *Type:* *f64

---

##### `ModelBoundsOverrideInput`<sup>Optional</sup> <a name="ModelBoundsOverrideInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.property.modelBoundsOverrideInput"></a>

```go
func ModelBoundsOverrideInput() *string
```

- *Type:* *string

---

##### `AutoResolveDays`<sup>Required</sup> <a name="AutoResolveDays" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.property.autoResolveDays"></a>

```go
func AutoResolveDays() *f64
```

- *Type:* *f64

---

##### `EnableFlatlineDetection`<sup>Required</sup> <a name="EnableFlatlineDetection" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.property.enableFlatlineDetection"></a>

```go
func EnableFlatlineDetection() interface{}
```

- *Type:* interface{}

---

##### `Function`<sup>Required</sup> <a name="Function" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.property.function"></a>

```go
func Function() *string
```

- *Type:* *string

---

##### `MinLowerBoundSize`<sup>Required</sup> <a name="MinLowerBoundSize" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.property.minLowerBoundSize"></a>

```go
func MinLowerBoundSize() *f64
```

- *Type:* *f64

---

##### `MinUpperBoundSize`<sup>Required</sup> <a name="MinUpperBoundSize" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.property.minUpperBoundSize"></a>

```go
func MinUpperBoundSize() *f64
```

- *Type:* *f64

---

##### `ModelBoundsOverride`<sup>Required</sup> <a name="ModelBoundsOverride" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.property.modelBoundsOverride"></a>

```go
func ModelBoundsOverride() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference.property.internalValue"></a>

```go
func InternalValue() MonitorVariablesDataQualityQueryMonitorOptionsModelConfiguration
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfiguration">MonitorVariablesDataQualityQueryMonitorOptionsModelConfiguration</a>

---


### MonitorVariablesDataQualityQueryMonitorOptionsOutputReference <a name="MonitorVariablesDataQualityQueryMonitorOptionsOutputReference" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

monitor.NewMonitorVariablesDataQualityQueryMonitorOptionsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) MonitorVariablesDataQualityQueryMonitorOptionsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.putModelConfiguration">PutModelConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.putSourceToTargetConfig">PutSourceToTargetConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.resetConsecutiveRuns">ResetConsecutiveRuns</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.resetCrontabOverride">ResetCrontabOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.resetCustomSql">ResetCustomSql</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.resetCustomWhere">ResetCustomWhere</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.resetDetectionType">ResetDetectionType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.resetGroupByColumns">ResetGroupByColumns</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.resetModelConfiguration">ResetModelConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.resetModelTypeOverride">ResetModelTypeOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.resetSensitivity">ResetSensitivity</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.resetSourceToTargetConfig">ResetSourceToTargetConfig</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutModelConfiguration` <a name="PutModelConfiguration" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.putModelConfiguration"></a>

```go
func PutModelConfiguration(value MonitorVariablesDataQualityQueryMonitorOptionsModelConfiguration)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.putModelConfiguration.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfiguration">MonitorVariablesDataQualityQueryMonitorOptionsModelConfiguration</a>

---

##### `PutSourceToTargetConfig` <a name="PutSourceToTargetConfig" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.putSourceToTargetConfig"></a>

```go
func PutSourceToTargetConfig(value MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfig)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.putSourceToTargetConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfig">MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfig</a>

---

##### `ResetConsecutiveRuns` <a name="ResetConsecutiveRuns" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.resetConsecutiveRuns"></a>

```go
func ResetConsecutiveRuns()
```

##### `ResetCrontabOverride` <a name="ResetCrontabOverride" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.resetCrontabOverride"></a>

```go
func ResetCrontabOverride()
```

##### `ResetCustomSql` <a name="ResetCustomSql" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.resetCustomSql"></a>

```go
func ResetCustomSql()
```

##### `ResetCustomWhere` <a name="ResetCustomWhere" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.resetCustomWhere"></a>

```go
func ResetCustomWhere()
```

##### `ResetDetectionType` <a name="ResetDetectionType" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.resetDetectionType"></a>

```go
func ResetDetectionType()
```

##### `ResetGroupByColumns` <a name="ResetGroupByColumns" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.resetGroupByColumns"></a>

```go
func ResetGroupByColumns()
```

##### `ResetModelConfiguration` <a name="ResetModelConfiguration" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.resetModelConfiguration"></a>

```go
func ResetModelConfiguration()
```

##### `ResetModelTypeOverride` <a name="ResetModelTypeOverride" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.resetModelTypeOverride"></a>

```go
func ResetModelTypeOverride()
```

##### `ResetSensitivity` <a name="ResetSensitivity" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.resetSensitivity"></a>

```go
func ResetSensitivity()
```

##### `ResetSourceToTargetConfig` <a name="ResetSourceToTargetConfig" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.resetSourceToTargetConfig"></a>

```go
func ResetSourceToTargetConfig()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.property.modelConfiguration">ModelConfiguration</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference">MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.property.sourceToTargetConfig">SourceToTargetConfig</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference">MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.property.consecutiveRunsInput">ConsecutiveRunsInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.property.crontabOverrideInput">CrontabOverrideInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.property.customSqlInput">CustomSqlInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.property.customWhereInput">CustomWhereInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.property.detectionTypeInput">DetectionTypeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.property.groupByColumnsInput">GroupByColumnsInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.property.modelConfigurationInput">ModelConfigurationInput</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfiguration">MonitorVariablesDataQualityQueryMonitorOptionsModelConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.property.modelTypeOverrideInput">ModelTypeOverrideInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.property.sensitivityInput">SensitivityInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.property.sourceToTargetConfigInput">SourceToTargetConfigInput</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfig">MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.property.consecutiveRuns">ConsecutiveRuns</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.property.crontabOverride">CrontabOverride</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.property.customSql">CustomSql</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.property.customWhere">CustomWhere</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.property.detectionType">DetectionType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.property.groupByColumns">GroupByColumns</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.property.modelTypeOverride">ModelTypeOverride</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.property.sensitivity">Sensitivity</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptions">MonitorVariablesDataQualityQueryMonitorOptions</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `ModelConfiguration`<sup>Required</sup> <a name="ModelConfiguration" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.property.modelConfiguration"></a>

```go
func ModelConfiguration() MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference">MonitorVariablesDataQualityQueryMonitorOptionsModelConfigurationOutputReference</a>

---

##### `SourceToTargetConfig`<sup>Required</sup> <a name="SourceToTargetConfig" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.property.sourceToTargetConfig"></a>

```go
func SourceToTargetConfig() MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference">MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference</a>

---

##### `ConsecutiveRunsInput`<sup>Optional</sup> <a name="ConsecutiveRunsInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.property.consecutiveRunsInput"></a>

```go
func ConsecutiveRunsInput() *f64
```

- *Type:* *f64

---

##### `CrontabOverrideInput`<sup>Optional</sup> <a name="CrontabOverrideInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.property.crontabOverrideInput"></a>

```go
func CrontabOverrideInput() *string
```

- *Type:* *string

---

##### `CustomSqlInput`<sup>Optional</sup> <a name="CustomSqlInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.property.customSqlInput"></a>

```go
func CustomSqlInput() *string
```

- *Type:* *string

---

##### `CustomWhereInput`<sup>Optional</sup> <a name="CustomWhereInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.property.customWhereInput"></a>

```go
func CustomWhereInput() *string
```

- *Type:* *string

---

##### `DetectionTypeInput`<sup>Optional</sup> <a name="DetectionTypeInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.property.detectionTypeInput"></a>

```go
func DetectionTypeInput() *string
```

- *Type:* *string

---

##### `GroupByColumnsInput`<sup>Optional</sup> <a name="GroupByColumnsInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.property.groupByColumnsInput"></a>

```go
func GroupByColumnsInput() *[]*string
```

- *Type:* *[]*string

---

##### `ModelConfigurationInput`<sup>Optional</sup> <a name="ModelConfigurationInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.property.modelConfigurationInput"></a>

```go
func ModelConfigurationInput() MonitorVariablesDataQualityQueryMonitorOptionsModelConfiguration
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsModelConfiguration">MonitorVariablesDataQualityQueryMonitorOptionsModelConfiguration</a>

---

##### `ModelTypeOverrideInput`<sup>Optional</sup> <a name="ModelTypeOverrideInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.property.modelTypeOverrideInput"></a>

```go
func ModelTypeOverrideInput() *string
```

- *Type:* *string

---

##### `SensitivityInput`<sup>Optional</sup> <a name="SensitivityInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.property.sensitivityInput"></a>

```go
func SensitivityInput() *f64
```

- *Type:* *f64

---

##### `SourceToTargetConfigInput`<sup>Optional</sup> <a name="SourceToTargetConfigInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.property.sourceToTargetConfigInput"></a>

```go
func SourceToTargetConfigInput() MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfig
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfig">MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfig</a>

---

##### `ConsecutiveRuns`<sup>Required</sup> <a name="ConsecutiveRuns" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.property.consecutiveRuns"></a>

```go
func ConsecutiveRuns() *f64
```

- *Type:* *f64

---

##### `CrontabOverride`<sup>Required</sup> <a name="CrontabOverride" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.property.crontabOverride"></a>

```go
func CrontabOverride() *string
```

- *Type:* *string

---

##### `CustomSql`<sup>Required</sup> <a name="CustomSql" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.property.customSql"></a>

```go
func CustomSql() *string
```

- *Type:* *string

---

##### `CustomWhere`<sup>Required</sup> <a name="CustomWhere" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.property.customWhere"></a>

```go
func CustomWhere() *string
```

- *Type:* *string

---

##### `DetectionType`<sup>Required</sup> <a name="DetectionType" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.property.detectionType"></a>

```go
func DetectionType() *string
```

- *Type:* *string

---

##### `GroupByColumns`<sup>Required</sup> <a name="GroupByColumns" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.property.groupByColumns"></a>

```go
func GroupByColumns() *[]*string
```

- *Type:* *[]*string

---

##### `ModelTypeOverride`<sup>Required</sup> <a name="ModelTypeOverride" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.property.modelTypeOverride"></a>

```go
func ModelTypeOverride() *string
```

- *Type:* *string

---

##### `Sensitivity`<sup>Required</sup> <a name="Sensitivity" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.property.sensitivity"></a>

```go
func Sensitivity() *f64
```

- *Type:* *f64

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference.property.internalValue"></a>

```go
func InternalValue() MonitorVariablesDataQualityQueryMonitorOptions
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptions">MonitorVariablesDataQualityQueryMonitorOptions</a>

---


### MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference <a name="MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

monitor.NewMonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.putSource">PutSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.putTarget">PutTarget</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutSource` <a name="PutSource" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.putSource"></a>

```go
func PutSource(value MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSource)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.putSource.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSource">MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSource</a>

---

##### `PutTarget` <a name="PutTarget" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.putTarget"></a>

```go
func PutTarget(value MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigTarget)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.putTarget.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigTarget">MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigTarget</a>

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.property.source">Source</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference">MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.property.target">Target</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference">MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.property.diffTypeInput">DiffTypeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.property.entityTypeInput">EntityTypeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.property.sourceInput">SourceInput</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSource">MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.property.targetInput">TargetInput</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigTarget">MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigTarget</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.property.diffType">DiffType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.property.entityType">EntityType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfig">MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Source`<sup>Required</sup> <a name="Source" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.property.source"></a>

```go
func Source() MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference">MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference</a>

---

##### `Target`<sup>Required</sup> <a name="Target" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.property.target"></a>

```go
func Target() MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference">MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference</a>

---

##### `DiffTypeInput`<sup>Optional</sup> <a name="DiffTypeInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.property.diffTypeInput"></a>

```go
func DiffTypeInput() *string
```

- *Type:* *string

---

##### `EntityTypeInput`<sup>Optional</sup> <a name="EntityTypeInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.property.entityTypeInput"></a>

```go
func EntityTypeInput() *string
```

- *Type:* *string

---

##### `SourceInput`<sup>Optional</sup> <a name="SourceInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.property.sourceInput"></a>

```go
func SourceInput() MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSource
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSource">MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSource</a>

---

##### `TargetInput`<sup>Optional</sup> <a name="TargetInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.property.targetInput"></a>

```go
func TargetInput() MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigTarget
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigTarget">MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigTarget</a>

---

##### `DiffType`<sup>Required</sup> <a name="DiffType" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.property.diffType"></a>

```go
func DiffType() *string
```

- *Type:* *string

---

##### `EntityType`<sup>Required</sup> <a name="EntityType" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.property.entityType"></a>

```go
func EntityType() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigOutputReference.property.internalValue"></a>

```go
func InternalValue() MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfig
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfig">MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfig</a>

---


### MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference <a name="MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

monitor.NewMonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.resetCustomSql">ResetCustomSql</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.resetCustomWhere">ResetCustomWhere</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.resetGroupByColumns">ResetGroupByColumns</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetCustomSql` <a name="ResetCustomSql" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.resetCustomSql"></a>

```go
func ResetCustomSql()
```

##### `ResetCustomWhere` <a name="ResetCustomWhere" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.resetCustomWhere"></a>

```go
func ResetCustomWhere()
```

##### `ResetGroupByColumns` <a name="ResetGroupByColumns" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.resetGroupByColumns"></a>

```go
func ResetGroupByColumns()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.property.customSqlInput">CustomSqlInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.property.customWhereInput">CustomWhereInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.property.entityIdInput">EntityIdInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.property.entityTypeInput">EntityTypeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.property.groupByColumnsInput">GroupByColumnsInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.property.customSql">CustomSql</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.property.customWhere">CustomWhere</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.property.entityId">EntityId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.property.entityType">EntityType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.property.groupByColumns">GroupByColumns</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSource">MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSource</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `CustomSqlInput`<sup>Optional</sup> <a name="CustomSqlInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.property.customSqlInput"></a>

```go
func CustomSqlInput() *string
```

- *Type:* *string

---

##### `CustomWhereInput`<sup>Optional</sup> <a name="CustomWhereInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.property.customWhereInput"></a>

```go
func CustomWhereInput() *string
```

- *Type:* *string

---

##### `EntityIdInput`<sup>Optional</sup> <a name="EntityIdInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.property.entityIdInput"></a>

```go
func EntityIdInput() *string
```

- *Type:* *string

---

##### `EntityTypeInput`<sup>Optional</sup> <a name="EntityTypeInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.property.entityTypeInput"></a>

```go
func EntityTypeInput() *string
```

- *Type:* *string

---

##### `GroupByColumnsInput`<sup>Optional</sup> <a name="GroupByColumnsInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.property.groupByColumnsInput"></a>

```go
func GroupByColumnsInput() *[]*string
```

- *Type:* *[]*string

---

##### `CustomSql`<sup>Required</sup> <a name="CustomSql" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.property.customSql"></a>

```go
func CustomSql() *string
```

- *Type:* *string

---

##### `CustomWhere`<sup>Required</sup> <a name="CustomWhere" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.property.customWhere"></a>

```go
func CustomWhere() *string
```

- *Type:* *string

---

##### `EntityId`<sup>Required</sup> <a name="EntityId" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.property.entityId"></a>

```go
func EntityId() *string
```

- *Type:* *string

---

##### `EntityType`<sup>Required</sup> <a name="EntityType" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.property.entityType"></a>

```go
func EntityType() *string
```

- *Type:* *string

---

##### `GroupByColumns`<sup>Required</sup> <a name="GroupByColumns" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.property.groupByColumns"></a>

```go
func GroupByColumns() *[]*string
```

- *Type:* *[]*string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSourceOutputReference.property.internalValue"></a>

```go
func InternalValue() MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSource
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSource">MonitorVariablesDataQualityQueryMonitorOptionsSourceToTargetConfigSource</a>

---


### MonitorVariablesDataQualityQueryOutputReference <a name="MonitorVariablesDataQualityQueryOutputReference" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

monitor.NewMonitorVariablesDataQualityQueryOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) MonitorVariablesDataQualityQueryOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.putMonitorOptions">PutMonitorOptions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.resetGroupBy">ResetGroupBy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.resetMonitorOptions">ResetMonitorOptions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.resetRunFilter">ResetRunFilter</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.resetSchemaVersion">ResetSchemaVersion</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.resetScope">ResetScope</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutMonitorOptions` <a name="PutMonitorOptions" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.putMonitorOptions"></a>

```go
func PutMonitorOptions(value MonitorVariablesDataQualityQueryMonitorOptions)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.putMonitorOptions.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptions">MonitorVariablesDataQualityQueryMonitorOptions</a>

---

##### `ResetGroupBy` <a name="ResetGroupBy" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.resetGroupBy"></a>

```go
func ResetGroupBy()
```

##### `ResetMonitorOptions` <a name="ResetMonitorOptions" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.resetMonitorOptions"></a>

```go
func ResetMonitorOptions()
```

##### `ResetRunFilter` <a name="ResetRunFilter" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.resetRunFilter"></a>

```go
func ResetRunFilter()
```

##### `ResetSchemaVersion` <a name="ResetSchemaVersion" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.resetSchemaVersion"></a>

```go
func ResetSchemaVersion()
```

##### `ResetScope` <a name="ResetScope" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.resetScope"></a>

```go
func ResetScope()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.property.monitorOptions">MonitorOptions</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference">MonitorVariablesDataQualityQueryMonitorOptionsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.property.dataSourceInput">DataSourceInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.property.filterInput">FilterInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.property.groupByInput">GroupByInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.property.measureInput">MeasureInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.property.monitorOptionsInput">MonitorOptionsInput</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptions">MonitorVariablesDataQualityQueryMonitorOptions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.property.runFilterInput">RunFilterInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.property.schemaVersionInput">SchemaVersionInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.property.scopeInput">ScopeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.property.dataSource">DataSource</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.property.filter">Filter</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.property.groupBy">GroupBy</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.property.measure">Measure</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.property.name">Name</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.property.runFilter">RunFilter</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.property.schemaVersion">SchemaVersion</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.property.scope">Scope</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `MonitorOptions`<sup>Required</sup> <a name="MonitorOptions" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.property.monitorOptions"></a>

```go
func MonitorOptions() MonitorVariablesDataQualityQueryMonitorOptionsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptionsOutputReference">MonitorVariablesDataQualityQueryMonitorOptionsOutputReference</a>

---

##### `DataSourceInput`<sup>Optional</sup> <a name="DataSourceInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.property.dataSourceInput"></a>

```go
func DataSourceInput() *string
```

- *Type:* *string

---

##### `FilterInput`<sup>Optional</sup> <a name="FilterInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.property.filterInput"></a>

```go
func FilterInput() *string
```

- *Type:* *string

---

##### `GroupByInput`<sup>Optional</sup> <a name="GroupByInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.property.groupByInput"></a>

```go
func GroupByInput() *[]*string
```

- *Type:* *[]*string

---

##### `MeasureInput`<sup>Optional</sup> <a name="MeasureInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.property.measureInput"></a>

```go
func MeasureInput() *string
```

- *Type:* *string

---

##### `MonitorOptionsInput`<sup>Optional</sup> <a name="MonitorOptionsInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.property.monitorOptionsInput"></a>

```go
func MonitorOptionsInput() MonitorVariablesDataQualityQueryMonitorOptions
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryMonitorOptions">MonitorVariablesDataQualityQueryMonitorOptions</a>

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `RunFilterInput`<sup>Optional</sup> <a name="RunFilterInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.property.runFilterInput"></a>

```go
func RunFilterInput() *string
```

- *Type:* *string

---

##### `SchemaVersionInput`<sup>Optional</sup> <a name="SchemaVersionInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.property.schemaVersionInput"></a>

```go
func SchemaVersionInput() *string
```

- *Type:* *string

---

##### `ScopeInput`<sup>Optional</sup> <a name="ScopeInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.property.scopeInput"></a>

```go
func ScopeInput() *string
```

- *Type:* *string

---

##### `DataSource`<sup>Required</sup> <a name="DataSource" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.property.dataSource"></a>

```go
func DataSource() *string
```

- *Type:* *string

---

##### `Filter`<sup>Required</sup> <a name="Filter" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.property.filter"></a>

```go
func Filter() *string
```

- *Type:* *string

---

##### `GroupBy`<sup>Required</sup> <a name="GroupBy" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.property.groupBy"></a>

```go
func GroupBy() *[]*string
```

- *Type:* *[]*string

---

##### `Measure`<sup>Required</sup> <a name="Measure" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.property.measure"></a>

```go
func Measure() *string
```

- *Type:* *string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

##### `RunFilter`<sup>Required</sup> <a name="RunFilter" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.property.runFilter"></a>

```go
func RunFilter() *string
```

- *Type:* *string

---

##### `SchemaVersion`<sup>Required</sup> <a name="SchemaVersion" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.property.schemaVersion"></a>

```go
func SchemaVersion() *string
```

- *Type:* *string

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.property.scope"></a>

```go
func Scope() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### MonitorVariablesEventQueryComputeList <a name="MonitorVariablesEventQueryComputeList" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

monitor.NewMonitorVariablesEventQueryComputeList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) MonitorVariablesEventQueryComputeList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeList.get"></a>

```go
func Get(index *f64) MonitorVariablesEventQueryComputeOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### MonitorVariablesEventQueryComputeOutputReference <a name="MonitorVariablesEventQueryComputeOutputReference" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

monitor.NewMonitorVariablesEventQueryComputeOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) MonitorVariablesEventQueryComputeOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.resetInterval">ResetInterval</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.resetMetric">ResetMetric</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.resetName">ResetName</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetInterval` <a name="ResetInterval" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.resetInterval"></a>

```go
func ResetInterval()
```

##### `ResetMetric` <a name="ResetMetric" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.resetMetric"></a>

```go
func ResetMetric()
```

##### `ResetName` <a name="ResetName" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.resetName"></a>

```go
func ResetName()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.property.aggregationInput">AggregationInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.property.intervalInput">IntervalInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.property.metricInput">MetricInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.property.aggregation">Aggregation</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.property.interval">Interval</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.property.metric">Metric</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.property.name">Name</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `AggregationInput`<sup>Optional</sup> <a name="AggregationInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.property.aggregationInput"></a>

```go
func AggregationInput() *string
```

- *Type:* *string

---

##### `IntervalInput`<sup>Optional</sup> <a name="IntervalInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.property.intervalInput"></a>

```go
func IntervalInput() *f64
```

- *Type:* *f64

---

##### `MetricInput`<sup>Optional</sup> <a name="MetricInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.property.metricInput"></a>

```go
func MetricInput() *string
```

- *Type:* *string

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `Aggregation`<sup>Required</sup> <a name="Aggregation" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.property.aggregation"></a>

```go
func Aggregation() *string
```

- *Type:* *string

---

##### `Interval`<sup>Required</sup> <a name="Interval" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.property.interval"></a>

```go
func Interval() *f64
```

- *Type:* *f64

---

##### `Metric`<sup>Required</sup> <a name="Metric" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.property.metric"></a>

```go
func Metric() *string
```

- *Type:* *string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### MonitorVariablesEventQueryGroupByList <a name="MonitorVariablesEventQueryGroupByList" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

monitor.NewMonitorVariablesEventQueryGroupByList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) MonitorVariablesEventQueryGroupByList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByList.get"></a>

```go
func Get(index *f64) MonitorVariablesEventQueryGroupByOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### MonitorVariablesEventQueryGroupByOutputReference <a name="MonitorVariablesEventQueryGroupByOutputReference" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

monitor.NewMonitorVariablesEventQueryGroupByOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) MonitorVariablesEventQueryGroupByOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.putSort">PutSort</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.resetLimit">ResetLimit</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.resetSort">ResetSort</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.resetSource">ResetSource</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutSort` <a name="PutSort" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.putSort"></a>

```go
func PutSort(value MonitorVariablesEventQueryGroupBySort)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.putSort.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySort">MonitorVariablesEventQueryGroupBySort</a>

---

##### `ResetLimit` <a name="ResetLimit" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.resetLimit"></a>

```go
func ResetLimit()
```

##### `ResetSort` <a name="ResetSort" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.resetSort"></a>

```go
func ResetSort()
```

##### `ResetSource` <a name="ResetSource" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.resetSource"></a>

```go
func ResetSource()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.property.sort">Sort</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference">MonitorVariablesEventQueryGroupBySortOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.property.facetInput">FacetInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.property.limitInput">LimitInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.property.sortInput">SortInput</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySort">MonitorVariablesEventQueryGroupBySort</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.property.sourceInput">SourceInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.property.facet">Facet</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.property.limit">Limit</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.property.source">Source</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Sort`<sup>Required</sup> <a name="Sort" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.property.sort"></a>

```go
func Sort() MonitorVariablesEventQueryGroupBySortOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference">MonitorVariablesEventQueryGroupBySortOutputReference</a>

---

##### `FacetInput`<sup>Optional</sup> <a name="FacetInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.property.facetInput"></a>

```go
func FacetInput() *string
```

- *Type:* *string

---

##### `LimitInput`<sup>Optional</sup> <a name="LimitInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.property.limitInput"></a>

```go
func LimitInput() *f64
```

- *Type:* *f64

---

##### `SortInput`<sup>Optional</sup> <a name="SortInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.property.sortInput"></a>

```go
func SortInput() MonitorVariablesEventQueryGroupBySort
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySort">MonitorVariablesEventQueryGroupBySort</a>

---

##### `SourceInput`<sup>Optional</sup> <a name="SourceInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.property.sourceInput"></a>

```go
func SourceInput() *string
```

- *Type:* *string

---

##### `Facet`<sup>Required</sup> <a name="Facet" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.property.facet"></a>

```go
func Facet() *string
```

- *Type:* *string

---

##### `Limit`<sup>Required</sup> <a name="Limit" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.property.limit"></a>

```go
func Limit() *f64
```

- *Type:* *f64

---

##### `Source`<sup>Required</sup> <a name="Source" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.property.source"></a>

```go
func Source() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### MonitorVariablesEventQueryGroupBySortOutputReference <a name="MonitorVariablesEventQueryGroupBySortOutputReference" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

monitor.NewMonitorVariablesEventQueryGroupBySortOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) MonitorVariablesEventQueryGroupBySortOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.resetMetric">ResetMetric</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.resetOrder">ResetOrder</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetMetric` <a name="ResetMetric" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.resetMetric"></a>

```go
func ResetMetric()
```

##### `ResetOrder` <a name="ResetOrder" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.resetOrder"></a>

```go
func ResetOrder()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.property.aggregationInput">AggregationInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.property.metricInput">MetricInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.property.orderInput">OrderInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.property.aggregation">Aggregation</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.property.metric">Metric</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.property.order">Order</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySort">MonitorVariablesEventQueryGroupBySort</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `AggregationInput`<sup>Optional</sup> <a name="AggregationInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.property.aggregationInput"></a>

```go
func AggregationInput() *string
```

- *Type:* *string

---

##### `MetricInput`<sup>Optional</sup> <a name="MetricInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.property.metricInput"></a>

```go
func MetricInput() *string
```

- *Type:* *string

---

##### `OrderInput`<sup>Optional</sup> <a name="OrderInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.property.orderInput"></a>

```go
func OrderInput() *string
```

- *Type:* *string

---

##### `Aggregation`<sup>Required</sup> <a name="Aggregation" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.property.aggregation"></a>

```go
func Aggregation() *string
```

- *Type:* *string

---

##### `Metric`<sup>Required</sup> <a name="Metric" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.property.metric"></a>

```go
func Metric() *string
```

- *Type:* *string

---

##### `Order`<sup>Required</sup> <a name="Order" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.property.order"></a>

```go
func Order() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySortOutputReference.property.internalValue"></a>

```go
func InternalValue() MonitorVariablesEventQueryGroupBySort
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupBySort">MonitorVariablesEventQueryGroupBySort</a>

---


### MonitorVariablesEventQueryList <a name="MonitorVariablesEventQueryList" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

monitor.NewMonitorVariablesEventQueryList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) MonitorVariablesEventQueryList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryList.get"></a>

```go
func Get(index *f64) MonitorVariablesEventQueryOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### MonitorVariablesEventQueryOutputReference <a name="MonitorVariablesEventQueryOutputReference" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

monitor.NewMonitorVariablesEventQueryOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) MonitorVariablesEventQueryOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.putCompute">PutCompute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.putGroupBy">PutGroupBy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.putSearch">PutSearch</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.resetGroupBy">ResetGroupBy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.resetIndexes">ResetIndexes</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutCompute` <a name="PutCompute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.putCompute"></a>

```go
func PutCompute(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.putCompute.parameter.value"></a>

- *Type:* interface{}

---

##### `PutGroupBy` <a name="PutGroupBy" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.putGroupBy"></a>

```go
func PutGroupBy(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.putGroupBy.parameter.value"></a>

- *Type:* interface{}

---

##### `PutSearch` <a name="PutSearch" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.putSearch"></a>

```go
func PutSearch(value MonitorVariablesEventQuerySearch)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.putSearch.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearch">MonitorVariablesEventQuerySearch</a>

---

##### `ResetGroupBy` <a name="ResetGroupBy" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.resetGroupBy"></a>

```go
func ResetGroupBy()
```

##### `ResetIndexes` <a name="ResetIndexes" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.resetIndexes"></a>

```go
func ResetIndexes()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.property.compute">Compute</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeList">MonitorVariablesEventQueryComputeList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.property.groupBy">GroupBy</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByList">MonitorVariablesEventQueryGroupByList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.property.search">Search</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearchOutputReference">MonitorVariablesEventQuerySearchOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.property.computeInput">ComputeInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.property.dataSourceInput">DataSourceInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.property.groupByInput">GroupByInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.property.indexesInput">IndexesInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.property.searchInput">SearchInput</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearch">MonitorVariablesEventQuerySearch</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.property.dataSource">DataSource</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.property.indexes">Indexes</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.property.name">Name</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Compute`<sup>Required</sup> <a name="Compute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.property.compute"></a>

```go
func Compute() MonitorVariablesEventQueryComputeList
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryComputeList">MonitorVariablesEventQueryComputeList</a>

---

##### `GroupBy`<sup>Required</sup> <a name="GroupBy" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.property.groupBy"></a>

```go
func GroupBy() MonitorVariablesEventQueryGroupByList
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryGroupByList">MonitorVariablesEventQueryGroupByList</a>

---

##### `Search`<sup>Required</sup> <a name="Search" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.property.search"></a>

```go
func Search() MonitorVariablesEventQuerySearchOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearchOutputReference">MonitorVariablesEventQuerySearchOutputReference</a>

---

##### `ComputeInput`<sup>Optional</sup> <a name="ComputeInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.property.computeInput"></a>

```go
func ComputeInput() interface{}
```

- *Type:* interface{}

---

##### `DataSourceInput`<sup>Optional</sup> <a name="DataSourceInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.property.dataSourceInput"></a>

```go
func DataSourceInput() *string
```

- *Type:* *string

---

##### `GroupByInput`<sup>Optional</sup> <a name="GroupByInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.property.groupByInput"></a>

```go
func GroupByInput() interface{}
```

- *Type:* interface{}

---

##### `IndexesInput`<sup>Optional</sup> <a name="IndexesInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.property.indexesInput"></a>

```go
func IndexesInput() *[]*string
```

- *Type:* *[]*string

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `SearchInput`<sup>Optional</sup> <a name="SearchInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.property.searchInput"></a>

```go
func SearchInput() MonitorVariablesEventQuerySearch
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearch">MonitorVariablesEventQuerySearch</a>

---

##### `DataSource`<sup>Required</sup> <a name="DataSource" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.property.dataSource"></a>

```go
func DataSource() *string
```

- *Type:* *string

---

##### `Indexes`<sup>Required</sup> <a name="Indexes" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.property.indexes"></a>

```go
func Indexes() *[]*string
```

- *Type:* *[]*string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### MonitorVariablesEventQuerySearchOutputReference <a name="MonitorVariablesEventQuerySearchOutputReference" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearchOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearchOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

monitor.NewMonitorVariablesEventQuerySearchOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) MonitorVariablesEventQuerySearchOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearchOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearchOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearchOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearchOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearchOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearchOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearchOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearchOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearchOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearchOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearchOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearchOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearchOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearchOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearchOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearchOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearchOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearchOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearchOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearchOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearchOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearchOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearchOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearchOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearchOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearchOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearchOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearchOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearchOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearchOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearchOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearchOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearchOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearchOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearchOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearchOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearchOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearchOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearchOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearchOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearchOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearchOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearchOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearchOutputReference.property.queryInput">QueryInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearchOutputReference.property.query">Query</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearchOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearch">MonitorVariablesEventQuerySearch</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearchOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearchOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `QueryInput`<sup>Optional</sup> <a name="QueryInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearchOutputReference.property.queryInput"></a>

```go
func QueryInput() *string
```

- *Type:* *string

---

##### `Query`<sup>Required</sup> <a name="Query" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearchOutputReference.property.query"></a>

```go
func Query() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearchOutputReference.property.internalValue"></a>

```go
func InternalValue() MonitorVariablesEventQuerySearch
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQuerySearch">MonitorVariablesEventQuerySearch</a>

---


### MonitorVariablesMetricQueryList <a name="MonitorVariablesMetricQueryList" id="@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

monitor.NewMonitorVariablesMetricQueryList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) MonitorVariablesMetricQueryList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryList.get"></a>

```go
func Get(index *f64) MonitorVariablesMetricQueryOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### MonitorVariablesMetricQueryOutputReference <a name="MonitorVariablesMetricQueryOutputReference" id="@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

monitor.NewMonitorVariablesMetricQueryOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) MonitorVariablesMetricQueryOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.property.dataSourceInput">DataSourceInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.property.queryInput">QueryInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.property.dataSource">DataSource</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.property.name">Name</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.property.query">Query</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `DataSourceInput`<sup>Optional</sup> <a name="DataSourceInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.property.dataSourceInput"></a>

```go
func DataSourceInput() *string
```

- *Type:* *string

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `QueryInput`<sup>Optional</sup> <a name="QueryInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.property.queryInput"></a>

```go
func QueryInput() *string
```

- *Type:* *string

---

##### `DataSource`<sup>Required</sup> <a name="DataSource" id="@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.property.dataSource"></a>

```go
func DataSource() *string
```

- *Type:* *string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

##### `Query`<sup>Required</sup> <a name="Query" id="@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.property.query"></a>

```go
func Query() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### MonitorVariablesOutputReference <a name="MonitorVariablesOutputReference" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/monitor"

monitor.NewMonitorVariablesOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) MonitorVariablesOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.putAggregateAugmentedQuery">PutAggregateAugmentedQuery</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.putAggregateFilteredQuery">PutAggregateFilteredQuery</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.putCloudCostQuery">PutCloudCostQuery</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.putDataJobsQuery">PutDataJobsQuery</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.putDataQualityQuery">PutDataQualityQuery</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.putEventQuery">PutEventQuery</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.putMetricQuery">PutMetricQuery</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.resetAggregateAugmentedQuery">ResetAggregateAugmentedQuery</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.resetAggregateFilteredQuery">ResetAggregateFilteredQuery</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.resetCloudCostQuery">ResetCloudCostQuery</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.resetDataJobsQuery">ResetDataJobsQuery</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.resetDataQualityQuery">ResetDataQualityQuery</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.resetEventQuery">ResetEventQuery</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.resetMetricQuery">ResetMetricQuery</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutAggregateAugmentedQuery` <a name="PutAggregateAugmentedQuery" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.putAggregateAugmentedQuery"></a>

```go
func PutAggregateAugmentedQuery(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.putAggregateAugmentedQuery.parameter.value"></a>

- *Type:* interface{}

---

##### `PutAggregateFilteredQuery` <a name="PutAggregateFilteredQuery" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.putAggregateFilteredQuery"></a>

```go
func PutAggregateFilteredQuery(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.putAggregateFilteredQuery.parameter.value"></a>

- *Type:* interface{}

---

##### `PutCloudCostQuery` <a name="PutCloudCostQuery" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.putCloudCostQuery"></a>

```go
func PutCloudCostQuery(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.putCloudCostQuery.parameter.value"></a>

- *Type:* interface{}

---

##### `PutDataJobsQuery` <a name="PutDataJobsQuery" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.putDataJobsQuery"></a>

```go
func PutDataJobsQuery(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.putDataJobsQuery.parameter.value"></a>

- *Type:* interface{}

---

##### `PutDataQualityQuery` <a name="PutDataQualityQuery" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.putDataQualityQuery"></a>

```go
func PutDataQualityQuery(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.putDataQualityQuery.parameter.value"></a>

- *Type:* interface{}

---

##### `PutEventQuery` <a name="PutEventQuery" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.putEventQuery"></a>

```go
func PutEventQuery(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.putEventQuery.parameter.value"></a>

- *Type:* interface{}

---

##### `PutMetricQuery` <a name="PutMetricQuery" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.putMetricQuery"></a>

```go
func PutMetricQuery(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.putMetricQuery.parameter.value"></a>

- *Type:* interface{}

---

##### `ResetAggregateAugmentedQuery` <a name="ResetAggregateAugmentedQuery" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.resetAggregateAugmentedQuery"></a>

```go
func ResetAggregateAugmentedQuery()
```

##### `ResetAggregateFilteredQuery` <a name="ResetAggregateFilteredQuery" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.resetAggregateFilteredQuery"></a>

```go
func ResetAggregateFilteredQuery()
```

##### `ResetCloudCostQuery` <a name="ResetCloudCostQuery" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.resetCloudCostQuery"></a>

```go
func ResetCloudCostQuery()
```

##### `ResetDataJobsQuery` <a name="ResetDataJobsQuery" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.resetDataJobsQuery"></a>

```go
func ResetDataJobsQuery()
```

##### `ResetDataQualityQuery` <a name="ResetDataQualityQuery" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.resetDataQualityQuery"></a>

```go
func ResetDataQualityQuery()
```

##### `ResetEventQuery` <a name="ResetEventQuery" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.resetEventQuery"></a>

```go
func ResetEventQuery()
```

##### `ResetMetricQuery` <a name="ResetMetricQuery" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.resetMetricQuery"></a>

```go
func ResetMetricQuery()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.property.aggregateAugmentedQuery">AggregateAugmentedQuery</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryList">MonitorVariablesAggregateAugmentedQueryList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.property.aggregateFilteredQuery">AggregateFilteredQuery</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryList">MonitorVariablesAggregateFilteredQueryList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.property.cloudCostQuery">CloudCostQuery</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryList">MonitorVariablesCloudCostQueryList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.property.dataJobsQuery">DataJobsQuery</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryList">MonitorVariablesDataJobsQueryList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.property.dataQualityQuery">DataQualityQuery</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryList">MonitorVariablesDataQualityQueryList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.property.eventQuery">EventQuery</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryList">MonitorVariablesEventQueryList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.property.metricQuery">MetricQuery</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryList">MonitorVariablesMetricQueryList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.property.aggregateAugmentedQueryInput">AggregateAugmentedQueryInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.property.aggregateFilteredQueryInput">AggregateFilteredQueryInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.property.cloudCostQueryInput">CloudCostQueryInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.property.dataJobsQueryInput">DataJobsQueryInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.property.dataQualityQueryInput">DataQualityQueryInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.property.eventQueryInput">EventQueryInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.property.metricQueryInput">MetricQueryInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-datadog.monitor.MonitorVariables">MonitorVariables</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `AggregateAugmentedQuery`<sup>Required</sup> <a name="AggregateAugmentedQuery" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.property.aggregateAugmentedQuery"></a>

```go
func AggregateAugmentedQuery() MonitorVariablesAggregateAugmentedQueryList
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateAugmentedQueryList">MonitorVariablesAggregateAugmentedQueryList</a>

---

##### `AggregateFilteredQuery`<sup>Required</sup> <a name="AggregateFilteredQuery" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.property.aggregateFilteredQuery"></a>

```go
func AggregateFilteredQuery() MonitorVariablesAggregateFilteredQueryList
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesAggregateFilteredQueryList">MonitorVariablesAggregateFilteredQueryList</a>

---

##### `CloudCostQuery`<sup>Required</sup> <a name="CloudCostQuery" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.property.cloudCostQuery"></a>

```go
func CloudCostQuery() MonitorVariablesCloudCostQueryList
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesCloudCostQueryList">MonitorVariablesCloudCostQueryList</a>

---

##### `DataJobsQuery`<sup>Required</sup> <a name="DataJobsQuery" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.property.dataJobsQuery"></a>

```go
func DataJobsQuery() MonitorVariablesDataJobsQueryList
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataJobsQueryList">MonitorVariablesDataJobsQueryList</a>

---

##### `DataQualityQuery`<sup>Required</sup> <a name="DataQualityQuery" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.property.dataQualityQuery"></a>

```go
func DataQualityQuery() MonitorVariablesDataQualityQueryList
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesDataQualityQueryList">MonitorVariablesDataQualityQueryList</a>

---

##### `EventQuery`<sup>Required</sup> <a name="EventQuery" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.property.eventQuery"></a>

```go
func EventQuery() MonitorVariablesEventQueryList
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesEventQueryList">MonitorVariablesEventQueryList</a>

---

##### `MetricQuery`<sup>Required</sup> <a name="MetricQuery" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.property.metricQuery"></a>

```go
func MetricQuery() MonitorVariablesMetricQueryList
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariablesMetricQueryList">MonitorVariablesMetricQueryList</a>

---

##### `AggregateAugmentedQueryInput`<sup>Optional</sup> <a name="AggregateAugmentedQueryInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.property.aggregateAugmentedQueryInput"></a>

```go
func AggregateAugmentedQueryInput() interface{}
```

- *Type:* interface{}

---

##### `AggregateFilteredQueryInput`<sup>Optional</sup> <a name="AggregateFilteredQueryInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.property.aggregateFilteredQueryInput"></a>

```go
func AggregateFilteredQueryInput() interface{}
```

- *Type:* interface{}

---

##### `CloudCostQueryInput`<sup>Optional</sup> <a name="CloudCostQueryInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.property.cloudCostQueryInput"></a>

```go
func CloudCostQueryInput() interface{}
```

- *Type:* interface{}

---

##### `DataJobsQueryInput`<sup>Optional</sup> <a name="DataJobsQueryInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.property.dataJobsQueryInput"></a>

```go
func DataJobsQueryInput() interface{}
```

- *Type:* interface{}

---

##### `DataQualityQueryInput`<sup>Optional</sup> <a name="DataQualityQueryInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.property.dataQualityQueryInput"></a>

```go
func DataQualityQueryInput() interface{}
```

- *Type:* interface{}

---

##### `EventQueryInput`<sup>Optional</sup> <a name="EventQueryInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.property.eventQueryInput"></a>

```go
func EventQueryInput() interface{}
```

- *Type:* interface{}

---

##### `MetricQueryInput`<sup>Optional</sup> <a name="MetricQueryInput" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.property.metricQueryInput"></a>

```go
func MetricQueryInput() interface{}
```

- *Type:* interface{}

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.monitor.MonitorVariablesOutputReference.property.internalValue"></a>

```go
func InternalValue() MonitorVariables
```

- *Type:* <a href="#@cdktn/provider-datadog.monitor.MonitorVariables">MonitorVariables</a>

---



