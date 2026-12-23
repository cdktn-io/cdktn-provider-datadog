/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_analyst_situational_knowledge
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface SecurityAnalystSituationalKnowledgeConfig extends cdktn.TerraformMetaArguments {
  /**
  * The data source the entry is about. `null` when none is set.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_analyst_situational_knowledge#applicable_datasource SecurityAnalystSituationalKnowledge#applicable_datasource}
  */
  readonly applicableDatasource?: string;
  /**
  * The note Bits Security Analyst reads.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_analyst_situational_knowledge#content SecurityAnalystSituationalKnowledge#content}
  */
  readonly content: string;
  /**
  * When the entry expires. `null` when it never expires. Must have at most millisecond precision.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_analyst_situational_knowledge#expiration_time SecurityAnalystSituationalKnowledge#expiration_time}
  */
  readonly expirationTime?: string;
  /**
  * The status of an entry. Bits Security Analyst reads `enabled` entries only. These operations only ever
  * return `enabled` or `disabled`: entries awaiting review in Datadog never appear in them. An entry past its
  * `expiration_time` keeps its status, and Bits Security Analyst no longer reads it. Valid values are `disabled`, `enabled`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_analyst_situational_knowledge#status SecurityAnalystSituationalKnowledge#status}
  */
  readonly status: string;
  /**
  * The tags of the entry. Empty when the entry has none.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_analyst_situational_knowledge#tags SecurityAnalystSituationalKnowledge#tags}
  */
  readonly tags?: string[];
  /**
  * The title of the entry. `null` when the entry has none.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_analyst_situational_knowledge#title SecurityAnalystSituationalKnowledge#title}
  */
  readonly title?: string;
}

/**
* Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_analyst_situational_knowledge datadog_security_analyst_situational_knowledge}
*/
export class SecurityAnalystSituationalKnowledge extends cdktn.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "datadog_security_analyst_situational_knowledge";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a SecurityAnalystSituationalKnowledge resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the SecurityAnalystSituationalKnowledge to import
  * @param importFromId The id of the existing SecurityAnalystSituationalKnowledge that should be imported. Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_analyst_situational_knowledge#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the SecurityAnalystSituationalKnowledge to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "datadog_security_analyst_situational_knowledge", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_analyst_situational_knowledge datadog_security_analyst_situational_knowledge} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options SecurityAnalystSituationalKnowledgeConfig
  */
  public constructor(scope: Construct, id: string, config: SecurityAnalystSituationalKnowledgeConfig) {
    super(scope, id, {
      terraformResourceType: 'datadog_security_analyst_situational_knowledge',
      terraformGeneratorMetadata: {
        providerName: 'datadog',
        providerVersion: '4.35.0',
        providerVersionConstraint: '~> 4.0'
      },
      provider: config.provider,
      dependsOn: config.dependsOn,
      count: config.count,
      lifecycle: config.lifecycle,
      provisioners: config.provisioners,
      connection: config.connection,
      forEach: config.forEach
    });
    this._applicableDatasource = config.applicableDatasource;
    this._content = config.content;
    this._expirationTime = config.expirationTime;
    this._status = config.status;
    this._tags = config.tags;
    this._title = config.title;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // applicable_datasource - computed: false, optional: true, required: false
  private _applicableDatasource?: string; 
  public get applicableDatasource() {
    return this.getStringAttribute('applicable_datasource');
  }
  public set applicableDatasource(value: string) {
    this._applicableDatasource = value;
  }
  public resetApplicableDatasource() {
    this._applicableDatasource = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get applicableDatasourceInput() {
    return this._applicableDatasource;
  }

  // author_uuid - computed: true, optional: false, required: false
  public get authorUuid() {
    return this.getStringAttribute('author_uuid');
  }

  // content - computed: false, optional: false, required: true
  private _content?: string; 
  public get content() {
    return this.getStringAttribute('content');
  }
  public set content(value: string) {
    this._content = value;
  }
  // Temporarily expose input value. Use with caution.
  public get contentInput() {
    return this._content;
  }

  // expiration_time - computed: false, optional: true, required: false
  private _expirationTime?: string; 
  public get expirationTime() {
    return this.getStringAttribute('expiration_time');
  }
  public set expirationTime(value: string) {
    this._expirationTime = value;
  }
  public resetExpirationTime() {
    this._expirationTime = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get expirationTimeInput() {
    return this._expirationTime;
  }

  // id - computed: true, optional: false, required: false
  public get id() {
    return this.getStringAttribute('id');
  }

  // status - computed: false, optional: false, required: true
  private _status?: string; 
  public get status() {
    return this.getStringAttribute('status');
  }
  public set status(value: string) {
    this._status = value;
  }
  // Temporarily expose input value. Use with caution.
  public get statusInput() {
    return this._status;
  }

  // tags - computed: true, optional: true, required: false
  private _tags?: string[]; 
  public get tags() {
    return this.getListAttribute('tags');
  }
  public set tags(value: string[]) {
    this._tags = value;
  }
  public resetTags() {
    this._tags = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tagsInput() {
    return this._tags;
  }

  // title - computed: false, optional: true, required: false
  private _title?: string; 
  public get title() {
    return this.getStringAttribute('title');
  }
  public set title(value: string) {
    this._title = value;
  }
  public resetTitle() {
    this._title = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get titleInput() {
    return this._title;
  }

  // version - computed: true, optional: false, required: false
  public get version() {
    return this.getNumberAttribute('version');
  }

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      applicable_datasource: cdktn.stringToTerraform(this._applicableDatasource),
      content: cdktn.stringToTerraform(this._content),
      expiration_time: cdktn.stringToTerraform(this._expirationTime),
      status: cdktn.stringToTerraform(this._status),
      tags: cdktn.listMapper(cdktn.stringToTerraform, false)(this._tags),
      title: cdktn.stringToTerraform(this._title),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      applicable_datasource: {
        value: cdktn.stringToHclTerraform(this._applicableDatasource),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      content: {
        value: cdktn.stringToHclTerraform(this._content),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      expiration_time: {
        value: cdktn.stringToHclTerraform(this._expirationTime),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      status: {
        value: cdktn.stringToHclTerraform(this._status),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      tags: {
        value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(this._tags),
        isBlock: false,
        type: "list",
        storageClassType: "stringList",
      },
      title: {
        value: cdktn.stringToHclTerraform(this._title),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
