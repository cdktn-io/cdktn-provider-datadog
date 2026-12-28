# `securityFindingsNotificationRule` Submodule <a name="`securityFindingsNotificationRule` Submodule" id="@cdktn/provider-datadog.securityFindingsNotificationRule"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### SecurityFindingsNotificationRule <a name="SecurityFindingsNotificationRule" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_findings_notification_rule | datadog_security_findings_notification_rule}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.Initializer"></a>

```python
from cdktn_provider_datadog import security_findings_notification_rule

securityFindingsNotificationRule.SecurityFindingsNotificationRule(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  aggregation: SecurityFindingsNotificationRuleAggregation,
  name: str,
  routing: SecurityFindingsNotificationRuleRouting,
  rule: SecurityFindingsNotificationRuleRule,
  enabled: bool | IResolvable = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.Initializer.parameter.aggregation">aggregation</a></code> | <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregation">SecurityFindingsNotificationRuleAggregation</a></code> | How the rule groups notifications. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.Initializer.parameter.name">name</a></code> | <code>str</code> | The name of the notification rule. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.Initializer.parameter.routing">routing</a></code> | <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRouting">SecurityFindingsNotificationRuleRouting</a></code> | The routing configuration for the notification rule: either manual routing with the targets to notify, or dynamic routing with a fallback target. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.Initializer.parameter.rule">rule</a></code> | <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRule">SecurityFindingsNotificationRuleRule</a></code> | The findings the rule sends notifications for, by finding types and an optional search query. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.Initializer.parameter.enabled">enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether the notification rule is enabled. When `false`, the rule doesn't generate notifications. Defaults to `true`. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `aggregation`<sup>Required</sup> <a name="aggregation" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.Initializer.parameter.aggregation"></a>

- *Type:* <a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregation">SecurityFindingsNotificationRuleAggregation</a>

How the rule groups notifications.

When the window is not `0`, all new findings within the window are sent as one notification.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_findings_notification_rule#aggregation | SecurityFindingsNotificationRule#aggregation}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.Initializer.parameter.name"></a>

- *Type:* str

The name of the notification rule.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_findings_notification_rule#name | SecurityFindingsNotificationRule#name}

---

##### `routing`<sup>Required</sup> <a name="routing" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.Initializer.parameter.routing"></a>

- *Type:* <a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRouting">SecurityFindingsNotificationRuleRouting</a>

The routing configuration for the notification rule: either manual routing with the targets to notify, or dynamic routing with a fallback target.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_findings_notification_rule#routing | SecurityFindingsNotificationRule#routing}

---

##### `rule`<sup>Required</sup> <a name="rule" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.Initializer.parameter.rule"></a>

- *Type:* <a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRule">SecurityFindingsNotificationRuleRule</a>

The findings the rule sends notifications for, by finding types and an optional search query.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_findings_notification_rule#rule | SecurityFindingsNotificationRule#rule}

---

##### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.Initializer.parameter.enabled"></a>

- *Type:* bool | cdktn.IResolvable

Whether the notification rule is enabled. When `false`, the rule doesn't generate notifications. Defaults to `true`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_findings_notification_rule#enabled | SecurityFindingsNotificationRule#enabled}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.toHclTerraform">to_hcl_terraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.addMoveTarget">add_move_target</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.hasResourceMove">has_resource_move</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.importFrom">import_from</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.instanceFqn">instance_fqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.moveFromId">move_from_id</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.moveTo">move_to</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.moveToId">move_to_id</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.putAggregation">put_aggregation</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.putRouting">put_routing</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.putRule">put_rule</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.resetEnabled">reset_enabled</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.with"></a>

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

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `add_move_target` <a name="add_move_target" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.addMoveTarget"></a>

```python
def add_move_target(
  move_target: str
) -> None
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.addMoveTarget.parameter.moveTarget"></a>

- *Type:* str

The string move target that will correspond to this resource.

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `has_resource_move` <a name="has_resource_move" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.hasResourceMove"></a>

```python
def has_resource_move() -> TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `import_from` <a name="import_from" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.importFrom"></a>

```python
def import_from(
  id: str,
  provider: TerraformProvider = None
) -> None
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.importFrom.parameter.id"></a>

- *Type:* str

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `move_from_id` <a name="move_from_id" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.moveFromId"></a>

