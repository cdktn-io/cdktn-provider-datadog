# `aiGatewayBudget` Submodule <a name="`aiGatewayBudget` Submodule" id="@cdktn/provider-datadog.aiGatewayBudget"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### AiGatewayBudget <a name="AiGatewayBudget" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget | datadog_ai_gateway_budget}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer"></a>

```python
from cdktn_provider_datadog import ai_gateway_budget

aiGatewayBudget.AiGatewayBudget(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  capacity_microcents: typing.Union[int, float],
  enforcement: str,
  name: str,
  window_policy: str,
  apply_to_current_period: bool | IResolvable = None,
  enabled: bool | IResolvable = None,
  selector: IResolvable | typing.List[AiGatewayBudgetSelector] = None,
  tags: typing.Mapping[str] = None,
  team_id: str = None,
  user_id: str = None,
  warning_threshold: typing.Union[int, float] = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer.parameter.capacityMicrocents">capacity_microcents</a></code> | <code>typing.Union[int, float]</code> | Spend allowed per period, in microcents: one US dollar is 100,000,000 microcents. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer.parameter.enforcement">enforcement</a></code> | <code>str</code> | Whether the budget rejects requests over its capacity (`BLOCK`) or only notifies (`NOTIFY`). Valid values are `BLOCK`, `NOTIFY`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer.parameter.name">name</a></code> | <code>str</code> | Name of the budget. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer.parameter.windowPolicy">window_policy</a></code> | <code>str</code> | UTC accounting period of the budget. Changing it replaces the budget. Valid values are `DAILY`, `WEEKLY`, `MONTHLY`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer.parameter.applyToCurrentPeriod">apply_to_current_period</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether a change to `capacity_microcents` also applies to the current period. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer.parameter.enabled">enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether the budget is active. Defaults to `true`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer.parameter.selector">selector</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector">AiGatewayBudgetSelector</a>]</code> | Dimension rules that make this budget a template budget. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer.parameter.tags">tags</a></code> | <code>typing.Mapping[str]</code> | Scope tags, such as `provider`, `model`, or `ml_app`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer.parameter.teamId">team_id</a></code> | <code>str</code> | UUID of a Datadog Team. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer.parameter.userId">user_id</a></code> | <code>str</code> | UUID of a Datadog user. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer.parameter.warningThreshold">warning_threshold</a></code> | <code>typing.Union[int, float]</code> | Fraction of capacity that triggers a warning from the budget's monitor. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `capacity_microcents`<sup>Required</sup> <a name="capacity_microcents" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer.parameter.capacityMicrocents"></a>

- *Type:* typing.Union[int, float]

Spend allowed per period, in microcents: one US dollar is 100,000,000 microcents.

A change applies from the next period unless `apply_to_current_period` is `true`. Value must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#capacity_microcents | AiGatewayBudget#capacity_microcents}

---

##### `enforcement`<sup>Required</sup> <a name="enforcement" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer.parameter.enforcement"></a>

- *Type:* str

Whether the budget rejects requests over its capacity (`BLOCK`) or only notifies (`NOTIFY`). Valid values are `BLOCK`, `NOTIFY`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#enforcement | AiGatewayBudget#enforcement}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer.parameter.name"></a>

- *Type:* str

Name of the budget. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#name | AiGatewayBudget#name}

---

##### `window_policy`<sup>Required</sup> <a name="window_policy" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer.parameter.windowPolicy"></a>

- *Type:* str

UTC accounting period of the budget. Changing it replaces the budget. Valid values are `DAILY`, `WEEKLY`, `MONTHLY`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#window_policy | AiGatewayBudget#window_policy}

---

##### `apply_to_current_period`<sup>Optional</sup> <a name="apply_to_current_period" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer.parameter.applyToCurrentPeriod"></a>

- *Type:* bool | cdktn.IResolvable

Whether a change to `capacity_microcents` also applies to the current period.

When `false`, the current period keeps its capacity. Not supported for budgets with a `selector`. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#apply_to_current_period | AiGatewayBudget#apply_to_current_period}

---

##### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer.parameter.enabled"></a>

- *Type:* bool | cdktn.IResolvable

Whether the budget is active. Defaults to `true`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#enabled | AiGatewayBudget#enabled}

---

##### `selector`<sup>Optional</sup> <a name="selector" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer.parameter.selector"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector">AiGatewayBudgetSelector</a>]

Dimension rules that make this budget a template budget.

Each combination of values for the dimensions with `per_value = true` gets its own budget instance, and each request counts toward the instance that matches its values. Changing it replaces the budget.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#selector | AiGatewayBudget#selector}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer.parameter.tags"></a>

- *Type:* typing.Mapping[str]

Scope tags, such as `provider`, `model`, or `ml_app`.

A request counts toward the budget when it has all of these tags. Keys must be lowercase. Changing them replaces the budget.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#tags | AiGatewayBudget#tags}

---

##### `team_id`<sup>Optional</sup> <a name="team_id" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer.parameter.teamId"></a>

- *Type:* str

UUID of a Datadog Team.

When set, only requests attributed to this team count toward the budget. Changing it replaces the budget.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#team_id | AiGatewayBudget#team_id}

---

##### `user_id`<sup>Optional</sup> <a name="user_id" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer.parameter.userId"></a>

- *Type:* str

UUID of a Datadog user.

When set, only this user's requests count toward the budget. Changing it replaces the budget.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#user_id | AiGatewayBudget#user_id}

---

##### `warning_threshold`<sup>Optional</sup> <a name="warning_threshold" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer.parameter.warningThreshold"></a>

- *Type:* typing.Union[int, float]

Fraction of capacity that triggers a warning from the budget's monitor.

Must be greater than 0 and at most 1. Defaults to `0.9`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#warning_threshold | AiGatewayBudget#warning_threshold}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.toHclTerraform">to_hcl_terraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.addMoveTarget">add_move_target</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.hasResourceMove">has_resource_move</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.importFrom">import_from</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.instanceFqn">instance_fqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.moveFromId">move_from_id</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.moveTo">move_to</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.moveToId">move_to_id</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.putSelector">put_selector</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetApplyToCurrentPeriod">reset_apply_to_current_period</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetEnabled">reset_enabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetSelector">reset_selector</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetTags">reset_tags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetTeamId">reset_team_id</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetUserId">reset_user_id</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetWarningThreshold">reset_warning_threshold</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.with"></a>

```python
def with(
  mixins: *IMixin
) -> IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `add_move_target` <a name="add_move_target" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.addMoveTarget"></a>

