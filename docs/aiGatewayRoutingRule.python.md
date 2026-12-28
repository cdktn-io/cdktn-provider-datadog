# `aiGatewayRoutingRule` Submodule <a name="`aiGatewayRoutingRule` Submodule" id="@cdktn/provider-datadog.aiGatewayRoutingRule"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### AiGatewayRoutingRule <a name="AiGatewayRoutingRule" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule | datadog_ai_gateway_routing_rule}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.Initializer"></a>

```python
from cdktn_provider_datadog import ai_gateway_routing_rule

aiGatewayRoutingRule.AiGatewayRoutingRule(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  slug: str,
  tiers: IResolvable | typing.List[AiGatewayRoutingRuleTiers]
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.Initializer.parameter.slug">slug</a></code> | <code>str</code> | Organization-unique slug of the routing rule, in lowercase kebab case. Changing it replaces the routing rule. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.Initializer.parameter.tiers">tiers</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers">AiGatewayRoutingRuleTiers</a>]</code> | Ordered fallback tiers. The gateway routes to a destination in the first tier and falls back to later tiers. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `slug`<sup>Required</sup> <a name="slug" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.Initializer.parameter.slug"></a>

- *Type:* str

Organization-unique slug of the routing rule, in lowercase kebab case. Changing it replaces the routing rule.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#slug | AiGatewayRoutingRule#slug}

---

##### `tiers`<sup>Required</sup> <a name="tiers" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.Initializer.parameter.tiers"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers">AiGatewayRoutingRuleTiers</a>]

Ordered fallback tiers. The gateway routes to a destination in the first tier and falls back to later tiers.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#tiers | AiGatewayRoutingRule#tiers}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.toHclTerraform">to_hcl_terraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.addMoveTarget">add_move_target</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.hasResourceMove">has_resource_move</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.importFrom">import_from</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.instanceFqn">instance_fqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.moveFromId">move_from_id</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.moveTo">move_to</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.moveToId">move_to_id</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.putTiers">put_tiers</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.with"></a>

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

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `add_move_target` <a name="add_move_target" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.addMoveTarget"></a>

```python
def add_move_target(
  move_target: str
) -> None
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.addMoveTarget.parameter.moveTarget"></a>

- *Type:* str

The string move target that will correspond to this resource.

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `has_resource_move` <a name="has_resource_move" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.hasResourceMove"></a>

```python
def has_resource_move() -> TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `import_from` <a name="import_from" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.importFrom"></a>

```python
def import_from(
  id: str,
  provider: TerraformProvider = None
) -> None
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.importFrom.parameter.id"></a>

- *Type:* str

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `move_from_id` <a name="move_from_id" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.moveFromId"></a>

```python
def move_from_id(
  id: str
) -> None
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.moveFromId.parameter.id"></a>

- *Type:* str

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `move_to` <a name="move_to" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.moveTo"></a>

```python
def move_to(
  move_target: str,
  index: str | typing.Union[int, float] = None
) -> None
```

Moves this resource to the target resource given by moveTarget.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.moveTo.parameter.moveTarget"></a>

- *Type:* str

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.moveTo.parameter.index"></a>

- *Type:* str | typing.Union[int, float]

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `move_to_id` <a name="move_to_id" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.moveToId"></a>

```python
def move_to_id(
  id: str
) -> None
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.moveToId.parameter.id"></a>

- *Type:* str

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `put_tiers` <a name="put_tiers" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.putTiers"></a>

```python
def put_tiers(
  value: IResolvable | typing.List[AiGatewayRoutingRuleTiers]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.putTiers.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers">AiGatewayRoutingRuleTiers</a>]

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.isTerraformResource">is_terraform_resource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a AiGatewayRoutingRule resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.isConstruct"></a>

```python
from cdktn_provider_datadog import ai_gateway_routing_rule