```python
def move_from_id(
  id: str
) -> None
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.moveFromId.parameter.id"></a>

- *Type:* str

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `move_to` <a name="move_to" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.moveTo"></a>

```python
def move_to(
  move_target: str,
  index: str | typing.Union[int, float] = None
) -> None
```

Moves this resource to the target resource given by moveTarget.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.moveTo.parameter.moveTarget"></a>

- *Type:* str

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.moveTo.parameter.index"></a>

- *Type:* str | typing.Union[int, float]

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `move_to_id` <a name="move_to_id" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.moveToId"></a>

```python
def move_to_id(
  id: str
) -> None
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.moveToId.parameter.id"></a>

- *Type:* str

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `put_aggregation` <a name="put_aggregation" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.putAggregation"></a>

```python
def put_aggregation(
  window: typing.Union[int, float]
) -> None
```

###### `window`<sup>Required</sup> <a name="window" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.putAggregation.parameter.window"></a>

- *Type:* typing.Union[int, float]

The time window in milliseconds during which new findings are grouped into one notification.

`0` sends one notification per new finding. Any other value must be between `1800000` (30 minutes) and `1209600000` (14 days), both bounds included; values between `1` and `1799999` are not supported. Must be `0` when the routing mode is `dynamic`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_findings_notification_rule#window | SecurityFindingsNotificationRule#window}

---

##### `put_routing` <a name="put_routing" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.putRouting"></a>

```python
def put_routing(
  mode: str,
  fallback: str = None,
  targets: typing.List[str] = None
) -> None
```

###### `mode`<sup>Required</sup> <a name="mode" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.putRouting.parameter.mode"></a>

- *Type:* str

The routing mode for the notification rule: `manual` sends notifications to the configured targets, `dynamic` sends them to the team attached to the finding.

Valid values are `manual`, `dynamic`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_findings_notification_rule#mode | SecurityFindingsNotificationRule#mode}

---

###### `fallback`<sup>Optional</sup> <a name="fallback" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.putRouting.parameter.fallback"></a>

- *Type:* str

The target notified when the finding cannot be routed to a team.

It accepts the same target types as `targets`. Case, incident, Jira, and Linear targets are not supported. Webhook targets are not available to organizations with HIPAA security restrictions enabled: the request returns 403. Datadog can lift the restriction on request. Required when the mode is `dynamic`, not allowed when the mode is `manual`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_findings_notification_rule#fallback | SecurityFindingsNotificationRule#fallback}

---

###### `targets`<sup>Optional</sup> <a name="targets" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.putRouting.parameter.targets"></a>

- *Type:* typing.List[str]

The targets to notify when the routing mode is `manual`.

Target types include email addresses, Slack channels, and PagerDuty services. Targets that rely on an integration only receive notifications when it is set up. Case, incident, Jira, and Linear targets are not supported; to create tickets automatically, use the `datadog_security_findings_ticket_creation_rule` resource. Workflow targets are not allowed when the aggregation window is not `0`. Webhook targets are not available to organizations with HIPAA security restrictions enabled: the request returns 403. Datadog can lift the restriction on request. Required when the mode is `manual`, not allowed when the mode is `dynamic`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_findings_notification_rule#targets | SecurityFindingsNotificationRule#targets}

---

##### `put_rule` <a name="put_rule" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.putRule"></a>

```python
def put_rule(
  finding_types: typing.List[str],
  query: str = None
) -> None
```

###### `finding_types`<sup>Required</sup> <a name="finding_types" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.putRule.parameter.findingTypes"></a>

- *Type:* typing.List[str]

The finding types that the notification rule applies to.

The rule matches any finding whose type is in the list. At least one is required, and each type may appear only once. Allowed values: `api_security`, `attack_path`, `host_and_container_vulnerability`, `iac_misconfiguration`, `identity_risk`, `library_vulnerability`, `misconfiguration`, `runtime_code_vulnerability`, `secret`, `sensitive_data`, `static_code_vulnerability`, and `workload_activity`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_findings_notification_rule#finding_types | SecurityFindingsNotificationRule#finding_types}

---

###### `query`<sup>Optional</sup> <a name="query" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.putRule.parameter.query"></a>

- *Type:* str

The search query following the findings search syntax.

