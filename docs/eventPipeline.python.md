# `eventPipeline` Submodule <a name="`eventPipeline` Submodule" id="@cdktn/provider-datadog.eventPipeline"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### EventPipeline <a name="EventPipeline" id="@cdktn/provider-datadog.eventPipeline.EventPipeline"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline | datadog_event_pipeline}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer"></a>

```python
from cdktn_provider_datadog import event_pipeline

eventPipeline.EventPipeline(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  name: str,
  description: str = None,
  filter: EventPipelineFilter = None,
  is_enabled: bool | IResolvable = None,
  processors: IResolvable | typing.List[EventPipelineProcessors] = None,
  tags: typing.List[str] = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.name">name</a></code> | <code>str</code> | The name of the event pipeline. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.description">description</a></code> | <code>str</code> | A description of the event pipeline. Omit it for no description; an empty string isn't accepted. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.filter">filter</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilter">EventPipelineFilter</a></code> | The filter that selects which events the pipeline processes. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.isEnabled">is_enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether the event pipeline is enabled. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.processors">processors</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors">EventPipelineProcessors</a>]</code> | The ordered list of processors applied to events that match the pipeline filter. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.tags">tags</a></code> | <code>typing.List[str]</code> | A list of tags associated with the event pipeline. Omit it for no tags; an empty list isn't accepted. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.name"></a>

- *Type:* str

The name of the event pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

##### `description`<sup>Optional</sup> <a name="description" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.description"></a>

- *Type:* str

A description of the event pipeline. Omit it for no description; an empty string isn't accepted.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#description | EventPipeline#description}

---

##### `filter`<sup>Optional</sup> <a name="filter" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.filter"></a>

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilter">EventPipelineFilter</a>

The filter that selects which events the pipeline processes.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#filter | EventPipeline#filter}

---

##### `is_enabled`<sup>Optional</sup> <a name="is_enabled" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.isEnabled"></a>

- *Type:* bool | cdktn.IResolvable

Whether the event pipeline is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

##### `processors`<sup>Optional</sup> <a name="processors" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.processors"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors">EventPipelineProcessors</a>]

The ordered list of processors applied to events that match the pipeline filter.

Each entry must set exactly one processor type. Omit it for a pipeline without processors; an empty list isn't accepted.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#processors | EventPipeline#processors}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.tags"></a>

- *Type:* typing.List[str]

A list of tags associated with the event pipeline. Omit it for no tags; an empty list isn't accepted.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#tags | EventPipeline#tags}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.toHclTerraform">to_hcl_terraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.addMoveTarget">add_move_target</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.hasResourceMove">has_resource_move</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.importFrom">import_from</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.instanceFqn">instance_fqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.moveFromId">move_from_id</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.moveTo">move_to</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.moveToId">move_to_id</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.putFilter">put_filter</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.putProcessors">put_processors</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.resetDescription">reset_description</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.resetFilter">reset_filter</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.resetIsEnabled">reset_is_enabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.resetProcessors">reset_processors</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.resetTags">reset_tags</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.with"></a>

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

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `add_move_target` <a name="add_move_target" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.addMoveTarget"></a>

```python
def add_move_target(
  move_target: str
) -> None
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.addMoveTarget.parameter.moveTarget"></a>

- *Type:* str

The string move target that will correspond to this resource.

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `has_resource_move` <a name="has_resource_move" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.hasResourceMove"></a>

```python
def has_resource_move() -> TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `import_from` <a name="import_from" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.importFrom"></a>

```python
def import_from(
  id: str,
  provider: TerraformProvider = None
) -> None
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.importFrom.parameter.id"></a>

- *Type:* str

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `move_from_id` <a name="move_from_id" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.moveFromId"></a>

```python
def move_from_id(
  id: str
) -> None
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.moveFromId.parameter.id"></a>

- *Type:* str

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `move_to` <a name="move_to" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.moveTo"></a>

```python
def move_to(
  move_target: str,
  index: str | typing.Union[int, float] = None
) -> None
```

Moves this resource to the target resource given by moveTarget.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.moveTo.parameter.moveTarget"></a>

- *Type:* str

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.moveTo.parameter.index"></a>

- *Type:* str | typing.Union[int, float]

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `move_to_id` <a name="move_to_id" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.moveToId"></a>

```python
def move_to_id(
  id: str
) -> None
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.moveToId.parameter.id"></a>

- *Type:* str

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `put_filter` <a name="put_filter" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.putFilter"></a>

```python
def put_filter(
  query: str
) -> None
```

###### `query`<sup>Required</sup> <a name="query" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.putFilter.parameter.query"></a>

- *Type:* str

The event search query that selects which events the pipeline processes. Omit `filter` instead of setting an empty query.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#query | EventPipeline#query}

---

##### `put_processors` <a name="put_processors" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.putProcessors"></a>

```python
def put_processors(
  value: IResolvable | typing.List[EventPipelineProcessors]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.putProcessors.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors">EventPipelineProcessors</a>]

---

##### `reset_description` <a name="reset_description" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.resetDescription"></a>

```python
def reset_description() -> None
```

##### `reset_filter` <a name="reset_filter" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.resetFilter"></a>

```python
def reset_filter() -> None
```

##### `reset_is_enabled` <a name="reset_is_enabled" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.resetIsEnabled"></a>

```python
def reset_is_enabled() -> None
```

##### `reset_processors` <a name="reset_processors" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.resetProcessors"></a>

```python
def reset_processors() -> None
```

##### `reset_tags` <a name="reset_tags" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.resetTags"></a>

```python
def reset_tags() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.isTerraformResource">is_terraform_resource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a EventPipeline resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.isConstruct"></a>

```python
from cdktn_provider_datadog import event_pipeline

eventPipeline.EventPipeline.is_construct(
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.isTerraformElement"></a>

```python
from cdktn_provider_datadog import event_pipeline

eventPipeline.EventPipeline.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_resource` <a name="is_terraform_resource" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.isTerraformResource"></a>

```python
from cdktn_provider_datadog import event_pipeline