```python
def add_move_target(
  move_target: str
) -> None
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.addMoveTarget.parameter.moveTarget"></a>

- *Type:* str

The string move target that will correspond to this resource.

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `has_resource_move` <a name="has_resource_move" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.hasResourceMove"></a>

```python
def has_resource_move() -> TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `import_from` <a name="import_from" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.importFrom"></a>

```python
def import_from(
  id: str,
  provider: TerraformProvider = None
) -> None
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.importFrom.parameter.id"></a>

- *Type:* str

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `move_from_id` <a name="move_from_id" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.moveFromId"></a>

```python
def move_from_id(
  id: str
) -> None
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.moveFromId.parameter.id"></a>

- *Type:* str

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `move_to` <a name="move_to" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.moveTo"></a>

```python
def move_to(
  move_target: str,
  index: str | typing.Union[int, float] = None
) -> None
```

Moves this resource to the target resource given by moveTarget.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.moveTo.parameter.moveTarget"></a>

- *Type:* str

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.moveTo.parameter.index"></a>

- *Type:* str | typing.Union[int, float]

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `move_to_id` <a name="move_to_id" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.moveToId"></a>

```python
def move_to_id(
  id: str
) -> None
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.moveToId.parameter.id"></a>

- *Type:* str

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `put_selector` <a name="put_selector" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.putSelector"></a>

```python
def put_selector(
  value: IResolvable | typing.List[AiGatewayBudgetSelector]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.putSelector.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector">AiGatewayBudgetSelector</a>]

---

##### `reset_apply_to_current_period` <a name="reset_apply_to_current_period" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetApplyToCurrentPeriod"></a>

```python
def reset_apply_to_current_period() -> None
```

##### `reset_enabled` <a name="reset_enabled" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetEnabled"></a>

```python
def reset_enabled() -> None
```

##### `reset_selector` <a name="reset_selector" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetSelector"></a>

```python
def reset_selector() -> None
```

##### `reset_tags` <a name="reset_tags" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetTags"></a>

```python
def reset_tags() -> None
```

##### `reset_team_id` <a name="reset_team_id" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetTeamId"></a>

```python
def reset_team_id() -> None
```

##### `reset_user_id` <a name="reset_user_id" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetUserId"></a>

```python
def reset_user_id() -> None
```

##### `reset_warning_threshold` <a name="reset_warning_threshold" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetWarningThreshold"></a>

```python
def reset_warning_threshold() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.isTerraformResource">is_terraform_resource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a AiGatewayBudget resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.isConstruct"></a>

```python
from cdktn_provider_datadog import ai_gateway_budget

aiGatewayBudget.AiGatewayBudget.is_construct(
  x: typing.Any
)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.isTerraformElement"></a>

```python
from cdktn_provider_datadog import ai_gateway_budget

aiGatewayBudget.AiGatewayBudget.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_resource` <a name="is_terraform_resource" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.isTerraformResource"></a>

```python
from cdktn_provider_datadog import ai_gateway_budget

aiGatewayBudget.AiGatewayBudget.is_terraform_resource(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.isTerraformResource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.generateConfigForImport"></a>

```python
from cdktn_provider_datadog import ai_gateway_budget

aiGatewayBudget.AiGatewayBudget.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a AiGatewayBudget resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the AiGatewayBudget to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing AiGatewayBudget that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the AiGatewayBudget to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.monitorId">monitor_id</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.selector">selector</a></code> | <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList">AiGatewayBudgetSelectorList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.applyToCurrentPeriodInput">apply_to_current_period_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.capacityMicrocentsInput">capacity_microcents_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.enabledInput">enabled_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.enforcementInput">enforcement_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.selectorInput">selector_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector">AiGatewayBudgetSelector</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.tagsInput">tags_input</a></code> | <code>typing.Mapping[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.teamIdInput">team_id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.userIdInput">user_id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.warningThresholdInput">warning_threshold_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.windowPolicyInput">window_policy_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.applyToCurrentPeriod">apply_to_current_period</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.capacityMicrocents">capacity_microcents</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.enabled">enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.enforcement">enforcement</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.name">name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.tags">tags</a></code> | <code>typing.Mapping[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.teamId">team_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.userId">user_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.warningThreshold">warning_threshold</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.windowPolicy">window_policy</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `monitor_id`<sup>Required</sup> <a name="monitor_id" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.monitorId"></a>

```python
monitor_id: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `selector`<sup>Required</sup> <a name="selector" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.selector"></a>

```python
selector: AiGatewayBudgetSelectorList
```

- *Type:* <a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList">AiGatewayBudgetSelectorList</a>

---

##### `apply_to_current_period_input`<sup>Optional</sup> <a name="apply_to_current_period_input" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.applyToCurrentPeriodInput"></a>

```python
apply_to_current_period_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `capacity_microcents_input`<sup>Optional</sup> <a name="capacity_microcents_input" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.capacityMicrocentsInput"></a>

```python
capacity_microcents_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `enabled_input`<sup>Optional</sup> <a name="enabled_input" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.enabledInput"></a>

```python
enabled_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `enforcement_input`<sup>Optional</sup> <a name="enforcement_input" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.enforcementInput"></a>

```python
enforcement_input: str
```

- *Type:* str

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `selector_input`<sup>Optional</sup> <a name="selector_input" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.selectorInput"></a>

```python
selector_input: IResolvable | typing.List[AiGatewayBudgetSelector]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector">AiGatewayBudgetSelector</a>]

---

##### `tags_input`<sup>Optional</sup> <a name="tags_input" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.tagsInput"></a>

```python
tags_input: typing.Mapping[str]
```

- *Type:* typing.Mapping[str]

---

##### `team_id_input`<sup>Optional</sup> <a name="team_id_input" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.teamIdInput"></a>

```python
team_id_input: str
```

- *Type:* str

---

##### `user_id_input`<sup>Optional</sup> <a name="user_id_input" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.userIdInput"></a>

```python
user_id_input: str
```

- *Type:* str

---

##### `warning_threshold_input`<sup>Optional</sup> <a name="warning_threshold_input" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.warningThresholdInput"></a>

```python
warning_threshold_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `window_policy_input`<sup>Optional</sup> <a name="window_policy_input" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.windowPolicyInput"></a>

```python
window_policy_input: str
```

- *Type:* str

---

##### `apply_to_current_period`<sup>Required</sup> <a name="apply_to_current_period" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.applyToCurrentPeriod"></a>

```python
apply_to_current_period: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `capacity_microcents`<sup>Required</sup> <a name="capacity_microcents" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.capacityMicrocents"></a>

```python
capacity_microcents: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.enabled"></a>

```python
enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `enforcement`<sup>Required</sup> <a name="enforcement" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.enforcement"></a>

```python
enforcement: str
```

- *Type:* str

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.name"></a>

```python
name: str
```

- *Type:* str

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.tags"></a>

```python
tags: typing.Mapping[str]
```

- *Type:* typing.Mapping[str]

---

##### `team_id`<sup>Required</sup> <a name="team_id" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.teamId"></a>

```python
team_id: str
```

- *Type:* str

---

##### `user_id`<sup>Required</sup> <a name="user_id" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.userId"></a>

```python
user_id: str
```

- *Type:* str

---

##### `warning_threshold`<sup>Required</sup> <a name="warning_threshold" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.warningThreshold"></a>

```python
warning_threshold: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `window_policy`<sup>Required</sup> <a name="window_policy" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.windowPolicy"></a>

```python
window_policy: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### AiGatewayBudgetConfig <a name="AiGatewayBudgetConfig" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.Initializer"></a>

```python
from cdktn_provider_datadog import ai_gateway_budget

aiGatewayBudget.AiGatewayBudgetConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  capacity_microcents: typing.Union[int, float],
  enforcement: str,
  name: str,
  window_policy: str,
  apply_to_current_period: bool | IResolvable = None,
  enabled: bool | IResolvable = None,
  selector: IResolvable | typing.List[AiGatewayBudgetSelector] = None,
  tags: typing.Mapping[str] = None,
  team_id: str = None,
  user_id: str = None,
  warning_threshold: typing.Union[int, float] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.capacityMicrocents">capacity_microcents</a></code> | <code>typing.Union[int, float]</code> | Spend allowed per period, in microcents: one US dollar is 100,000,000 microcents. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.enforcement">enforcement</a></code> | <code>str</code> | Whether the budget rejects requests over its capacity (`BLOCK`) or only notifies (`NOTIFY`). Valid values are `BLOCK`, `NOTIFY`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.name">name</a></code> | <code>str</code> | Name of the budget. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.windowPolicy">window_policy</a></code> | <code>str</code> | UTC accounting period of the budget. Changing it replaces the budget. Valid values are `DAILY`, `WEEKLY`, `MONTHLY`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.applyToCurrentPeriod">apply_to_current_period</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether a change to `capacity_microcents` also applies to the current period. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.enabled">enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether the budget is active. Defaults to `true`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.selector">selector</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector">AiGatewayBudgetSelector</a>]</code> | Dimension rules that make this budget a template budget. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.tags">tags</a></code> | <code>typing.Mapping[str]</code> | Scope tags, such as `provider`, `model`, or `ml_app`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.teamId">team_id</a></code> | <code>str</code> | UUID of a Datadog Team. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.userId">user_id</a></code> | <code>str</code> | UUID of a Datadog user. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.warningThreshold">warning_threshold</a></code> | <code>typing.Union[int, float]</code> | Fraction of capacity that triggers a warning from the budget's monitor. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `capacity_microcents`<sup>Required</sup> <a name="capacity_microcents" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.capacityMicrocents"></a>

```python
capacity_microcents: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

Spend allowed per period, in microcents: one US dollar is 100,000,000 microcents.

A change applies from the next period unless `apply_to_current_period` is `true`. Value must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#capacity_microcents | AiGatewayBudget#capacity_microcents}

---

##### `enforcement`<sup>Required</sup> <a name="enforcement" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.enforcement"></a>

```python
enforcement: str
```

- *Type:* str

Whether the budget rejects requests over its capacity (`BLOCK`) or only notifies (`NOTIFY`). Valid values are `BLOCK`, `NOTIFY`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#enforcement | AiGatewayBudget#enforcement}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.name"></a>

```python
name: str
```

- *Type:* str

Name of the budget. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#name | AiGatewayBudget#name}

---

##### `window_policy`<sup>Required</sup> <a name="window_policy" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.windowPolicy"></a>

```python
window_policy: str
```

- *Type:* str

UTC accounting period of the budget. Changing it replaces the budget. Valid values are `DAILY`, `WEEKLY`, `MONTHLY`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#window_policy | AiGatewayBudget#window_policy}

---

##### `apply_to_current_period`<sup>Optional</sup> <a name="apply_to_current_period" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.applyToCurrentPeriod"></a>

```python
apply_to_current_period: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Whether a change to `capacity_microcents` also applies to the current period.

When `false`, the current period keeps its capacity. Not supported for budgets with a `selector`. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#apply_to_current_period | AiGatewayBudget#apply_to_current_period}

---

##### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.enabled"></a>

```python
enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Whether the budget is active. Defaults to `true`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#enabled | AiGatewayBudget#enabled}

---

##### `selector`<sup>Optional</sup> <a name="selector" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.selector"></a>

```python
selector: IResolvable | typing.List[AiGatewayBudgetSelector]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector">AiGatewayBudgetSelector</a>]

Dimension rules that make this budget a template budget.

Each combination of values for the dimensions with `per_value = true` gets its own budget instance, and each request counts toward the instance that matches its values. Changing it replaces the budget.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#selector | AiGatewayBudget#selector}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.tags"></a>

```python
tags: typing.Mapping[str]
```

- *Type:* typing.Mapping[str]

Scope tags, such as `provider`, `model`, or `ml_app`.

A request counts toward the budget when it has all of these tags. Keys must be lowercase. Changing them replaces the budget.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#tags | AiGatewayBudget#tags}

---

##### `team_id`<sup>Optional</sup> <a name="team_id" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.teamId"></a>

```python
team_id: str
```

- *Type:* str

UUID of a Datadog Team.

When set, only requests attributed to this team count toward the budget. Changing it replaces the budget.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#team_id | AiGatewayBudget#team_id}

---

##### `user_id`<sup>Optional</sup> <a name="user_id" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.userId"></a>

```python
user_id: str
```

- *Type:* str

UUID of a Datadog user.

When set, only this user's requests count toward the budget. Changing it replaces the budget.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#user_id | AiGatewayBudget#user_id}

---

##### `warning_threshold`<sup>Optional</sup> <a name="warning_threshold" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.warningThreshold"></a>

```python
warning_threshold: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

Fraction of capacity that triggers a warning from the budget's monitor.

Must be greater than 0 and at most 1. Defaults to `0.9`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#warning_threshold | AiGatewayBudget#warning_threshold}

---

### AiGatewayBudgetSelector <a name="AiGatewayBudgetSelector" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector.Initializer"></a>

```python
from cdktn_provider_datadog import ai_gateway_budget

aiGatewayBudget.AiGatewayBudgetSelector(
  dim: str,
  per_value: bool | IResolvable = None,
  values: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector.property.dim">dim</a></code> | <code>str</code> | Dimension to match: `user_id`, `team_id`, `model`, `provider`, or `tag:<key>` with a lowercase key. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector.property.perValue">per_value</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether each matched value gets its own budget instance. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector.property.values">values</a></code> | <code>typing.List[str]</code> | Values the dimension must have. Omit to match any value, including requests that don't have the dimension. |

---

##### `dim`<sup>Required</sup> <a name="dim" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector.property.dim"></a>

```python
dim: str
```

- *Type:* str

Dimension to match: `user_id`, `team_id`, `model`, `provider`, or `tag:<key>` with a lowercase key.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#dim | AiGatewayBudget#dim}

---

##### `per_value`<sup>Optional</sup> <a name="per_value" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector.property.perValue"></a>

```python
per_value: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Whether each matched value gets its own budget instance.

When `false`, spend is pooled across all matched values. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#per_value | AiGatewayBudget#per_value}

---

##### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector.property.values"></a>

```python
values: typing.List[str]
```

- *Type:* typing.List[str]

Values the dimension must have. Omit to match any value, including requests that don't have the dimension.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#values | AiGatewayBudget#values}

---

## Classes <a name="Classes" id="Classes"></a>

### AiGatewayBudgetSelectorList <a name="AiGatewayBudgetSelectorList" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.Initializer"></a>

```python
from cdktn_provider_datadog import ai_gateway_budget

aiGatewayBudget.AiGatewayBudgetSelectorList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> AiGatewayBudgetSelectorOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector">AiGatewayBudgetSelector</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[AiGatewayBudgetSelector]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector">AiGatewayBudgetSelector</a>]

---


### AiGatewayBudgetSelectorOutputReference <a name="AiGatewayBudgetSelectorOutputReference" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import ai_gateway_budget

aiGatewayBudget.AiGatewayBudgetSelectorOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.resetPerValue">reset_per_value</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.resetValues">reset_values</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_per_value` <a name="reset_per_value" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.resetPerValue"></a>

```python
def reset_per_value() -> None
```

##### `reset_values` <a name="reset_values" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.resetValues"></a>

```python
def reset_values() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.dimInput">dim_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.perValueInput">per_value_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.valuesInput">values_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.dim">dim</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.perValue">per_value</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.values">values</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector">AiGatewayBudgetSelector</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `dim_input`<sup>Optional</sup> <a name="dim_input" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.dimInput"></a>

```python
dim_input: str
```

- *Type:* str

---

##### `per_value_input`<sup>Optional</sup> <a name="per_value_input" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.perValueInput"></a>

```python
per_value_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `values_input`<sup>Optional</sup> <a name="values_input" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.valuesInput"></a>

```python
values_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `dim`<sup>Required</sup> <a name="dim" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.dim"></a>

```python
dim: str
```

- *Type:* str

---

##### `per_value`<sup>Required</sup> <a name="per_value" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.perValue"></a>

```python
per_value: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `values`<sup>Required</sup> <a name="values" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.values"></a>

```python
values: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | AiGatewayBudgetSelector
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector">AiGatewayBudgetSelector</a>

---