aiGatewayRoutingRule.AiGatewayRoutingRule.is_construct(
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.isTerraformElement"></a>

```python
from cdktn_provider_datadog import ai_gateway_routing_rule

aiGatewayRoutingRule.AiGatewayRoutingRule.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_resource` <a name="is_terraform_resource" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.isTerraformResource"></a>

```python
from cdktn_provider_datadog import ai_gateway_routing_rule

aiGatewayRoutingRule.AiGatewayRoutingRule.is_terraform_resource(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.isTerraformResource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.generateConfigForImport"></a>

```python
from cdktn_provider_datadog import ai_gateway_routing_rule

aiGatewayRoutingRule.AiGatewayRoutingRule.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a AiGatewayRoutingRule resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the AiGatewayRoutingRule to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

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
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.routeId">route_id</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.tiers">tiers</a></code> | <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList">AiGatewayRoutingRuleTiersList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.slugInput">slug_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.tiersInput">tiers_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers">AiGatewayRoutingRuleTiers</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.slug">slug</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `route_id`<sup>Required</sup> <a name="route_id" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.routeId"></a>

```python
route_id: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `tiers`<sup>Required</sup> <a name="tiers" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.tiers"></a>

```python
tiers: AiGatewayRoutingRuleTiersList
```

- *Type:* <a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList">AiGatewayRoutingRuleTiersList</a>

---

##### `slug_input`<sup>Optional</sup> <a name="slug_input" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.slugInput"></a>

```python
slug_input: str
```

- *Type:* str

---

##### `tiers_input`<sup>Optional</sup> <a name="tiers_input" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.tiersInput"></a>

```python
tiers_input: IResolvable | typing.List[AiGatewayRoutingRuleTiers]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers">AiGatewayRoutingRuleTiers</a>]

---

##### `slug`<sup>Required</sup> <a name="slug" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.slug"></a>

```python
slug: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### AiGatewayRoutingRuleConfig <a name="AiGatewayRoutingRuleConfig" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.Initializer"></a>

```python
from cdktn_provider_datadog import ai_gateway_routing_rule

aiGatewayRoutingRule.AiGatewayRoutingRuleConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  slug: str,
  tiers: IResolvable | typing.List[AiGatewayRoutingRuleTiers]
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.slug">slug</a></code> | <code>str</code> | Organization-unique slug of the routing rule, in lowercase kebab case. Changing it replaces the routing rule. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.tiers">tiers</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers">AiGatewayRoutingRuleTiers</a>]</code> | Ordered fallback tiers. The gateway routes to a destination in the first tier and falls back to later tiers. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `slug`<sup>Required</sup> <a name="slug" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.slug"></a>

```python
slug: str
```

- *Type:* str

Organization-unique slug of the routing rule, in lowercase kebab case. Changing it replaces the routing rule.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#slug | AiGatewayRoutingRule#slug}

---

##### `tiers`<sup>Required</sup> <a name="tiers" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.tiers"></a>

```python
tiers: IResolvable | typing.List[AiGatewayRoutingRuleTiers]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers">AiGatewayRoutingRuleTiers</a>]

Ordered fallback tiers. The gateway routes to a destination in the first tier and falls back to later tiers.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#tiers | AiGatewayRoutingRule#tiers}

---

### AiGatewayRoutingRuleTiers <a name="AiGatewayRoutingRuleTiers" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers.Initializer"></a>

```python
from cdktn_provider_datadog import ai_gateway_routing_rule

aiGatewayRoutingRule.AiGatewayRoutingRuleTiers(
  targets: IResolvable | typing.List[AiGatewayRoutingRuleTiersTargets],
  classifier: AiGatewayRoutingRuleTiersClassifier = None,
  ordering: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers.property.targets">targets</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets">AiGatewayRoutingRuleTiersTargets</a>]</code> | Destinations in the tier, in order. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers.property.classifier">classifier</a></code> | <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier">AiGatewayRoutingRuleTiersClassifier</a></code> | Decision model of a `classified` tier. Required on a `classified` tier and not allowed on others. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers.property.ordering">ordering</a></code> | <code>str</code> | How the tier orders its targets. |

---

##### `targets`<sup>Required</sup> <a name="targets" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers.property.targets"></a>

```python
targets: IResolvable | typing.List[AiGatewayRoutingRuleTiersTargets]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets">AiGatewayRoutingRuleTiersTargets</a>]

Destinations in the tier, in order.

A target is either a model, set with `provider` and `model`, or another routing rule, set with `routing_rule`. A routing rule target must be the only target in its tier.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#targets | AiGatewayRoutingRule#targets}

---

##### `classifier`<sup>Optional</sup> <a name="classifier" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers.property.classifier"></a>

```python
classifier: AiGatewayRoutingRuleTiersClassifier
```

- *Type:* <a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier">AiGatewayRoutingRuleTiersClassifier</a>

Decision model of a `classified` tier. Required on a `classified` tier and not allowed on others.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#classifier | AiGatewayRoutingRule#classifier}

---

##### `ordering`<sup>Optional</sup> <a name="ordering" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers.property.ordering"></a>

```python
ordering: str
```

- *Type:* str

How the tier orders its targets.

`configured` tries them in the order listed. `weighted_affinity` spreads requests by each target's `weight`. `classified`, which lets a decision model pick one target by its `rubric`, is allowed only on the first tier. Valid values are `configured`, `weighted_affinity`, `classified`. Defaults to `"configured"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#ordering | AiGatewayRoutingRule#ordering}

---

### AiGatewayRoutingRuleTiersClassifier <a name="AiGatewayRoutingRuleTiersClassifier" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier.Initializer"></a>

```python
from cdktn_provider_datadog import ai_gateway_routing_rule

aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier(
  model: str,
  provider: str,
  confidence_threshold: typing.Union[int, float] = None,
  context: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier.property.model">model</a></code> | <code>str</code> | Canonical name of the decision model on that provider. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier.property.provider">provider</a></code> | <code>str</code> | Slug of the provider that serves the decision model. It must be an OpenAI, Baseten, or TypeSafe provider. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier.property.confidenceThreshold">confidence_threshold</a></code> | <code>typing.Union[int, float]</code> | Minimum confidence that the picked target must reach. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier.property.context">context</a></code> | <code>str</code> | Prompt that tells the decision model about the rule's traffic, up to 2000 characters. |

---

##### `model`<sup>Required</sup> <a name="model" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier.property.model"></a>

```python
model: str
```

- *Type:* str

Canonical name of the decision model on that provider.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#model | AiGatewayRoutingRule#model}

---

##### `provider`<sup>Required</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier.property.provider"></a>

```python
provider: str
```

- *Type:* str

Slug of the provider that serves the decision model. It must be an OpenAI, Baseten, or TypeSafe provider.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#provider | AiGatewayRoutingRule#provider}

---

##### `confidence_threshold`<sup>Optional</sup> <a name="confidence_threshold" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier.property.confidenceThreshold"></a>

```python
confidence_threshold: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

Minimum confidence that the picked target must reach.

If the confidence is lower, the request goes to the default target. Value must be between 0.000000 and 1.000000. Defaults to `0.5`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#confidence_threshold | AiGatewayRoutingRule#confidence_threshold}

---

##### `context`<sup>Optional</sup> <a name="context" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier.property.context"></a>

```python
context: str
```

- *Type:* str

Prompt that tells the decision model about the rule's traffic, up to 2000 characters.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#context | AiGatewayRoutingRule#context}

---

### AiGatewayRoutingRuleTiersTargets <a name="AiGatewayRoutingRuleTiersTargets" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets.Initializer"></a>

```python
from cdktn_provider_datadog import ai_gateway_routing_rule

aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets(
  default: bool | IResolvable = None,
  model: str = None,
  provider: str = None,
  reasoning_level: str = None,
  routing_rule: str = None,
  rubric: str = None,
  weight: typing.Union[int, float] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets.property.default">default</a></code> | <code>bool \| cdktn.IResolvable</code> | Marks the default target of a `classified` tier, which receives requests that don't match any rubric. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets.property.model">model</a></code> | <code>str</code> | Model to route to. Required for a model target. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets.property.provider">provider</a></code> | <code>str</code> | Slug of the provider to route to, or `*` to route to any provider that serves the model. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets.property.reasoningLevel">reasoning_level</a></code> | <code>str</code> | Reasoning effort override for a model target. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets.property.routingRule">routing_rule</a></code> | <code>str</code> | Slug of another routing rule to route to. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets.property.rubric">rubric</a></code> | <code>str</code> | Description of when the decision model should pick this target, up to 300 characters. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets.property.weight">weight</a></code> | <code>typing.Union[int, float]</code> | Relative weight of the target in a `weighted_affinity` tier. |

---

##### `default`<sup>Optional</sup> <a name="default" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets.property.default"></a>

```python
default: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Marks the default target of a `classified` tier, which receives requests that don't match any rubric.

Each `classified` tier must have exactly one default target.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#default | AiGatewayRoutingRule#default}

---

##### `model`<sup>Optional</sup> <a name="model" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets.property.model"></a>

```python
model: str
```

- *Type:* str

Model to route to. Required for a model target.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#model | AiGatewayRoutingRule#model}

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets.property.provider"></a>

```python
provider: str
```

- *Type:* str

Slug of the provider to route to, or `*` to route to any provider that serves the model.

Required for a model target.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#provider | AiGatewayRoutingRule#provider}

---

##### `reasoning_level`<sup>Optional</sup> <a name="reasoning_level" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets.property.reasoningLevel"></a>

```python
reasoning_level: str
```

- *Type:* str

Reasoning effort override for a model target.

When unset, the caller's and provider's defaults apply. Valid values are `none`, `minimal`, `low`, `medium`, `high`, `xhigh`, `max`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#reasoning_level | AiGatewayRoutingRule#reasoning_level}

---

##### `routing_rule`<sup>Optional</sup> <a name="routing_rule" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets.property.routingRule"></a>

```python
routing_rule: str
```

- *Type:* str

Slug of another routing rule to route to.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#routing_rule | AiGatewayRoutingRule#routing_rule}

---

##### `rubric`<sup>Optional</sup> <a name="rubric" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets.property.rubric"></a>

```python
rubric: str
```

- *Type:* str

Description of when the decision model should pick this target, up to 300 characters.

Required on every target of a `classified` tier except the default one, and not allowed in other tiers.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#rubric | AiGatewayRoutingRule#rubric}

---

##### `weight`<sup>Optional</sup> <a name="weight" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets.property.weight"></a>

```python
weight: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

Relative weight of the target in a `weighted_affinity` tier.

The API uses 1 when it's unset. Not allowed in other tiers. Value must be between 1 and 10000.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#weight | AiGatewayRoutingRule#weight}

---

## Classes <a name="Classes" id="Classes"></a>

### AiGatewayRoutingRuleTiersClassifierOutputReference <a name="AiGatewayRoutingRuleTiersClassifierOutputReference" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import ai_gateway_routing_rule

aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.resetConfidenceThreshold">reset_confidence_threshold</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.resetContext">reset_context</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_confidence_threshold` <a name="reset_confidence_threshold" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.resetConfidenceThreshold"></a>

```python
def reset_confidence_threshold() -> None
```

##### `reset_context` <a name="reset_context" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.resetContext"></a>

```python
def reset_context() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.confidenceThresholdInput">confidence_threshold_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.contextInput">context_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.modelInput">model_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.providerInput">provider_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.confidenceThreshold">confidence_threshold</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.context">context</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.model">model</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.provider">provider</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier">AiGatewayRoutingRuleTiersClassifier</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `confidence_threshold_input`<sup>Optional</sup> <a name="confidence_threshold_input" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.confidenceThresholdInput"></a>

```python
confidence_threshold_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `context_input`<sup>Optional</sup> <a name="context_input" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.contextInput"></a>

```python
context_input: str
```

- *Type:* str

---

##### `model_input`<sup>Optional</sup> <a name="model_input" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.modelInput"></a>

```python
model_input: str
```

- *Type:* str

---

##### `provider_input`<sup>Optional</sup> <a name="provider_input" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.providerInput"></a>

```python
provider_input: str
```

- *Type:* str

---

##### `confidence_threshold`<sup>Required</sup> <a name="confidence_threshold" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.confidenceThreshold"></a>

```python
confidence_threshold: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `context`<sup>Required</sup> <a name="context" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.context"></a>

```python
context: str
```

- *Type:* str

---

##### `model`<sup>Required</sup> <a name="model" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.model"></a>

```python
model: str
```

- *Type:* str

---

##### `provider`<sup>Required</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.provider"></a>

```python
provider: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | AiGatewayRoutingRuleTiersClassifier
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier">AiGatewayRoutingRuleTiersClassifier</a>

---


### AiGatewayRoutingRuleTiersList <a name="AiGatewayRoutingRuleTiersList" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.Initializer"></a>

```python
from cdktn_provider_datadog import ai_gateway_routing_rule

aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> AiGatewayRoutingRuleTiersOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers">AiGatewayRoutingRuleTiers</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[AiGatewayRoutingRuleTiers]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers">AiGatewayRoutingRuleTiers</a>]

---


### AiGatewayRoutingRuleTiersOutputReference <a name="AiGatewayRoutingRuleTiersOutputReference" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import ai_gateway_routing_rule

aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.putClassifier">put_classifier</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.putTargets">put_targets</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.resetClassifier">reset_classifier</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.resetOrdering">reset_ordering</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_classifier` <a name="put_classifier" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.putClassifier"></a>

```python
def put_classifier(
  model: str,
  provider: str,
  confidence_threshold: typing.Union[int, float] = None,
  context: str = None
) -> None
```

###### `model`<sup>Required</sup> <a name="model" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.putClassifier.parameter.model"></a>

- *Type:* str

Canonical name of the decision model on that provider.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#model | AiGatewayRoutingRule#model}

---

###### `provider`<sup>Required</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.putClassifier.parameter.provider"></a>

- *Type:* str

Slug of the provider that serves the decision model. It must be an OpenAI, Baseten, or TypeSafe provider.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#provider | AiGatewayRoutingRule#provider}

---

###### `confidence_threshold`<sup>Optional</sup> <a name="confidence_threshold" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.putClassifier.parameter.confidenceThreshold"></a>

- *Type:* typing.Union[int, float]

Minimum confidence that the picked target must reach.

If the confidence is lower, the request goes to the default target. Value must be between 0.000000 and 1.000000. Defaults to `0.5`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#confidence_threshold | AiGatewayRoutingRule#confidence_threshold}

---

###### `context`<sup>Optional</sup> <a name="context" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.putClassifier.parameter.context"></a>

- *Type:* str

Prompt that tells the decision model about the rule's traffic, up to 2000 characters.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#context | AiGatewayRoutingRule#context}

---

##### `put_targets` <a name="put_targets" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.putTargets"></a>

```python
def put_targets(
  value: IResolvable | typing.List[AiGatewayRoutingRuleTiersTargets]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.putTargets.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets">AiGatewayRoutingRuleTiersTargets</a>]

---

##### `reset_classifier` <a name="reset_classifier" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.resetClassifier"></a>

```python
def reset_classifier() -> None
```

##### `reset_ordering` <a name="reset_ordering" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.resetOrdering"></a>

```python
def reset_ordering() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.classifier">classifier</a></code> | <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference">AiGatewayRoutingRuleTiersClassifierOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.targets">targets</a></code> | <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList">AiGatewayRoutingRuleTiersTargetsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.classifierInput">classifier_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier">AiGatewayRoutingRuleTiersClassifier</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.orderingInput">ordering_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.targetsInput">targets_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets">AiGatewayRoutingRuleTiersTargets</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.ordering">ordering</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers">AiGatewayRoutingRuleTiers</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `classifier`<sup>Required</sup> <a name="classifier" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.classifier"></a>

```python
classifier: AiGatewayRoutingRuleTiersClassifierOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference">AiGatewayRoutingRuleTiersClassifierOutputReference</a>

---

##### `targets`<sup>Required</sup> <a name="targets" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.targets"></a>

```python
targets: AiGatewayRoutingRuleTiersTargetsList
```

- *Type:* <a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList">AiGatewayRoutingRuleTiersTargetsList</a>

---

##### `classifier_input`<sup>Optional</sup> <a name="classifier_input" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.classifierInput"></a>

```python
classifier_input: IResolvable | AiGatewayRoutingRuleTiersClassifier
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier">AiGatewayRoutingRuleTiersClassifier</a>

---

##### `ordering_input`<sup>Optional</sup> <a name="ordering_input" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.orderingInput"></a>

```python
ordering_input: str
```

- *Type:* str

---

##### `targets_input`<sup>Optional</sup> <a name="targets_input" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.targetsInput"></a>

```python
targets_input: IResolvable | typing.List[AiGatewayRoutingRuleTiersTargets]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets">AiGatewayRoutingRuleTiersTargets</a>]

---

##### `ordering`<sup>Required</sup> <a name="ordering" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.ordering"></a>

```python
ordering: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | AiGatewayRoutingRuleTiers
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers">AiGatewayRoutingRuleTiers</a>

---


### AiGatewayRoutingRuleTiersTargetsList <a name="AiGatewayRoutingRuleTiersTargetsList" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.Initializer"></a>

```python
from cdktn_provider_datadog import ai_gateway_routing_rule

aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> AiGatewayRoutingRuleTiersTargetsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets">AiGatewayRoutingRuleTiersTargets</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[AiGatewayRoutingRuleTiersTargets]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets">AiGatewayRoutingRuleTiersTargets</a>]

---


### AiGatewayRoutingRuleTiersTargetsOutputReference <a name="AiGatewayRoutingRuleTiersTargetsOutputReference" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import ai_gateway_routing_rule

aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resetDefault">reset_default</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resetModel">reset_model</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resetProvider">reset_provider</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resetReasoningLevel">reset_reasoning_level</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resetRoutingRule">reset_routing_rule</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resetRubric">reset_rubric</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resetWeight">reset_weight</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_default` <a name="reset_default" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resetDefault"></a>

```python
def reset_default() -> None
```

##### `reset_model` <a name="reset_model" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resetModel"></a>

```python
def reset_model() -> None
```

##### `reset_provider` <a name="reset_provider" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resetProvider"></a>

```python
def reset_provider() -> None
```

##### `reset_reasoning_level` <a name="reset_reasoning_level" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resetReasoningLevel"></a>

```python
def reset_reasoning_level() -> None
```

##### `reset_routing_rule` <a name="reset_routing_rule" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resetRoutingRule"></a>

```python
def reset_routing_rule() -> None
```

##### `reset_rubric` <a name="reset_rubric" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resetRubric"></a>

```python
def reset_rubric() -> None
```

##### `reset_weight` <a name="reset_weight" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resetWeight"></a>

```python
def reset_weight() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.defaultInput">default_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.modelInput">model_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.providerInput">provider_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.reasoningLevelInput">reasoning_level_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.routingRuleInput">routing_rule_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.rubricInput">rubric_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.weightInput">weight_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.default">default</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.model">model</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.provider">provider</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.reasoningLevel">reasoning_level</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.routingRule">routing_rule</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.rubric">rubric</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.weight">weight</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets">AiGatewayRoutingRuleTiersTargets</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `default_input`<sup>Optional</sup> <a name="default_input" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.defaultInput"></a>

```python
default_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `model_input`<sup>Optional</sup> <a name="model_input" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.modelInput"></a>

```python
model_input: str
```

- *Type:* str

---

##### `provider_input`<sup>Optional</sup> <a name="provider_input" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.providerInput"></a>

```python
provider_input: str
```

- *Type:* str

---

##### `reasoning_level_input`<sup>Optional</sup> <a name="reasoning_level_input" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.reasoningLevelInput"></a>

```python
reasoning_level_input: str
```

- *Type:* str

---

##### `routing_rule_input`<sup>Optional</sup> <a name="routing_rule_input" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.routingRuleInput"></a>

```python
routing_rule_input: str
```

- *Type:* str

---

##### `rubric_input`<sup>Optional</sup> <a name="rubric_input" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.rubricInput"></a>

```python
rubric_input: str
```

- *Type:* str

---

##### `weight_input`<sup>Optional</sup> <a name="weight_input" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.weightInput"></a>

```python
weight_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `default`<sup>Required</sup> <a name="default" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.default"></a>

```python
default: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `model`<sup>Required</sup> <a name="model" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.model"></a>

```python
model: str
```

- *Type:* str

---

##### `provider`<sup>Required</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.provider"></a>

```python
provider: str
```

- *Type:* str

---

##### `reasoning_level`<sup>Required</sup> <a name="reasoning_level" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.reasoningLevel"></a>

```python
reasoning_level: str
```

- *Type:* str

---

##### `routing_rule`<sup>Required</sup> <a name="routing_rule" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.routingRule"></a>

```python
routing_rule: str
```

- *Type:* str

---

##### `rubric`<sup>Required</sup> <a name="rubric" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.rubric"></a>

```python
rubric: str
```

- *Type:* str

---

##### `weight`<sup>Required</sup> <a name="weight" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.weight"></a>

```python
weight: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | AiGatewayRoutingRuleTiersTargets
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets">AiGatewayRoutingRuleTiersTargets</a>

---