Severity can be filtered directly in the query, for example `@severity:critical`. When empty, the rule matches all findings of the selected finding types. The `@workflow.*` and `@_dd.*` namespaces and the `@compliance.evaluation` and `@status` fields are not permitted. For a reference of available fields, see the [Security Findings schema documentation](https://docs.datadoghq.com/security/guide/findings-schema/). Defaults to `""`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_findings_notification_rule#query | SecurityFindingsNotificationRule#query}

---

##### `reset_enabled` <a name="reset_enabled" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.resetEnabled"></a>

```python
def reset_enabled() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.isTerraformResource">is_terraform_resource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a SecurityFindingsNotificationRule resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.isConstruct"></a>

```python
from cdktn_provider_datadog import security_findings_notification_rule

securityFindingsNotificationRule.SecurityFindingsNotificationRule.is_construct(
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.isTerraformElement"></a>

```python
from cdktn_provider_datadog import security_findings_notification_rule

securityFindingsNotificationRule.SecurityFindingsNotificationRule.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_resource` <a name="is_terraform_resource" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.isTerraformResource"></a>

```python
from cdktn_provider_datadog import security_findings_notification_rule

securityFindingsNotificationRule.SecurityFindingsNotificationRule.is_terraform_resource(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.isTerraformResource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.generateConfigForImport"></a>

```python
from cdktn_provider_datadog import security_findings_notification_rule

securityFindingsNotificationRule.SecurityFindingsNotificationRule.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a SecurityFindingsNotificationRule resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the SecurityFindingsNotificationRule to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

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
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.aggregation">aggregation</a></code> | <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference">SecurityFindingsNotificationRuleAggregationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.createdAt">created_at</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.createdBy">created_by</a></code> | <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference">SecurityFindingsNotificationRuleCreatedByOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.modifiedAt">modified_at</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.modifiedBy">modified_by</a></code> | <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference">SecurityFindingsNotificationRuleCreatedByOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.routing">routing</a></code> | <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference">SecurityFindingsNotificationRuleRoutingOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.rule">rule</a></code> | <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference">SecurityFindingsNotificationRuleRuleOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.aggregationInput">aggregation_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregation">SecurityFindingsNotificationRuleAggregation</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.enabledInput">enabled_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.routingInput">routing_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRouting">SecurityFindingsNotificationRuleRouting</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.ruleInput">rule_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRule">SecurityFindingsNotificationRuleRule</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.enabled">enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.name">name</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `aggregation`<sup>Required</sup> <a name="aggregation" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.aggregation"></a>

```python
aggregation: SecurityFindingsNotificationRuleAggregationOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference">SecurityFindingsNotificationRuleAggregationOutputReference</a>

---

##### `created_at`<sup>Required</sup> <a name="created_at" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.createdAt"></a>

```python
created_at: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `created_by`<sup>Required</sup> <a name="created_by" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.createdBy"></a>

```python
created_by: SecurityFindingsNotificationRuleCreatedByOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference">SecurityFindingsNotificationRuleCreatedByOutputReference</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `modified_at`<sup>Required</sup> <a name="modified_at" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.modifiedAt"></a>

```python
modified_at: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `modified_by`<sup>Required</sup> <a name="modified_by" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.modifiedBy"></a>

```python
modified_by: SecurityFindingsNotificationRuleCreatedByOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference">SecurityFindingsNotificationRuleCreatedByOutputReference</a>

---

##### `routing`<sup>Required</sup> <a name="routing" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.routing"></a>

```python
routing: SecurityFindingsNotificationRuleRoutingOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference">SecurityFindingsNotificationRuleRoutingOutputReference</a>

---

##### `rule`<sup>Required</sup> <a name="rule" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.rule"></a>

```python
rule: SecurityFindingsNotificationRuleRuleOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference">SecurityFindingsNotificationRuleRuleOutputReference</a>

---

##### `aggregation_input`<sup>Optional</sup> <a name="aggregation_input" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.aggregationInput"></a>

```python
aggregation_input: IResolvable | SecurityFindingsNotificationRuleAggregation
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregation">SecurityFindingsNotificationRuleAggregation</a>

---

##### `enabled_input`<sup>Optional</sup> <a name="enabled_input" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.enabledInput"></a>

```python
enabled_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `routing_input`<sup>Optional</sup> <a name="routing_input" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.routingInput"></a>

```python
routing_input: IResolvable | SecurityFindingsNotificationRuleRouting
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRouting">SecurityFindingsNotificationRuleRouting</a>

---

##### `rule_input`<sup>Optional</sup> <a name="rule_input" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.ruleInput"></a>

```python
rule_input: IResolvable | SecurityFindingsNotificationRuleRule
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRule">SecurityFindingsNotificationRuleRule</a>

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.enabled"></a>

```python
enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.name"></a>

```python
name: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRule.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### SecurityFindingsNotificationRuleAggregation <a name="SecurityFindingsNotificationRuleAggregation" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregation"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregation.Initializer"></a>

```python
from cdktn_provider_datadog import security_findings_notification_rule

securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregation(
  window: typing.Union[int, float]
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregation.property.window">window</a></code> | <code>typing.Union[int, float]</code> | The time window in milliseconds during which new findings are grouped into one notification. |

---

##### `window`<sup>Required</sup> <a name="window" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregation.property.window"></a>

```python
window: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

The time window in milliseconds during which new findings are grouped into one notification.

`0` sends one notification per new finding. Any other value must be between `1800000` (30 minutes) and `1209600000` (14 days), both bounds included; values between `1` and `1799999` are not supported. Must be `0` when the routing mode is `dynamic`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_findings_notification_rule#window | SecurityFindingsNotificationRule#window}

---

### SecurityFindingsNotificationRuleConfig <a name="SecurityFindingsNotificationRuleConfig" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleConfig.Initializer"></a>

```python
from cdktn_provider_datadog import security_findings_notification_rule

securityFindingsNotificationRule.SecurityFindingsNotificationRuleConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  aggregation: SecurityFindingsNotificationRuleAggregation,
  name: str,
  routing: SecurityFindingsNotificationRuleRouting,
  rule: SecurityFindingsNotificationRuleRule,
  enabled: bool | IResolvable = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleConfig.property.aggregation">aggregation</a></code> | <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregation">SecurityFindingsNotificationRuleAggregation</a></code> | How the rule groups notifications. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleConfig.property.name">name</a></code> | <code>str</code> | The name of the notification rule. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleConfig.property.routing">routing</a></code> | <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRouting">SecurityFindingsNotificationRuleRouting</a></code> | The routing configuration for the notification rule: either manual routing with the targets to notify, or dynamic routing with a fallback target. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleConfig.property.rule">rule</a></code> | <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRule">SecurityFindingsNotificationRuleRule</a></code> | The findings the rule sends notifications for, by finding types and an optional search query. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleConfig.property.enabled">enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether the notification rule is enabled. When `false`, the rule doesn't generate notifications. Defaults to `true`. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `aggregation`<sup>Required</sup> <a name="aggregation" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleConfig.property.aggregation"></a>

```python
aggregation: SecurityFindingsNotificationRuleAggregation
```

- *Type:* <a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregation">SecurityFindingsNotificationRuleAggregation</a>

How the rule groups notifications.

When the window is not `0`, all new findings within the window are sent as one notification.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_findings_notification_rule#aggregation | SecurityFindingsNotificationRule#aggregation}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleConfig.property.name"></a>

```python
name: str
```

- *Type:* str

The name of the notification rule.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_findings_notification_rule#name | SecurityFindingsNotificationRule#name}

---

##### `routing`<sup>Required</sup> <a name="routing" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleConfig.property.routing"></a>

```python
routing: SecurityFindingsNotificationRuleRouting
```

- *Type:* <a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRouting">SecurityFindingsNotificationRuleRouting</a>

The routing configuration for the notification rule: either manual routing with the targets to notify, or dynamic routing with a fallback target.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_findings_notification_rule#routing | SecurityFindingsNotificationRule#routing}

---

##### `rule`<sup>Required</sup> <a name="rule" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleConfig.property.rule"></a>

```python
rule: SecurityFindingsNotificationRuleRule
```

- *Type:* <a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRule">SecurityFindingsNotificationRuleRule</a>

The findings the rule sends notifications for, by finding types and an optional search query.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_findings_notification_rule#rule | SecurityFindingsNotificationRule#rule}

---

##### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleConfig.property.enabled"></a>

```python
enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Whether the notification rule is enabled. When `false`, the rule doesn't generate notifications. Defaults to `true`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_findings_notification_rule#enabled | SecurityFindingsNotificationRule#enabled}

---

### SecurityFindingsNotificationRuleCreatedBy <a name="SecurityFindingsNotificationRuleCreatedBy" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedBy"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedBy.Initializer"></a>

```python
from cdktn_provider_datadog import security_findings_notification_rule

securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedBy()
```


### SecurityFindingsNotificationRuleModifiedBy <a name="SecurityFindingsNotificationRuleModifiedBy" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleModifiedBy"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleModifiedBy.Initializer"></a>

```python
from cdktn_provider_datadog import security_findings_notification_rule

securityFindingsNotificationRule.SecurityFindingsNotificationRuleModifiedBy()
```


### SecurityFindingsNotificationRuleRouting <a name="SecurityFindingsNotificationRuleRouting" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRouting"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRouting.Initializer"></a>

```python
from cdktn_provider_datadog import security_findings_notification_rule

securityFindingsNotificationRule.SecurityFindingsNotificationRuleRouting(
  mode: str,
  fallback: str = None,
  targets: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRouting.property.mode">mode</a></code> | <code>str</code> | The routing mode for the notification rule: `manual` sends notifications to the configured targets, `dynamic` sends them to the team attached to the finding. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRouting.property.fallback">fallback</a></code> | <code>str</code> | The target notified when the finding cannot be routed to a team. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRouting.property.targets">targets</a></code> | <code>typing.List[str]</code> | The targets to notify when the routing mode is `manual`. |

---

##### `mode`<sup>Required</sup> <a name="mode" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRouting.property.mode"></a>

```python
mode: str
```

- *Type:* str

The routing mode for the notification rule: `manual` sends notifications to the configured targets, `dynamic` sends them to the team attached to the finding.

Valid values are `manual`, `dynamic`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_findings_notification_rule#mode | SecurityFindingsNotificationRule#mode}

---

##### `fallback`<sup>Optional</sup> <a name="fallback" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRouting.property.fallback"></a>

```python
fallback: str
```

- *Type:* str

The target notified when the finding cannot be routed to a team.

It accepts the same target types as `targets`. Case, incident, Jira, and Linear targets are not supported. Webhook targets are not available to organizations with HIPAA security restrictions enabled: the request returns 403. Datadog can lift the restriction on request. Required when the mode is `dynamic`, not allowed when the mode is `manual`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_findings_notification_rule#fallback | SecurityFindingsNotificationRule#fallback}

---

##### `targets`<sup>Optional</sup> <a name="targets" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRouting.property.targets"></a>

```python
targets: typing.List[str]
```

- *Type:* typing.List[str]

The targets to notify when the routing mode is `manual`.

Target types include email addresses, Slack channels, and PagerDuty services. Targets that rely on an integration only receive notifications when it is set up. Case, incident, Jira, and Linear targets are not supported; to create tickets automatically, use the `datadog_security_findings_ticket_creation_rule` resource. Workflow targets are not allowed when the aggregation window is not `0`. Webhook targets are not available to organizations with HIPAA security restrictions enabled: the request returns 403. Datadog can lift the restriction on request. Required when the mode is `manual`, not allowed when the mode is `dynamic`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_findings_notification_rule#targets | SecurityFindingsNotificationRule#targets}

---

### SecurityFindingsNotificationRuleRule <a name="SecurityFindingsNotificationRuleRule" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRule"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRule.Initializer"></a>

```python
from cdktn_provider_datadog import security_findings_notification_rule

securityFindingsNotificationRule.SecurityFindingsNotificationRuleRule(
  finding_types: typing.List[str],
  query: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRule.property.findingTypes">finding_types</a></code> | <code>typing.List[str]</code> | The finding types that the notification rule applies to. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRule.property.query">query</a></code> | <code>str</code> | The search query following the findings search syntax. |

---

##### `finding_types`<sup>Required</sup> <a name="finding_types" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRule.property.findingTypes"></a>

```python
finding_types: typing.List[str]
```

- *Type:* typing.List[str]

The finding types that the notification rule applies to.

The rule matches any finding whose type is in the list. At least one is required, and each type may appear only once. Allowed values: `api_security`, `attack_path`, `host_and_container_vulnerability`, `iac_misconfiguration`, `identity_risk`, `library_vulnerability`, `misconfiguration`, `runtime_code_vulnerability`, `secret`, `sensitive_data`, `static_code_vulnerability`, and `workload_activity`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_findings_notification_rule#finding_types | SecurityFindingsNotificationRule#finding_types}

---

##### `query`<sup>Optional</sup> <a name="query" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRule.property.query"></a>

```python
query: str
```

- *Type:* str

The search query following the findings search syntax.

Severity can be filtered directly in the query, for example `@severity:critical`. When empty, the rule matches all findings of the selected finding types. The `@workflow.*` and `@_dd.*` namespaces and the `@compliance.evaluation` and `@status` fields are not permitted. For a reference of available fields, see the [Security Findings schema documentation](https://docs.datadoghq.com/security/guide/findings-schema/). Defaults to `""`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_findings_notification_rule#query | SecurityFindingsNotificationRule#query}

---

## Classes <a name="Classes" id="Classes"></a>

### SecurityFindingsNotificationRuleAggregationOutputReference <a name="SecurityFindingsNotificationRuleAggregationOutputReference" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import security_findings_notification_rule

securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.property.windowInput">window_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.property.window">window</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregation">SecurityFindingsNotificationRuleAggregation</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `window_input`<sup>Optional</sup> <a name="window_input" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.property.windowInput"></a>

```python
window_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `window`<sup>Required</sup> <a name="window" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.property.window"></a>

```python
window: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregationOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | SecurityFindingsNotificationRuleAggregation
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleAggregation">SecurityFindingsNotificationRuleAggregation</a>

---


### SecurityFindingsNotificationRuleCreatedByOutputReference <a name="SecurityFindingsNotificationRuleCreatedByOutputReference" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import security_findings_notification_rule

securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.property.name">name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedBy">SecurityFindingsNotificationRuleCreatedBy</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.property.name"></a>

```python
name: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedByOutputReference.property.internalValue"></a>

```python
internal_value: SecurityFindingsNotificationRuleCreatedBy
```

- *Type:* <a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleCreatedBy">SecurityFindingsNotificationRuleCreatedBy</a>

---


### SecurityFindingsNotificationRuleRoutingOutputReference <a name="SecurityFindingsNotificationRuleRoutingOutputReference" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import security_findings_notification_rule

securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.resetFallback">reset_fallback</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.resetTargets">reset_targets</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_fallback` <a name="reset_fallback" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.resetFallback"></a>

```python
def reset_fallback() -> None
```

##### `reset_targets` <a name="reset_targets" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.resetTargets"></a>

```python
def reset_targets() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.property.fallbackInput">fallback_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.property.modeInput">mode_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.property.targetsInput">targets_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.property.fallback">fallback</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.property.mode">mode</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.property.targets">targets</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRouting">SecurityFindingsNotificationRuleRouting</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `fallback_input`<sup>Optional</sup> <a name="fallback_input" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.property.fallbackInput"></a>

```python
fallback_input: str
```

- *Type:* str

---

##### `mode_input`<sup>Optional</sup> <a name="mode_input" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.property.modeInput"></a>

```python
mode_input: str
```

- *Type:* str

---

##### `targets_input`<sup>Optional</sup> <a name="targets_input" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.property.targetsInput"></a>

```python
targets_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `fallback`<sup>Required</sup> <a name="fallback" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.property.fallback"></a>

```python
fallback: str
```

- *Type:* str

---

##### `mode`<sup>Required</sup> <a name="mode" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.property.mode"></a>

```python
mode: str
```

- *Type:* str

---

##### `targets`<sup>Required</sup> <a name="targets" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.property.targets"></a>

```python
targets: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRoutingOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | SecurityFindingsNotificationRuleRouting
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRouting">SecurityFindingsNotificationRuleRouting</a>

---


### SecurityFindingsNotificationRuleRuleOutputReference <a name="SecurityFindingsNotificationRuleRuleOutputReference" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import security_findings_notification_rule

securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.resetQuery">reset_query</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_query` <a name="reset_query" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.resetQuery"></a>

```python
def reset_query() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.property.findingTypesInput">finding_types_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.property.queryInput">query_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.property.findingTypes">finding_types</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.property.query">query</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRule">SecurityFindingsNotificationRuleRule</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `finding_types_input`<sup>Optional</sup> <a name="finding_types_input" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.property.findingTypesInput"></a>

```python
finding_types_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `query_input`<sup>Optional</sup> <a name="query_input" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.property.queryInput"></a>

```python
query_input: str
```

- *Type:* str

---

##### `finding_types`<sup>Required</sup> <a name="finding_types" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.property.findingTypes"></a>

```python
finding_types: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `query`<sup>Required</sup> <a name="query" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.property.query"></a>

```python
query: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRuleOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | SecurityFindingsNotificationRuleRule
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.securityFindingsNotificationRule.SecurityFindingsNotificationRuleRule">SecurityFindingsNotificationRuleRule</a>

---