eventPipeline.EventPipeline.is_terraform_resource(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.isTerraformResource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.generateConfigForImport"></a>

```python
from cdktn_provider_datadog import event_pipeline

eventPipeline.EventPipeline.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a EventPipeline resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the EventPipeline to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing EventPipeline that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the EventPipeline to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.filter">filter</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference">EventPipelineFilterOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.isReadOnly">is_read_only</a></code> | <code>cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.processors">processors</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList">EventPipelineProcessorsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.descriptionInput">description_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.filterInput">filter_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilter">EventPipelineFilter</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.isEnabledInput">is_enabled_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.processorsInput">processors_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors">EventPipelineProcessors</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.tagsInput">tags_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.description">description</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.isEnabled">is_enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.name">name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.tags">tags</a></code> | <code>typing.List[str]</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `filter`<sup>Required</sup> <a name="filter" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.filter"></a>

```python
filter: EventPipelineFilterOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference">EventPipelineFilterOutputReference</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `is_read_only`<sup>Required</sup> <a name="is_read_only" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.isReadOnly"></a>

```python
is_read_only: IResolvable
```

- *Type:* cdktn.IResolvable

---

##### `processors`<sup>Required</sup> <a name="processors" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.processors"></a>

```python
processors: EventPipelineProcessorsList
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList">EventPipelineProcessorsList</a>

---

##### `description_input`<sup>Optional</sup> <a name="description_input" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.descriptionInput"></a>

```python
description_input: str
```

- *Type:* str

---

##### `filter_input`<sup>Optional</sup> <a name="filter_input" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.filterInput"></a>

```python
filter_input: IResolvable | EventPipelineFilter
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilter">EventPipelineFilter</a>

---

##### `is_enabled_input`<sup>Optional</sup> <a name="is_enabled_input" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.isEnabledInput"></a>

```python
is_enabled_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `processors_input`<sup>Optional</sup> <a name="processors_input" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.processorsInput"></a>

```python
processors_input: IResolvable | typing.List[EventPipelineProcessors]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors">EventPipelineProcessors</a>]

---

##### `tags_input`<sup>Optional</sup> <a name="tags_input" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.tagsInput"></a>

```python
tags_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `description`<sup>Required</sup> <a name="description" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.description"></a>

```python
description: str
```

- *Type:* str

---

##### `is_enabled`<sup>Required</sup> <a name="is_enabled" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.isEnabled"></a>

```python
is_enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.name"></a>

```python
name: str
```

- *Type:* str

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.tags"></a>

```python
tags: typing.List[str]
```

- *Type:* typing.List[str]

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### EventPipelineConfig <a name="EventPipelineConfig" id="@cdktn/provider-datadog.eventPipeline.EventPipelineConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.Initializer"></a>

```python
from cdktn_provider_datadog import event_pipeline

eventPipeline.EventPipelineConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  name: str,
  description: str = None,
  filter: EventPipelineFilter = None,
  is_enabled: bool | IResolvable = None,
  processors: IResolvable | typing.List[EventPipelineProcessors] = None,
  tags: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.name">name</a></code> | <code>str</code> | The name of the event pipeline. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.description">description</a></code> | <code>str</code> | A description of the event pipeline. Omit it for no description; an empty string isn't accepted. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.filter">filter</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilter">EventPipelineFilter</a></code> | The filter that selects which events the pipeline processes. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.isEnabled">is_enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether the event pipeline is enabled. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.processors">processors</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors">EventPipelineProcessors</a>]</code> | The ordered list of processors applied to events that match the pipeline filter. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.tags">tags</a></code> | <code>typing.List[str]</code> | A list of tags associated with the event pipeline. Omit it for no tags; an empty list isn't accepted. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.name"></a>

```python
name: str
```

- *Type:* str

The name of the event pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

##### `description`<sup>Optional</sup> <a name="description" id="@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.description"></a>

```python
description: str
```

- *Type:* str

A description of the event pipeline. Omit it for no description; an empty string isn't accepted.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#description | EventPipeline#description}

---

##### `filter`<sup>Optional</sup> <a name="filter" id="@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.filter"></a>

```python
filter: EventPipelineFilter
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilter">EventPipelineFilter</a>

The filter that selects which events the pipeline processes.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#filter | EventPipeline#filter}

---

##### `is_enabled`<sup>Optional</sup> <a name="is_enabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.isEnabled"></a>

```python
is_enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Whether the event pipeline is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

##### `processors`<sup>Optional</sup> <a name="processors" id="@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.processors"></a>

```python
processors: IResolvable | typing.List[EventPipelineProcessors]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors">EventPipelineProcessors</a>]

The ordered list of processors applied to events that match the pipeline filter.

Each entry must set exactly one processor type. Omit it for a pipeline without processors; an empty list isn't accepted.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#processors | EventPipeline#processors}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.tags"></a>

```python
tags: typing.List[str]
```

- *Type:* typing.List[str]

A list of tags associated with the event pipeline. Omit it for no tags; an empty list isn't accepted.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#tags | EventPipeline#tags}

---

### EventPipelineFilter <a name="EventPipelineFilter" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilter"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilter.Initializer"></a>

```python
from cdktn_provider_datadog import event_pipeline

eventPipeline.EventPipelineFilter(
  query: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilter.property.query">query</a></code> | <code>str</code> | The event search query that selects which events the pipeline processes. Omit `filter` instead of setting an empty query. |

---

##### `query`<sup>Required</sup> <a name="query" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilter.property.query"></a>

```python
query: str
```

- *Type:* str

The event search query that selects which events the pipeline processes. Omit `filter` instead of setting an empty query.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#query | EventPipeline#query}

---

### EventPipelineProcessors <a name="EventPipelineProcessors" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.Initializer"></a>

```python
from cdktn_provider_datadog import event_pipeline

eventPipeline.EventPipelineProcessors(
  aggregation_key_processor: EventPipelineProcessorsAggregationKeyProcessor = None,
  arithmetic_processor: EventPipelineProcessorsArithmeticProcessor = None,
  attribute_remapper: EventPipelineProcessorsAttributeRemapper = None,
  category_processor: EventPipelineProcessorsCategoryProcessor = None,
  date_remapper: EventPipelineProcessorsDateRemapper = None,
  grok_parser: EventPipelineProcessorsGrokParser = None,
  lookup_processor: EventPipelineProcessorsLookupProcessor = None,
  reference_table_lookup_processor: EventPipelineProcessorsReferenceTableLookupProcessor = None,
  service_remapper: EventPipelineProcessorsServiceRemapper = None,
  status_remapper: EventPipelineProcessorsStatusRemapper = None,
  string_builder_processor: EventPipelineProcessorsStringBuilderProcessor = None,
  vrl_processor: EventPipelineProcessorsVrlProcessor = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.aggregationKeyProcessor">aggregation_key_processor</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor">EventPipelineProcessorsAggregationKeyProcessor</a></code> | Aggregation key processor, which computes the event aggregation key from the values of event attributes and tags. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.arithmeticProcessor">arithmetic_processor</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor">EventPipelineProcessorsArithmeticProcessor</a></code> | Arithmetic processor, which stores the result of a formula over event attributes in a target attribute. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.attributeRemapper">attribute_remapper</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper">EventPipelineProcessorsAttributeRemapper</a></code> | Attribute remapper, which remaps one or more source attributes or tags to a target attribute or tag. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.categoryProcessor">category_processor</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor">EventPipelineProcessorsCategoryProcessor</a></code> | Category processor, which assigns a value to the target attribute based on the first category whose filter matches the event. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.dateRemapper">date_remapper</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapper">EventPipelineProcessorsDateRemapper</a></code> | Date remapper, which defines the event timestamp from one of the source attributes. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.grokParser">grok_parser</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser">EventPipelineProcessorsGrokParser</a></code> | Grok parser, which extracts attributes from a semi-structured text attribute using grok rules. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.lookupProcessor">lookup_processor</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor">EventPipelineProcessorsLookupProcessor</a></code> | Lookup processor, which maps the value of a source attribute to a target attribute using a static mapping table. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.referenceTableLookupProcessor">reference_table_lookup_processor</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor">EventPipelineProcessorsReferenceTableLookupProcessor</a></code> | Reference table lookup processor, which maps the value of a source attribute to a target attribute using a Reference Table. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.serviceRemapper">service_remapper</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsServiceRemapper">EventPipelineProcessorsServiceRemapper</a></code> | Service remapper, which defines the event service from one of the source attributes. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.statusRemapper">status_remapper</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStatusRemapper">EventPipelineProcessorsStatusRemapper</a></code> | Status remapper, which defines the event status from one of the source attributes. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.stringBuilderProcessor">string_builder_processor</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor">EventPipelineProcessorsStringBuilderProcessor</a></code> | String builder processor, which stores the result of a template over event attributes and raw text in a target attribute. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.vrlProcessor">vrl_processor</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessor">EventPipelineProcessorsVrlProcessor</a></code> | VRL processor, which transforms events with a [Vector Remap Language (VRL)](https://vector.dev/docs/reference/vrl/) program. Available only to organizations that have it enabled; for other organizations, the API rejects pipelines that contain it. The script is compiled when the pipeline is saved, and the API rejects scripts that don't compile or that write to or delete reserved event fields. |

---

##### `aggregation_key_processor`<sup>Optional</sup> <a name="aggregation_key_processor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.aggregationKeyProcessor"></a>

```python
aggregation_key_processor: EventPipelineProcessorsAggregationKeyProcessor
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor">EventPipelineProcessorsAggregationKeyProcessor</a>

Aggregation key processor, which computes the event aggregation key from the values of event attributes and tags.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#aggregation_key_processor | EventPipeline#aggregation_key_processor}

---

##### `arithmetic_processor`<sup>Optional</sup> <a name="arithmetic_processor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.arithmeticProcessor"></a>

```python
arithmetic_processor: EventPipelineProcessorsArithmeticProcessor
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor">EventPipelineProcessorsArithmeticProcessor</a>

Arithmetic processor, which stores the result of a formula over event attributes in a target attribute.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#arithmetic_processor | EventPipeline#arithmetic_processor}

---

##### `attribute_remapper`<sup>Optional</sup> <a name="attribute_remapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.attributeRemapper"></a>

```python
attribute_remapper: EventPipelineProcessorsAttributeRemapper
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper">EventPipelineProcessorsAttributeRemapper</a>

Attribute remapper, which remaps one or more source attributes or tags to a target attribute or tag.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#attribute_remapper | EventPipeline#attribute_remapper}

---

##### `category_processor`<sup>Optional</sup> <a name="category_processor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.categoryProcessor"></a>

```python
category_processor: EventPipelineProcessorsCategoryProcessor
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor">EventPipelineProcessorsCategoryProcessor</a>

Category processor, which assigns a value to the target attribute based on the first category whose filter matches the event.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#category_processor | EventPipeline#category_processor}

---

##### `date_remapper`<sup>Optional</sup> <a name="date_remapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.dateRemapper"></a>

```python
date_remapper: EventPipelineProcessorsDateRemapper
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapper">EventPipelineProcessorsDateRemapper</a>

Date remapper, which defines the event timestamp from one of the source attributes.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#date_remapper | EventPipeline#date_remapper}

---

##### `grok_parser`<sup>Optional</sup> <a name="grok_parser" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.grokParser"></a>

```python
grok_parser: EventPipelineProcessorsGrokParser
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser">EventPipelineProcessorsGrokParser</a>

Grok parser, which extracts attributes from a semi-structured text attribute using grok rules.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#grok_parser | EventPipeline#grok_parser}

---

##### `lookup_processor`<sup>Optional</sup> <a name="lookup_processor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.lookupProcessor"></a>

```python
lookup_processor: EventPipelineProcessorsLookupProcessor
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor">EventPipelineProcessorsLookupProcessor</a>

Lookup processor, which maps the value of a source attribute to a target attribute using a static mapping table.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#lookup_processor | EventPipeline#lookup_processor}

---

##### `reference_table_lookup_processor`<sup>Optional</sup> <a name="reference_table_lookup_processor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.referenceTableLookupProcessor"></a>

```python
reference_table_lookup_processor: EventPipelineProcessorsReferenceTableLookupProcessor
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor">EventPipelineProcessorsReferenceTableLookupProcessor</a>

Reference table lookup processor, which maps the value of a source attribute to a target attribute using a Reference Table.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#reference_table_lookup_processor | EventPipeline#reference_table_lookup_processor}

---

##### `service_remapper`<sup>Optional</sup> <a name="service_remapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.serviceRemapper"></a>

```python
service_remapper: EventPipelineProcessorsServiceRemapper
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsServiceRemapper">EventPipelineProcessorsServiceRemapper</a>

Service remapper, which defines the event service from one of the source attributes.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#service_remapper | EventPipeline#service_remapper}

---

##### `status_remapper`<sup>Optional</sup> <a name="status_remapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.statusRemapper"></a>

```python
status_remapper: EventPipelineProcessorsStatusRemapper
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStatusRemapper">EventPipelineProcessorsStatusRemapper</a>

Status remapper, which defines the event status from one of the source attributes.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#status_remapper | EventPipeline#status_remapper}

---

##### `string_builder_processor`<sup>Optional</sup> <a name="string_builder_processor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.stringBuilderProcessor"></a>

```python
string_builder_processor: EventPipelineProcessorsStringBuilderProcessor
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor">EventPipelineProcessorsStringBuilderProcessor</a>

String builder processor, which stores the result of a template over event attributes and raw text in a target attribute.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#string_builder_processor | EventPipeline#string_builder_processor}

---

##### `vrl_processor`<sup>Optional</sup> <a name="vrl_processor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.vrlProcessor"></a>

```python
vrl_processor: EventPipelineProcessorsVrlProcessor
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessor">EventPipelineProcessorsVrlProcessor</a>

VRL processor, which transforms events with a [Vector Remap Language (VRL)](https://vector.dev/docs/reference/vrl/) program. Available only to organizations that have it enabled; for other organizations, the API rejects pipelines that contain it. The script is compiled when the pipeline is saved, and the API rejects scripts that don't compile or that write to or delete reserved event fields.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#vrl_processor | EventPipeline#vrl_processor}

---

### EventPipelineProcessorsAggregationKeyProcessor <a name="EventPipelineProcessorsAggregationKeyProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor.Initializer"></a>

```python
from cdktn_provider_datadog import event_pipeline

eventPipeline.EventPipelineProcessorsAggregationKeyProcessor(
  sources: typing.List[str],
  is_enabled: bool | IResolvable = None,
  name: str = None,
  overwrite_existing: bool | IResolvable = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor.property.sources">sources</a></code> | <code>typing.List[str]</code> | Event attributes and tags whose values are hashed into the aggregation key. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor.property.isEnabled">is_enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether the processor is enabled. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor.property.name">name</a></code> | <code>str</code> | Name of the processor. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor.property.overwriteExisting">overwrite_existing</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether to replace an aggregation key the event already has. |

---

##### `sources`<sup>Required</sup> <a name="sources" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor.property.sources"></a>

```python
sources: typing.List[str]
```

- *Type:* typing.List[str]

Event attributes and tags whose values are hashed into the aggregation key.

Prefix a value with `@` to use an event attribute (for example `@check.name`); any other value is a tag key (for example `host`). Between 1 and 5 sources.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#sources | EventPipeline#sources}

---

##### `is_enabled`<sup>Optional</sup> <a name="is_enabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor.property.isEnabled"></a>

```python
is_enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Whether the processor is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor.property.name"></a>

```python
name: str
```

- *Type:* str

Name of the processor.

Omit it for no name; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

##### `overwrite_existing`<sup>Optional</sup> <a name="overwrite_existing" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor.property.overwriteExisting"></a>

```python
overwrite_existing: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Whether to replace an aggregation key the event already has.

If `false`, events that already have an aggregation key are left unchanged. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#overwrite_existing | EventPipeline#overwrite_existing}

---

### EventPipelineProcessorsArithmeticProcessor <a name="EventPipelineProcessorsArithmeticProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor.Initializer"></a>

```python
from cdktn_provider_datadog import event_pipeline

eventPipeline.EventPipelineProcessorsArithmeticProcessor(
  expression: str,
  target: str,
  is_enabled: bool | IResolvable = None,
  is_replace_missing: bool | IResolvable = None,
  name: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor.property.expression">expression</a></code> | <code>str</code> | Arithmetic operation between one or more event attributes. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor.property.target">target</a></code> | <code>str</code> | Name of the attribute that contains the result of the arithmetic operation. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor.property.isEnabled">is_enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether the processor is enabled. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor.property.isReplaceMissing">is_replace_missing</a></code> | <code>bool \| cdktn.IResolvable</code> | If `true`, replaces all missing attributes in `expression` with `0`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor.property.name">name</a></code> | <code>str</code> | Name of the processor. |

---

##### `expression`<sup>Required</sup> <a name="expression" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor.property.expression"></a>

```python
expression: str
```

- *Type:* str

Arithmetic operation between one or more event attributes.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#expression | EventPipeline#expression}

---

##### `target`<sup>Required</sup> <a name="target" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor.property.target"></a>

```python
target: str
```

- *Type:* str

Name of the attribute that contains the result of the arithmetic operation.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#target | EventPipeline#target}

---

##### `is_enabled`<sup>Optional</sup> <a name="is_enabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor.property.isEnabled"></a>

```python
is_enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Whether the processor is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

##### `is_replace_missing`<sup>Optional</sup> <a name="is_replace_missing" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor.property.isReplaceMissing"></a>

```python
is_replace_missing: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

If `true`, replaces all missing attributes in `expression` with `0`.

If `false`, skips the operation when an attribute is missing. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_replace_missing | EventPipeline#is_replace_missing}

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor.property.name"></a>

```python
name: str
```

- *Type:* str

Name of the processor.

Omit it for no name; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

### EventPipelineProcessorsAttributeRemapper <a name="EventPipelineProcessorsAttributeRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.Initializer"></a>

```python
from cdktn_provider_datadog import event_pipeline

eventPipeline.EventPipelineProcessorsAttributeRemapper(
  sources: typing.List[str],
  target: str,
  is_enabled: bool | IResolvable = None,
  name: str = None,
  override_on_conflict: bool | IResolvable = None,
  preserve_source: bool | IResolvable = None,
  source_type: str = None,
  target_format: str = None,
  target_type: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.sources">sources</a></code> | <code>typing.List[str]</code> | List of source attributes or tags. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.target">target</a></code> | <code>str</code> | Final attribute or tag name to remap the sources to. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.isEnabled">is_enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether the processor is enabled. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.name">name</a></code> | <code>str</code> | Name of the processor. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.overrideOnConflict">override_on_conflict</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether to override the target element if it is already set. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.preserveSource">preserve_source</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether to preserve the remapped source element instead of removing it. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.sourceType">source_type</a></code> | <code>str</code> | Defines whether the sources are event `attribute`s or `tag`s. Defaults to `"attribute"`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.targetFormat">target_format</a></code> | <code>str</code> | If the `target_type` is `attribute`, try to cast the value to this type. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.targetType">target_type</a></code> | <code>str</code> | Defines whether the target is an event `attribute` or `tag`. Defaults to `"attribute"`. |

---

##### `sources`<sup>Required</sup> <a name="sources" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.sources"></a>

```python
sources: typing.List[str]
```

- *Type:* typing.List[str]

List of source attributes or tags.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#sources | EventPipeline#sources}

---

##### `target`<sup>Required</sup> <a name="target" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.target"></a>

```python
target: str
```

- *Type:* str

Final attribute or tag name to remap the sources to.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#target | EventPipeline#target}

---

##### `is_enabled`<sup>Optional</sup> <a name="is_enabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.isEnabled"></a>

```python
is_enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Whether the processor is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.name"></a>

```python
name: str
```

- *Type:* str

Name of the processor.

Omit it for no name; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

##### `override_on_conflict`<sup>Optional</sup> <a name="override_on_conflict" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.overrideOnConflict"></a>

```python
override_on_conflict: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Whether to override the target element if it is already set. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#override_on_conflict | EventPipeline#override_on_conflict}

---

##### `preserve_source`<sup>Optional</sup> <a name="preserve_source" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.preserveSource"></a>

```python
preserve_source: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Whether to preserve the remapped source element instead of removing it. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#preserve_source | EventPipeline#preserve_source}

---

##### `source_type`<sup>Optional</sup> <a name="source_type" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.sourceType"></a>

```python
source_type: str
```

- *Type:* str

Defines whether the sources are event `attribute`s or `tag`s. Defaults to `"attribute"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#source_type | EventPipeline#source_type}

---

##### `target_format`<sup>Optional</sup> <a name="target_format" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.targetFormat"></a>

```python
target_format: str
```

- *Type:* str

If the `target_type` is `attribute`, try to cast the value to this type.

If the cast is not possible, the original type is kept. Must not be set when `target_type` is `tag`. Valid values are `auto`, `string`, `integer`, `double`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#target_format | EventPipeline#target_format}

---

##### `target_type`<sup>Optional</sup> <a name="target_type" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.targetType"></a>

```python
target_type: str
```

- *Type:* str

Defines whether the target is an event `attribute` or `tag`. Defaults to `"attribute"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#target_type | EventPipeline#target_type}

---

### EventPipelineProcessorsCategoryProcessor <a name="EventPipelineProcessorsCategoryProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor.Initializer"></a>

```python
from cdktn_provider_datadog import event_pipeline

eventPipeline.EventPipelineProcessorsCategoryProcessor(
  categories: IResolvable | typing.List[EventPipelineProcessorsCategoryProcessorCategories],
  target: str,
  is_enabled: bool | IResolvable = None,
  name: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor.property.categories">categories</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategories">EventPipelineProcessorsCategoryProcessorCategories</a>]</code> | List of categories, each with a filter and the value to assign to events that match it. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor.property.target">target</a></code> | <code>str</code> | Name of the target attribute whose value is defined by the matching category. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor.property.isEnabled">is_enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether the processor is enabled. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor.property.name">name</a></code> | <code>str</code> | Name of the processor. |

---

##### `categories`<sup>Required</sup> <a name="categories" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor.property.categories"></a>

```python
categories: IResolvable | typing.List[EventPipelineProcessorsCategoryProcessorCategories]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategories">EventPipelineProcessorsCategoryProcessorCategories</a>]

List of categories, each with a filter and the value to assign to events that match it.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#categories | EventPipeline#categories}

---

##### `target`<sup>Required</sup> <a name="target" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor.property.target"></a>

```python
target: str
```

- *Type:* str

Name of the target attribute whose value is defined by the matching category.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#target | EventPipeline#target}

---

##### `is_enabled`<sup>Optional</sup> <a name="is_enabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor.property.isEnabled"></a>

```python
is_enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Whether the processor is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor.property.name"></a>

```python
name: str
```

- *Type:* str

Name of the processor.

Omit it for no name; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

### EventPipelineProcessorsCategoryProcessorCategories <a name="EventPipelineProcessorsCategoryProcessorCategories" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategories"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategories.Initializer"></a>

```python
from cdktn_provider_datadog import event_pipeline

eventPipeline.EventPipelineProcessorsCategoryProcessorCategories(
  filter: EventPipelineProcessorsCategoryProcessorCategoriesFilter = None,
  name: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategories.property.filter">filter</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesFilter">EventPipelineProcessorsCategoryProcessorCategoriesFilter</a></code> | Filter that selects the events that belong to the category. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategories.property.name">name</a></code> | <code>str</code> | Value to assign to the target attribute when the category filter matches. |

---

##### `filter`<sup>Optional</sup> <a name="filter" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategories.property.filter"></a>

```python
filter: EventPipelineProcessorsCategoryProcessorCategoriesFilter
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesFilter">EventPipelineProcessorsCategoryProcessorCategoriesFilter</a>

Filter that selects the events that belong to the category.

Omit it for no filter; the API stores an omitted filter as an empty query.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#filter | EventPipeline#filter}

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategories.property.name"></a>

```python
name: str
```

- *Type:* str

Value to assign to the target attribute when the category filter matches.

Omit it for no value; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

### EventPipelineProcessorsCategoryProcessorCategoriesFilter <a name="EventPipelineProcessorsCategoryProcessorCategoriesFilter" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesFilter"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesFilter.Initializer"></a>

```python
from cdktn_provider_datadog import event_pipeline

eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesFilter(
  query: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesFilter.property.query">query</a></code> | <code>str</code> | The event search query that selects the events that belong to the category. |

---

##### `query`<sup>Required</sup> <a name="query" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesFilter.property.query"></a>

```python
query: str
```

- *Type:* str

The event search query that selects the events that belong to the category.

An empty query isn't accepted; omit `filter` instead.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#query | EventPipeline#query}

---

### EventPipelineProcessorsDateRemapper <a name="EventPipelineProcessorsDateRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapper"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapper.Initializer"></a>

```python
from cdktn_provider_datadog import event_pipeline

eventPipeline.EventPipelineProcessorsDateRemapper(
  sources: typing.List[str],
  is_enabled: bool | IResolvable = None,
  name: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapper.property.sources">sources</a></code> | <code>typing.List[str]</code> | List of source attributes, in order of precedence. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapper.property.isEnabled">is_enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether the processor is enabled. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapper.property.name">name</a></code> | <code>str</code> | Name of the processor. |

---

##### `sources`<sup>Required</sup> <a name="sources" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapper.property.sources"></a>

```python
sources: typing.List[str]
```

- *Type:* typing.List[str]

List of source attributes, in order of precedence.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#sources | EventPipeline#sources}

---

##### `is_enabled`<sup>Optional</sup> <a name="is_enabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapper.property.isEnabled"></a>

```python
is_enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Whether the processor is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapper.property.name"></a>

```python
name: str
```

- *Type:* str

Name of the processor.

Omit it for no name; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

### EventPipelineProcessorsGrokParser <a name="EventPipelineProcessorsGrokParser" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser.Initializer"></a>

```python
from cdktn_provider_datadog import event_pipeline

eventPipeline.EventPipelineProcessorsGrokParser(
  grok: EventPipelineProcessorsGrokParserGrok,
  is_enabled: bool | IResolvable = None,
  name: str = None,
  samples: typing.List[str] = None,
  source: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser.property.grok">grok</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrok">EventPipelineProcessorsGrokParserGrok</a></code> | The grok rules of the parser. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser.property.isEnabled">is_enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether the processor is enabled. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser.property.name">name</a></code> | <code>str</code> | Name of the processor. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser.property.samples">samples</a></code> | <code>typing.List[str]</code> | List of sample events used to test the grok parser. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser.property.source">source</a></code> | <code>str</code> | Name of the event attribute to parse. Defaults to `"message"`. |

---

##### `grok`<sup>Required</sup> <a name="grok" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser.property.grok"></a>

```python
grok: EventPipelineProcessorsGrokParserGrok
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrok">EventPipelineProcessorsGrokParserGrok</a>

The grok rules of the parser.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#grok | EventPipeline#grok}

---

##### `is_enabled`<sup>Optional</sup> <a name="is_enabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser.property.isEnabled"></a>

```python
is_enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Whether the processor is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser.property.name"></a>

```python
name: str
```

- *Type:* str

Name of the processor.

Omit it for no name; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

##### `samples`<sup>Optional</sup> <a name="samples" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser.property.samples"></a>

```python
samples: typing.List[str]
```

- *Type:* typing.List[str]

List of sample events used to test the grok parser.

At most 5 samples. Omit it for no samples; an empty list isn't accepted.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#samples | EventPipeline#samples}

---

##### `source`<sup>Optional</sup> <a name="source" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser.property.source"></a>

```python
source: str
```

- *Type:* str

Name of the event attribute to parse. Defaults to `"message"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#source | EventPipeline#source}

---

### EventPipelineProcessorsGrokParserGrok <a name="EventPipelineProcessorsGrokParserGrok" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrok"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrok.Initializer"></a>

```python
from cdktn_provider_datadog import event_pipeline

eventPipeline.EventPipelineProcessorsGrokParserGrok(
  match_rules: str,
  support_rules: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrok.property.matchRules">match_rules</a></code> | <code>str</code> | Match rules for the grok parser, separated by a new line. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrok.property.supportRules">support_rules</a></code> | <code>str</code> | Support rules for the grok parser, separated by a new line. Defaults to `""`. |

---

##### `match_rules`<sup>Required</sup> <a name="match_rules" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrok.property.matchRules"></a>

```python
match_rules: str
```

- *Type:* str

Match rules for the grok parser, separated by a new line.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#match_rules | EventPipeline#match_rules}

---

##### `support_rules`<sup>Optional</sup> <a name="support_rules" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrok.property.supportRules"></a>

```python
support_rules: str
```

- *Type:* str

Support rules for the grok parser, separated by a new line. Defaults to `""`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#support_rules | EventPipeline#support_rules}

---

### EventPipelineProcessorsLookupProcessor <a name="EventPipelineProcessorsLookupProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor.Initializer"></a>

```python
from cdktn_provider_datadog import event_pipeline

eventPipeline.EventPipelineProcessorsLookupProcessor(
  lookup_table: typing.List[str],
  source: str,
  target: str,
  default_lookup: str = None,
  is_enabled: bool | IResolvable = None,
  name: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor.property.lookupTable">lookup_table</a></code> | <code>typing.List[str]</code> | Mapping table of source values and their associated target values, formatted as `["source_key1,target_value1", "source_key2,target_value2"]`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor.property.source">source</a></code> | <code>str</code> | Source attribute used to perform the lookup. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor.property.target">target</a></code> | <code>str</code> | Name of the attribute that contains the corresponding value in the mapping table, or `default_lookup` if the value is not found. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor.property.defaultLookup">default_lookup</a></code> | <code>str</code> | Value to set the target attribute to if the source value is not found in the mapping table. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor.property.isEnabled">is_enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether the processor is enabled. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor.property.name">name</a></code> | <code>str</code> | Name of the processor. |

---

##### `lookup_table`<sup>Required</sup> <a name="lookup_table" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor.property.lookupTable"></a>

```python
lookup_table: typing.List[str]
```

- *Type:* typing.List[str]

Mapping table of source values and their associated target values, formatted as `["source_key1,target_value1", "source_key2,target_value2"]`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#lookup_table | EventPipeline#lookup_table}

---

##### `source`<sup>Required</sup> <a name="source" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor.property.source"></a>

```python
source: str
```

- *Type:* str

Source attribute used to perform the lookup.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#source | EventPipeline#source}

---

##### `target`<sup>Required</sup> <a name="target" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor.property.target"></a>

```python
target: str
```

- *Type:* str

Name of the attribute that contains the corresponding value in the mapping table, or `default_lookup` if the value is not found.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#target | EventPipeline#target}

---

##### `default_lookup`<sup>Optional</sup> <a name="default_lookup" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor.property.defaultLookup"></a>

```python
default_lookup: str
```

- *Type:* str

Value to set the target attribute to if the source value is not found in the mapping table.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#default_lookup | EventPipeline#default_lookup}

---

##### `is_enabled`<sup>Optional</sup> <a name="is_enabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor.property.isEnabled"></a>

```python
is_enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Whether the processor is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor.property.name"></a>

```python
name: str
```

- *Type:* str

Name of the processor.

Omit it for no name; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

### EventPipelineProcessorsReferenceTableLookupProcessor <a name="EventPipelineProcessorsReferenceTableLookupProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor.Initializer"></a>

```python
from cdktn_provider_datadog import event_pipeline

eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor(
  lookup_enrichment_table: str,
  source: str,
  target: str,
  is_enabled: bool | IResolvable = None,
  name: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor.property.lookupEnrichmentTable">lookup_enrichment_table</a></code> | <code>str</code> | Name of the Reference Table that maps source values to target values. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor.property.source">source</a></code> | <code>str</code> | Source attribute used to perform the lookup. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor.property.target">target</a></code> | <code>str</code> | Name of the attribute that contains the corresponding value from the Reference Table. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor.property.isEnabled">is_enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether the processor is enabled. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor.property.name">name</a></code> | <code>str</code> | Name of the processor. |

---

##### `lookup_enrichment_table`<sup>Required</sup> <a name="lookup_enrichment_table" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor.property.lookupEnrichmentTable"></a>

```python
lookup_enrichment_table: str
```

- *Type:* str

Name of the Reference Table that maps source values to target values.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#lookup_enrichment_table | EventPipeline#lookup_enrichment_table}

---

##### `source`<sup>Required</sup> <a name="source" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor.property.source"></a>

```python
source: str
```

- *Type:* str

Source attribute used to perform the lookup.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#source | EventPipeline#source}

---

##### `target`<sup>Required</sup> <a name="target" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor.property.target"></a>

```python
target: str
```

- *Type:* str

Name of the attribute that contains the corresponding value from the Reference Table.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#target | EventPipeline#target}

---

##### `is_enabled`<sup>Optional</sup> <a name="is_enabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor.property.isEnabled"></a>

```python
is_enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Whether the processor is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor.property.name"></a>

```python
name: str
```

- *Type:* str

Name of the processor.

Omit it for no name; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

### EventPipelineProcessorsServiceRemapper <a name="EventPipelineProcessorsServiceRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsServiceRemapper"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsServiceRemapper.Initializer"></a>

```python
from cdktn_provider_datadog import event_pipeline

eventPipeline.EventPipelineProcessorsServiceRemapper(
  sources: typing.List[str],
  is_enabled: bool | IResolvable = None,
  name: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsServiceRemapper.property.sources">sources</a></code> | <code>typing.List[str]</code> | List of source attributes, in order of precedence. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsServiceRemapper.property.isEnabled">is_enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether the processor is enabled. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsServiceRemapper.property.name">name</a></code> | <code>str</code> | Name of the processor. |

---

##### `sources`<sup>Required</sup> <a name="sources" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsServiceRemapper.property.sources"></a>

```python
sources: typing.List[str]
```

- *Type:* typing.List[str]

List of source attributes, in order of precedence.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#sources | EventPipeline#sources}

---

##### `is_enabled`<sup>Optional</sup> <a name="is_enabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsServiceRemapper.property.isEnabled"></a>

```python
is_enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Whether the processor is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsServiceRemapper.property.name"></a>

```python
name: str
```

- *Type:* str

Name of the processor.

Omit it for no name; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

### EventPipelineProcessorsStatusRemapper <a name="EventPipelineProcessorsStatusRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStatusRemapper"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStatusRemapper.Initializer"></a>

```python
from cdktn_provider_datadog import event_pipeline

eventPipeline.EventPipelineProcessorsStatusRemapper(
  sources: typing.List[str],
  is_enabled: bool | IResolvable = None,
  name: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStatusRemapper.property.sources">sources</a></code> | <code>typing.List[str]</code> | List of source attributes, in order of precedence. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStatusRemapper.property.isEnabled">is_enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether the processor is enabled. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStatusRemapper.property.name">name</a></code> | <code>str</code> | Name of the processor. |

---

##### `sources`<sup>Required</sup> <a name="sources" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStatusRemapper.property.sources"></a>

```python
sources: typing.List[str]
```

- *Type:* typing.List[str]

List of source attributes, in order of precedence.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#sources | EventPipeline#sources}

---

##### `is_enabled`<sup>Optional</sup> <a name="is_enabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStatusRemapper.property.isEnabled"></a>

```python
is_enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Whether the processor is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStatusRemapper.property.name"></a>

```python
name: str
```

- *Type:* str

Name of the processor.

Omit it for no name; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

### EventPipelineProcessorsStringBuilderProcessor <a name="EventPipelineProcessorsStringBuilderProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor.Initializer"></a>

```python
from cdktn_provider_datadog import event_pipeline

eventPipeline.EventPipelineProcessorsStringBuilderProcessor(
  target: str,
  template: str,
  is_enabled: bool | IResolvable = None,
  is_replace_missing: bool | IResolvable = None,
  name: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor.property.target">target</a></code> | <code>str</code> | Name of the attribute that contains the result of the template. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor.property.template">template</a></code> | <code>str</code> | A formula with one or more attributes and raw text. At most 256 characters. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor.property.isEnabled">is_enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether the processor is enabled. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor.property.isReplaceMissing">is_replace_missing</a></code> | <code>bool \| cdktn.IResolvable</code> | If `true`, replaces all missing attributes in `template` with an empty string. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor.property.name">name</a></code> | <code>str</code> | Name of the processor. |

---

##### `target`<sup>Required</sup> <a name="target" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor.property.target"></a>

```python
target: str
```

- *Type:* str

Name of the attribute that contains the result of the template.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#target | EventPipeline#target}

---

##### `template`<sup>Required</sup> <a name="template" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor.property.template"></a>

```python
template: str
```

- *Type:* str

A formula with one or more attributes and raw text. At most 256 characters.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#template | EventPipeline#template}

---

##### `is_enabled`<sup>Optional</sup> <a name="is_enabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor.property.isEnabled"></a>

```python
is_enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Whether the processor is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

##### `is_replace_missing`<sup>Optional</sup> <a name="is_replace_missing" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor.property.isReplaceMissing"></a>

```python
is_replace_missing: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

If `true`, replaces all missing attributes in `template` with an empty string.

If `false`, skips the operation when an attribute is missing. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_replace_missing | EventPipeline#is_replace_missing}

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor.property.name"></a>

```python
name: str
```

- *Type:* str

Name of the processor.

Omit it for no name; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

### EventPipelineProcessorsVrlProcessor <a name="EventPipelineProcessorsVrlProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessor"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessor.Initializer"></a>

```python
from cdktn_provider_datadog import event_pipeline

eventPipeline.EventPipelineProcessorsVrlProcessor(
  script: str,
  is_enabled: bool | IResolvable = None,
  name: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessor.property.script">script</a></code> | <code>str</code> | The VRL program to run against each matching event. At most 9997 bytes. Must contain a non-blank character. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessor.property.isEnabled">is_enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether the processor is enabled. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessor.property.name">name</a></code> | <code>str</code> | Name of the processor. |

---

##### `script`<sup>Required</sup> <a name="script" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessor.property.script"></a>

```python
script: str
```

- *Type:* str

The VRL program to run against each matching event. At most 9997 bytes. Must contain a non-blank character.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#script | EventPipeline#script}

---

##### `is_enabled`<sup>Optional</sup> <a name="is_enabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessor.property.isEnabled"></a>

```python
is_enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Whether the processor is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessor.property.name"></a>

```python
name: str
```

- *Type:* str

Name of the processor.

Omit it for no name; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

## Classes <a name="Classes" id="Classes"></a>

### EventPipelineFilterOutputReference <a name="EventPipelineFilterOutputReference" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import event_pipeline

eventPipeline.EventPipelineFilterOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.property.queryInput">query_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.property.query">query</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilter">EventPipelineFilter</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `query_input`<sup>Optional</sup> <a name="query_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.property.queryInput"></a>

```python
query_input: str
```

- *Type:* str

---

##### `query`<sup>Required</sup> <a name="query" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.property.query"></a>

```python
query: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | EventPipelineFilter
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilter">EventPipelineFilter</a>

---


### EventPipelineProcessorsAggregationKeyProcessorOutputReference <a name="EventPipelineProcessorsAggregationKeyProcessorOutputReference" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import event_pipeline

eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.resetIsEnabled">reset_is_enabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.resetName">reset_name</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.resetOverwriteExisting">reset_overwrite_existing</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_is_enabled` <a name="reset_is_enabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.resetIsEnabled"></a>

```python
def reset_is_enabled() -> None
```

##### `reset_name` <a name="reset_name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.resetName"></a>

```python
def reset_name() -> None
```

##### `reset_overwrite_existing` <a name="reset_overwrite_existing" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.resetOverwriteExisting"></a>

```python
def reset_overwrite_existing() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.isEnabledInput">is_enabled_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.overwriteExistingInput">overwrite_existing_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.sourcesInput">sources_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.isEnabled">is_enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.name">name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.overwriteExisting">overwrite_existing</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.sources">sources</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor">EventPipelineProcessorsAggregationKeyProcessor</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `is_enabled_input`<sup>Optional</sup> <a name="is_enabled_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.isEnabledInput"></a>

```python
is_enabled_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `overwrite_existing_input`<sup>Optional</sup> <a name="overwrite_existing_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.overwriteExistingInput"></a>

```python
overwrite_existing_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `sources_input`<sup>Optional</sup> <a name="sources_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.sourcesInput"></a>

```python
sources_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `is_enabled`<sup>Required</sup> <a name="is_enabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.isEnabled"></a>

```python
is_enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.name"></a>

```python
name: str
```

- *Type:* str

---

##### `overwrite_existing`<sup>Required</sup> <a name="overwrite_existing" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.overwriteExisting"></a>

```python
overwrite_existing: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `sources`<sup>Required</sup> <a name="sources" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.sources"></a>

```python
sources: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | EventPipelineProcessorsAggregationKeyProcessor
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor">EventPipelineProcessorsAggregationKeyProcessor</a>

---


### EventPipelineProcessorsArithmeticProcessorOutputReference <a name="EventPipelineProcessorsArithmeticProcessorOutputReference" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import event_pipeline

eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.resetIsEnabled">reset_is_enabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.resetIsReplaceMissing">reset_is_replace_missing</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.resetName">reset_name</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_is_enabled` <a name="reset_is_enabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.resetIsEnabled"></a>

```python
def reset_is_enabled() -> None
```

##### `reset_is_replace_missing` <a name="reset_is_replace_missing" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.resetIsReplaceMissing"></a>

```python
def reset_is_replace_missing() -> None
```

##### `reset_name` <a name="reset_name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.resetName"></a>

```python
def reset_name() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.expressionInput">expression_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.isEnabledInput">is_enabled_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.isReplaceMissingInput">is_replace_missing_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.targetInput">target_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.expression">expression</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.isEnabled">is_enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.isReplaceMissing">is_replace_missing</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.name">name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.target">target</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor">EventPipelineProcessorsArithmeticProcessor</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `expression_input`<sup>Optional</sup> <a name="expression_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.expressionInput"></a>

```python
expression_input: str
```

- *Type:* str

---

##### `is_enabled_input`<sup>Optional</sup> <a name="is_enabled_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.isEnabledInput"></a>

```python
is_enabled_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `is_replace_missing_input`<sup>Optional</sup> <a name="is_replace_missing_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.isReplaceMissingInput"></a>

```python
is_replace_missing_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `target_input`<sup>Optional</sup> <a name="target_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.targetInput"></a>

```python
target_input: str
```

- *Type:* str

---

##### `expression`<sup>Required</sup> <a name="expression" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.expression"></a>

```python
expression: str
```

- *Type:* str

---

##### `is_enabled`<sup>Required</sup> <a name="is_enabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.isEnabled"></a>

```python
is_enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `is_replace_missing`<sup>Required</sup> <a name="is_replace_missing" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.isReplaceMissing"></a>

```python
is_replace_missing: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.name"></a>

```python
name: str
```

- *Type:* str

---

##### `target`<sup>Required</sup> <a name="target" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.target"></a>

```python
target: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | EventPipelineProcessorsArithmeticProcessor
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor">EventPipelineProcessorsArithmeticProcessor</a>

---


### EventPipelineProcessorsAttributeRemapperOutputReference <a name="EventPipelineProcessorsAttributeRemapperOutputReference" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import event_pipeline

eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resetIsEnabled">reset_is_enabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resetName">reset_name</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resetOverrideOnConflict">reset_override_on_conflict</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resetPreserveSource">reset_preserve_source</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resetSourceType">reset_source_type</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resetTargetFormat">reset_target_format</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resetTargetType">reset_target_type</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_is_enabled` <a name="reset_is_enabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resetIsEnabled"></a>

```python
def reset_is_enabled() -> None
```

##### `reset_name` <a name="reset_name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resetName"></a>

```python
def reset_name() -> None
```

##### `reset_override_on_conflict` <a name="reset_override_on_conflict" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resetOverrideOnConflict"></a>

```python
def reset_override_on_conflict() -> None
```

##### `reset_preserve_source` <a name="reset_preserve_source" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resetPreserveSource"></a>

```python
def reset_preserve_source() -> None
```

##### `reset_source_type` <a name="reset_source_type" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resetSourceType"></a>

```python
def reset_source_type() -> None
```

##### `reset_target_format` <a name="reset_target_format" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resetTargetFormat"></a>

```python
def reset_target_format() -> None
```

##### `reset_target_type` <a name="reset_target_type" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resetTargetType"></a>

```python
def reset_target_type() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.isEnabledInput">is_enabled_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.overrideOnConflictInput">override_on_conflict_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.preserveSourceInput">preserve_source_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.sourcesInput">sources_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.sourceTypeInput">source_type_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.targetFormatInput">target_format_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.targetInput">target_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.targetTypeInput">target_type_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.isEnabled">is_enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.name">name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.overrideOnConflict">override_on_conflict</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.preserveSource">preserve_source</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.sources">sources</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.sourceType">source_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.target">target</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.targetFormat">target_format</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.targetType">target_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper">EventPipelineProcessorsAttributeRemapper</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `is_enabled_input`<sup>Optional</sup> <a name="is_enabled_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.isEnabledInput"></a>

```python
is_enabled_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `override_on_conflict_input`<sup>Optional</sup> <a name="override_on_conflict_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.overrideOnConflictInput"></a>

```python
override_on_conflict_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `preserve_source_input`<sup>Optional</sup> <a name="preserve_source_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.preserveSourceInput"></a>

```python
preserve_source_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `sources_input`<sup>Optional</sup> <a name="sources_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.sourcesInput"></a>

```python
sources_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `source_type_input`<sup>Optional</sup> <a name="source_type_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.sourceTypeInput"></a>

```python
source_type_input: str
```

- *Type:* str

---

##### `target_format_input`<sup>Optional</sup> <a name="target_format_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.targetFormatInput"></a>

```python
target_format_input: str
```

- *Type:* str

---

##### `target_input`<sup>Optional</sup> <a name="target_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.targetInput"></a>

```python
target_input: str
```

- *Type:* str

---

##### `target_type_input`<sup>Optional</sup> <a name="target_type_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.targetTypeInput"></a>

```python
target_type_input: str
```

- *Type:* str

---

##### `is_enabled`<sup>Required</sup> <a name="is_enabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.isEnabled"></a>

```python
is_enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.name"></a>

```python
name: str
```

- *Type:* str

---

##### `override_on_conflict`<sup>Required</sup> <a name="override_on_conflict" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.overrideOnConflict"></a>

```python
override_on_conflict: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `preserve_source`<sup>Required</sup> <a name="preserve_source" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.preserveSource"></a>

```python
preserve_source: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `sources`<sup>Required</sup> <a name="sources" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.sources"></a>

```python
sources: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `source_type`<sup>Required</sup> <a name="source_type" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.sourceType"></a>

```python
source_type: str
```

- *Type:* str

---

##### `target`<sup>Required</sup> <a name="target" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.target"></a>

```python
target: str
```

- *Type:* str

---

##### `target_format`<sup>Required</sup> <a name="target_format" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.targetFormat"></a>

```python
target_format: str
```

- *Type:* str

---

##### `target_type`<sup>Required</sup> <a name="target_type" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.targetType"></a>

```python
target_type: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | EventPipelineProcessorsAttributeRemapper
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper">EventPipelineProcessorsAttributeRemapper</a>

---


### EventPipelineProcessorsCategoryProcessorCategoriesList <a name="EventPipelineProcessorsCategoryProcessorCategoriesList" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.Initializer"></a>

```python
from cdktn_provider_datadog import event_pipeline

eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> EventPipelineProcessorsCategoryProcessorCategoriesOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategories">EventPipelineProcessorsCategoryProcessorCategories</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[EventPipelineProcessorsCategoryProcessorCategories]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategories">EventPipelineProcessorsCategoryProcessorCategories</a>]

---


### EventPipelineProcessorsCategoryProcessorCategoriesOutputReference <a name="EventPipelineProcessorsCategoryProcessorCategoriesOutputReference" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import event_pipeline

eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.putFilter">put_filter</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.resetFilter">reset_filter</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.resetName">reset_name</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_filter` <a name="put_filter" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.putFilter"></a>

```python
def put_filter(
  query: str
) -> None
```

###### `query`<sup>Required</sup> <a name="query" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.putFilter.parameter.query"></a>

- *Type:* str

The event search query that selects the events that belong to the category.

An empty query isn't accepted; omit `filter` instead.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#query | EventPipeline#query}

---

##### `reset_filter` <a name="reset_filter" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.resetFilter"></a>

```python
def reset_filter() -> None
```

##### `reset_name` <a name="reset_name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.resetName"></a>

```python
def reset_name() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.property.filter">filter</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference">EventPipelineFilterOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.property.filterInput">filter_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesFilter">EventPipelineProcessorsCategoryProcessorCategoriesFilter</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.property.name">name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategories">EventPipelineProcessorsCategoryProcessorCategories</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `filter`<sup>Required</sup> <a name="filter" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.property.filter"></a>

```python
filter: EventPipelineFilterOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference">EventPipelineFilterOutputReference</a>

---

##### `filter_input`<sup>Optional</sup> <a name="filter_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.property.filterInput"></a>

```python
filter_input: IResolvable | EventPipelineProcessorsCategoryProcessorCategoriesFilter
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesFilter">EventPipelineProcessorsCategoryProcessorCategoriesFilter</a>

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.property.name"></a>

```python
name: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | EventPipelineProcessorsCategoryProcessorCategories
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategories">EventPipelineProcessorsCategoryProcessorCategories</a>

---


### EventPipelineProcessorsCategoryProcessorOutputReference <a name="EventPipelineProcessorsCategoryProcessorOutputReference" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import event_pipeline

eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.putCategories">put_categories</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.resetIsEnabled">reset_is_enabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.resetName">reset_name</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_categories` <a name="put_categories" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.putCategories"></a>

```python
def put_categories(
  value: IResolvable | typing.List[EventPipelineProcessorsCategoryProcessorCategories]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.putCategories.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategories">EventPipelineProcessorsCategoryProcessorCategories</a>]

---

##### `reset_is_enabled` <a name="reset_is_enabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.resetIsEnabled"></a>

```python
def reset_is_enabled() -> None
```

##### `reset_name` <a name="reset_name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.resetName"></a>

```python
def reset_name() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.categories">categories</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList">EventPipelineProcessorsCategoryProcessorCategoriesList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.categoriesInput">categories_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategories">EventPipelineProcessorsCategoryProcessorCategories</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.isEnabledInput">is_enabled_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.targetInput">target_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.isEnabled">is_enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.name">name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.target">target</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor">EventPipelineProcessorsCategoryProcessor</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `categories`<sup>Required</sup> <a name="categories" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.categories"></a>

```python
categories: EventPipelineProcessorsCategoryProcessorCategoriesList
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList">EventPipelineProcessorsCategoryProcessorCategoriesList</a>

---

##### `categories_input`<sup>Optional</sup> <a name="categories_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.categoriesInput"></a>

```python
categories_input: IResolvable | typing.List[EventPipelineProcessorsCategoryProcessorCategories]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategories">EventPipelineProcessorsCategoryProcessorCategories</a>]

---

##### `is_enabled_input`<sup>Optional</sup> <a name="is_enabled_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.isEnabledInput"></a>

```python
is_enabled_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `target_input`<sup>Optional</sup> <a name="target_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.targetInput"></a>

```python
target_input: str
```

- *Type:* str

---

##### `is_enabled`<sup>Required</sup> <a name="is_enabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.isEnabled"></a>

```python
is_enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.name"></a>

```python
name: str
```

- *Type:* str

---

##### `target`<sup>Required</sup> <a name="target" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.target"></a>

```python
target: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | EventPipelineProcessorsCategoryProcessor
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor">EventPipelineProcessorsCategoryProcessor</a>

---


### EventPipelineProcessorsDateRemapperOutputReference <a name="EventPipelineProcessorsDateRemapperOutputReference" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import event_pipeline

eventPipeline.EventPipelineProcessorsDateRemapperOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.resetIsEnabled">reset_is_enabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.resetName">reset_name</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_is_enabled` <a name="reset_is_enabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.resetIsEnabled"></a>

```python
def reset_is_enabled() -> None
```

##### `reset_name` <a name="reset_name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.resetName"></a>

```python
def reset_name() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.isEnabledInput">is_enabled_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.sourcesInput">sources_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.isEnabled">is_enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.name">name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.sources">sources</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapper">EventPipelineProcessorsDateRemapper</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `is_enabled_input`<sup>Optional</sup> <a name="is_enabled_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.isEnabledInput"></a>

```python
is_enabled_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `sources_input`<sup>Optional</sup> <a name="sources_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.sourcesInput"></a>

```python
sources_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `is_enabled`<sup>Required</sup> <a name="is_enabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.isEnabled"></a>

```python
is_enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.name"></a>

```python
name: str
```

- *Type:* str

---

##### `sources`<sup>Required</sup> <a name="sources" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.sources"></a>

```python
sources: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | EventPipelineProcessorsDateRemapper
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapper">EventPipelineProcessorsDateRemapper</a>

---


### EventPipelineProcessorsGrokParserGrokOutputReference <a name="EventPipelineProcessorsGrokParserGrokOutputReference" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import event_pipeline

eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.resetSupportRules">reset_support_rules</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_support_rules` <a name="reset_support_rules" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.resetSupportRules"></a>

```python
def reset_support_rules() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.property.matchRulesInput">match_rules_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.property.supportRulesInput">support_rules_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.property.matchRules">match_rules</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.property.supportRules">support_rules</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrok">EventPipelineProcessorsGrokParserGrok</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `match_rules_input`<sup>Optional</sup> <a name="match_rules_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.property.matchRulesInput"></a>

```python
match_rules_input: str
```

- *Type:* str

---

##### `support_rules_input`<sup>Optional</sup> <a name="support_rules_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.property.supportRulesInput"></a>

```python
support_rules_input: str
```

- *Type:* str

---

##### `match_rules`<sup>Required</sup> <a name="match_rules" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.property.matchRules"></a>

```python
match_rules: str
```

- *Type:* str

---

##### `support_rules`<sup>Required</sup> <a name="support_rules" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.property.supportRules"></a>

```python
support_rules: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | EventPipelineProcessorsGrokParserGrok
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrok">EventPipelineProcessorsGrokParserGrok</a>

---


### EventPipelineProcessorsGrokParserOutputReference <a name="EventPipelineProcessorsGrokParserOutputReference" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import event_pipeline

eventPipeline.EventPipelineProcessorsGrokParserOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.putGrok">put_grok</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.resetIsEnabled">reset_is_enabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.resetName">reset_name</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.resetSamples">reset_samples</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.resetSource">reset_source</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_grok` <a name="put_grok" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.putGrok"></a>

```python
def put_grok(
  match_rules: str,
  support_rules: str = None
) -> None
```

###### `match_rules`<sup>Required</sup> <a name="match_rules" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.putGrok.parameter.matchRules"></a>

- *Type:* str

Match rules for the grok parser, separated by a new line.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#match_rules | EventPipeline#match_rules}

---

###### `support_rules`<sup>Optional</sup> <a name="support_rules" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.putGrok.parameter.supportRules"></a>

- *Type:* str

Support rules for the grok parser, separated by a new line. Defaults to `""`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#support_rules | EventPipeline#support_rules}

---

##### `reset_is_enabled` <a name="reset_is_enabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.resetIsEnabled"></a>

```python
def reset_is_enabled() -> None
```

##### `reset_name` <a name="reset_name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.resetName"></a>

```python
def reset_name() -> None
```

##### `reset_samples` <a name="reset_samples" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.resetSamples"></a>

```python
def reset_samples() -> None
```

##### `reset_source` <a name="reset_source" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.resetSource"></a>

```python
def reset_source() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.grok">grok</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference">EventPipelineProcessorsGrokParserGrokOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.grokInput">grok_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrok">EventPipelineProcessorsGrokParserGrok</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.isEnabledInput">is_enabled_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.samplesInput">samples_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.sourceInput">source_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.isEnabled">is_enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.name">name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.samples">samples</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.source">source</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser">EventPipelineProcessorsGrokParser</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `grok`<sup>Required</sup> <a name="grok" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.grok"></a>

```python
grok: EventPipelineProcessorsGrokParserGrokOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference">EventPipelineProcessorsGrokParserGrokOutputReference</a>

---

##### `grok_input`<sup>Optional</sup> <a name="grok_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.grokInput"></a>

```python
grok_input: IResolvable | EventPipelineProcessorsGrokParserGrok
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrok">EventPipelineProcessorsGrokParserGrok</a>

---

##### `is_enabled_input`<sup>Optional</sup> <a name="is_enabled_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.isEnabledInput"></a>

```python
is_enabled_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `samples_input`<sup>Optional</sup> <a name="samples_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.samplesInput"></a>

```python
samples_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `source_input`<sup>Optional</sup> <a name="source_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.sourceInput"></a>

```python
source_input: str
```

- *Type:* str

---

##### `is_enabled`<sup>Required</sup> <a name="is_enabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.isEnabled"></a>

```python
is_enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.name"></a>

```python
name: str
```

- *Type:* str

---

##### `samples`<sup>Required</sup> <a name="samples" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.samples"></a>

```python
samples: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `source`<sup>Required</sup> <a name="source" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.source"></a>

```python
source: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | EventPipelineProcessorsGrokParser
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser">EventPipelineProcessorsGrokParser</a>

---


### EventPipelineProcessorsList <a name="EventPipelineProcessorsList" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.Initializer"></a>

```python
from cdktn_provider_datadog import event_pipeline

eventPipeline.EventPipelineProcessorsList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> EventPipelineProcessorsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors">EventPipelineProcessors</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[EventPipelineProcessors]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors">EventPipelineProcessors</a>]

---


### EventPipelineProcessorsLookupProcessorOutputReference <a name="EventPipelineProcessorsLookupProcessorOutputReference" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import event_pipeline

eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.resetDefaultLookup">reset_default_lookup</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.resetIsEnabled">reset_is_enabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.resetName">reset_name</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_default_lookup` <a name="reset_default_lookup" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.resetDefaultLookup"></a>

```python
def reset_default_lookup() -> None
```

##### `reset_is_enabled` <a name="reset_is_enabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.resetIsEnabled"></a>

```python
def reset_is_enabled() -> None
```

##### `reset_name` <a name="reset_name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.resetName"></a>

```python
def reset_name() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.defaultLookupInput">default_lookup_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.isEnabledInput">is_enabled_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.lookupTableInput">lookup_table_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.sourceInput">source_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.targetInput">target_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.defaultLookup">default_lookup</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.isEnabled">is_enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.lookupTable">lookup_table</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.name">name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.source">source</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.target">target</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor">EventPipelineProcessorsLookupProcessor</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `default_lookup_input`<sup>Optional</sup> <a name="default_lookup_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.defaultLookupInput"></a>

```python
default_lookup_input: str
```

- *Type:* str

---

##### `is_enabled_input`<sup>Optional</sup> <a name="is_enabled_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.isEnabledInput"></a>

```python
is_enabled_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `lookup_table_input`<sup>Optional</sup> <a name="lookup_table_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.lookupTableInput"></a>

```python
lookup_table_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `source_input`<sup>Optional</sup> <a name="source_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.sourceInput"></a>

```python
source_input: str
```

- *Type:* str

---

##### `target_input`<sup>Optional</sup> <a name="target_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.targetInput"></a>

```python
target_input: str
```

- *Type:* str

---

##### `default_lookup`<sup>Required</sup> <a name="default_lookup" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.defaultLookup"></a>

```python
default_lookup: str
```

- *Type:* str

---

##### `is_enabled`<sup>Required</sup> <a name="is_enabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.isEnabled"></a>

```python
is_enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `lookup_table`<sup>Required</sup> <a name="lookup_table" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.lookupTable"></a>

```python
lookup_table: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.name"></a>

```python
name: str
```

- *Type:* str

---

##### `source`<sup>Required</sup> <a name="source" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.source"></a>

```python
source: str
```

- *Type:* str

---

##### `target`<sup>Required</sup> <a name="target" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.target"></a>

```python
target: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | EventPipelineProcessorsLookupProcessor
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor">EventPipelineProcessorsLookupProcessor</a>

---


### EventPipelineProcessorsOutputReference <a name="EventPipelineProcessorsOutputReference" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import event_pipeline

eventPipeline.EventPipelineProcessorsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putAggregationKeyProcessor">put_aggregation_key_processor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putArithmeticProcessor">put_arithmetic_processor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putAttributeRemapper">put_attribute_remapper</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putCategoryProcessor">put_category_processor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putDateRemapper">put_date_remapper</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putGrokParser">put_grok_parser</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putLookupProcessor">put_lookup_processor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putReferenceTableLookupProcessor">put_reference_table_lookup_processor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putServiceRemapper">put_service_remapper</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putStatusRemapper">put_status_remapper</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putStringBuilderProcessor">put_string_builder_processor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putVrlProcessor">put_vrl_processor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetAggregationKeyProcessor">reset_aggregation_key_processor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetArithmeticProcessor">reset_arithmetic_processor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetAttributeRemapper">reset_attribute_remapper</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetCategoryProcessor">reset_category_processor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetDateRemapper">reset_date_remapper</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetGrokParser">reset_grok_parser</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetLookupProcessor">reset_lookup_processor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetReferenceTableLookupProcessor">reset_reference_table_lookup_processor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetServiceRemapper">reset_service_remapper</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetStatusRemapper">reset_status_remapper</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetStringBuilderProcessor">reset_string_builder_processor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetVrlProcessor">reset_vrl_processor</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_aggregation_key_processor` <a name="put_aggregation_key_processor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putAggregationKeyProcessor"></a>

```python
def put_aggregation_key_processor(
  sources: typing.List[str],
  is_enabled: bool | IResolvable = None,
  name: str = None,
  overwrite_existing: bool | IResolvable = None
) -> None
```

###### `sources`<sup>Required</sup> <a name="sources" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putAggregationKeyProcessor.parameter.sources"></a>

- *Type:* typing.List[str]

Event attributes and tags whose values are hashed into the aggregation key.

Prefix a value with `@` to use an event attribute (for example `@check.name`); any other value is a tag key (for example `host`). Between 1 and 5 sources.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#sources | EventPipeline#sources}

---

###### `is_enabled`<sup>Optional</sup> <a name="is_enabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putAggregationKeyProcessor.parameter.isEnabled"></a>

- *Type:* bool | cdktn.IResolvable

Whether the processor is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

###### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putAggregationKeyProcessor.parameter.name"></a>

- *Type:* str

Name of the processor.

Omit it for no name; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

###### `overwrite_existing`<sup>Optional</sup> <a name="overwrite_existing" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putAggregationKeyProcessor.parameter.overwriteExisting"></a>

- *Type:* bool | cdktn.IResolvable

Whether to replace an aggregation key the event already has.

If `false`, events that already have an aggregation key are left unchanged. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#overwrite_existing | EventPipeline#overwrite_existing}

---

##### `put_arithmetic_processor` <a name="put_arithmetic_processor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putArithmeticProcessor"></a>

```python
def put_arithmetic_processor(
  expression: str,
  target: str,
  is_enabled: bool | IResolvable = None,
  is_replace_missing: bool | IResolvable = None,
  name: str = None
) -> None
```

###### `expression`<sup>Required</sup> <a name="expression" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putArithmeticProcessor.parameter.expression"></a>

- *Type:* str

Arithmetic operation between one or more event attributes.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#expression | EventPipeline#expression}

---

###### `target`<sup>Required</sup> <a name="target" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putArithmeticProcessor.parameter.target"></a>

- *Type:* str

Name of the attribute that contains the result of the arithmetic operation.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#target | EventPipeline#target}

---

###### `is_enabled`<sup>Optional</sup> <a name="is_enabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putArithmeticProcessor.parameter.isEnabled"></a>

- *Type:* bool | cdktn.IResolvable

Whether the processor is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

###### `is_replace_missing`<sup>Optional</sup> <a name="is_replace_missing" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putArithmeticProcessor.parameter.isReplaceMissing"></a>

- *Type:* bool | cdktn.IResolvable

If `true`, replaces all missing attributes in `expression` with `0`.

If `false`, skips the operation when an attribute is missing. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_replace_missing | EventPipeline#is_replace_missing}

---

###### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putArithmeticProcessor.parameter.name"></a>

- *Type:* str

Name of the processor.

Omit it for no name; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

##### `put_attribute_remapper` <a name="put_attribute_remapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putAttributeRemapper"></a>

```python
def put_attribute_remapper(
  sources: typing.List[str],
  target: str,
  is_enabled: bool | IResolvable = None,
  name: str = None,
  override_on_conflict: bool | IResolvable = None,
  preserve_source: bool | IResolvable = None,
  source_type: str = None,
  target_format: str = None,
  target_type: str = None
) -> None
```

###### `sources`<sup>Required</sup> <a name="sources" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putAttributeRemapper.parameter.sources"></a>

- *Type:* typing.List[str]

List of source attributes or tags.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#sources | EventPipeline#sources}

---

###### `target`<sup>Required</sup> <a name="target" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putAttributeRemapper.parameter.target"></a>

- *Type:* str

Final attribute or tag name to remap the sources to.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#target | EventPipeline#target}

---

###### `is_enabled`<sup>Optional</sup> <a name="is_enabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putAttributeRemapper.parameter.isEnabled"></a>

- *Type:* bool | cdktn.IResolvable

Whether the processor is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

###### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putAttributeRemapper.parameter.name"></a>

- *Type:* str

Name of the processor.

Omit it for no name; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

###### `override_on_conflict`<sup>Optional</sup> <a name="override_on_conflict" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putAttributeRemapper.parameter.overrideOnConflict"></a>

- *Type:* bool | cdktn.IResolvable

Whether to override the target element if it is already set. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#override_on_conflict | EventPipeline#override_on_conflict}

---

###### `preserve_source`<sup>Optional</sup> <a name="preserve_source" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putAttributeRemapper.parameter.preserveSource"></a>

- *Type:* bool | cdktn.IResolvable

Whether to preserve the remapped source element instead of removing it. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#preserve_source | EventPipeline#preserve_source}

---

###### `source_type`<sup>Optional</sup> <a name="source_type" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putAttributeRemapper.parameter.sourceType"></a>

- *Type:* str

Defines whether the sources are event `attribute`s or `tag`s. Defaults to `"attribute"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#source_type | EventPipeline#source_type}

---

###### `target_format`<sup>Optional</sup> <a name="target_format" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putAttributeRemapper.parameter.targetFormat"></a>

- *Type:* str

If the `target_type` is `attribute`, try to cast the value to this type.

If the cast is not possible, the original type is kept. Must not be set when `target_type` is `tag`. Valid values are `auto`, `string`, `integer`, `double`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#target_format | EventPipeline#target_format}

---

###### `target_type`<sup>Optional</sup> <a name="target_type" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putAttributeRemapper.parameter.targetType"></a>

- *Type:* str

Defines whether the target is an event `attribute` or `tag`. Defaults to `"attribute"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#target_type | EventPipeline#target_type}

---

##### `put_category_processor` <a name="put_category_processor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putCategoryProcessor"></a>

```python
def put_category_processor(
  categories: IResolvable | typing.List[EventPipelineProcessorsCategoryProcessorCategories],
  target: str,
  is_enabled: bool | IResolvable = None,
  name: str = None
) -> None
```

###### `categories`<sup>Required</sup> <a name="categories" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putCategoryProcessor.parameter.categories"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategories">EventPipelineProcessorsCategoryProcessorCategories</a>]

List of categories, each with a filter and the value to assign to events that match it.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#categories | EventPipeline#categories}

---

###### `target`<sup>Required</sup> <a name="target" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putCategoryProcessor.parameter.target"></a>

- *Type:* str

Name of the target attribute whose value is defined by the matching category.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#target | EventPipeline#target}

---

###### `is_enabled`<sup>Optional</sup> <a name="is_enabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putCategoryProcessor.parameter.isEnabled"></a>

- *Type:* bool | cdktn.IResolvable

Whether the processor is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

###### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putCategoryProcessor.parameter.name"></a>

- *Type:* str

Name of the processor.

Omit it for no name; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

##### `put_date_remapper` <a name="put_date_remapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putDateRemapper"></a>

```python
def put_date_remapper(
  sources: typing.List[str],
  is_enabled: bool | IResolvable = None,
  name: str = None
) -> None
```

###### `sources`<sup>Required</sup> <a name="sources" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putDateRemapper.parameter.sources"></a>

- *Type:* typing.List[str]

List of source attributes, in order of precedence.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#sources | EventPipeline#sources}

---

###### `is_enabled`<sup>Optional</sup> <a name="is_enabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putDateRemapper.parameter.isEnabled"></a>

- *Type:* bool | cdktn.IResolvable

Whether the processor is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

###### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putDateRemapper.parameter.name"></a>

- *Type:* str

Name of the processor.

Omit it for no name; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

##### `put_grok_parser` <a name="put_grok_parser" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putGrokParser"></a>

```python
def put_grok_parser(
  grok: EventPipelineProcessorsGrokParserGrok,
  is_enabled: bool | IResolvable = None,
  name: str = None,
  samples: typing.List[str] = None,
  source: str = None
) -> None
```

###### `grok`<sup>Required</sup> <a name="grok" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putGrokParser.parameter.grok"></a>

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrok">EventPipelineProcessorsGrokParserGrok</a>

The grok rules of the parser.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#grok | EventPipeline#grok}

---

###### `is_enabled`<sup>Optional</sup> <a name="is_enabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putGrokParser.parameter.isEnabled"></a>

- *Type:* bool | cdktn.IResolvable

Whether the processor is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

###### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putGrokParser.parameter.name"></a>

- *Type:* str

Name of the processor.

Omit it for no name; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

###### `samples`<sup>Optional</sup> <a name="samples" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putGrokParser.parameter.samples"></a>

- *Type:* typing.List[str]

List of sample events used to test the grok parser.

At most 5 samples. Omit it for no samples; an empty list isn't accepted.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#samples | EventPipeline#samples}

---

###### `source`<sup>Optional</sup> <a name="source" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putGrokParser.parameter.source"></a>

- *Type:* str

Name of the event attribute to parse. Defaults to `"message"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#source | EventPipeline#source}

---

##### `put_lookup_processor` <a name="put_lookup_processor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putLookupProcessor"></a>

```python
def put_lookup_processor(
  lookup_table: typing.List[str],
  source: str,
  target: str,
  default_lookup: str = None,
  is_enabled: bool | IResolvable = None,
  name: str = None
) -> None
```

###### `lookup_table`<sup>Required</sup> <a name="lookup_table" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putLookupProcessor.parameter.lookupTable"></a>

- *Type:* typing.List[str]

Mapping table of source values and their associated target values, formatted as `["source_key1,target_value1", "source_key2,target_value2"]`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#lookup_table | EventPipeline#lookup_table}

---

###### `source`<sup>Required</sup> <a name="source" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putLookupProcessor.parameter.source"></a>

- *Type:* str

Source attribute used to perform the lookup.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#source | EventPipeline#source}

---

###### `target`<sup>Required</sup> <a name="target" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putLookupProcessor.parameter.target"></a>

- *Type:* str

Name of the attribute that contains the corresponding value in the mapping table, or `default_lookup` if the value is not found.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#target | EventPipeline#target}

---

###### `default_lookup`<sup>Optional</sup> <a name="default_lookup" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putLookupProcessor.parameter.defaultLookup"></a>

- *Type:* str

Value to set the target attribute to if the source value is not found in the mapping table.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#default_lookup | EventPipeline#default_lookup}

---

###### `is_enabled`<sup>Optional</sup> <a name="is_enabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putLookupProcessor.parameter.isEnabled"></a>

- *Type:* bool | cdktn.IResolvable

Whether the processor is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

###### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putLookupProcessor.parameter.name"></a>

- *Type:* str

Name of the processor.

Omit it for no name; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

##### `put_reference_table_lookup_processor` <a name="put_reference_table_lookup_processor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putReferenceTableLookupProcessor"></a>

```python
def put_reference_table_lookup_processor(
  lookup_enrichment_table: str,
  source: str,
  target: str,
  is_enabled: bool | IResolvable = None,
  name: str = None
) -> None
```

###### `lookup_enrichment_table`<sup>Required</sup> <a name="lookup_enrichment_table" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putReferenceTableLookupProcessor.parameter.lookupEnrichmentTable"></a>

- *Type:* str

Name of the Reference Table that maps source values to target values.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#lookup_enrichment_table | EventPipeline#lookup_enrichment_table}

---

###### `source`<sup>Required</sup> <a name="source" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putReferenceTableLookupProcessor.parameter.source"></a>

- *Type:* str

Source attribute used to perform the lookup.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#source | EventPipeline#source}

---

###### `target`<sup>Required</sup> <a name="target" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putReferenceTableLookupProcessor.parameter.target"></a>

- *Type:* str

Name of the attribute that contains the corresponding value from the Reference Table.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#target | EventPipeline#target}

---

###### `is_enabled`<sup>Optional</sup> <a name="is_enabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putReferenceTableLookupProcessor.parameter.isEnabled"></a>

- *Type:* bool | cdktn.IResolvable

Whether the processor is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

###### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putReferenceTableLookupProcessor.parameter.name"></a>

- *Type:* str

Name of the processor.

Omit it for no name; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

##### `put_service_remapper` <a name="put_service_remapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putServiceRemapper"></a>

```python
def put_service_remapper(
  sources: typing.List[str],
  is_enabled: bool | IResolvable = None,
  name: str = None
) -> None
```

###### `sources`<sup>Required</sup> <a name="sources" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putServiceRemapper.parameter.sources"></a>

- *Type:* typing.List[str]

List of source attributes, in order of precedence.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#sources | EventPipeline#sources}

---

###### `is_enabled`<sup>Optional</sup> <a name="is_enabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putServiceRemapper.parameter.isEnabled"></a>

- *Type:* bool | cdktn.IResolvable

Whether the processor is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

###### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putServiceRemapper.parameter.name"></a>

- *Type:* str

Name of the processor.

Omit it for no name; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

##### `put_status_remapper` <a name="put_status_remapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putStatusRemapper"></a>

```python
def put_status_remapper(
  sources: typing.List[str],
  is_enabled: bool | IResolvable = None,
  name: str = None
) -> None
```

###### `sources`<sup>Required</sup> <a name="sources" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putStatusRemapper.parameter.sources"></a>

- *Type:* typing.List[str]

List of source attributes, in order of precedence.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#sources | EventPipeline#sources}

---

###### `is_enabled`<sup>Optional</sup> <a name="is_enabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putStatusRemapper.parameter.isEnabled"></a>

- *Type:* bool | cdktn.IResolvable

Whether the processor is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

###### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putStatusRemapper.parameter.name"></a>

- *Type:* str

Name of the processor.

Omit it for no name; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

##### `put_string_builder_processor` <a name="put_string_builder_processor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putStringBuilderProcessor"></a>

```python
def put_string_builder_processor(
  target: str,
  template: str,
  is_enabled: bool | IResolvable = None,
  is_replace_missing: bool | IResolvable = None,
  name: str = None
) -> None
```

###### `target`<sup>Required</sup> <a name="target" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putStringBuilderProcessor.parameter.target"></a>

- *Type:* str

Name of the attribute that contains the result of the template.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#target | EventPipeline#target}

---

###### `template`<sup>Required</sup> <a name="template" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putStringBuilderProcessor.parameter.template"></a>

- *Type:* str

A formula with one or more attributes and raw text. At most 256 characters.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#template | EventPipeline#template}

---

###### `is_enabled`<sup>Optional</sup> <a name="is_enabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putStringBuilderProcessor.parameter.isEnabled"></a>

- *Type:* bool | cdktn.IResolvable

Whether the processor is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

###### `is_replace_missing`<sup>Optional</sup> <a name="is_replace_missing" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putStringBuilderProcessor.parameter.isReplaceMissing"></a>

- *Type:* bool | cdktn.IResolvable

If `true`, replaces all missing attributes in `template` with an empty string.

If `false`, skips the operation when an attribute is missing. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_replace_missing | EventPipeline#is_replace_missing}

---

###### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putStringBuilderProcessor.parameter.name"></a>

- *Type:* str

Name of the processor.

Omit it for no name; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

##### `put_vrl_processor` <a name="put_vrl_processor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putVrlProcessor"></a>

```python
def put_vrl_processor(
  script: str,
  is_enabled: bool | IResolvable = None,
  name: str = None
) -> None
```

###### `script`<sup>Required</sup> <a name="script" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putVrlProcessor.parameter.script"></a>

- *Type:* str

The VRL program to run against each matching event. At most 9997 bytes. Must contain a non-blank character.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#script | EventPipeline#script}

---

###### `is_enabled`<sup>Optional</sup> <a name="is_enabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putVrlProcessor.parameter.isEnabled"></a>

- *Type:* bool | cdktn.IResolvable

Whether the processor is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

###### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putVrlProcessor.parameter.name"></a>

- *Type:* str

Name of the processor.

Omit it for no name; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

##### `reset_aggregation_key_processor` <a name="reset_aggregation_key_processor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetAggregationKeyProcessor"></a>

```python
def reset_aggregation_key_processor() -> None
```

##### `reset_arithmetic_processor` <a name="reset_arithmetic_processor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetArithmeticProcessor"></a>

```python
def reset_arithmetic_processor() -> None
```

##### `reset_attribute_remapper` <a name="reset_attribute_remapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetAttributeRemapper"></a>

```python
def reset_attribute_remapper() -> None
```

##### `reset_category_processor` <a name="reset_category_processor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetCategoryProcessor"></a>

```python
def reset_category_processor() -> None
```

##### `reset_date_remapper` <a name="reset_date_remapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetDateRemapper"></a>

```python
def reset_date_remapper() -> None
```

##### `reset_grok_parser` <a name="reset_grok_parser" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetGrokParser"></a>

```python
def reset_grok_parser() -> None
```

##### `reset_lookup_processor` <a name="reset_lookup_processor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetLookupProcessor"></a>

```python
def reset_lookup_processor() -> None
```

##### `reset_reference_table_lookup_processor` <a name="reset_reference_table_lookup_processor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetReferenceTableLookupProcessor"></a>

```python
def reset_reference_table_lookup_processor() -> None
```

##### `reset_service_remapper` <a name="reset_service_remapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetServiceRemapper"></a>

```python
def reset_service_remapper() -> None
```

##### `reset_status_remapper` <a name="reset_status_remapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetStatusRemapper"></a>

```python
def reset_status_remapper() -> None
```

##### `reset_string_builder_processor` <a name="reset_string_builder_processor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetStringBuilderProcessor"></a>

```python
def reset_string_builder_processor() -> None
```

##### `reset_vrl_processor` <a name="reset_vrl_processor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetVrlProcessor"></a>

```python
def reset_vrl_processor() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.aggregationKeyProcessor">aggregation_key_processor</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference">EventPipelineProcessorsAggregationKeyProcessorOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.arithmeticProcessor">arithmetic_processor</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference">EventPipelineProcessorsArithmeticProcessorOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.attributeRemapper">attribute_remapper</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference">EventPipelineProcessorsAttributeRemapperOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.categoryProcessor">category_processor</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference">EventPipelineProcessorsCategoryProcessorOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.dateRemapper">date_remapper</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference">EventPipelineProcessorsDateRemapperOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.grokParser">grok_parser</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference">EventPipelineProcessorsGrokParserOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.lookupProcessor">lookup_processor</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference">EventPipelineProcessorsLookupProcessorOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.referenceTableLookupProcessor">reference_table_lookup_processor</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference">EventPipelineProcessorsReferenceTableLookupProcessorOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.serviceRemapper">service_remapper</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference">EventPipelineProcessorsDateRemapperOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.statusRemapper">status_remapper</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference">EventPipelineProcessorsDateRemapperOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.stringBuilderProcessor">string_builder_processor</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference">EventPipelineProcessorsStringBuilderProcessorOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.vrlProcessor">vrl_processor</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference">EventPipelineProcessorsVrlProcessorOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.aggregationKeyProcessorInput">aggregation_key_processor_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor">EventPipelineProcessorsAggregationKeyProcessor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.arithmeticProcessorInput">arithmetic_processor_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor">EventPipelineProcessorsArithmeticProcessor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.attributeRemapperInput">attribute_remapper_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper">EventPipelineProcessorsAttributeRemapper</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.categoryProcessorInput">category_processor_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor">EventPipelineProcessorsCategoryProcessor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.dateRemapperInput">date_remapper_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapper">EventPipelineProcessorsDateRemapper</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.grokParserInput">grok_parser_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser">EventPipelineProcessorsGrokParser</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.lookupProcessorInput">lookup_processor_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor">EventPipelineProcessorsLookupProcessor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.referenceTableLookupProcessorInput">reference_table_lookup_processor_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor">EventPipelineProcessorsReferenceTableLookupProcessor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.serviceRemapperInput">service_remapper_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsServiceRemapper">EventPipelineProcessorsServiceRemapper</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.statusRemapperInput">status_remapper_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStatusRemapper">EventPipelineProcessorsStatusRemapper</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.stringBuilderProcessorInput">string_builder_processor_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor">EventPipelineProcessorsStringBuilderProcessor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.vrlProcessorInput">vrl_processor_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessor">EventPipelineProcessorsVrlProcessor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors">EventPipelineProcessors</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `aggregation_key_processor`<sup>Required</sup> <a name="aggregation_key_processor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.aggregationKeyProcessor"></a>

```python
aggregation_key_processor: EventPipelineProcessorsAggregationKeyProcessorOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference">EventPipelineProcessorsAggregationKeyProcessorOutputReference</a>

---

##### `arithmetic_processor`<sup>Required</sup> <a name="arithmetic_processor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.arithmeticProcessor"></a>

```python
arithmetic_processor: EventPipelineProcessorsArithmeticProcessorOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference">EventPipelineProcessorsArithmeticProcessorOutputReference</a>

---

##### `attribute_remapper`<sup>Required</sup> <a name="attribute_remapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.attributeRemapper"></a>

```python
attribute_remapper: EventPipelineProcessorsAttributeRemapperOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference">EventPipelineProcessorsAttributeRemapperOutputReference</a>

---

##### `category_processor`<sup>Required</sup> <a name="category_processor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.categoryProcessor"></a>

```python
category_processor: EventPipelineProcessorsCategoryProcessorOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference">EventPipelineProcessorsCategoryProcessorOutputReference</a>

---

##### `date_remapper`<sup>Required</sup> <a name="date_remapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.dateRemapper"></a>

```python
date_remapper: EventPipelineProcessorsDateRemapperOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference">EventPipelineProcessorsDateRemapperOutputReference</a>

---

##### `grok_parser`<sup>Required</sup> <a name="grok_parser" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.grokParser"></a>

```python
grok_parser: EventPipelineProcessorsGrokParserOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference">EventPipelineProcessorsGrokParserOutputReference</a>

---

##### `lookup_processor`<sup>Required</sup> <a name="lookup_processor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.lookupProcessor"></a>

```python
lookup_processor: EventPipelineProcessorsLookupProcessorOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference">EventPipelineProcessorsLookupProcessorOutputReference</a>

---

##### `reference_table_lookup_processor`<sup>Required</sup> <a name="reference_table_lookup_processor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.referenceTableLookupProcessor"></a>

```python
reference_table_lookup_processor: EventPipelineProcessorsReferenceTableLookupProcessorOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference">EventPipelineProcessorsReferenceTableLookupProcessorOutputReference</a>

---

##### `service_remapper`<sup>Required</sup> <a name="service_remapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.serviceRemapper"></a>

```python
service_remapper: EventPipelineProcessorsDateRemapperOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference">EventPipelineProcessorsDateRemapperOutputReference</a>

---

##### `status_remapper`<sup>Required</sup> <a name="status_remapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.statusRemapper"></a>

```python
status_remapper: EventPipelineProcessorsDateRemapperOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference">EventPipelineProcessorsDateRemapperOutputReference</a>

---

##### `string_builder_processor`<sup>Required</sup> <a name="string_builder_processor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.stringBuilderProcessor"></a>

```python
string_builder_processor: EventPipelineProcessorsStringBuilderProcessorOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference">EventPipelineProcessorsStringBuilderProcessorOutputReference</a>

---

##### `vrl_processor`<sup>Required</sup> <a name="vrl_processor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.vrlProcessor"></a>

```python
vrl_processor: EventPipelineProcessorsVrlProcessorOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference">EventPipelineProcessorsVrlProcessorOutputReference</a>

---

##### `aggregation_key_processor_input`<sup>Optional</sup> <a name="aggregation_key_processor_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.aggregationKeyProcessorInput"></a>

```python
aggregation_key_processor_input: IResolvable | EventPipelineProcessorsAggregationKeyProcessor
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor">EventPipelineProcessorsAggregationKeyProcessor</a>

---

##### `arithmetic_processor_input`<sup>Optional</sup> <a name="arithmetic_processor_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.arithmeticProcessorInput"></a>

```python
arithmetic_processor_input: IResolvable | EventPipelineProcessorsArithmeticProcessor
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor">EventPipelineProcessorsArithmeticProcessor</a>

---

##### `attribute_remapper_input`<sup>Optional</sup> <a name="attribute_remapper_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.attributeRemapperInput"></a>

```python
attribute_remapper_input: IResolvable | EventPipelineProcessorsAttributeRemapper
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper">EventPipelineProcessorsAttributeRemapper</a>

---

##### `category_processor_input`<sup>Optional</sup> <a name="category_processor_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.categoryProcessorInput"></a>

```python
category_processor_input: IResolvable | EventPipelineProcessorsCategoryProcessor
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor">EventPipelineProcessorsCategoryProcessor</a>

---

##### `date_remapper_input`<sup>Optional</sup> <a name="date_remapper_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.dateRemapperInput"></a>

```python
date_remapper_input: IResolvable | EventPipelineProcessorsDateRemapper
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapper">EventPipelineProcessorsDateRemapper</a>

---

##### `grok_parser_input`<sup>Optional</sup> <a name="grok_parser_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.grokParserInput"></a>

```python
grok_parser_input: IResolvable | EventPipelineProcessorsGrokParser
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser">EventPipelineProcessorsGrokParser</a>

---

##### `lookup_processor_input`<sup>Optional</sup> <a name="lookup_processor_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.lookupProcessorInput"></a>

```python
lookup_processor_input: IResolvable | EventPipelineProcessorsLookupProcessor
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor">EventPipelineProcessorsLookupProcessor</a>

---

##### `reference_table_lookup_processor_input`<sup>Optional</sup> <a name="reference_table_lookup_processor_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.referenceTableLookupProcessorInput"></a>

```python
reference_table_lookup_processor_input: IResolvable | EventPipelineProcessorsReferenceTableLookupProcessor
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor">EventPipelineProcessorsReferenceTableLookupProcessor</a>

---

##### `service_remapper_input`<sup>Optional</sup> <a name="service_remapper_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.serviceRemapperInput"></a>

```python
service_remapper_input: IResolvable | EventPipelineProcessorsServiceRemapper
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsServiceRemapper">EventPipelineProcessorsServiceRemapper</a>

---

##### `status_remapper_input`<sup>Optional</sup> <a name="status_remapper_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.statusRemapperInput"></a>

```python
status_remapper_input: IResolvable | EventPipelineProcessorsStatusRemapper
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStatusRemapper">EventPipelineProcessorsStatusRemapper</a>

---

##### `string_builder_processor_input`<sup>Optional</sup> <a name="string_builder_processor_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.stringBuilderProcessorInput"></a>

```python
string_builder_processor_input: IResolvable | EventPipelineProcessorsStringBuilderProcessor
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor">EventPipelineProcessorsStringBuilderProcessor</a>

---

##### `vrl_processor_input`<sup>Optional</sup> <a name="vrl_processor_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.vrlProcessorInput"></a>

```python
vrl_processor_input: IResolvable | EventPipelineProcessorsVrlProcessor
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessor">EventPipelineProcessorsVrlProcessor</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | EventPipelineProcessors
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors">EventPipelineProcessors</a>

---


### EventPipelineProcessorsReferenceTableLookupProcessorOutputReference <a name="EventPipelineProcessorsReferenceTableLookupProcessorOutputReference" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import event_pipeline

eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.resetIsEnabled">reset_is_enabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.resetName">reset_name</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_is_enabled` <a name="reset_is_enabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.resetIsEnabled"></a>

```python
def reset_is_enabled() -> None
```

##### `reset_name` <a name="reset_name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.resetName"></a>

```python
def reset_name() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.isEnabledInput">is_enabled_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.lookupEnrichmentTableInput">lookup_enrichment_table_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.sourceInput">source_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.targetInput">target_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.isEnabled">is_enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.lookupEnrichmentTable">lookup_enrichment_table</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.name">name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.source">source</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.target">target</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor">EventPipelineProcessorsReferenceTableLookupProcessor</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `is_enabled_input`<sup>Optional</sup> <a name="is_enabled_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.isEnabledInput"></a>

```python
is_enabled_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `lookup_enrichment_table_input`<sup>Optional</sup> <a name="lookup_enrichment_table_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.lookupEnrichmentTableInput"></a>

```python
lookup_enrichment_table_input: str
```

- *Type:* str

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `source_input`<sup>Optional</sup> <a name="source_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.sourceInput"></a>

```python
source_input: str
```

- *Type:* str

---

##### `target_input`<sup>Optional</sup> <a name="target_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.targetInput"></a>

```python
target_input: str
```

- *Type:* str

---

##### `is_enabled`<sup>Required</sup> <a name="is_enabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.isEnabled"></a>

```python
is_enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `lookup_enrichment_table`<sup>Required</sup> <a name="lookup_enrichment_table" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.lookupEnrichmentTable"></a>

```python
lookup_enrichment_table: str
```

- *Type:* str

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.name"></a>

```python
name: str
```

- *Type:* str

---

##### `source`<sup>Required</sup> <a name="source" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.source"></a>

```python
source: str
```

- *Type:* str

---

##### `target`<sup>Required</sup> <a name="target" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.target"></a>

```python
target: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | EventPipelineProcessorsReferenceTableLookupProcessor
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor">EventPipelineProcessorsReferenceTableLookupProcessor</a>

---


### EventPipelineProcessorsStringBuilderProcessorOutputReference <a name="EventPipelineProcessorsStringBuilderProcessorOutputReference" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import event_pipeline

eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.resetIsEnabled">reset_is_enabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.resetIsReplaceMissing">reset_is_replace_missing</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.resetName">reset_name</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_is_enabled` <a name="reset_is_enabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.resetIsEnabled"></a>

```python
def reset_is_enabled() -> None
```

##### `reset_is_replace_missing` <a name="reset_is_replace_missing" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.resetIsReplaceMissing"></a>

```python
def reset_is_replace_missing() -> None
```

##### `reset_name` <a name="reset_name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.resetName"></a>

```python
def reset_name() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.isEnabledInput">is_enabled_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.isReplaceMissingInput">is_replace_missing_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.targetInput">target_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.templateInput">template_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.isEnabled">is_enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.isReplaceMissing">is_replace_missing</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.name">name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.target">target</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.template">template</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor">EventPipelineProcessorsStringBuilderProcessor</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `is_enabled_input`<sup>Optional</sup> <a name="is_enabled_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.isEnabledInput"></a>

```python
is_enabled_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `is_replace_missing_input`<sup>Optional</sup> <a name="is_replace_missing_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.isReplaceMissingInput"></a>

```python
is_replace_missing_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `target_input`<sup>Optional</sup> <a name="target_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.targetInput"></a>

```python
target_input: str
```

- *Type:* str

---

##### `template_input`<sup>Optional</sup> <a name="template_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.templateInput"></a>

```python
template_input: str
```

- *Type:* str

---

##### `is_enabled`<sup>Required</sup> <a name="is_enabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.isEnabled"></a>

```python
is_enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `is_replace_missing`<sup>Required</sup> <a name="is_replace_missing" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.isReplaceMissing"></a>

```python
is_replace_missing: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.name"></a>

```python
name: str
```

- *Type:* str

---

##### `target`<sup>Required</sup> <a name="target" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.target"></a>

```python
target: str
```

- *Type:* str

---

##### `template`<sup>Required</sup> <a name="template" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.template"></a>

```python
template: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | EventPipelineProcessorsStringBuilderProcessor
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor">EventPipelineProcessorsStringBuilderProcessor</a>

---


### EventPipelineProcessorsVrlProcessorOutputReference <a name="EventPipelineProcessorsVrlProcessorOutputReference" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.Initializer"></a>

```python
from cdktn_provider_datadog import event_pipeline

eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.resetIsEnabled">reset_is_enabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.resetName">reset_name</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_is_enabled` <a name="reset_is_enabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.resetIsEnabled"></a>

```python
def reset_is_enabled() -> None
```

##### `reset_name` <a name="reset_name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.resetName"></a>

```python
def reset_name() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.isEnabledInput">is_enabled_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.scriptInput">script_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.isEnabled">is_enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.name">name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.script">script</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessor">EventPipelineProcessorsVrlProcessor</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `is_enabled_input`<sup>Optional</sup> <a name="is_enabled_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.isEnabledInput"></a>

```python
is_enabled_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `script_input`<sup>Optional</sup> <a name="script_input" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.scriptInput"></a>

```python
script_input: str
```

- *Type:* str

---

##### `is_enabled`<sup>Required</sup> <a name="is_enabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.isEnabled"></a>

```python
is_enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.name"></a>

```python
name: str
```

- *Type:* str

---

##### `script`<sup>Required</sup> <a name="script" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.script"></a>

```python
script: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | EventPipelineProcessorsVrlProcessor
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessor">EventPipelineProcessorsVrlProcessor</a>

---



