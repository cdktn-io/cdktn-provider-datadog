/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

import * as cdktn from 'cdktn';
import { powerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchToTerraform,
powerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchToHclTerraform,
PowerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference,
PowerpackV2WidgetChangeDefinitionRequestQueryRetentionQuerySearchCohortCriteria,
PowerpackV2WidgetChangeDefinitionRequestQueryRetentionQuerySearchFilters,
PowerpackV2WidgetChangeDefinitionRequestQueryRetentionQueryCompute,
PowerpackV2WidgetChangeDefinitionRequestQueryRetentionQueryGroupBy,
powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToTerraform,
powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToHclTerraform,
PowerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference,
PowerpackV2WidgetChangeDefinitionRequestQueryApmDependencyStatsQuery,
powerpackV2WidgetChangeDefinitionRequestQueryApmDependencyStatsQueryToTerraform,
powerpackV2WidgetChangeDefinitionRequestQueryApmDependencyStatsQueryToHclTerraform,
PowerpackV2WidgetChangeDefinitionRequestQueryApmDependencyStatsQueryOutputReference,
PowerpackV2WidgetChangeDefinitionRequestQueryApmMetricsQuery,
powerpackV2WidgetChangeDefinitionRequestQueryApmMetricsQueryToTerraform,
powerpackV2WidgetChangeDefinitionRequestQueryApmMetricsQueryToHclTerraform,
PowerpackV2WidgetChangeDefinitionRequestQueryApmMetricsQueryOutputReference,
PowerpackV2WidgetChangeDefinitionRequestQueryApmResourceStatsQuery,
powerpackV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryToTerraform,
powerpackV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryToHclTerraform,
PowerpackV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryOutputReference,
PowerpackV2WidgetChangeDefinitionRequestQueryCloudCostQuery,
powerpackV2WidgetChangeDefinitionRequestQueryCloudCostQueryToTerraform,
powerpackV2WidgetChangeDefinitionRequestQueryCloudCostQueryToHclTerraform,
PowerpackV2WidgetChangeDefinitionRequestQueryCloudCostQueryOutputReference,
PowerpackV2WidgetChangeDefinitionRequestQueryEventQuery,
powerpackV2WidgetChangeDefinitionRequestQueryEventQueryToTerraform,
powerpackV2WidgetChangeDefinitionRequestQueryEventQueryToHclTerraform,
PowerpackV2WidgetChangeDefinitionRequestQueryEventQueryOutputReference,
PowerpackV2WidgetChangeDefinitionRequestQueryMetricQuery,
powerpackV2WidgetChangeDefinitionRequestQueryMetricQueryToTerraform,
powerpackV2WidgetChangeDefinitionRequestQueryMetricQueryToHclTerraform,
PowerpackV2WidgetChangeDefinitionRequestQueryMetricQueryOutputReference,
PowerpackV2WidgetChangeDefinitionRequestQueryProcessQuery,
powerpackV2WidgetChangeDefinitionRequestQueryProcessQueryToTerraform,
powerpackV2WidgetChangeDefinitionRequestQueryProcessQueryToHclTerraform,
PowerpackV2WidgetChangeDefinitionRequestQueryProcessQueryOutputReference,
PowerpackV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQuery,
powerpackV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryToTerraform,
powerpackV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryToHclTerraform,
PowerpackV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryOutputReference,
powerpackV2WidgetChangeDefinitionRequestApmQueryComputeQueryToTerraform,
powerpackV2WidgetChangeDefinitionRequestApmQueryComputeQueryToHclTerraform,
PowerpackV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference,
powerpackV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToTerraform,
powerpackV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToHclTerraform,
PowerpackV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference,
powerpackV2WidgetChangeDefinitionRequestApmQueryGroupByToTerraform,
powerpackV2WidgetChangeDefinitionRequestApmQueryGroupByToHclTerraform,
powerpackV2WidgetChangeDefinitionRequestApmQueryMultiComputeToTerraform,
powerpackV2WidgetChangeDefinitionRequestApmQueryMultiComputeToHclTerraform,
powerpackV2WidgetChangeDefinitionRequestApmQueryToTerraform,
powerpackV2WidgetChangeDefinitionRequestApmQueryToHclTerraform,
PowerpackV2WidgetChangeDefinitionRequestApmQueryOutputReference,
PowerpackV2WidgetChangeDefinitionRequestApmQuery,
PowerpackV2WidgetChangeDefinitionRequestFormula,
powerpackV2WidgetChangeDefinitionRequestFormulaToTerraform,
powerpackV2WidgetChangeDefinitionRequestFormulaToHclTerraform,
PowerpackV2WidgetChangeDefinitionRequestFormulaList,
PowerpackV2WidgetChangeDefinitionRequestLogQuery,
PowerpackV2WidgetChangeDefinitionRequestProcessQuery,
powerpackV2WidgetChangeDefinitionRequestProcessQueryToTerraform,
powerpackV2WidgetChangeDefinitionRequestProcessQueryToHclTerraform,
PowerpackV2WidgetChangeDefinitionRequestProcessQueryOutputReference,
PowerpackV2WidgetChangeDefinitionCustomLink,
powerpackV2WidgetChangeDefinitionCustomLinkToTerraform,
powerpackV2WidgetChangeDefinitionCustomLinkToHclTerraform,
PowerpackV2WidgetChangeDefinitionCustomLinkList,
powerpackV2WidgetChangeDefinitionRequestFormulaCellDisplayModeOptionsToTerraform,
powerpackV2WidgetChangeDefinitionRequestFormulaCellDisplayModeOptionsToHclTerraform,
PowerpackV2WidgetChangeDefinitionRequestFormulaCellDisplayModeOptionsOutputReference,
powerpackV2WidgetChangeDefinitionRequestFormulaLimitToTerraform,
powerpackV2WidgetChangeDefinitionRequestFormulaLimitToHclTerraform,
PowerpackV2WidgetChangeDefinitionRequestFormulaLimitOutputReference,
powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalToTerraform,
powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalToHclTerraform,
PowerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalOutputReference,
powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomToTerraform,
powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomToHclTerraform,
PowerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomOutputReference,
powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitToTerraform,
powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitToHclTerraform,
PowerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitOutputReference,
powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleToTerraform,
powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleToHclTerraform,
PowerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleOutputReference,
powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatToTerraform,
powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatToHclTerraform,
PowerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatOutputReference,
powerpackV2WidgetChangeDefinitionRequestFormulaStyleToTerraform,
powerpackV2WidgetChangeDefinitionRequestFormulaStyleToHclTerraform,
PowerpackV2WidgetChangeDefinitionRequestFormulaStyleOutputReference,
powerpackV2WidgetChangeDefinitionRequestQueryEventQueryComputeToTerraform,
powerpackV2WidgetChangeDefinitionRequestQueryEventQueryComputeToHclTerraform,
powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupByToTerraform,
powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupByToHclTerraform,
powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsToTerraform,
powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsToHclTerraform,
PowerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsOutputReference,
powerpackV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeToTerraform,
powerpackV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeToHclTerraform,
PowerpackV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeOutputReference,
powerpackV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryGroupByToTerraform,
powerpackV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryGroupByToHclTerraform } from './structs0';
import { powerpackV2WidgetSankeyDefinitionRequestRumRequestQueryJoinKeysToTerraform,
powerpackV2WidgetSankeyDefinitionRequestRumRequestQueryJoinKeysToHclTerraform,
PowerpackV2WidgetSankeyDefinitionRequestRumRequestQueryJoinKeysOutputReference } from './structs6800';
import { powerpackV2WidgetNoteDefinitionTimeFixedToTerraform,
powerpackV2WidgetNoteDefinitionTimeFixedToHclTerraform,
PowerpackV2WidgetNoteDefinitionTimeFixedOutputReference,
powerpackV2WidgetNoteDefinitionTimeLiveToTerraform,
powerpackV2WidgetNoteDefinitionTimeLiveToHclTerraform,
PowerpackV2WidgetNoteDefinitionTimeLiveOutputReference,
powerpackV2WidgetNoteDefinitionTimeToTerraform,
powerpackV2WidgetNoteDefinitionTimeToHclTerraform,
PowerpackV2WidgetNoteDefinitionTimeOutputReference,
powerpackV2WidgetQueryTableDefinitionRequestApmStatsQueryColumnsToTerraform,
powerpackV2WidgetQueryTableDefinitionRequestApmStatsQueryColumnsToHclTerraform,
powerpackV2WidgetQueryTableDefinitionRequestApmStatsQueryToTerraform,
powerpackV2WidgetQueryTableDefinitionRequestApmStatsQueryToHclTerraform,
PowerpackV2WidgetQueryTableDefinitionRequestApmStatsQueryOutputReference } from './structs6400';
import { powerpackV2WidgetHeatmapDefinitionMarkerToTerraform,
powerpackV2WidgetHeatmapDefinitionMarkerToHclTerraform } from './structs5200';
import { powerpackV2WidgetHostmapDefinitionRequestConditionalFormatsToTerraform,
powerpackV2WidgetHostmapDefinitionRequestConditionalFormatsToHclTerraform,
powerpackV2WidgetHeatmapDefinitionRequestStyleToTerraform,
powerpackV2WidgetHeatmapDefinitionRequestStyleToHclTerraform,
PowerpackV2WidgetHeatmapDefinitionRequestStyleOutputReference } from './structs5600';
export interface PowerpackV2WidgetChangeDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQuerySearch {
  /**
  * Product Analytics event search query used to filter views or actions.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query PowerpackV2#query}
  */
  readonly query: string;
}

export function powerpackV2WidgetChangeDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQuerySearchToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | PowerpackV2WidgetChangeDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQuerySearch): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchToTerraform(struct);
}

export function powerpackV2WidgetChangeDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQuerySearchToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | PowerpackV2WidgetChangeDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQuerySearch): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchToHclTerraform(struct);
}
export interface PowerpackV2WidgetChangeDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQuery {
  /**
  * Data source for the Product Analytics event query. Valid values are `product_analytics`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#data_source PowerpackV2#data_source}
  */
  readonly dataSource: string;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#search PowerpackV2#search}
  */
  readonly search: PowerpackV2WidgetChangeDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQuerySearch;
}

export function powerpackV2WidgetChangeDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQueryToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | PowerpackV2WidgetChangeDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQuery): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToTerraform(struct);
}

export function powerpackV2WidgetChangeDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQueryToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | PowerpackV2WidgetChangeDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQuery): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetChangeDefinitionRequestQueryRetentionQuerySearchReturnCriteriaTimeInterval {
  /**
  * Type of return interval. Valid values are `fixed`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#type PowerpackV2#type}
  */
  readonly type: string;
  /**
  * Unit of the return interval. Valid values are `day`, `week`, `month`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#unit PowerpackV2#unit}
  */
  readonly unit: string;
  /**
  * Value of the return interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#value PowerpackV2#value}
  */
  readonly value: number;
}

export function powerpackV2WidgetChangeDefinitionRequestQueryRetentionQuerySearchReturnCriteriaTimeIntervalToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalOutputReference | PowerpackV2WidgetChangeDefinitionRequestQueryRetentionQuerySearchReturnCriteriaTimeInterval): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalToTerraform(struct);
}

export function powerpackV2WidgetChangeDefinitionRequestQueryRetentionQuerySearchReturnCriteriaTimeIntervalToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalOutputReference | PowerpackV2WidgetChangeDefinitionRequestQueryRetentionQuerySearchReturnCriteriaTimeInterval): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalToHclTerraform(struct);
}
export interface PowerpackV2WidgetChangeDefinitionRequestQueryRetentionQuerySearchReturnCriteria {
  /**
  * base_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#base_query PowerpackV2#base_query}
  */
  readonly baseQuery: PowerpackV2WidgetChangeDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQuery;
  /**
  * time_interval block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#time_interval PowerpackV2#time_interval}
  */
  readonly timeInterval?: PowerpackV2WidgetChangeDefinitionRequestQueryRetentionQuerySearchReturnCriteriaTimeInterval;
}

export function powerpackV2WidgetChangeDefinitionRequestQueryRetentionQuerySearchReturnCriteriaToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaOutputReference | PowerpackV2WidgetChangeDefinitionRequestQueryRetentionQuerySearchReturnCriteria): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaToTerraform(struct);
}

export function powerpackV2WidgetChangeDefinitionRequestQueryRetentionQuerySearchReturnCriteriaToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaOutputReference | PowerpackV2WidgetChangeDefinitionRequestQueryRetentionQuerySearchReturnCriteria): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaToHclTerraform(struct);
}
export interface PowerpackV2WidgetChangeDefinitionRequestQueryRetentionQuerySearch {
  /**
  * Entity tracked for retention. Valid values are `@usr.id`, `@account.id`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#retention_entity PowerpackV2#retention_entity}
  */
  readonly retentionEntity: string;
  /**
  * Condition for counting an entity as returned. Valid values are `conversion_on`, `conversion_on_or_after`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#return_condition PowerpackV2#return_condition}
  */
  readonly returnCondition: string;
  /**
  * cohort_criteria block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#cohort_criteria PowerpackV2#cohort_criteria}
  */
  readonly cohortCriteria: PowerpackV2WidgetChangeDefinitionRequestQueryRetentionQuerySearchCohortCriteria;
  /**
  * filters block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#filters PowerpackV2#filters}
  */
  readonly filters?: PowerpackV2WidgetChangeDefinitionRequestQueryRetentionQuerySearchFilters;
  /**
  * return_criteria block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#return_criteria PowerpackV2#return_criteria}
  */
  readonly returnCriteria?: PowerpackV2WidgetChangeDefinitionRequestQueryRetentionQuerySearchReturnCriteria;
}

export function powerpackV2WidgetChangeDefinitionRequestQueryRetentionQuerySearchToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchOutputReference | PowerpackV2WidgetChangeDefinitionRequestQueryRetentionQuerySearch): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchToTerraform(struct);
}

export function powerpackV2WidgetChangeDefinitionRequestQueryRetentionQuerySearchToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchOutputReference | PowerpackV2WidgetChangeDefinitionRequestQueryRetentionQuerySearch): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchToHclTerraform(struct);
}
export interface PowerpackV2WidgetChangeDefinitionRequestQueryRetentionQuery {
  /**
  * Data source for retention queries. Valid values are `product_analytics_retention`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#data_source PowerpackV2#data_source}
  */
  readonly dataSource: string;
  /**
  * Name of the query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name: string;
  /**
  * compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#compute PowerpackV2#compute}
  */
  readonly compute: PowerpackV2WidgetChangeDefinitionRequestQueryRetentionQueryCompute;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#group_by PowerpackV2#group_by}
  */
  readonly groupBy?: PowerpackV2WidgetChangeDefinitionRequestQueryRetentionQueryGroupBy[] | cdktn.IResolvable;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#search PowerpackV2#search}
  */
  readonly search: PowerpackV2WidgetChangeDefinitionRequestQueryRetentionQuerySearch;
}

export function powerpackV2WidgetChangeDefinitionRequestQueryRetentionQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryRetentionQueryOutputReference | PowerpackV2WidgetChangeDefinitionRequestQueryRetentionQuery): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    data_source: cdktn.stringToTerraform(struct!.dataSource),
    name: cdktn.stringToTerraform(struct!.name),
    compute: powerpackV2WidgetCohortDefinitionRequestQueryComputeToTerraform(struct!.compute),
    group_by: cdktn.listMapper(powerpackV2WidgetCohortDefinitionRequestQueryGroupByToTerraform, true)(struct!.groupBy),
    search: powerpackV2WidgetCohortDefinitionRequestQuerySearchToTerraform(struct!.search),
  }
}


export function powerpackV2WidgetChangeDefinitionRequestQueryRetentionQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryRetentionQueryOutputReference | PowerpackV2WidgetChangeDefinitionRequestQueryRetentionQuery): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    data_source: {
      value: cdktn.stringToHclTerraform(struct!.dataSource),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    name: {
      value: cdktn.stringToHclTerraform(struct!.name),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    compute: {
      value: powerpackV2WidgetCohortDefinitionRequestQueryComputeToHclTerraform(struct!.compute),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetCohortDefinitionRequestQueryComputeList",
    },
    group_by: {
      value: cdktn.listMapperHcl(powerpackV2WidgetCohortDefinitionRequestQueryGroupByToHclTerraform, true)(struct!.groupBy),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetCohortDefinitionRequestQueryGroupByList",
    },
    search: {
      value: powerpackV2WidgetCohortDefinitionRequestQuerySearchToHclTerraform(struct!.search),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetCohortDefinitionRequestQuerySearchList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class PowerpackV2WidgetChangeDefinitionRequestQueryRetentionQueryOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): PowerpackV2WidgetChangeDefinitionRequestQueryRetentionQuery | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._dataSource !== undefined) {
      hasAnyValues = true;
      internalValueResult.dataSource = this._dataSource;
    }
    if (this._name !== undefined) {
      hasAnyValues = true;
      internalValueResult.name = this._name;
    }
    if (this._compute?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.compute = this._compute?.internalValue;
    }
    if (this._groupBy?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.groupBy = this._groupBy?.internalValue;
    }
    if (this._search?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.search = this._search?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: PowerpackV2WidgetChangeDefinitionRequestQueryRetentionQuery | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._dataSource = undefined;
      this._name = undefined;
      this._compute.internalValue = undefined;
      this._groupBy.internalValue = undefined;
      this._search.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._dataSource = value.dataSource;
      this._name = value.name;
      this._compute.internalValue = value.compute;
      this._groupBy.internalValue = value.groupBy;
      this._search.internalValue = value.search;
    }
  }

  // data_source - computed: false, optional: false, required: true
  private _dataSource?: string; 
  public get dataSource() {
    return this.getStringAttribute('data_source');
  }
  public set dataSource(value: string) {
    this._dataSource = value;
  }
  // Temporarily expose input value. Use with caution.
  public get dataSourceInput() {
    return this._dataSource;
  }

  // name - computed: false, optional: false, required: true
  private _name?: string; 
  public get name() {
    return this.getStringAttribute('name');
  }
  public set name(value: string) {
    this._name = value;
  }
  // Temporarily expose input value. Use with caution.
  public get nameInput() {
    return this._name;
  }

  // compute - computed: false, optional: false, required: true
  private _compute = new PowerpackV2WidgetCohortDefinitionRequestQueryComputeOutputReference(this, "compute");
  public get compute() {
    return this._compute;
  }
  public putCompute(value: PowerpackV2WidgetChangeDefinitionRequestQueryRetentionQueryCompute) {
    this._compute.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get computeInput(): PowerpackV2WidgetChangeDefinitionRequestQueryRetentionQueryCompute | undefined {
    return this._compute.internalValue;
  }

  // group_by - computed: false, optional: true, required: false
  private _groupBy = new PowerpackV2WidgetCohortDefinitionRequestQueryGroupByList(this, "group_by", false);
  public get groupBy() {
    return this._groupBy;
  }
  public putGroupBy(value: PowerpackV2WidgetChangeDefinitionRequestQueryRetentionQueryGroupBy[] | cdktn.IResolvable) {
    this._groupBy.internalValue = value;
  }
  public resetGroupBy() {
    this._groupBy.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get groupByInput(): PowerpackV2WidgetChangeDefinitionRequestQueryRetentionQueryGroupBy[] | cdktn.IResolvable | undefined {
    return this._groupBy.internalValue;
  }

  // search - computed: false, optional: false, required: true
  private _search = new PowerpackV2WidgetCohortDefinitionRequestQuerySearchOutputReference(this, "search");
  public get search() {
    return this._search;
  }
  public putSearch(value: PowerpackV2WidgetChangeDefinitionRequestQueryRetentionQuerySearch) {
    this._search.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get searchInput(): PowerpackV2WidgetChangeDefinitionRequestQueryRetentionQuerySearch | undefined {
    return this._search.internalValue;
  }
}
export interface PowerpackV2WidgetChangeDefinitionRequestQuerySloQuery {
  /**
  * Additional filters applied to the SLO query.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#additional_query_filters PowerpackV2#additional_query_filters}
  */
  readonly additionalQueryFilters?: string;
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#cross_org_uuids PowerpackV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for SLO queries. Valid values are `slo`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#data_source PowerpackV2#data_source}
  */
  readonly dataSource: string;
  /**
  * Group mode to query measures. Valid values are `overall`, `components`. Defaults to `"overall"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#group_mode PowerpackV2#group_mode}
  */
  readonly groupMode?: string;
  /**
  * SLO measures queries. Valid values are `good_events`, `bad_events`, `good_minutes`, `bad_minutes`, `slo_status`, `error_budget_remaining`, `burn_rate`, `error_budget_burndown`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#measure PowerpackV2#measure}
  */
  readonly measure: string;
  /**
  * The name of query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name?: string;
  /**
  * ID of an SLO to query measures.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#slo_id PowerpackV2#slo_id}
  */
  readonly sloId: string;
  /**
  * type of the SLO to query. Valid values are `metric`, `monitor`, `time_slice`. Defaults to `"metric"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#slo_query_type PowerpackV2#slo_query_type}
  */
  readonly sloQueryType?: string;
}

export function powerpackV2WidgetChangeDefinitionRequestQuerySloQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQuerySloQueryOutputReference | PowerpackV2WidgetChangeDefinitionRequestQuerySloQuery): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    additional_query_filters: cdktn.stringToTerraform(struct!.additionalQueryFilters),
    cross_org_uuids: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.crossOrgUuids),
    data_source: cdktn.stringToTerraform(struct!.dataSource),
    group_mode: cdktn.stringToTerraform(struct!.groupMode),
    measure: cdktn.stringToTerraform(struct!.measure),
    name: cdktn.stringToTerraform(struct!.name),
    slo_id: cdktn.stringToTerraform(struct!.sloId),
    slo_query_type: cdktn.stringToTerraform(struct!.sloQueryType),
  }
}


export function powerpackV2WidgetChangeDefinitionRequestQuerySloQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQuerySloQueryOutputReference | PowerpackV2WidgetChangeDefinitionRequestQuerySloQuery): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    additional_query_filters: {
      value: cdktn.stringToHclTerraform(struct!.additionalQueryFilters),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    cross_org_uuids: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.crossOrgUuids),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    data_source: {
      value: cdktn.stringToHclTerraform(struct!.dataSource),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    group_mode: {
      value: cdktn.stringToHclTerraform(struct!.groupMode),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    measure: {
      value: cdktn.stringToHclTerraform(struct!.measure),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    name: {
      value: cdktn.stringToHclTerraform(struct!.name),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    slo_id: {
      value: cdktn.stringToHclTerraform(struct!.sloId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    slo_query_type: {
      value: cdktn.stringToHclTerraform(struct!.sloQueryType),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class PowerpackV2WidgetChangeDefinitionRequestQuerySloQueryOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): PowerpackV2WidgetChangeDefinitionRequestQuerySloQuery | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._additionalQueryFilters !== undefined) {
      hasAnyValues = true;
      internalValueResult.additionalQueryFilters = this._additionalQueryFilters;
    }
    if (this._crossOrgUuids !== undefined) {
      hasAnyValues = true;
      internalValueResult.crossOrgUuids = this._crossOrgUuids;
    }
    if (this._dataSource !== undefined) {
      hasAnyValues = true;
      internalValueResult.dataSource = this._dataSource;
    }
    if (this._groupMode !== undefined) {
      hasAnyValues = true;
      internalValueResult.groupMode = this._groupMode;
    }
    if (this._measure !== undefined) {
      hasAnyValues = true;
      internalValueResult.measure = this._measure;
    }
    if (this._name !== undefined) {
      hasAnyValues = true;
      internalValueResult.name = this._name;
    }
    if (this._sloId !== undefined) {
      hasAnyValues = true;
      internalValueResult.sloId = this._sloId;
    }
    if (this._sloQueryType !== undefined) {
      hasAnyValues = true;
      internalValueResult.sloQueryType = this._sloQueryType;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: PowerpackV2WidgetChangeDefinitionRequestQuerySloQuery | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._additionalQueryFilters = undefined;
      this._crossOrgUuids = undefined;
      this._dataSource = undefined;
      this._groupMode = undefined;
      this._measure = undefined;
      this._name = undefined;
      this._sloId = undefined;
      this._sloQueryType = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._additionalQueryFilters = value.additionalQueryFilters;
      this._crossOrgUuids = value.crossOrgUuids;
      this._dataSource = value.dataSource;
      this._groupMode = value.groupMode;
      this._measure = value.measure;
      this._name = value.name;
      this._sloId = value.sloId;
      this._sloQueryType = value.sloQueryType;
    }
  }

  // additional_query_filters - computed: false, optional: true, required: false
  private _additionalQueryFilters?: string; 
  public get additionalQueryFilters() {
    return this.getStringAttribute('additional_query_filters');
  }
  public set additionalQueryFilters(value: string) {
    this._additionalQueryFilters = value;
  }
  public resetAdditionalQueryFilters() {
    this._additionalQueryFilters = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get additionalQueryFiltersInput() {
    return this._additionalQueryFilters;
  }

  // cross_org_uuids - computed: false, optional: true, required: false
  private _crossOrgUuids?: string[]; 
  public get crossOrgUuids() {
    return this.getListAttribute('cross_org_uuids');
  }
  public set crossOrgUuids(value: string[]) {
    this._crossOrgUuids = value;
  }
  public resetCrossOrgUuids() {
    this._crossOrgUuids = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get crossOrgUuidsInput() {
    return this._crossOrgUuids;
  }

  // data_source - computed: false, optional: false, required: true
  private _dataSource?: string; 
  public get dataSource() {
    return this.getStringAttribute('data_source');
  }
  public set dataSource(value: string) {
    this._dataSource = value;
  }
  // Temporarily expose input value. Use with caution.
  public get dataSourceInput() {
    return this._dataSource;
  }

  // group_mode - computed: false, optional: true, required: false
  private _groupMode?: string; 
  public get groupMode() {
    return this.getStringAttribute('group_mode');
  }
  public set groupMode(value: string) {
    this._groupMode = value;
  }
  public resetGroupMode() {
    this._groupMode = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get groupModeInput() {
    return this._groupMode;
  }

  // measure - computed: false, optional: false, required: true
  private _measure?: string; 
  public get measure() {
    return this.getStringAttribute('measure');
  }
  public set measure(value: string) {
    this._measure = value;
  }
  // Temporarily expose input value. Use with caution.
  public get measureInput() {
    return this._measure;
  }

  // name - computed: false, optional: true, required: false
  private _name?: string; 
  public get name() {
    return this.getStringAttribute('name');
  }
  public set name(value: string) {
    this._name = value;
  }
  public resetName() {
    this._name = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get nameInput() {
    return this._name;
  }

  // slo_id - computed: false, optional: false, required: true
  private _sloId?: string; 
  public get sloId() {
    return this.getStringAttribute('slo_id');
  }
  public set sloId(value: string) {
    this._sloId = value;
  }
  // Temporarily expose input value. Use with caution.
  public get sloIdInput() {
    return this._sloId;
  }

  // slo_query_type - computed: false, optional: true, required: false
  private _sloQueryType?: string; 
  public get sloQueryType() {
    return this.getStringAttribute('slo_query_type');
  }
  public set sloQueryType(value: string) {
    this._sloQueryType = value;
  }
  public resetSloQueryType() {
    this._sloQueryType = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get sloQueryTypeInput() {
    return this._sloQueryType;
  }
}
export interface PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTarget {
  /**
  * End node of the target range.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#end PowerpackV2#end}
  */
  readonly end?: string;
  /**
  * Start node of the target range.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#start PowerpackV2#start}
  */
  readonly start?: string;
  /**
  * Target type.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#type PowerpackV2#type}
  */
  readonly type: string;
  /**
  * Target node value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#value PowerpackV2#value}
  */
  readonly value?: string;
}

export function powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference | PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTarget): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    end: cdktn.stringToTerraform(struct!.end),
    start: cdktn.stringToTerraform(struct!.start),
    type: cdktn.stringToTerraform(struct!.type),
    value: cdktn.stringToTerraform(struct!.value),
  }
}


export function powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference | PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTarget): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    end: {
      value: cdktn.stringToHclTerraform(struct!.end),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    start: {
      value: cdktn.stringToHclTerraform(struct!.start),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    type: {
      value: cdktn.stringToHclTerraform(struct!.type),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    value: {
      value: cdktn.stringToHclTerraform(struct!.value),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTarget | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._end !== undefined) {
      hasAnyValues = true;
      internalValueResult.end = this._end;
    }
    if (this._start !== undefined) {
      hasAnyValues = true;
      internalValueResult.start = this._start;
    }
    if (this._type !== undefined) {
      hasAnyValues = true;
      internalValueResult.type = this._type;
    }
    if (this._value !== undefined) {
      hasAnyValues = true;
      internalValueResult.value = this._value;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTarget | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._end = undefined;
      this._start = undefined;
      this._type = undefined;
      this._value = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._end = value.end;
      this._start = value.start;
      this._type = value.type;
      this._value = value.value;
    }
  }

  // end - computed: false, optional: true, required: false
  private _end?: string; 
  public get end() {
    return this.getStringAttribute('end');
  }
  public set end(value: string) {
    this._end = value;
  }
  public resetEnd() {
    this._end = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get endInput() {
    return this._end;
  }

  // start - computed: false, optional: true, required: false
  private _start?: string; 
  public get start() {
    return this.getStringAttribute('start');
  }
  public set start(value: string) {
    this._start = value;
  }
  public resetStart() {
    this._start = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get startInput() {
    return this._start;
  }

  // type - computed: false, optional: false, required: true
  private _type?: string; 
  public get type() {
    return this.getStringAttribute('type');
  }
  public set type(value: string) {
    this._type = value;
  }
  // Temporarily expose input value. Use with caution.
  public get typeInput() {
    return this._type;
  }

  // value - computed: false, optional: true, required: false
  private _value?: string; 
  public get value() {
    return this.getStringAttribute('value');
  }
  public set value(value: string) {
    this._value = value;
  }
  public resetValue() {
    this._value = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get valueInput() {
    return this._value;
  }
}
export interface PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryCompute {
  /**
  * Aggregation method for the User Journey query. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * Time bucket interval in milliseconds for timeseries queries.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#interval PowerpackV2#interval}
  */
  readonly interval?: number;
  /**
  * Metric for the User Journey computation. Valid values are `__dd.conversion`, `__dd.conversion_rate`, `__dd.time_to_convert`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#metric PowerpackV2#metric}
  */
  readonly metric?: string;
  /**
  * target block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#target PowerpackV2#target}
  */
  readonly target?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTarget;
}

export function powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeOutputReference | PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryCompute): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    aggregation: cdktn.stringToTerraform(struct!.aggregation),
    interval: cdktn.numberToTerraform(struct!.interval),
    metric: cdktn.stringToTerraform(struct!.metric),
    target: powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToTerraform(struct!.target),
  }
}


export function powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeOutputReference | PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryCompute): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    aggregation: {
      value: cdktn.stringToHclTerraform(struct!.aggregation),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    interval: {
      value: cdktn.numberToHclTerraform(struct!.interval),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    metric: {
      value: cdktn.stringToHclTerraform(struct!.metric),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    target: {
      value: powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToHclTerraform(struct!.target),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryCompute | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._aggregation !== undefined) {
      hasAnyValues = true;
      internalValueResult.aggregation = this._aggregation;
    }
    if (this._interval !== undefined) {
      hasAnyValues = true;
      internalValueResult.interval = this._interval;
    }
    if (this._metric !== undefined) {
      hasAnyValues = true;
      internalValueResult.metric = this._metric;
    }
    if (this._target?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.target = this._target?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryCompute | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._aggregation = undefined;
      this._interval = undefined;
      this._metric = undefined;
      this._target.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._aggregation = value.aggregation;
      this._interval = value.interval;
      this._metric = value.metric;
      this._target.internalValue = value.target;
    }
  }

  // aggregation - computed: false, optional: false, required: true
  private _aggregation?: string; 
  public get aggregation() {
    return this.getStringAttribute('aggregation');
  }
  public set aggregation(value: string) {
    this._aggregation = value;
  }
  // Temporarily expose input value. Use with caution.
  public get aggregationInput() {
    return this._aggregation;
  }

  // interval - computed: false, optional: true, required: false
  private _interval?: number; 
  public get interval() {
    return this.getNumberAttribute('interval');
  }
  public set interval(value: number) {
    this._interval = value;
  }
  public resetInterval() {
    this._interval = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get intervalInput() {
    return this._interval;
  }

  // metric - computed: false, optional: true, required: false
  private _metric?: string; 
  public get metric() {
    return this.getStringAttribute('metric');
  }
  public set metric(value: string) {
    this._metric = value;
  }
  public resetMetric() {
    this._metric = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get metricInput() {
    return this._metric;
  }

  // target - computed: false, optional: true, required: false
  private _target = new PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference(this, "target");
  public get target() {
    return this._target;
  }
  public putTarget(value: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTarget) {
    this._target.internalValue = value;
  }
  public resetTarget() {
    this._target.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get targetInput() {
    return this._target.internalValue;
  }
}
export interface PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryGroupBySort {
  /**
  * The aggregation methods for the event platform queries. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The metric used for sorting group by results.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#metric PowerpackV2#metric}
  */
  readonly metric?: string;
  /**
  * Direction of sort. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#order PowerpackV2#order}
  */
  readonly order?: string;
}

export function powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryGroupBySortToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryGroupBySort): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToTerraform(struct);
}

export function powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryGroupBySortToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryGroupBySort): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToHclTerraform(struct);
}
export interface PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryGroupByTarget {
  /**
  * End node of the target range.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#end PowerpackV2#end}
  */
  readonly end?: string;
  /**
  * Start node of the target range.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#start PowerpackV2#start}
  */
  readonly start?: string;
  /**
  * Target type.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#type PowerpackV2#type}
  */
  readonly type: string;
  /**
  * Target node value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#value PowerpackV2#value}
  */
  readonly value?: string;
}

export function powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryGroupByTargetToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference | PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryGroupByTarget): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToTerraform(struct);
}

export function powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryGroupByTargetToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference | PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryGroupByTarget): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToHclTerraform(struct);
}
export interface PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryGroupBy {
  /**
  * Facet name to group by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#facet PowerpackV2#facet}
  */
  readonly facet: string;
  /**
  * Maximum number of groups to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#limit PowerpackV2#limit}
  */
  readonly limit?: number;
  /**
  * Whether to exclude events missing the group-by facet.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#should_exclude_missing PowerpackV2#should_exclude_missing}
  */
  readonly shouldExcludeMissing?: boolean | cdktn.IResolvable;
  /**
  * sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#sort PowerpackV2#sort}
  */
  readonly sort?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryGroupBySort;
  /**
  * target block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#target PowerpackV2#target}
  */
  readonly target?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryGroupByTarget;
}

export function powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryGroupByToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryGroupBy | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    facet: cdktn.stringToTerraform(struct!.facet),
    limit: cdktn.numberToTerraform(struct!.limit),
    should_exclude_missing: cdktn.booleanToTerraform(struct!.shouldExcludeMissing),
    sort: powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToTerraform(struct!.sort),
    target: powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToTerraform(struct!.target),
  }
}


export function powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryGroupByToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryGroupBy | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    facet: {
      value: cdktn.stringToHclTerraform(struct!.facet),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    limit: {
      value: cdktn.numberToHclTerraform(struct!.limit),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    should_exclude_missing: {
      value: cdktn.booleanToHclTerraform(struct!.shouldExcludeMissing),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    sort: {
      value: powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToHclTerraform(struct!.sort),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortList",
    },
    target: {
      value: powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToHclTerraform(struct!.target),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryGroupByOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryGroupBy | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._facet !== undefined) {
      hasAnyValues = true;
      internalValueResult.facet = this._facet;
    }
    if (this._limit !== undefined) {
      hasAnyValues = true;
      internalValueResult.limit = this._limit;
    }
    if (this._shouldExcludeMissing !== undefined) {
      hasAnyValues = true;
      internalValueResult.shouldExcludeMissing = this._shouldExcludeMissing;
    }
    if (this._sort?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.sort = this._sort?.internalValue;
    }
    if (this._target?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.target = this._target?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryGroupBy | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._facet = undefined;
      this._limit = undefined;
      this._shouldExcludeMissing = undefined;
      this._sort.internalValue = undefined;
      this._target.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._facet = value.facet;
      this._limit = value.limit;
      this._shouldExcludeMissing = value.shouldExcludeMissing;
      this._sort.internalValue = value.sort;
      this._target.internalValue = value.target;
    }
  }

  // facet - computed: false, optional: false, required: true
  private _facet?: string; 
  public get facet() {
    return this.getStringAttribute('facet');
  }
  public set facet(value: string) {
    this._facet = value;
  }
  // Temporarily expose input value. Use with caution.
  public get facetInput() {
    return this._facet;
  }

  // limit - computed: false, optional: true, required: false
  private _limit?: number; 
  public get limit() {
    return this.getNumberAttribute('limit');
  }
  public set limit(value: number) {
    this._limit = value;
  }
  public resetLimit() {
    this._limit = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get limitInput() {
    return this._limit;
  }

  // should_exclude_missing - computed: false, optional: true, required: false
  private _shouldExcludeMissing?: boolean | cdktn.IResolvable; 
  public get shouldExcludeMissing() {
    return this.getBooleanAttribute('should_exclude_missing');
  }
  public set shouldExcludeMissing(value: boolean | cdktn.IResolvable) {
    this._shouldExcludeMissing = value;
  }
  public resetShouldExcludeMissing() {
    this._shouldExcludeMissing = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get shouldExcludeMissingInput() {
    return this._shouldExcludeMissing;
  }

  // sort - computed: false, optional: true, required: false
  private _sort = new PowerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference(this, "sort");
  public get sort() {
    return this._sort;
  }
  public putSort(value: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryGroupBySort) {
    this._sort.internalValue = value;
  }
  public resetSort() {
    this._sort.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get sortInput(): PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryGroupBySort | undefined {
    return this._sort.internalValue;
  }

  // target - computed: false, optional: true, required: false
  private _target = new PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference(this, "target");
  public get target() {
    return this._target;
  }
  public putTarget(value: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryGroupByTarget) {
    this._target.internalValue = value;
  }
  public resetTarget() {
    this._target.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get targetInput(): PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryGroupByTarget | undefined {
    return this._target.internalValue;
  }
}

export class PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryGroupByList extends cdktn.ComplexList {
  public internalValue? : PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryGroupBy[] | cdktn.IResolvable

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean) {
    super(terraformResource, terraformAttribute, wrapsSet);
  }

  /**
  * @param index the index of the item to return
  */
  public get(index: number): PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryGroupByOutputReference {
    return new PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryGroupByOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersAccount {
  /**
  * The name of the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name?: string;
  /**
  * The query string for the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query PowerpackV2#query}
  */
  readonly query?: string;
}

export function powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersAccountToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersAccount | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersAccountToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersAccount | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersSegment {
  /**
  * The name of the segment subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name?: string;
  /**
  * The unique identifier of the segment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#segment_id PowerpackV2#segment_id}
  */
  readonly segmentId?: string;
}

export function powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersSegmentToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersSegment | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToTerraform(struct);
}

export function powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersSegmentToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersSegment | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToHclTerraform(struct);
}
export interface PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersUser {
  /**
  * The name of the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name?: string;
  /**
  * The query string for the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query PowerpackV2#query}
  */
  readonly query?: string;
}

export function powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersUserToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersUser | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersUserToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersUser | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFilters {
  /**
  * An optional filter condition applied to the audience subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#filter_condition PowerpackV2#filter_condition}
  */
  readonly filterCondition?: string;
  /**
  * account block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#account PowerpackV2#account}
  */
  readonly account?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersAccount[] | cdktn.IResolvable;
  /**
  * segment block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#segment PowerpackV2#segment}
  */
  readonly segment?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersSegment[] | cdktn.IResolvable;
  /**
  * user block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#user PowerpackV2#user}
  */
  readonly user?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersUser[] | cdktn.IResolvable;
}

export function powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFilters): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToTerraform(struct);
}

export function powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFilters): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToHclTerraform(struct);
}
export interface PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterTarget {
  /**
  * End node of the target range.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#end PowerpackV2#end}
  */
  readonly end?: string;
  /**
  * Start node of the target range.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#start PowerpackV2#start}
  */
  readonly start?: string;
  /**
  * Target type.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#type PowerpackV2#type}
  */
  readonly type: string;
  /**
  * Target node value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#value PowerpackV2#value}
  */
  readonly value?: string;
}

export function powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterTargetToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference | PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterTarget): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToTerraform(struct);
}

export function powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterTargetToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference | PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterTarget): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToHclTerraform(struct);
}
export interface PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilter {
  /**
  * Graph filter name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name?: string;
  /**
  * Graph filter operator.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#operator PowerpackV2#operator}
  */
  readonly operator?: string;
  /**
  * Graph filter value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#value PowerpackV2#value}
  */
  readonly value?: number;
  /**
  * target block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#target PowerpackV2#target}
  */
  readonly target?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterTarget;
}

export function powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilter | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    name: cdktn.stringToTerraform(struct!.name),
    operator: cdktn.stringToTerraform(struct!.operator),
    value: cdktn.numberToTerraform(struct!.value),
    target: powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToTerraform(struct!.target),
  }
}


export function powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilter | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    name: {
      value: cdktn.stringToHclTerraform(struct!.name),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    operator: {
      value: cdktn.stringToHclTerraform(struct!.operator),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    value: {
      value: cdktn.numberToHclTerraform(struct!.value),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    target: {
      value: powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToHclTerraform(struct!.target),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilter | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._name !== undefined) {
      hasAnyValues = true;
      internalValueResult.name = this._name;
    }
    if (this._operator !== undefined) {
      hasAnyValues = true;
      internalValueResult.operator = this._operator;
    }
    if (this._value !== undefined) {
      hasAnyValues = true;
      internalValueResult.value = this._value;
    }
    if (this._target?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.target = this._target?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilter | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._name = undefined;
      this._operator = undefined;
      this._value = undefined;
      this._target.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._name = value.name;
      this._operator = value.operator;
      this._value = value.value;
      this._target.internalValue = value.target;
    }
  }

  // name - computed: false, optional: true, required: false
  private _name?: string; 
  public get name() {
    return this.getStringAttribute('name');
  }
  public set name(value: string) {
    this._name = value;
  }
  public resetName() {
    this._name = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get nameInput() {
    return this._name;
  }

  // operator - computed: false, optional: true, required: false
  private _operator?: string; 
  public get operator() {
    return this.getStringAttribute('operator');
  }
  public set operator(value: string) {
    this._operator = value;
  }
  public resetOperator() {
    this._operator = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get operatorInput() {
    return this._operator;
  }

  // value - computed: false, optional: true, required: false
  private _value?: number; 
  public get value() {
    return this.getNumberAttribute('value');
  }
  public set value(value: number) {
    this._value = value;
  }
  public resetValue() {
    this._value = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get valueInput() {
    return this._value;
  }

  // target - computed: false, optional: true, required: false
  private _target = new PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference(this, "target");
  public get target() {
    return this._target;
  }
  public putTarget(value: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterTarget) {
    this._target.internalValue = value;
  }
  public resetTarget() {
    this._target.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get targetInput(): PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterTarget | undefined {
    return this._target.internalValue;
  }
}

export class PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterList extends cdktn.ComplexList {
  public internalValue? : PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilter[] | cdktn.IResolvable

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean) {
    super(terraformResource, terraformAttribute, wrapsSet);
  }

  /**
  * @param index the index of the item to return
  */
  public get(index: number): PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterOutputReference {
    return new PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFilters {
  /**
  * String filter for the user journey search.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#string_filter PowerpackV2#string_filter}
  */
  readonly stringFilter?: string;
  /**
  * audience_filters block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#audience_filters PowerpackV2#audience_filters}
  */
  readonly audienceFilters?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFilters;
  /**
  * graph_filter block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#graph_filter PowerpackV2#graph_filter}
  */
  readonly graphFilter?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilter[] | cdktn.IResolvable;
}

export function powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersOutputReference | PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFilters): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    string_filter: cdktn.stringToTerraform(struct!.stringFilter),
    audience_filters: powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToTerraform(struct!.audienceFilters),
    graph_filter: cdktn.listMapper(powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterToTerraform, true)(struct!.graphFilter),
  }
}


export function powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersOutputReference | PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFilters): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    string_filter: {
      value: cdktn.stringToHclTerraform(struct!.stringFilter),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    audience_filters: {
      value: powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToHclTerraform(struct!.audienceFilters),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersList",
    },
    graph_filter: {
      value: cdktn.listMapperHcl(powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterToHclTerraform, true)(struct!.graphFilter),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFilters | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._stringFilter !== undefined) {
      hasAnyValues = true;
      internalValueResult.stringFilter = this._stringFilter;
    }
    if (this._audienceFilters?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.audienceFilters = this._audienceFilters?.internalValue;
    }
    if (this._graphFilter?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.graphFilter = this._graphFilter?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFilters | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._stringFilter = undefined;
      this._audienceFilters.internalValue = undefined;
      this._graphFilter.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._stringFilter = value.stringFilter;
      this._audienceFilters.internalValue = value.audienceFilters;
      this._graphFilter.internalValue = value.graphFilter;
    }
  }

  // string_filter - computed: false, optional: true, required: false
  private _stringFilter?: string; 
  public get stringFilter() {
    return this.getStringAttribute('string_filter');
  }
  public set stringFilter(value: string) {
    this._stringFilter = value;
  }
  public resetStringFilter() {
    this._stringFilter = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get stringFilterInput() {
    return this._stringFilter;
  }

  // audience_filters - computed: false, optional: true, required: false
  private _audienceFilters = new PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference(this, "audience_filters");
  public get audienceFilters() {
    return this._audienceFilters;
  }
  public putAudienceFilters(value: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFilters) {
    this._audienceFilters.internalValue = value;
  }
  public resetAudienceFilters() {
    this._audienceFilters.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get audienceFiltersInput(): PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFilters | undefined {
    return this._audienceFilters.internalValue;
  }

  // graph_filter - computed: false, optional: true, required: false
  private _graphFilter = new PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterList(this, "graph_filter", false);
  public get graphFilter() {
    return this._graphFilter;
  }
  public putGraphFilter(value: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilter[] | cdktn.IResolvable) {
    this._graphFilter.internalValue = value;
  }
  public resetGraphFilter() {
    this._graphFilter.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get graphFilterInput() {
    return this._graphFilter.internalValue;
  }
}
export interface PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchJoinKeys {
  /**
  * Primary join key.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#primary PowerpackV2#primary}
  */
  readonly primary: string;
  /**
  * Secondary join keys.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#secondary PowerpackV2#secondary}
  */
  readonly secondary?: string[];
}

export function powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchJoinKeysToTerraform(struct?: PowerpackV2WidgetSankeyDefinitionRequestRumRequestQueryJoinKeysOutputReference | PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchJoinKeys): any {
  return powerpackV2WidgetSankeyDefinitionRequestRumRequestQueryJoinKeysToTerraform(struct);
}

export function powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchJoinKeysToHclTerraform(struct?: PowerpackV2WidgetSankeyDefinitionRequestRumRequestQueryJoinKeysOutputReference | PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchJoinKeys): any {
  return powerpackV2WidgetSankeyDefinitionRequestRumRequestQueryJoinKeysToHclTerraform(struct);
}
export interface PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearch {
  /**
  * Expression describing the journey between nodes.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#expression PowerpackV2#expression}
  */
  readonly expression: string;
  /**
  * JSON object mapping journey node names to Product Analytics base queries.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#node_objects PowerpackV2#node_objects}
  */
  readonly nodeObjects: string;
  /**
  * JSON object mapping journey step names to display aliases.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#step_aliases PowerpackV2#step_aliases}
  */
  readonly stepAliases?: string;
  /**
  * filters block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#filters PowerpackV2#filters}
  */
  readonly filters?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFilters;
  /**
  * join_keys block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#join_keys PowerpackV2#join_keys}
  */
  readonly joinKeys?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchJoinKeys;
}

export function powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchOutputReference | PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearch): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    expression: cdktn.stringToTerraform(struct!.expression),
    node_objects: cdktn.stringToTerraform(struct!.nodeObjects),
    step_aliases: cdktn.stringToTerraform(struct!.stepAliases),
    filters: powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersToTerraform(struct!.filters),
    join_keys: powerpackV2WidgetSankeyDefinitionRequestRumRequestQueryJoinKeysToTerraform(struct!.joinKeys),
  }
}


export function powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchOutputReference | PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearch): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    expression: {
      value: cdktn.stringToHclTerraform(struct!.expression),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    node_objects: {
      value: cdktn.stringToHclTerraform(struct!.nodeObjects),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    step_aliases: {
      value: cdktn.stringToHclTerraform(struct!.stepAliases),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    filters: {
      value: powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersToHclTerraform(struct!.filters),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersList",
    },
    join_keys: {
      value: powerpackV2WidgetSankeyDefinitionRequestRumRequestQueryJoinKeysToHclTerraform(struct!.joinKeys),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetSankeyDefinitionRequestRumRequestQueryJoinKeysList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearch | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._expression !== undefined) {
      hasAnyValues = true;
      internalValueResult.expression = this._expression;
    }
    if (this._nodeObjects !== undefined) {
      hasAnyValues = true;
      internalValueResult.nodeObjects = this._nodeObjects;
    }
    if (this._stepAliases !== undefined) {
      hasAnyValues = true;
      internalValueResult.stepAliases = this._stepAliases;
    }
    if (this._filters?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.filters = this._filters?.internalValue;
    }
    if (this._joinKeys?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.joinKeys = this._joinKeys?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearch | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._expression = undefined;
      this._nodeObjects = undefined;
      this._stepAliases = undefined;
      this._filters.internalValue = undefined;
      this._joinKeys.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._expression = value.expression;
      this._nodeObjects = value.nodeObjects;
      this._stepAliases = value.stepAliases;
      this._filters.internalValue = value.filters;
      this._joinKeys.internalValue = value.joinKeys;
    }
  }

  // expression - computed: false, optional: false, required: true
  private _expression?: string; 
  public get expression() {
    return this.getStringAttribute('expression');
  }
  public set expression(value: string) {
    this._expression = value;
  }
  // Temporarily expose input value. Use with caution.
  public get expressionInput() {
    return this._expression;
  }

  // node_objects - computed: false, optional: false, required: true
  private _nodeObjects?: string; 
  public get nodeObjects() {
    return this.getStringAttribute('node_objects');
  }
  public set nodeObjects(value: string) {
    this._nodeObjects = value;
  }
  // Temporarily expose input value. Use with caution.
  public get nodeObjectsInput() {
    return this._nodeObjects;
  }

  // step_aliases - computed: false, optional: true, required: false
  private _stepAliases?: string; 
  public get stepAliases() {
    return this.getStringAttribute('step_aliases');
  }
  public set stepAliases(value: string) {
    this._stepAliases = value;
  }
  public resetStepAliases() {
    this._stepAliases = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get stepAliasesInput() {
    return this._stepAliases;
  }

  // filters - computed: false, optional: true, required: false
  private _filters = new PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersOutputReference(this, "filters");
  public get filters() {
    return this._filters;
  }
  public putFilters(value: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFilters) {
    this._filters.internalValue = value;
  }
  public resetFilters() {
    this._filters.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get filtersInput() {
    return this._filters.internalValue;
  }

  // join_keys - computed: false, optional: true, required: false
  private _joinKeys = new PowerpackV2WidgetSankeyDefinitionRequestRumRequestQueryJoinKeysOutputReference(this, "join_keys");
  public get joinKeys() {
    return this._joinKeys;
  }
  public putJoinKeys(value: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchJoinKeys) {
    this._joinKeys.internalValue = value;
  }
  public resetJoinKeys() {
    this._joinKeys.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get joinKeysInput(): PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchJoinKeys | undefined {
    return this._joinKeys.internalValue;
  }
}
export interface PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuery {
  /**
  * Data source for User Journey queries. Valid values are `product_analytics_journey`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#data_source PowerpackV2#data_source}
  */
  readonly dataSource: string;
  /**
  * Name of the query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name: string;
  /**
  * compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#compute PowerpackV2#compute}
  */
  readonly compute: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryCompute;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#group_by PowerpackV2#group_by}
  */
  readonly groupBy?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryGroupBy[] | cdktn.IResolvable;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#search PowerpackV2#search}
  */
  readonly search: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearch;
}

export function powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryOutputReference | PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuery): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    data_source: cdktn.stringToTerraform(struct!.dataSource),
    name: cdktn.stringToTerraform(struct!.name),
    compute: powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeToTerraform(struct!.compute),
    group_by: cdktn.listMapper(powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryGroupByToTerraform, true)(struct!.groupBy),
    search: powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchToTerraform(struct!.search),
  }
}


export function powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryOutputReference | PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuery): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    data_source: {
      value: cdktn.stringToHclTerraform(struct!.dataSource),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    name: {
      value: cdktn.stringToHclTerraform(struct!.name),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    compute: {
      value: powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeToHclTerraform(struct!.compute),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeList",
    },
    group_by: {
      value: cdktn.listMapperHcl(powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryGroupByToHclTerraform, true)(struct!.groupBy),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryGroupByList",
    },
    search: {
      value: powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchToHclTerraform(struct!.search),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuery | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._dataSource !== undefined) {
      hasAnyValues = true;
      internalValueResult.dataSource = this._dataSource;
    }
    if (this._name !== undefined) {
      hasAnyValues = true;
      internalValueResult.name = this._name;
    }
    if (this._compute?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.compute = this._compute?.internalValue;
    }
    if (this._groupBy?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.groupBy = this._groupBy?.internalValue;
    }
    if (this._search?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.search = this._search?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuery | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._dataSource = undefined;
      this._name = undefined;
      this._compute.internalValue = undefined;
      this._groupBy.internalValue = undefined;
      this._search.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._dataSource = value.dataSource;
      this._name = value.name;
      this._compute.internalValue = value.compute;
      this._groupBy.internalValue = value.groupBy;
      this._search.internalValue = value.search;
    }
  }

  // data_source - computed: false, optional: false, required: true
  private _dataSource?: string; 
  public get dataSource() {
    return this.getStringAttribute('data_source');
  }
  public set dataSource(value: string) {
    this._dataSource = value;
  }
  // Temporarily expose input value. Use with caution.
  public get dataSourceInput() {
    return this._dataSource;
  }

  // name - computed: false, optional: false, required: true
  private _name?: string; 
  public get name() {
    return this.getStringAttribute('name');
  }
  public set name(value: string) {
    this._name = value;
  }
  // Temporarily expose input value. Use with caution.
  public get nameInput() {
    return this._name;
  }

  // compute - computed: false, optional: false, required: true
  private _compute = new PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeOutputReference(this, "compute");
  public get compute() {
    return this._compute;
  }
  public putCompute(value: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryCompute) {
    this._compute.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get computeInput() {
    return this._compute.internalValue;
  }

  // group_by - computed: false, optional: true, required: false
  private _groupBy = new PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryGroupByList(this, "group_by", false);
  public get groupBy() {
    return this._groupBy;
  }
  public putGroupBy(value: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryGroupBy[] | cdktn.IResolvable) {
    this._groupBy.internalValue = value;
  }
  public resetGroupBy() {
    this._groupBy.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get groupByInput() {
    return this._groupBy.internalValue;
  }

  // search - computed: false, optional: false, required: true
  private _search = new PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchOutputReference(this, "search");
  public get search() {
    return this._search;
  }
  public putSearch(value: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearch) {
    this._search.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get searchInput() {
    return this._search.internalValue;
  }
}
export interface PowerpackV2WidgetChangeDefinitionRequestQuery {
  /**
  * apm_dependency_stats_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#apm_dependency_stats_query PowerpackV2#apm_dependency_stats_query}
  */
  readonly apmDependencyStatsQuery?: PowerpackV2WidgetChangeDefinitionRequestQueryApmDependencyStatsQuery;
  /**
  * apm_metrics_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#apm_metrics_query PowerpackV2#apm_metrics_query}
  */
  readonly apmMetricsQuery?: PowerpackV2WidgetChangeDefinitionRequestQueryApmMetricsQuery;
  /**
  * apm_resource_stats_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#apm_resource_stats_query PowerpackV2#apm_resource_stats_query}
  */
  readonly apmResourceStatsQuery?: PowerpackV2WidgetChangeDefinitionRequestQueryApmResourceStatsQuery;
  /**
  * cloud_cost_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#cloud_cost_query PowerpackV2#cloud_cost_query}
  */
  readonly cloudCostQuery?: PowerpackV2WidgetChangeDefinitionRequestQueryCloudCostQuery;
  /**
  * event_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#event_query PowerpackV2#event_query}
  */
  readonly eventQuery?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQuery;
  /**
  * metric_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#metric_query PowerpackV2#metric_query}
  */
  readonly metricQuery?: PowerpackV2WidgetChangeDefinitionRequestQueryMetricQuery;
  /**
  * process_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#process_query PowerpackV2#process_query}
  */
  readonly processQuery?: PowerpackV2WidgetChangeDefinitionRequestQueryProcessQuery;
  /**
  * product_analytics_extended_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#product_analytics_extended_query PowerpackV2#product_analytics_extended_query}
  */
  readonly productAnalyticsExtendedQuery?: PowerpackV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQuery;
  /**
  * retention_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#retention_query PowerpackV2#retention_query}
  */
  readonly retentionQuery?: PowerpackV2WidgetChangeDefinitionRequestQueryRetentionQuery;
  /**
  * slo_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#slo_query PowerpackV2#slo_query}
  */
  readonly sloQuery?: PowerpackV2WidgetChangeDefinitionRequestQuerySloQuery;
  /**
  * user_journey_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#user_journey_query PowerpackV2#user_journey_query}
  */
  readonly userJourneyQuery?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuery;
}

export function powerpackV2WidgetChangeDefinitionRequestQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQuery | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    apm_dependency_stats_query: powerpackV2WidgetChangeDefinitionRequestQueryApmDependencyStatsQueryToTerraform(struct!.apmDependencyStatsQuery),
    apm_metrics_query: powerpackV2WidgetChangeDefinitionRequestQueryApmMetricsQueryToTerraform(struct!.apmMetricsQuery),
    apm_resource_stats_query: powerpackV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryToTerraform(struct!.apmResourceStatsQuery),
    cloud_cost_query: powerpackV2WidgetChangeDefinitionRequestQueryCloudCostQueryToTerraform(struct!.cloudCostQuery),
    event_query: powerpackV2WidgetChangeDefinitionRequestQueryEventQueryToTerraform(struct!.eventQuery),
    metric_query: powerpackV2WidgetChangeDefinitionRequestQueryMetricQueryToTerraform(struct!.metricQuery),
    process_query: powerpackV2WidgetChangeDefinitionRequestQueryProcessQueryToTerraform(struct!.processQuery),
    product_analytics_extended_query: powerpackV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryToTerraform(struct!.productAnalyticsExtendedQuery),
    retention_query: powerpackV2WidgetChangeDefinitionRequestQueryRetentionQueryToTerraform(struct!.retentionQuery),
    slo_query: powerpackV2WidgetChangeDefinitionRequestQuerySloQueryToTerraform(struct!.sloQuery),
    user_journey_query: powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryToTerraform(struct!.userJourneyQuery),
  }
}


export function powerpackV2WidgetChangeDefinitionRequestQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQuery | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    apm_dependency_stats_query: {
      value: powerpackV2WidgetChangeDefinitionRequestQueryApmDependencyStatsQueryToHclTerraform(struct!.apmDependencyStatsQuery),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetChangeDefinitionRequestQueryApmDependencyStatsQueryList",
    },
    apm_metrics_query: {
      value: powerpackV2WidgetChangeDefinitionRequestQueryApmMetricsQueryToHclTerraform(struct!.apmMetricsQuery),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetChangeDefinitionRequestQueryApmMetricsQueryList",
    },
    apm_resource_stats_query: {
      value: powerpackV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryToHclTerraform(struct!.apmResourceStatsQuery),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryList",
    },
    cloud_cost_query: {
      value: powerpackV2WidgetChangeDefinitionRequestQueryCloudCostQueryToHclTerraform(struct!.cloudCostQuery),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetChangeDefinitionRequestQueryCloudCostQueryList",
    },
    event_query: {
      value: powerpackV2WidgetChangeDefinitionRequestQueryEventQueryToHclTerraform(struct!.eventQuery),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetChangeDefinitionRequestQueryEventQueryList",
    },
    metric_query: {
      value: powerpackV2WidgetChangeDefinitionRequestQueryMetricQueryToHclTerraform(struct!.metricQuery),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetChangeDefinitionRequestQueryMetricQueryList",
    },
    process_query: {
      value: powerpackV2WidgetChangeDefinitionRequestQueryProcessQueryToHclTerraform(struct!.processQuery),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetChangeDefinitionRequestQueryProcessQueryList",
    },
    product_analytics_extended_query: {
      value: powerpackV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryToHclTerraform(struct!.productAnalyticsExtendedQuery),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryList",
    },
    retention_query: {
      value: powerpackV2WidgetChangeDefinitionRequestQueryRetentionQueryToHclTerraform(struct!.retentionQuery),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetChangeDefinitionRequestQueryRetentionQueryList",
    },
    slo_query: {
      value: powerpackV2WidgetChangeDefinitionRequestQuerySloQueryToHclTerraform(struct!.sloQuery),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetChangeDefinitionRequestQuerySloQueryList",
    },
    user_journey_query: {
      value: powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryToHclTerraform(struct!.userJourneyQuery),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class PowerpackV2WidgetChangeDefinitionRequestQueryOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): PowerpackV2WidgetChangeDefinitionRequestQuery | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._apmDependencyStatsQuery?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.apmDependencyStatsQuery = this._apmDependencyStatsQuery?.internalValue;
    }
    if (this._apmMetricsQuery?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.apmMetricsQuery = this._apmMetricsQuery?.internalValue;
    }
    if (this._apmResourceStatsQuery?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.apmResourceStatsQuery = this._apmResourceStatsQuery?.internalValue;
    }
    if (this._cloudCostQuery?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.cloudCostQuery = this._cloudCostQuery?.internalValue;
    }
    if (this._eventQuery?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.eventQuery = this._eventQuery?.internalValue;
    }
    if (this._metricQuery?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.metricQuery = this._metricQuery?.internalValue;
    }
    if (this._processQuery?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.processQuery = this._processQuery?.internalValue;
    }
    if (this._productAnalyticsExtendedQuery?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.productAnalyticsExtendedQuery = this._productAnalyticsExtendedQuery?.internalValue;
    }
    if (this._retentionQuery?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.retentionQuery = this._retentionQuery?.internalValue;
    }
    if (this._sloQuery?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.sloQuery = this._sloQuery?.internalValue;
    }
    if (this._userJourneyQuery?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.userJourneyQuery = this._userJourneyQuery?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: PowerpackV2WidgetChangeDefinitionRequestQuery | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._apmDependencyStatsQuery.internalValue = undefined;
      this._apmMetricsQuery.internalValue = undefined;
      this._apmResourceStatsQuery.internalValue = undefined;
      this._cloudCostQuery.internalValue = undefined;
      this._eventQuery.internalValue = undefined;
      this._metricQuery.internalValue = undefined;
      this._processQuery.internalValue = undefined;
      this._productAnalyticsExtendedQuery.internalValue = undefined;
      this._retentionQuery.internalValue = undefined;
      this._sloQuery.internalValue = undefined;
      this._userJourneyQuery.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._apmDependencyStatsQuery.internalValue = value.apmDependencyStatsQuery;
      this._apmMetricsQuery.internalValue = value.apmMetricsQuery;
      this._apmResourceStatsQuery.internalValue = value.apmResourceStatsQuery;
      this._cloudCostQuery.internalValue = value.cloudCostQuery;
      this._eventQuery.internalValue = value.eventQuery;
      this._metricQuery.internalValue = value.metricQuery;
      this._processQuery.internalValue = value.processQuery;
      this._productAnalyticsExtendedQuery.internalValue = value.productAnalyticsExtendedQuery;
      this._retentionQuery.internalValue = value.retentionQuery;
      this._sloQuery.internalValue = value.sloQuery;
      this._userJourneyQuery.internalValue = value.userJourneyQuery;
    }
  }

  // apm_dependency_stats_query - computed: false, optional: true, required: false
  private _apmDependencyStatsQuery = new PowerpackV2WidgetChangeDefinitionRequestQueryApmDependencyStatsQueryOutputReference(this, "apm_dependency_stats_query");
  public get apmDependencyStatsQuery() {
    return this._apmDependencyStatsQuery;
  }
  public putApmDependencyStatsQuery(value: PowerpackV2WidgetChangeDefinitionRequestQueryApmDependencyStatsQuery) {
    this._apmDependencyStatsQuery.internalValue = value;
  }
  public resetApmDependencyStatsQuery() {
    this._apmDependencyStatsQuery.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get apmDependencyStatsQueryInput() {
    return this._apmDependencyStatsQuery.internalValue;
  }

  // apm_metrics_query - computed: false, optional: true, required: false
  private _apmMetricsQuery = new PowerpackV2WidgetChangeDefinitionRequestQueryApmMetricsQueryOutputReference(this, "apm_metrics_query");
  public get apmMetricsQuery() {
    return this._apmMetricsQuery;
  }
  public putApmMetricsQuery(value: PowerpackV2WidgetChangeDefinitionRequestQueryApmMetricsQuery) {
    this._apmMetricsQuery.internalValue = value;
  }
  public resetApmMetricsQuery() {
    this._apmMetricsQuery.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get apmMetricsQueryInput() {
    return this._apmMetricsQuery.internalValue;
  }

  // apm_resource_stats_query - computed: false, optional: true, required: false
  private _apmResourceStatsQuery = new PowerpackV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryOutputReference(this, "apm_resource_stats_query");
  public get apmResourceStatsQuery() {
    return this._apmResourceStatsQuery;
  }
  public putApmResourceStatsQuery(value: PowerpackV2WidgetChangeDefinitionRequestQueryApmResourceStatsQuery) {
    this._apmResourceStatsQuery.internalValue = value;
  }
  public resetApmResourceStatsQuery() {
    this._apmResourceStatsQuery.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get apmResourceStatsQueryInput() {
    return this._apmResourceStatsQuery.internalValue;
  }

  // cloud_cost_query - computed: false, optional: true, required: false
  private _cloudCostQuery = new PowerpackV2WidgetChangeDefinitionRequestQueryCloudCostQueryOutputReference(this, "cloud_cost_query");
  public get cloudCostQuery() {
    return this._cloudCostQuery;
  }
  public putCloudCostQuery(value: PowerpackV2WidgetChangeDefinitionRequestQueryCloudCostQuery) {
    this._cloudCostQuery.internalValue = value;
  }
  public resetCloudCostQuery() {
    this._cloudCostQuery.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get cloudCostQueryInput() {
    return this._cloudCostQuery.internalValue;
  }

  // event_query - computed: false, optional: true, required: false
  private _eventQuery = new PowerpackV2WidgetChangeDefinitionRequestQueryEventQueryOutputReference(this, "event_query");
  public get eventQuery() {
    return this._eventQuery;
  }
  public putEventQuery(value: PowerpackV2WidgetChangeDefinitionRequestQueryEventQuery) {
    this._eventQuery.internalValue = value;
  }
  public resetEventQuery() {
    this._eventQuery.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get eventQueryInput() {
    return this._eventQuery.internalValue;
  }

  // metric_query - computed: false, optional: true, required: false
  private _metricQuery = new PowerpackV2WidgetChangeDefinitionRequestQueryMetricQueryOutputReference(this, "metric_query");
  public get metricQuery() {
    return this._metricQuery;
  }
  public putMetricQuery(value: PowerpackV2WidgetChangeDefinitionRequestQueryMetricQuery) {
    this._metricQuery.internalValue = value;
  }
  public resetMetricQuery() {
    this._metricQuery.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get metricQueryInput() {
    return this._metricQuery.internalValue;
  }

  // process_query - computed: false, optional: true, required: false
  private _processQuery = new PowerpackV2WidgetChangeDefinitionRequestQueryProcessQueryOutputReference(this, "process_query");
  public get processQuery() {
    return this._processQuery;
  }
  public putProcessQuery(value: PowerpackV2WidgetChangeDefinitionRequestQueryProcessQuery) {
    this._processQuery.internalValue = value;
  }
  public resetProcessQuery() {
    this._processQuery.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get processQueryInput() {
    return this._processQuery.internalValue;
  }

  // product_analytics_extended_query - computed: false, optional: true, required: false
  private _productAnalyticsExtendedQuery = new PowerpackV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryOutputReference(this, "product_analytics_extended_query");
  public get productAnalyticsExtendedQuery() {
    return this._productAnalyticsExtendedQuery;
  }
  public putProductAnalyticsExtendedQuery(value: PowerpackV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQuery) {
    this._productAnalyticsExtendedQuery.internalValue = value;
  }
  public resetProductAnalyticsExtendedQuery() {
    this._productAnalyticsExtendedQuery.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get productAnalyticsExtendedQueryInput() {
    return this._productAnalyticsExtendedQuery.internalValue;
  }

  // retention_query - computed: false, optional: true, required: false
  private _retentionQuery = new PowerpackV2WidgetChangeDefinitionRequestQueryRetentionQueryOutputReference(this, "retention_query");
  public get retentionQuery() {
    return this._retentionQuery;
  }
  public putRetentionQuery(value: PowerpackV2WidgetChangeDefinitionRequestQueryRetentionQuery) {
    this._retentionQuery.internalValue = value;
  }
  public resetRetentionQuery() {
    this._retentionQuery.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get retentionQueryInput() {
    return this._retentionQuery.internalValue;
  }

  // slo_query - computed: false, optional: true, required: false
  private _sloQuery = new PowerpackV2WidgetChangeDefinitionRequestQuerySloQueryOutputReference(this, "slo_query");
  public get sloQuery() {
    return this._sloQuery;
  }
  public putSloQuery(value: PowerpackV2WidgetChangeDefinitionRequestQuerySloQuery) {
    this._sloQuery.internalValue = value;
  }
  public resetSloQuery() {
    this._sloQuery.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get sloQueryInput() {
    return this._sloQuery.internalValue;
  }

  // user_journey_query - computed: false, optional: true, required: false
  private _userJourneyQuery = new PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryOutputReference(this, "user_journey_query");
  public get userJourneyQuery() {
    return this._userJourneyQuery;
  }
  public putUserJourneyQuery(value: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuery) {
    this._userJourneyQuery.internalValue = value;
  }
  public resetUserJourneyQuery() {
    this._userJourneyQuery.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get userJourneyQueryInput() {
    return this._userJourneyQuery.internalValue;
  }
}

export class PowerpackV2WidgetChangeDefinitionRequestQueryList extends cdktn.ComplexList {
  public internalValue? : PowerpackV2WidgetChangeDefinitionRequestQuery[] | cdktn.IResolvable

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean) {
    super(terraformResource, terraformAttribute, wrapsSet);
  }

  /**
  * @param index the index of the item to return
  */
  public get(index: number): PowerpackV2WidgetChangeDefinitionRequestQueryOutputReference {
    return new PowerpackV2WidgetChangeDefinitionRequestQueryOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface PowerpackV2WidgetChangeDefinitionRequestRumQueryComputeQuery {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#facet PowerpackV2#facet}
  */
  readonly facet?: string;
  /**
  * Define the time interval in seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#interval PowerpackV2#interval}
  */
  readonly interval?: number;
}

export function powerpackV2WidgetChangeDefinitionRequestRumQueryComputeQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | PowerpackV2WidgetChangeDefinitionRequestRumQueryComputeQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryComputeQueryToTerraform(struct);
}

export function powerpackV2WidgetChangeDefinitionRequestRumQueryComputeQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | PowerpackV2WidgetChangeDefinitionRequestRumQueryComputeQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryComputeQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetChangeDefinitionRequestRumQueryGroupBySortQuery {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#facet PowerpackV2#facet}
  */
  readonly facet?: string;
  /**
  * Widget sorting methods. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#order PowerpackV2#order}
  */
  readonly order: string;
}

export function powerpackV2WidgetChangeDefinitionRequestRumQueryGroupBySortQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | PowerpackV2WidgetChangeDefinitionRequestRumQueryGroupBySortQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToTerraform(struct);
}

export function powerpackV2WidgetChangeDefinitionRequestRumQueryGroupBySortQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | PowerpackV2WidgetChangeDefinitionRequestRumQueryGroupBySortQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetChangeDefinitionRequestRumQueryGroupBy {
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#facet PowerpackV2#facet}
  */
  readonly facet?: string;
  /**
  * The maximum number of items in the group.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#limit PowerpackV2#limit}
  */
  readonly limit?: number;
  /**
  * sort_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#sort_query PowerpackV2#sort_query}
  */
  readonly sortQuery?: PowerpackV2WidgetChangeDefinitionRequestRumQueryGroupBySortQuery;
}

export function powerpackV2WidgetChangeDefinitionRequestRumQueryGroupByToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestRumQueryGroupBy | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryGroupByToTerraform(struct);
}

export function powerpackV2WidgetChangeDefinitionRequestRumQueryGroupByToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestRumQueryGroupBy | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryGroupByToHclTerraform(struct);
}
export interface PowerpackV2WidgetChangeDefinitionRequestRumQueryMultiCompute {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#facet PowerpackV2#facet}
  */
  readonly facet?: string;
  /**
  * Define the time interval in seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#interval PowerpackV2#interval}
  */
  readonly interval?: number;
}

export function powerpackV2WidgetChangeDefinitionRequestRumQueryMultiComputeToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestRumQueryMultiCompute | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryMultiComputeToTerraform(struct);
}

export function powerpackV2WidgetChangeDefinitionRequestRumQueryMultiComputeToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestRumQueryMultiCompute | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryMultiComputeToHclTerraform(struct);
}
export interface PowerpackV2WidgetChangeDefinitionRequestRumQuery {
  /**
  * A comma separated-list of index names. Use `*` to query all indexes at once. [Multiple Indexes](https://docs.datadoghq.com/logs/indexes/#multiple-indexes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#index PowerpackV2#index}
  */
  readonly index: string;
  /**
  * The search query to use.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#search_query PowerpackV2#search_query}
  */
  readonly searchQuery?: string;
  /**
  * compute_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#compute_query PowerpackV2#compute_query}
  */
  readonly computeQuery?: PowerpackV2WidgetChangeDefinitionRequestRumQueryComputeQuery;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#group_by PowerpackV2#group_by}
  */
  readonly groupBy?: PowerpackV2WidgetChangeDefinitionRequestRumQueryGroupBy[] | cdktn.IResolvable;
  /**
  * multi_compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#multi_compute PowerpackV2#multi_compute}
  */
  readonly multiCompute?: PowerpackV2WidgetChangeDefinitionRequestRumQueryMultiCompute[] | cdktn.IResolvable;
}

export function powerpackV2WidgetChangeDefinitionRequestRumQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestApmQueryOutputReference | PowerpackV2WidgetChangeDefinitionRequestRumQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryToTerraform(struct);
}

export function powerpackV2WidgetChangeDefinitionRequestRumQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestApmQueryOutputReference | PowerpackV2WidgetChangeDefinitionRequestRumQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetChangeDefinitionRequestSecurityQueryComputeQuery {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#facet PowerpackV2#facet}
  */
  readonly facet?: string;
  /**
  * Define the time interval in seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#interval PowerpackV2#interval}
  */
  readonly interval?: number;
}

export function powerpackV2WidgetChangeDefinitionRequestSecurityQueryComputeQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | PowerpackV2WidgetChangeDefinitionRequestSecurityQueryComputeQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryComputeQueryToTerraform(struct);
}

export function powerpackV2WidgetChangeDefinitionRequestSecurityQueryComputeQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | PowerpackV2WidgetChangeDefinitionRequestSecurityQueryComputeQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryComputeQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetChangeDefinitionRequestSecurityQueryGroupBySortQuery {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#facet PowerpackV2#facet}
  */
  readonly facet?: string;
  /**
  * Widget sorting methods. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#order PowerpackV2#order}
  */
  readonly order: string;
}

export function powerpackV2WidgetChangeDefinitionRequestSecurityQueryGroupBySortQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | PowerpackV2WidgetChangeDefinitionRequestSecurityQueryGroupBySortQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToTerraform(struct);
}

export function powerpackV2WidgetChangeDefinitionRequestSecurityQueryGroupBySortQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | PowerpackV2WidgetChangeDefinitionRequestSecurityQueryGroupBySortQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetChangeDefinitionRequestSecurityQueryGroupBy {
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#facet PowerpackV2#facet}
  */
  readonly facet?: string;
  /**
  * The maximum number of items in the group.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#limit PowerpackV2#limit}
  */
  readonly limit?: number;
  /**
  * sort_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#sort_query PowerpackV2#sort_query}
  */
  readonly sortQuery?: PowerpackV2WidgetChangeDefinitionRequestSecurityQueryGroupBySortQuery;
}

export function powerpackV2WidgetChangeDefinitionRequestSecurityQueryGroupByToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestSecurityQueryGroupBy | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryGroupByToTerraform(struct);
}

export function powerpackV2WidgetChangeDefinitionRequestSecurityQueryGroupByToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestSecurityQueryGroupBy | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryGroupByToHclTerraform(struct);
}
export interface PowerpackV2WidgetChangeDefinitionRequestSecurityQueryMultiCompute {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#facet PowerpackV2#facet}
  */
  readonly facet?: string;
  /**
  * Define the time interval in seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#interval PowerpackV2#interval}
  */
  readonly interval?: number;
}

export function powerpackV2WidgetChangeDefinitionRequestSecurityQueryMultiComputeToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestSecurityQueryMultiCompute | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryMultiComputeToTerraform(struct);
}

export function powerpackV2WidgetChangeDefinitionRequestSecurityQueryMultiComputeToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestSecurityQueryMultiCompute | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryMultiComputeToHclTerraform(struct);
}
export interface PowerpackV2WidgetChangeDefinitionRequestSecurityQuery {
  /**
  * A comma separated-list of index names. Use `*` to query all indexes at once. [Multiple Indexes](https://docs.datadoghq.com/logs/indexes/#multiple-indexes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#index PowerpackV2#index}
  */
  readonly index: string;
  /**
  * The search query to use.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#search_query PowerpackV2#search_query}
  */
  readonly searchQuery?: string;
  /**
  * compute_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#compute_query PowerpackV2#compute_query}
  */
  readonly computeQuery?: PowerpackV2WidgetChangeDefinitionRequestSecurityQueryComputeQuery;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#group_by PowerpackV2#group_by}
  */
  readonly groupBy?: PowerpackV2WidgetChangeDefinitionRequestSecurityQueryGroupBy[] | cdktn.IResolvable;
  /**
  * multi_compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#multi_compute PowerpackV2#multi_compute}
  */
  readonly multiCompute?: PowerpackV2WidgetChangeDefinitionRequestSecurityQueryMultiCompute[] | cdktn.IResolvable;
}

export function powerpackV2WidgetChangeDefinitionRequestSecurityQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestApmQueryOutputReference | PowerpackV2WidgetChangeDefinitionRequestSecurityQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryToTerraform(struct);
}

export function powerpackV2WidgetChangeDefinitionRequestSecurityQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestApmQueryOutputReference | PowerpackV2WidgetChangeDefinitionRequestSecurityQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetChangeDefinitionRequest {
  /**
  * Whether to show absolute or relative change. Valid values are `absolute`, `relative`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#change_type PowerpackV2#change_type}
  */
  readonly changeType?: string;
  /**
  * Choose from when to compare current data to. Valid values are `hour_before`, `day_before`, `week_before`, `month_before`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#compare_to PowerpackV2#compare_to}
  */
  readonly compareTo?: string;
  /**
  * A Boolean indicating whether an increase in the value is good (displayed in green) or not (displayed in red).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#increase_good PowerpackV2#increase_good}
  */
  readonly increaseGood?: boolean | cdktn.IResolvable;
  /**
  * What to order by. Valid values are `change`, `name`, `present`, `past`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#order_by PowerpackV2#order_by}
  */
  readonly orderBy?: string;
  /**
  * Widget sorting method. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#order_dir PowerpackV2#order_dir}
  */
  readonly orderDir?: string;
  /**
  * The metric query to use for this widget. **Deprecated.** Use queries and formulas instead.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#q PowerpackV2#q}
  */
  readonly q?: string;
  /**
  * If set to `true`, displays the current value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#show_present PowerpackV2#show_present}
  */
  readonly showPresent?: boolean | cdktn.IResolvable;
  /**
  * apm_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#apm_query PowerpackV2#apm_query}
  */
  readonly apmQuery?: PowerpackV2WidgetChangeDefinitionRequestApmQuery;
  /**
  * formula block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#formula PowerpackV2#formula}
  */
  readonly formula?: PowerpackV2WidgetChangeDefinitionRequestFormula[] | cdktn.IResolvable;
  /**
  * log_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#log_query PowerpackV2#log_query}
  */
  readonly logQuery?: PowerpackV2WidgetChangeDefinitionRequestLogQuery;
  /**
  * process_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#process_query PowerpackV2#process_query}
  */
  readonly processQuery?: PowerpackV2WidgetChangeDefinitionRequestProcessQuery;
  /**
  * query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query PowerpackV2#query}
  */
  readonly query?: PowerpackV2WidgetChangeDefinitionRequestQuery[] | cdktn.IResolvable;
  /**
  * rum_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#rum_query PowerpackV2#rum_query}
  */
  readonly rumQuery?: PowerpackV2WidgetChangeDefinitionRequestRumQuery;
  /**
  * security_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#security_query PowerpackV2#security_query}
  */
  readonly securityQuery?: PowerpackV2WidgetChangeDefinitionRequestSecurityQuery;
}

export function powerpackV2WidgetChangeDefinitionRequestToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequest | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    change_type: cdktn.stringToTerraform(struct!.changeType),
    compare_to: cdktn.stringToTerraform(struct!.compareTo),
    increase_good: cdktn.booleanToTerraform(struct!.increaseGood),
    order_by: cdktn.stringToTerraform(struct!.orderBy),
    order_dir: cdktn.stringToTerraform(struct!.orderDir),
    q: cdktn.stringToTerraform(struct!.q),
    show_present: cdktn.booleanToTerraform(struct!.showPresent),
    apm_query: powerpackV2WidgetChangeDefinitionRequestApmQueryToTerraform(struct!.apmQuery),
    formula: cdktn.listMapper(powerpackV2WidgetChangeDefinitionRequestFormulaToTerraform, true)(struct!.formula),
    log_query: powerpackV2WidgetChangeDefinitionRequestApmQueryToTerraform(struct!.logQuery),
    process_query: powerpackV2WidgetChangeDefinitionRequestProcessQueryToTerraform(struct!.processQuery),
    query: cdktn.listMapper(powerpackV2WidgetChangeDefinitionRequestQueryToTerraform, true)(struct!.query),
    rum_query: powerpackV2WidgetChangeDefinitionRequestApmQueryToTerraform(struct!.rumQuery),
    security_query: powerpackV2WidgetChangeDefinitionRequestApmQueryToTerraform(struct!.securityQuery),
  }
}


export function powerpackV2WidgetChangeDefinitionRequestToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequest | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    change_type: {
      value: cdktn.stringToHclTerraform(struct!.changeType),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    compare_to: {
      value: cdktn.stringToHclTerraform(struct!.compareTo),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    increase_good: {
      value: cdktn.booleanToHclTerraform(struct!.increaseGood),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    order_by: {
      value: cdktn.stringToHclTerraform(struct!.orderBy),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    order_dir: {
      value: cdktn.stringToHclTerraform(struct!.orderDir),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    q: {
      value: cdktn.stringToHclTerraform(struct!.q),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    show_present: {
      value: cdktn.booleanToHclTerraform(struct!.showPresent),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    apm_query: {
      value: powerpackV2WidgetChangeDefinitionRequestApmQueryToHclTerraform(struct!.apmQuery),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetChangeDefinitionRequestApmQueryList",
    },
    formula: {
      value: cdktn.listMapperHcl(powerpackV2WidgetChangeDefinitionRequestFormulaToHclTerraform, true)(struct!.formula),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetChangeDefinitionRequestFormulaList",
    },
    log_query: {
      value: powerpackV2WidgetChangeDefinitionRequestApmQueryToHclTerraform(struct!.logQuery),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetChangeDefinitionRequestApmQueryList",
    },
    process_query: {
      value: powerpackV2WidgetChangeDefinitionRequestProcessQueryToHclTerraform(struct!.processQuery),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetChangeDefinitionRequestProcessQueryList",
    },
    query: {
      value: cdktn.listMapperHcl(powerpackV2WidgetChangeDefinitionRequestQueryToHclTerraform, true)(struct!.query),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetChangeDefinitionRequestQueryList",
    },
    rum_query: {
      value: powerpackV2WidgetChangeDefinitionRequestApmQueryToHclTerraform(struct!.rumQuery),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetChangeDefinitionRequestApmQueryList",
    },
    security_query: {
      value: powerpackV2WidgetChangeDefinitionRequestApmQueryToHclTerraform(struct!.securityQuery),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetChangeDefinitionRequestApmQueryList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class PowerpackV2WidgetChangeDefinitionRequestOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): PowerpackV2WidgetChangeDefinitionRequest | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._changeType !== undefined) {
      hasAnyValues = true;
      internalValueResult.changeType = this._changeType;
    }
    if (this._compareTo !== undefined) {
      hasAnyValues = true;
      internalValueResult.compareTo = this._compareTo;
    }
    if (this._increaseGood !== undefined) {
      hasAnyValues = true;
      internalValueResult.increaseGood = this._increaseGood;
    }
    if (this._orderBy !== undefined) {
      hasAnyValues = true;
      internalValueResult.orderBy = this._orderBy;
    }
    if (this._orderDir !== undefined) {
      hasAnyValues = true;
      internalValueResult.orderDir = this._orderDir;
    }
    if (this._q !== undefined) {
      hasAnyValues = true;
      internalValueResult.q = this._q;
    }
    if (this._showPresent !== undefined) {
      hasAnyValues = true;
      internalValueResult.showPresent = this._showPresent;
    }
    if (this._apmQuery?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.apmQuery = this._apmQuery?.internalValue;
    }
    if (this._formula?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.formula = this._formula?.internalValue;
    }
    if (this._logQuery?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.logQuery = this._logQuery?.internalValue;
    }
    if (this._processQuery?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.processQuery = this._processQuery?.internalValue;
    }
    if (this._query?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.query = this._query?.internalValue;
    }
    if (this._rumQuery?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.rumQuery = this._rumQuery?.internalValue;
    }
    if (this._securityQuery?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.securityQuery = this._securityQuery?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: PowerpackV2WidgetChangeDefinitionRequest | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._changeType = undefined;
      this._compareTo = undefined;
      this._increaseGood = undefined;
      this._orderBy = undefined;
      this._orderDir = undefined;
      this._q = undefined;
      this._showPresent = undefined;
      this._apmQuery.internalValue = undefined;
      this._formula.internalValue = undefined;
      this._logQuery.internalValue = undefined;
      this._processQuery.internalValue = undefined;
      this._query.internalValue = undefined;
      this._rumQuery.internalValue = undefined;
      this._securityQuery.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._changeType = value.changeType;
      this._compareTo = value.compareTo;
      this._increaseGood = value.increaseGood;
      this._orderBy = value.orderBy;
      this._orderDir = value.orderDir;
      this._q = value.q;
      this._showPresent = value.showPresent;
      this._apmQuery.internalValue = value.apmQuery;
      this._formula.internalValue = value.formula;
      this._logQuery.internalValue = value.logQuery;
      this._processQuery.internalValue = value.processQuery;
      this._query.internalValue = value.query;
      this._rumQuery.internalValue = value.rumQuery;
      this._securityQuery.internalValue = value.securityQuery;
    }
  }

  // change_type - computed: false, optional: true, required: false
  private _changeType?: string; 
  public get changeType() {
    return this.getStringAttribute('change_type');
  }
  public set changeType(value: string) {
    this._changeType = value;
  }
  public resetChangeType() {
    this._changeType = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get changeTypeInput() {
    return this._changeType;
  }

  // compare_to - computed: false, optional: true, required: false
  private _compareTo?: string; 
  public get compareTo() {
    return this.getStringAttribute('compare_to');
  }
  public set compareTo(value: string) {
    this._compareTo = value;
  }
  public resetCompareTo() {
    this._compareTo = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get compareToInput() {
    return this._compareTo;
  }

  // increase_good - computed: false, optional: true, required: false
  private _increaseGood?: boolean | cdktn.IResolvable; 
  public get increaseGood() {
    return this.getBooleanAttribute('increase_good');
  }
  public set increaseGood(value: boolean | cdktn.IResolvable) {
    this._increaseGood = value;
  }
  public resetIncreaseGood() {
    this._increaseGood = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get increaseGoodInput() {
    return this._increaseGood;
  }

  // order_by - computed: false, optional: true, required: false
  private _orderBy?: string; 
  public get orderBy() {
    return this.getStringAttribute('order_by');
  }
  public set orderBy(value: string) {
    this._orderBy = value;
  }
  public resetOrderBy() {
    this._orderBy = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get orderByInput() {
    return this._orderBy;
  }

  // order_dir - computed: false, optional: true, required: false
  private _orderDir?: string; 
  public get orderDir() {
    return this.getStringAttribute('order_dir');
  }
  public set orderDir(value: string) {
    this._orderDir = value;
  }
  public resetOrderDir() {
    this._orderDir = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get orderDirInput() {
    return this._orderDir;
  }

  // q - computed: false, optional: true, required: false
  private _q?: string; 
  public get q() {
    return this.getStringAttribute('q');
  }
  public set q(value: string) {
    this._q = value;
  }
  public resetQ() {
    this._q = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get qInput() {
    return this._q;
  }

  // show_present - computed: false, optional: true, required: false
  private _showPresent?: boolean | cdktn.IResolvable; 
  public get showPresent() {
    return this.getBooleanAttribute('show_present');
  }
  public set showPresent(value: boolean | cdktn.IResolvable) {
    this._showPresent = value;
  }
  public resetShowPresent() {
    this._showPresent = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get showPresentInput() {
    return this._showPresent;
  }

  // apm_query - computed: false, optional: true, required: false
  private _apmQuery = new PowerpackV2WidgetChangeDefinitionRequestApmQueryOutputReference(this, "apm_query");
  public get apmQuery() {
    return this._apmQuery;
  }
  public putApmQuery(value: PowerpackV2WidgetChangeDefinitionRequestApmQuery) {
    this._apmQuery.internalValue = value;
  }
  public resetApmQuery() {
    this._apmQuery.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get apmQueryInput() {
    return this._apmQuery.internalValue;
  }

  // formula - computed: false, optional: true, required: false
  private _formula = new PowerpackV2WidgetChangeDefinitionRequestFormulaList(this, "formula", false);
  public get formula() {
    return this._formula;
  }
  public putFormula(value: PowerpackV2WidgetChangeDefinitionRequestFormula[] | cdktn.IResolvable) {
    this._formula.internalValue = value;
  }
  public resetFormula() {
    this._formula.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get formulaInput() {
    return this._formula.internalValue;
  }

  // log_query - computed: false, optional: true, required: false
  private _logQuery = new PowerpackV2WidgetChangeDefinitionRequestApmQueryOutputReference(this, "log_query");
  public get logQuery() {
    return this._logQuery;
  }
  public putLogQuery(value: PowerpackV2WidgetChangeDefinitionRequestLogQuery) {
    this._logQuery.internalValue = value;
  }
  public resetLogQuery() {
    this._logQuery.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get logQueryInput(): PowerpackV2WidgetChangeDefinitionRequestLogQuery | undefined {
    return this._logQuery.internalValue;
  }

  // process_query - computed: false, optional: true, required: false
  private _processQuery = new PowerpackV2WidgetChangeDefinitionRequestProcessQueryOutputReference(this, "process_query");
  public get processQuery() {
    return this._processQuery;
  }
  public putProcessQuery(value: PowerpackV2WidgetChangeDefinitionRequestProcessQuery) {
    this._processQuery.internalValue = value;
  }
  public resetProcessQuery() {
    this._processQuery.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get processQueryInput() {
    return this._processQuery.internalValue;
  }

  // query - computed: false, optional: true, required: false
  private _query = new PowerpackV2WidgetChangeDefinitionRequestQueryList(this, "query", false);
  public get query() {
    return this._query;
  }
  public putQuery(value: PowerpackV2WidgetChangeDefinitionRequestQuery[] | cdktn.IResolvable) {
    this._query.internalValue = value;
  }
  public resetQuery() {
    this._query.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get queryInput() {
    return this._query.internalValue;
  }

  // rum_query - computed: false, optional: true, required: false
  private _rumQuery = new PowerpackV2WidgetChangeDefinitionRequestApmQueryOutputReference(this, "rum_query");
  public get rumQuery() {
    return this._rumQuery;
  }
  public putRumQuery(value: PowerpackV2WidgetChangeDefinitionRequestRumQuery) {
    this._rumQuery.internalValue = value;
  }
  public resetRumQuery() {
    this._rumQuery.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get rumQueryInput(): PowerpackV2WidgetChangeDefinitionRequestRumQuery | undefined {
    return this._rumQuery.internalValue;
  }

  // security_query - computed: false, optional: true, required: false
  private _securityQuery = new PowerpackV2WidgetChangeDefinitionRequestApmQueryOutputReference(this, "security_query");
  public get securityQuery() {
    return this._securityQuery;
  }
  public putSecurityQuery(value: PowerpackV2WidgetChangeDefinitionRequestSecurityQuery) {
    this._securityQuery.internalValue = value;
  }
  public resetSecurityQuery() {
    this._securityQuery.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get securityQueryInput(): PowerpackV2WidgetChangeDefinitionRequestSecurityQuery | undefined {
    return this._securityQuery.internalValue;
  }
}

export class PowerpackV2WidgetChangeDefinitionRequestList extends cdktn.ComplexList {
  public internalValue? : PowerpackV2WidgetChangeDefinitionRequest[] | cdktn.IResolvable

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean) {
    super(terraformResource, terraformAttribute, wrapsSet);
  }

  /**
  * @param index the index of the item to return
  */
  public get(index: number): PowerpackV2WidgetChangeDefinitionRequestOutputReference {
    return new PowerpackV2WidgetChangeDefinitionRequestOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface PowerpackV2WidgetChangeDefinitionTimeFixed {
  /**
  * Start time in seconds since epoch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#from PowerpackV2#from}
  */
  readonly from: number;
  /**
  * End time in seconds since epoch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#to PowerpackV2#to}
  */
  readonly to: number;
}

export function powerpackV2WidgetChangeDefinitionTimeFixedToTerraform(struct?: PowerpackV2WidgetNoteDefinitionTimeFixedOutputReference | PowerpackV2WidgetChangeDefinitionTimeFixed): any {
  return powerpackV2WidgetNoteDefinitionTimeFixedToTerraform(struct);
}

export function powerpackV2WidgetChangeDefinitionTimeFixedToHclTerraform(struct?: PowerpackV2WidgetNoteDefinitionTimeFixedOutputReference | PowerpackV2WidgetChangeDefinitionTimeFixed): any {
  return powerpackV2WidgetNoteDefinitionTimeFixedToHclTerraform(struct);
}
export interface PowerpackV2WidgetChangeDefinitionTimeLive {
  /**
  * Unit of the time span. Valid values are `minute`, `hour`, `day`, `week`, `month`, `year`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#unit PowerpackV2#unit}
  */
  readonly unit: string;
  /**
  * Value of the time span.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#value PowerpackV2#value}
  */
  readonly value: number;
}

export function powerpackV2WidgetChangeDefinitionTimeLiveToTerraform(struct?: PowerpackV2WidgetNoteDefinitionTimeLiveOutputReference | PowerpackV2WidgetChangeDefinitionTimeLive): any {
  return powerpackV2WidgetNoteDefinitionTimeLiveToTerraform(struct);
}

export function powerpackV2WidgetChangeDefinitionTimeLiveToHclTerraform(struct?: PowerpackV2WidgetNoteDefinitionTimeLiveOutputReference | PowerpackV2WidgetChangeDefinitionTimeLive): any {
  return powerpackV2WidgetNoteDefinitionTimeLiveToHclTerraform(struct);
}
export interface PowerpackV2WidgetChangeDefinitionTime {
  /**
  * fixed block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#fixed PowerpackV2#fixed}
  */
  readonly fixed?: PowerpackV2WidgetChangeDefinitionTimeFixed;
  /**
  * live block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#live PowerpackV2#live}
  */
  readonly live?: PowerpackV2WidgetChangeDefinitionTimeLive;
}

export function powerpackV2WidgetChangeDefinitionTimeToTerraform(struct?: PowerpackV2WidgetNoteDefinitionTimeOutputReference | PowerpackV2WidgetChangeDefinitionTime): any {
  return powerpackV2WidgetNoteDefinitionTimeToTerraform(struct);
}

export function powerpackV2WidgetChangeDefinitionTimeToHclTerraform(struct?: PowerpackV2WidgetNoteDefinitionTimeOutputReference | PowerpackV2WidgetChangeDefinitionTime): any {
  return powerpackV2WidgetNoteDefinitionTimeToHclTerraform(struct);
}
export interface PowerpackV2WidgetChangeDefinition {
  /**
  * The description of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#description PowerpackV2#description}
  */
  readonly description?: string;
  /**
  * Hide any portion of the widget's timeframe that is incomplete due to cost data not being available.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#hide_incomplete_cost_data PowerpackV2#hide_incomplete_cost_data}
  */
  readonly hideIncompleteCostData?: boolean | cdktn.IResolvable;
  /**
  * The timeframe to use when displaying the widget. Valid values are `1m`, `5m`, `10m`, `15m`, `30m`, `1h`, `4h`, `1d`, `2d`, `1w`, `1mo`, `3mo`, `6mo`, `week_to_date`, `month_to_date`, `1y`, `alert`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#live_span PowerpackV2#live_span}
  */
  readonly liveSpan?: string;
  /**
  * The title of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#title PowerpackV2#title}
  */
  readonly title?: string;
  /**
  * The alignment of the widget's title. Valid values are `center`, `left`, `right`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#title_align PowerpackV2#title_align}
  */
  readonly titleAlign?: string;
  /**
  * The size of the widget's title (defaults to 16).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#title_size PowerpackV2#title_size}
  */
  readonly titleSize?: string;
  /**
  * custom_link block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#custom_link PowerpackV2#custom_link}
  */
  readonly customLink?: PowerpackV2WidgetChangeDefinitionCustomLink[] | cdktn.IResolvable;
  /**
  * request block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#request PowerpackV2#request}
  */
  readonly request?: PowerpackV2WidgetChangeDefinitionRequest[] | cdktn.IResolvable;
  /**
  * time block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#time PowerpackV2#time}
  */
  readonly time?: PowerpackV2WidgetChangeDefinitionTime;
}

export function powerpackV2WidgetChangeDefinitionToTerraform(struct?: PowerpackV2WidgetChangeDefinitionOutputReference | PowerpackV2WidgetChangeDefinition): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    description: cdktn.stringToTerraform(struct!.description),
    hide_incomplete_cost_data: cdktn.booleanToTerraform(struct!.hideIncompleteCostData),
    live_span: cdktn.stringToTerraform(struct!.liveSpan),
    title: cdktn.stringToTerraform(struct!.title),
    title_align: cdktn.stringToTerraform(struct!.titleAlign),
    title_size: cdktn.stringToTerraform(struct!.titleSize),
    custom_link: cdktn.listMapper(powerpackV2WidgetChangeDefinitionCustomLinkToTerraform, true)(struct!.customLink),
    request: cdktn.listMapper(powerpackV2WidgetChangeDefinitionRequestToTerraform, true)(struct!.request),
    time: powerpackV2WidgetNoteDefinitionTimeToTerraform(struct!.time),
  }
}


export function powerpackV2WidgetChangeDefinitionToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionOutputReference | PowerpackV2WidgetChangeDefinition): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    description: {
      value: cdktn.stringToHclTerraform(struct!.description),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    hide_incomplete_cost_data: {
      value: cdktn.booleanToHclTerraform(struct!.hideIncompleteCostData),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    live_span: {
      value: cdktn.stringToHclTerraform(struct!.liveSpan),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    title: {
      value: cdktn.stringToHclTerraform(struct!.title),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    title_align: {
      value: cdktn.stringToHclTerraform(struct!.titleAlign),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    title_size: {
      value: cdktn.stringToHclTerraform(struct!.titleSize),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    custom_link: {
      value: cdktn.listMapperHcl(powerpackV2WidgetChangeDefinitionCustomLinkToHclTerraform, true)(struct!.customLink),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetChangeDefinitionCustomLinkList",
    },
    request: {
      value: cdktn.listMapperHcl(powerpackV2WidgetChangeDefinitionRequestToHclTerraform, true)(struct!.request),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetChangeDefinitionRequestList",
    },
    time: {
      value: powerpackV2WidgetNoteDefinitionTimeToHclTerraform(struct!.time),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetNoteDefinitionTimeList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class PowerpackV2WidgetChangeDefinitionOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): PowerpackV2WidgetChangeDefinition | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._description !== undefined) {
      hasAnyValues = true;
      internalValueResult.description = this._description;
    }
    if (this._hideIncompleteCostData !== undefined) {
      hasAnyValues = true;
      internalValueResult.hideIncompleteCostData = this._hideIncompleteCostData;
    }
    if (this._liveSpan !== undefined) {
      hasAnyValues = true;
      internalValueResult.liveSpan = this._liveSpan;
    }
    if (this._title !== undefined) {
      hasAnyValues = true;
      internalValueResult.title = this._title;
    }
    if (this._titleAlign !== undefined) {
      hasAnyValues = true;
      internalValueResult.titleAlign = this._titleAlign;
    }
    if (this._titleSize !== undefined) {
      hasAnyValues = true;
      internalValueResult.titleSize = this._titleSize;
    }
    if (this._customLink?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.customLink = this._customLink?.internalValue;
    }
    if (this._request?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.request = this._request?.internalValue;
    }
    if (this._time?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.time = this._time?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: PowerpackV2WidgetChangeDefinition | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._description = undefined;
      this._hideIncompleteCostData = undefined;
      this._liveSpan = undefined;
      this._title = undefined;
      this._titleAlign = undefined;
      this._titleSize = undefined;
      this._customLink.internalValue = undefined;
      this._request.internalValue = undefined;
      this._time.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._description = value.description;
      this._hideIncompleteCostData = value.hideIncompleteCostData;
      this._liveSpan = value.liveSpan;
      this._title = value.title;
      this._titleAlign = value.titleAlign;
      this._titleSize = value.titleSize;
      this._customLink.internalValue = value.customLink;
      this._request.internalValue = value.request;
      this._time.internalValue = value.time;
    }
  }

  // description - computed: false, optional: true, required: false
  private _description?: string; 
  public get description() {
    return this.getStringAttribute('description');
  }
  public set description(value: string) {
    this._description = value;
  }
  public resetDescription() {
    this._description = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get descriptionInput() {
    return this._description;
  }

  // hide_incomplete_cost_data - computed: true, optional: true, required: false
  private _hideIncompleteCostData?: boolean | cdktn.IResolvable; 
  public get hideIncompleteCostData() {
    return this.getBooleanAttribute('hide_incomplete_cost_data');
  }
  public set hideIncompleteCostData(value: boolean | cdktn.IResolvable) {
    this._hideIncompleteCostData = value;
  }
  public resetHideIncompleteCostData() {
    this._hideIncompleteCostData = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get hideIncompleteCostDataInput() {
    return this._hideIncompleteCostData;
  }

  // live_span - computed: false, optional: true, required: false
  private _liveSpan?: string; 
  public get liveSpan() {
    return this.getStringAttribute('live_span');
  }
  public set liveSpan(value: string) {
    this._liveSpan = value;
  }
  public resetLiveSpan() {
    this._liveSpan = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get liveSpanInput() {
    return this._liveSpan;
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

  // title_align - computed: false, optional: true, required: false
  private _titleAlign?: string; 
  public get titleAlign() {
    return this.getStringAttribute('title_align');
  }
  public set titleAlign(value: string) {
    this._titleAlign = value;
  }
  public resetTitleAlign() {
    this._titleAlign = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get titleAlignInput() {
    return this._titleAlign;
  }

  // title_size - computed: false, optional: true, required: false
  private _titleSize?: string; 
  public get titleSize() {
    return this.getStringAttribute('title_size');
  }
  public set titleSize(value: string) {
    this._titleSize = value;
  }
  public resetTitleSize() {
    this._titleSize = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get titleSizeInput() {
    return this._titleSize;
  }

  // custom_link - computed: false, optional: true, required: false
  private _customLink = new PowerpackV2WidgetChangeDefinitionCustomLinkList(this, "custom_link", false);
  public get customLink() {
    return this._customLink;
  }
  public putCustomLink(value: PowerpackV2WidgetChangeDefinitionCustomLink[] | cdktn.IResolvable) {
    this._customLink.internalValue = value;
  }
  public resetCustomLink() {
    this._customLink.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get customLinkInput() {
    return this._customLink.internalValue;
  }

  // request - computed: false, optional: true, required: false
  private _request = new PowerpackV2WidgetChangeDefinitionRequestList(this, "request", false);
  public get request() {
    return this._request;
  }
  public putRequest(value: PowerpackV2WidgetChangeDefinitionRequest[] | cdktn.IResolvable) {
    this._request.internalValue = value;
  }
  public resetRequest() {
    this._request.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get requestInput() {
    return this._request.internalValue;
  }

  // time - computed: false, optional: true, required: false
  private _time = new PowerpackV2WidgetNoteDefinitionTimeOutputReference(this, "time");
  public get time() {
    return this._time;
  }
  public putTime(value: PowerpackV2WidgetChangeDefinitionTime) {
    this._time.internalValue = value;
  }
  public resetTime() {
    this._time.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get timeInput(): PowerpackV2WidgetChangeDefinitionTime | undefined {
    return this._time.internalValue;
  }
}
export interface PowerpackV2WidgetCheckStatusDefinitionTimeFixed {
  /**
  * Start time in seconds since epoch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#from PowerpackV2#from}
  */
  readonly from: number;
  /**
  * End time in seconds since epoch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#to PowerpackV2#to}
  */
  readonly to: number;
}

export function powerpackV2WidgetCheckStatusDefinitionTimeFixedToTerraform(struct?: PowerpackV2WidgetNoteDefinitionTimeFixedOutputReference | PowerpackV2WidgetCheckStatusDefinitionTimeFixed): any {
  return powerpackV2WidgetNoteDefinitionTimeFixedToTerraform(struct);
}

export function powerpackV2WidgetCheckStatusDefinitionTimeFixedToHclTerraform(struct?: PowerpackV2WidgetNoteDefinitionTimeFixedOutputReference | PowerpackV2WidgetCheckStatusDefinitionTimeFixed): any {
  return powerpackV2WidgetNoteDefinitionTimeFixedToHclTerraform(struct);
}
export interface PowerpackV2WidgetCheckStatusDefinitionTimeLive {
  /**
  * Unit of the time span. Valid values are `minute`, `hour`, `day`, `week`, `month`, `year`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#unit PowerpackV2#unit}
  */
  readonly unit: string;
  /**
  * Value of the time span.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#value PowerpackV2#value}
  */
  readonly value: number;
}

export function powerpackV2WidgetCheckStatusDefinitionTimeLiveToTerraform(struct?: PowerpackV2WidgetNoteDefinitionTimeLiveOutputReference | PowerpackV2WidgetCheckStatusDefinitionTimeLive): any {
  return powerpackV2WidgetNoteDefinitionTimeLiveToTerraform(struct);
}

export function powerpackV2WidgetCheckStatusDefinitionTimeLiveToHclTerraform(struct?: PowerpackV2WidgetNoteDefinitionTimeLiveOutputReference | PowerpackV2WidgetCheckStatusDefinitionTimeLive): any {
  return powerpackV2WidgetNoteDefinitionTimeLiveToHclTerraform(struct);
}
export interface PowerpackV2WidgetCheckStatusDefinitionTime {
  /**
  * fixed block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#fixed PowerpackV2#fixed}
  */
  readonly fixed?: PowerpackV2WidgetCheckStatusDefinitionTimeFixed;
  /**
  * live block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#live PowerpackV2#live}
  */
  readonly live?: PowerpackV2WidgetCheckStatusDefinitionTimeLive;
}

export function powerpackV2WidgetCheckStatusDefinitionTimeToTerraform(struct?: PowerpackV2WidgetNoteDefinitionTimeOutputReference | PowerpackV2WidgetCheckStatusDefinitionTime): any {
  return powerpackV2WidgetNoteDefinitionTimeToTerraform(struct);
}

export function powerpackV2WidgetCheckStatusDefinitionTimeToHclTerraform(struct?: PowerpackV2WidgetNoteDefinitionTimeOutputReference | PowerpackV2WidgetCheckStatusDefinitionTime): any {
  return powerpackV2WidgetNoteDefinitionTimeToHclTerraform(struct);
}
export interface PowerpackV2WidgetCheckStatusDefinition {
  /**
  * Name of the check to use in the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#check PowerpackV2#check}
  */
  readonly check: string;
  /**
  * The description of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#description PowerpackV2#description}
  */
  readonly description?: string;
  /**
  * Group reporting a single check.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#group PowerpackV2#group}
  */
  readonly group?: string;
  /**
  * When `grouping = "cluster"`, indicates a list of tags to use for grouping.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#group_by PowerpackV2#group_by}
  */
  readonly groupBy?: string[];
  /**
  * The kind of grouping to use. Valid values are `check`, `cluster`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#grouping PowerpackV2#grouping}
  */
  readonly grouping: string;
  /**
  * Hide any portion of the widget's timeframe that is incomplete due to cost data not being available.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#hide_incomplete_cost_data PowerpackV2#hide_incomplete_cost_data}
  */
  readonly hideIncompleteCostData?: boolean | cdktn.IResolvable;
  /**
  * The timeframe to use when displaying the widget. Valid values are `1m`, `5m`, `10m`, `15m`, `30m`, `1h`, `4h`, `1d`, `2d`, `1w`, `1mo`, `3mo`, `6mo`, `week_to_date`, `month_to_date`, `1y`, `alert`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#live_span PowerpackV2#live_span}
  */
  readonly liveSpan?: string;
  /**
  * A list of tags used to filter the groups reporting a cluster check.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#tags PowerpackV2#tags}
  */
  readonly tags?: string[];
  /**
  * The title of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#title PowerpackV2#title}
  */
  readonly title?: string;
  /**
  * The alignment of the widget's title. Valid values are `center`, `left`, `right`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#title_align PowerpackV2#title_align}
  */
  readonly titleAlign?: string;
  /**
  * The size of the widget's title (defaults to 16).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#title_size PowerpackV2#title_size}
  */
  readonly titleSize?: string;
  /**
  * time block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#time PowerpackV2#time}
  */
  readonly time?: PowerpackV2WidgetCheckStatusDefinitionTime;
}

export function powerpackV2WidgetCheckStatusDefinitionToTerraform(struct?: PowerpackV2WidgetCheckStatusDefinitionOutputReference | PowerpackV2WidgetCheckStatusDefinition): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    check: cdktn.stringToTerraform(struct!.check),
    description: cdktn.stringToTerraform(struct!.description),
    group: cdktn.stringToTerraform(struct!.group),
    group_by: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.groupBy),
    grouping: cdktn.stringToTerraform(struct!.grouping),
    hide_incomplete_cost_data: cdktn.booleanToTerraform(struct!.hideIncompleteCostData),
    live_span: cdktn.stringToTerraform(struct!.liveSpan),
    tags: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.tags),
    title: cdktn.stringToTerraform(struct!.title),
    title_align: cdktn.stringToTerraform(struct!.titleAlign),
    title_size: cdktn.stringToTerraform(struct!.titleSize),
    time: powerpackV2WidgetNoteDefinitionTimeToTerraform(struct!.time),
  }
}


export function powerpackV2WidgetCheckStatusDefinitionToHclTerraform(struct?: PowerpackV2WidgetCheckStatusDefinitionOutputReference | PowerpackV2WidgetCheckStatusDefinition): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    check: {
      value: cdktn.stringToHclTerraform(struct!.check),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    description: {
      value: cdktn.stringToHclTerraform(struct!.description),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    group: {
      value: cdktn.stringToHclTerraform(struct!.group),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    group_by: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.groupBy),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    grouping: {
      value: cdktn.stringToHclTerraform(struct!.grouping),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    hide_incomplete_cost_data: {
      value: cdktn.booleanToHclTerraform(struct!.hideIncompleteCostData),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    live_span: {
      value: cdktn.stringToHclTerraform(struct!.liveSpan),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    tags: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.tags),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    title: {
      value: cdktn.stringToHclTerraform(struct!.title),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    title_align: {
      value: cdktn.stringToHclTerraform(struct!.titleAlign),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    title_size: {
      value: cdktn.stringToHclTerraform(struct!.titleSize),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    time: {
      value: powerpackV2WidgetNoteDefinitionTimeToHclTerraform(struct!.time),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetNoteDefinitionTimeList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class PowerpackV2WidgetCheckStatusDefinitionOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): PowerpackV2WidgetCheckStatusDefinition | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._check !== undefined) {
      hasAnyValues = true;
      internalValueResult.check = this._check;
    }
    if (this._description !== undefined) {
      hasAnyValues = true;
      internalValueResult.description = this._description;
    }
    if (this._group !== undefined) {
      hasAnyValues = true;
      internalValueResult.group = this._group;
    }
    if (this._groupBy !== undefined) {
      hasAnyValues = true;
      internalValueResult.groupBy = this._groupBy;
    }
    if (this._grouping !== undefined) {
      hasAnyValues = true;
      internalValueResult.grouping = this._grouping;
    }
    if (this._hideIncompleteCostData !== undefined) {
      hasAnyValues = true;
      internalValueResult.hideIncompleteCostData = this._hideIncompleteCostData;
    }
    if (this._liveSpan !== undefined) {
      hasAnyValues = true;
      internalValueResult.liveSpan = this._liveSpan;
    }
    if (this._tags !== undefined) {
      hasAnyValues = true;
      internalValueResult.tags = this._tags;
    }
    if (this._title !== undefined) {
      hasAnyValues = true;
      internalValueResult.title = this._title;
    }
    if (this._titleAlign !== undefined) {
      hasAnyValues = true;
      internalValueResult.titleAlign = this._titleAlign;
    }
    if (this._titleSize !== undefined) {
      hasAnyValues = true;
      internalValueResult.titleSize = this._titleSize;
    }
    if (this._time?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.time = this._time?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: PowerpackV2WidgetCheckStatusDefinition | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._check = undefined;
      this._description = undefined;
      this._group = undefined;
      this._groupBy = undefined;
      this._grouping = undefined;
      this._hideIncompleteCostData = undefined;
      this._liveSpan = undefined;
      this._tags = undefined;
      this._title = undefined;
      this._titleAlign = undefined;
      this._titleSize = undefined;
      this._time.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._check = value.check;
      this._description = value.description;
      this._group = value.group;
      this._groupBy = value.groupBy;
      this._grouping = value.grouping;
      this._hideIncompleteCostData = value.hideIncompleteCostData;
      this._liveSpan = value.liveSpan;
      this._tags = value.tags;
      this._title = value.title;
      this._titleAlign = value.titleAlign;
      this._titleSize = value.titleSize;
      this._time.internalValue = value.time;
    }
  }

  // check - computed: false, optional: false, required: true
  private _check?: string; 
  public get check() {
    return this.getStringAttribute('check');
  }
  public set check(value: string) {
    this._check = value;
  }
  // Temporarily expose input value. Use with caution.
  public get checkInput() {
    return this._check;
  }

  // description - computed: false, optional: true, required: false
  private _description?: string; 
  public get description() {
    return this.getStringAttribute('description');
  }
  public set description(value: string) {
    this._description = value;
  }
  public resetDescription() {
    this._description = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get descriptionInput() {
    return this._description;
  }

  // group - computed: false, optional: true, required: false
  private _group?: string; 
  public get group() {
    return this.getStringAttribute('group');
  }
  public set group(value: string) {
    this._group = value;
  }
  public resetGroup() {
    this._group = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get groupInput() {
    return this._group;
  }

  // group_by - computed: false, optional: true, required: false
  private _groupBy?: string[]; 
  public get groupBy() {
    return this.getListAttribute('group_by');
  }
  public set groupBy(value: string[]) {
    this._groupBy = value;
  }
  public resetGroupBy() {
    this._groupBy = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get groupByInput() {
    return this._groupBy;
  }

  // grouping - computed: false, optional: false, required: true
  private _grouping?: string; 
  public get grouping() {
    return this.getStringAttribute('grouping');
  }
  public set grouping(value: string) {
    this._grouping = value;
  }
  // Temporarily expose input value. Use with caution.
  public get groupingInput() {
    return this._grouping;
  }

  // hide_incomplete_cost_data - computed: true, optional: true, required: false
  private _hideIncompleteCostData?: boolean | cdktn.IResolvable; 
  public get hideIncompleteCostData() {
    return this.getBooleanAttribute('hide_incomplete_cost_data');
  }
  public set hideIncompleteCostData(value: boolean | cdktn.IResolvable) {
    this._hideIncompleteCostData = value;
  }
  public resetHideIncompleteCostData() {
    this._hideIncompleteCostData = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get hideIncompleteCostDataInput() {
    return this._hideIncompleteCostData;
  }

  // live_span - computed: false, optional: true, required: false
  private _liveSpan?: string; 
  public get liveSpan() {
    return this.getStringAttribute('live_span');
  }
  public set liveSpan(value: string) {
    this._liveSpan = value;
  }
  public resetLiveSpan() {
    this._liveSpan = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get liveSpanInput() {
    return this._liveSpan;
  }

  // tags - computed: false, optional: true, required: false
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

  // title_align - computed: false, optional: true, required: false
  private _titleAlign?: string; 
  public get titleAlign() {
    return this.getStringAttribute('title_align');
  }
  public set titleAlign(value: string) {
    this._titleAlign = value;
  }
  public resetTitleAlign() {
    this._titleAlign = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get titleAlignInput() {
    return this._titleAlign;
  }

  // title_size - computed: false, optional: true, required: false
  private _titleSize?: string; 
  public get titleSize() {
    return this.getStringAttribute('title_size');
  }
  public set titleSize(value: string) {
    this._titleSize = value;
  }
  public resetTitleSize() {
    this._titleSize = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get titleSizeInput() {
    return this._titleSize;
  }

  // time - computed: false, optional: true, required: false
  private _time = new PowerpackV2WidgetNoteDefinitionTimeOutputReference(this, "time");
  public get time() {
    return this._time;
  }
  public putTime(value: PowerpackV2WidgetCheckStatusDefinitionTime) {
    this._time.internalValue = value;
  }
  public resetTime() {
    this._time.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get timeInput(): PowerpackV2WidgetCheckStatusDefinitionTime | undefined {
    return this._time.internalValue;
  }
}
export interface PowerpackV2WidgetCohortDefinitionRequestQueryCompute {
  /**
  * Aggregation for the retention query, including standard event aggregations and `pcNN` percentiles.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * Metric for the retention computation. Valid values are `__dd.retention`, `__dd.retention_rate`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#metric PowerpackV2#metric}
  */
  readonly metric: string;
}

export function powerpackV2WidgetCohortDefinitionRequestQueryComputeToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQueryComputeOutputReference | PowerpackV2WidgetCohortDefinitionRequestQueryCompute): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    aggregation: cdktn.stringToTerraform(struct!.aggregation),
    metric: cdktn.stringToTerraform(struct!.metric),
  }
}


export function powerpackV2WidgetCohortDefinitionRequestQueryComputeToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQueryComputeOutputReference | PowerpackV2WidgetCohortDefinitionRequestQueryCompute): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    aggregation: {
      value: cdktn.stringToHclTerraform(struct!.aggregation),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    metric: {
      value: cdktn.stringToHclTerraform(struct!.metric),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class PowerpackV2WidgetCohortDefinitionRequestQueryComputeOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): PowerpackV2WidgetCohortDefinitionRequestQueryCompute | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._aggregation !== undefined) {
      hasAnyValues = true;
      internalValueResult.aggregation = this._aggregation;
    }
    if (this._metric !== undefined) {
      hasAnyValues = true;
      internalValueResult.metric = this._metric;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: PowerpackV2WidgetCohortDefinitionRequestQueryCompute | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._aggregation = undefined;
      this._metric = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._aggregation = value.aggregation;
      this._metric = value.metric;
    }
  }

  // aggregation - computed: false, optional: false, required: true
  private _aggregation?: string; 
  public get aggregation() {
    return this.getStringAttribute('aggregation');
  }
  public set aggregation(value: string) {
    this._aggregation = value;
  }
  // Temporarily expose input value. Use with caution.
  public get aggregationInput() {
    return this._aggregation;
  }

  // metric - computed: false, optional: false, required: true
  private _metric?: string; 
  public get metric() {
    return this.getStringAttribute('metric');
  }
  public set metric(value: string) {
    this._metric = value;
  }
  // Temporarily expose input value. Use with caution.
  public get metricInput() {
    return this._metric;
  }
}
export interface PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersAccount {
  /**
  * The name of the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name?: string;
  /**
  * The query string for the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query PowerpackV2#query}
  */
  readonly query?: string;
}

export function powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersAccountToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersAccount | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersAccountToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersAccount | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegment {
  /**
  * The name of the segment subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name?: string;
  /**
  * The unique identifier of the segment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#segment_id PowerpackV2#segment_id}
  */
  readonly segmentId?: string;
}

export function powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegment | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    name: cdktn.stringToTerraform(struct!.name),
    segment_id: cdktn.stringToTerraform(struct!.segmentId),
  }
}


export function powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegment | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    name: {
      value: cdktn.stringToHclTerraform(struct!.name),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    segment_id: {
      value: cdktn.stringToHclTerraform(struct!.segmentId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegment | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._name !== undefined) {
      hasAnyValues = true;
      internalValueResult.name = this._name;
    }
    if (this._segmentId !== undefined) {
      hasAnyValues = true;
      internalValueResult.segmentId = this._segmentId;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegment | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._name = undefined;
      this._segmentId = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._name = value.name;
      this._segmentId = value.segmentId;
    }
  }

  // name - computed: false, optional: true, required: false
  private _name?: string; 
  public get name() {
    return this.getStringAttribute('name');
  }
  public set name(value: string) {
    this._name = value;
  }
  public resetName() {
    this._name = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get nameInput() {
    return this._name;
  }

  // segment_id - computed: false, optional: true, required: false
  private _segmentId?: string; 
  public get segmentId() {
    return this.getStringAttribute('segment_id');
  }
  public set segmentId(value: string) {
    this._segmentId = value;
  }
  public resetSegmentId() {
    this._segmentId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get segmentIdInput() {
    return this._segmentId;
  }
}

export class PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentList extends cdktn.ComplexList {
  public internalValue? : PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegment[] | cdktn.IResolvable

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean) {
    super(terraformResource, terraformAttribute, wrapsSet);
  }

  /**
  * @param index the index of the item to return
  */
  public get(index: number): PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentOutputReference {
    return new PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUser {
  /**
  * The name of the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name?: string;
  /**
  * The query string for the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query PowerpackV2#query}
  */
  readonly query?: string;
}

export function powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUser | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    name: cdktn.stringToTerraform(struct!.name),
    query: cdktn.stringToTerraform(struct!.query),
  }
}


export function powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUser | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    name: {
      value: cdktn.stringToHclTerraform(struct!.name),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    query: {
      value: cdktn.stringToHclTerraform(struct!.query),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUser | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._name !== undefined) {
      hasAnyValues = true;
      internalValueResult.name = this._name;
    }
    if (this._query !== undefined) {
      hasAnyValues = true;
      internalValueResult.query = this._query;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUser | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._name = undefined;
      this._query = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._name = value.name;
      this._query = value.query;
    }
  }

  // name - computed: false, optional: true, required: false
  private _name?: string; 
  public get name() {
    return this.getStringAttribute('name');
  }
  public set name(value: string) {
    this._name = value;
  }
  public resetName() {
    this._name = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get nameInput() {
    return this._name;
  }

  // query - computed: false, optional: true, required: false
  private _query?: string; 
  public get query() {
    return this.getStringAttribute('query');
  }
  public set query(value: string) {
    this._query = value;
  }
  public resetQuery() {
    this._query = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get queryInput() {
    return this._query;
  }
}

export class PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserList extends cdktn.ComplexList {
  public internalValue? : PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUser[] | cdktn.IResolvable

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean) {
    super(terraformResource, terraformAttribute, wrapsSet);
  }

  /**
  * @param index the index of the item to return
  */
  public get(index: number): PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserOutputReference {
    return new PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFilters {
  /**
  * An optional filter condition applied to the audience subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#filter_condition PowerpackV2#filter_condition}
  */
  readonly filterCondition?: string;
  /**
  * account block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#account PowerpackV2#account}
  */
  readonly account?: PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersAccount[] | cdktn.IResolvable;
  /**
  * segment block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#segment PowerpackV2#segment}
  */
  readonly segment?: PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegment[] | cdktn.IResolvable;
  /**
  * user block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#user PowerpackV2#user}
  */
  readonly user?: PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUser[] | cdktn.IResolvable;
}

export function powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFilters): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    filter_condition: cdktn.stringToTerraform(struct!.filterCondition),
    account: cdktn.listMapper(powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform, true)(struct!.account),
    segment: cdktn.listMapper(powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToTerraform, true)(struct!.segment),
    user: cdktn.listMapper(powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform, true)(struct!.user),
  }
}


export function powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFilters): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    filter_condition: {
      value: cdktn.stringToHclTerraform(struct!.filterCondition),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    account: {
      value: cdktn.listMapperHcl(powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform, true)(struct!.account),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserList",
    },
    segment: {
      value: cdktn.listMapperHcl(powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToHclTerraform, true)(struct!.segment),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentList",
    },
    user: {
      value: cdktn.listMapperHcl(powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform, true)(struct!.user),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFilters | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._filterCondition !== undefined) {
      hasAnyValues = true;
      internalValueResult.filterCondition = this._filterCondition;
    }
    if (this._account?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.account = this._account?.internalValue;
    }
    if (this._segment?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.segment = this._segment?.internalValue;
    }
    if (this._user?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.user = this._user?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFilters | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._filterCondition = undefined;
      this._account.internalValue = undefined;
      this._segment.internalValue = undefined;
      this._user.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._filterCondition = value.filterCondition;
      this._account.internalValue = value.account;
      this._segment.internalValue = value.segment;
      this._user.internalValue = value.user;
    }
  }

  // filter_condition - computed: false, optional: true, required: false
  private _filterCondition?: string; 
  public get filterCondition() {
    return this.getStringAttribute('filter_condition');
  }
  public set filterCondition(value: string) {
    this._filterCondition = value;
  }
  public resetFilterCondition() {
    this._filterCondition = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get filterConditionInput() {
    return this._filterCondition;
  }

  // account - computed: false, optional: true, required: false
  private _account = new PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserList(this, "account", false);
  public get account() {
    return this._account;
  }
  public putAccount(value: PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersAccount[] | cdktn.IResolvable) {
    this._account.internalValue = value;
  }
  public resetAccount() {
    this._account.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get accountInput(): PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersAccount[] | cdktn.IResolvable | undefined {
    return this._account.internalValue;
  }

  // segment - computed: false, optional: true, required: false
  private _segment = new PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentList(this, "segment", false);
  public get segment() {
    return this._segment;
  }
  public putSegment(value: PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegment[] | cdktn.IResolvable) {
    this._segment.internalValue = value;
  }
  public resetSegment() {
    this._segment.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get segmentInput() {
    return this._segment.internalValue;
  }

  // user - computed: false, optional: true, required: false
  private _user = new PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserList(this, "user", false);
  public get user() {
    return this._user;
  }
  public putUser(value: PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUser[] | cdktn.IResolvable) {
    this._user.internalValue = value;
  }
  public resetUser() {
    this._user.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get userInput() {
    return this._user.internalValue;
  }
}
export interface PowerpackV2WidgetCohortDefinitionRequestQueryFilters {
  /**
  * String filter for the retention query.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#string_filter PowerpackV2#string_filter}
  */
  readonly stringFilter?: string;
  /**
  * audience_filters block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#audience_filters PowerpackV2#audience_filters}
  */
  readonly audienceFilters?: PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFilters;
}

export function powerpackV2WidgetCohortDefinitionRequestQueryFiltersToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQueryFiltersOutputReference | PowerpackV2WidgetCohortDefinitionRequestQueryFilters): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    string_filter: cdktn.stringToTerraform(struct!.stringFilter),
    audience_filters: powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToTerraform(struct!.audienceFilters),
  }
}


export function powerpackV2WidgetCohortDefinitionRequestQueryFiltersToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQueryFiltersOutputReference | PowerpackV2WidgetCohortDefinitionRequestQueryFilters): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    string_filter: {
      value: cdktn.stringToHclTerraform(struct!.stringFilter),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    audience_filters: {
      value: powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToHclTerraform(struct!.audienceFilters),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class PowerpackV2WidgetCohortDefinitionRequestQueryFiltersOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): PowerpackV2WidgetCohortDefinitionRequestQueryFilters | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._stringFilter !== undefined) {
      hasAnyValues = true;
      internalValueResult.stringFilter = this._stringFilter;
    }
    if (this._audienceFilters?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.audienceFilters = this._audienceFilters?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: PowerpackV2WidgetCohortDefinitionRequestQueryFilters | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._stringFilter = undefined;
      this._audienceFilters.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._stringFilter = value.stringFilter;
      this._audienceFilters.internalValue = value.audienceFilters;
    }
  }

  // string_filter - computed: false, optional: true, required: false
  private _stringFilter?: string; 
  public get stringFilter() {
    return this.getStringAttribute('string_filter');
  }
  public set stringFilter(value: string) {
    this._stringFilter = value;
  }
  public resetStringFilter() {
    this._stringFilter = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get stringFilterInput() {
    return this._stringFilter;
  }

  // audience_filters - computed: false, optional: true, required: false
  private _audienceFilters = new PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference(this, "audience_filters");
  public get audienceFilters() {
    return this._audienceFilters;
  }
  public putAudienceFilters(value: PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFilters) {
    this._audienceFilters.internalValue = value;
  }
  public resetAudienceFilters() {
    this._audienceFilters.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get audienceFiltersInput() {
    return this._audienceFilters.internalValue;
  }
}
export interface PowerpackV2WidgetCohortDefinitionRequestQueryGroupBySort {
  /**
  * Sort order for retention group by results. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#order PowerpackV2#order}
  */
  readonly order?: string;
}

export function powerpackV2WidgetCohortDefinitionRequestQueryGroupBySortToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQueryGroupBySortOutputReference | PowerpackV2WidgetCohortDefinitionRequestQueryGroupBySort): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    order: cdktn.stringToTerraform(struct!.order),
  }
}


export function powerpackV2WidgetCohortDefinitionRequestQueryGroupBySortToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQueryGroupBySortOutputReference | PowerpackV2WidgetCohortDefinitionRequestQueryGroupBySort): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    order: {
      value: cdktn.stringToHclTerraform(struct!.order),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class PowerpackV2WidgetCohortDefinitionRequestQueryGroupBySortOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): PowerpackV2WidgetCohortDefinitionRequestQueryGroupBySort | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._order !== undefined) {
      hasAnyValues = true;
      internalValueResult.order = this._order;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: PowerpackV2WidgetCohortDefinitionRequestQueryGroupBySort | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._order = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._order = value.order;
    }
  }

  // order - computed: false, optional: true, required: false
  private _order?: string; 
  public get order() {
    return this.getStringAttribute('order');
  }
  public set order(value: string) {
    this._order = value;
  }
  public resetOrder() {
    this._order = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get orderInput() {
    return this._order;
  }
}
export interface PowerpackV2WidgetCohortDefinitionRequestQueryGroupBy {
  /**
  * Facet to group by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#facet PowerpackV2#facet}
  */
  readonly facet: string;
  /**
  * Maximum number of groups.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#limit PowerpackV2#limit}
  */
  readonly limit?: number;
  /**
  * Whether to exclude missing values.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#should_exclude_missing PowerpackV2#should_exclude_missing}
  */
  readonly shouldExcludeMissing?: boolean | cdktn.IResolvable;
  /**
  * Source field for the retention group by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#source PowerpackV2#source}
  */
  readonly source?: string;
  /**
  * Target for the retention group by. Valid values are `cohort`, `return_period`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#target PowerpackV2#target}
  */
  readonly target: string;
  /**
  * sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#sort PowerpackV2#sort}
  */
  readonly sort?: PowerpackV2WidgetCohortDefinitionRequestQueryGroupBySort;
}

export function powerpackV2WidgetCohortDefinitionRequestQueryGroupByToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQueryGroupBy | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    facet: cdktn.stringToTerraform(struct!.facet),
    limit: cdktn.numberToTerraform(struct!.limit),
    should_exclude_missing: cdktn.booleanToTerraform(struct!.shouldExcludeMissing),
    source: cdktn.stringToTerraform(struct!.source),
    target: cdktn.stringToTerraform(struct!.target),
    sort: powerpackV2WidgetCohortDefinitionRequestQueryGroupBySortToTerraform(struct!.sort),
  }
}


export function powerpackV2WidgetCohortDefinitionRequestQueryGroupByToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQueryGroupBy | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    facet: {
      value: cdktn.stringToHclTerraform(struct!.facet),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    limit: {
      value: cdktn.numberToHclTerraform(struct!.limit),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    should_exclude_missing: {
      value: cdktn.booleanToHclTerraform(struct!.shouldExcludeMissing),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    source: {
      value: cdktn.stringToHclTerraform(struct!.source),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    target: {
      value: cdktn.stringToHclTerraform(struct!.target),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    sort: {
      value: powerpackV2WidgetCohortDefinitionRequestQueryGroupBySortToHclTerraform(struct!.sort),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetCohortDefinitionRequestQueryGroupBySortList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class PowerpackV2WidgetCohortDefinitionRequestQueryGroupByOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): PowerpackV2WidgetCohortDefinitionRequestQueryGroupBy | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._facet !== undefined) {
      hasAnyValues = true;
      internalValueResult.facet = this._facet;
    }
    if (this._limit !== undefined) {
      hasAnyValues = true;
      internalValueResult.limit = this._limit;
    }
    if (this._shouldExcludeMissing !== undefined) {
      hasAnyValues = true;
      internalValueResult.shouldExcludeMissing = this._shouldExcludeMissing;
    }
    if (this._source !== undefined) {
      hasAnyValues = true;
      internalValueResult.source = this._source;
    }
    if (this._target !== undefined) {
      hasAnyValues = true;
      internalValueResult.target = this._target;
    }
    if (this._sort?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.sort = this._sort?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: PowerpackV2WidgetCohortDefinitionRequestQueryGroupBy | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._facet = undefined;
      this._limit = undefined;
      this._shouldExcludeMissing = undefined;
      this._source = undefined;
      this._target = undefined;
      this._sort.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._facet = value.facet;
      this._limit = value.limit;
      this._shouldExcludeMissing = value.shouldExcludeMissing;
      this._source = value.source;
      this._target = value.target;
      this._sort.internalValue = value.sort;
    }
  }

  // facet - computed: false, optional: false, required: true
  private _facet?: string; 
  public get facet() {
    return this.getStringAttribute('facet');
  }
  public set facet(value: string) {
    this._facet = value;
  }
  // Temporarily expose input value. Use with caution.
  public get facetInput() {
    return this._facet;
  }

  // limit - computed: false, optional: true, required: false
  private _limit?: number; 
  public get limit() {
    return this.getNumberAttribute('limit');
  }
  public set limit(value: number) {
    this._limit = value;
  }
  public resetLimit() {
    this._limit = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get limitInput() {
    return this._limit;
  }

  // should_exclude_missing - computed: false, optional: true, required: false
  private _shouldExcludeMissing?: boolean | cdktn.IResolvable; 
  public get shouldExcludeMissing() {
    return this.getBooleanAttribute('should_exclude_missing');
  }
  public set shouldExcludeMissing(value: boolean | cdktn.IResolvable) {
    this._shouldExcludeMissing = value;
  }
  public resetShouldExcludeMissing() {
    this._shouldExcludeMissing = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get shouldExcludeMissingInput() {
    return this._shouldExcludeMissing;
  }

  // source - computed: false, optional: true, required: false
  private _source?: string; 
  public get source() {
    return this.getStringAttribute('source');
  }
  public set source(value: string) {
    this._source = value;
  }
  public resetSource() {
    this._source = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get sourceInput() {
    return this._source;
  }

  // target - computed: false, optional: false, required: true
  private _target?: string; 
  public get target() {
    return this.getStringAttribute('target');
  }
  public set target(value: string) {
    this._target = value;
  }
  // Temporarily expose input value. Use with caution.
  public get targetInput() {
    return this._target;
  }

  // sort - computed: false, optional: true, required: false
  private _sort = new PowerpackV2WidgetCohortDefinitionRequestQueryGroupBySortOutputReference(this, "sort");
  public get sort() {
    return this._sort;
  }
  public putSort(value: PowerpackV2WidgetCohortDefinitionRequestQueryGroupBySort) {
    this._sort.internalValue = value;
  }
  public resetSort() {
    this._sort.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get sortInput() {
    return this._sort.internalValue;
  }
}

export class PowerpackV2WidgetCohortDefinitionRequestQueryGroupByList extends cdktn.ComplexList {
  public internalValue? : PowerpackV2WidgetCohortDefinitionRequestQueryGroupBy[] | cdktn.IResolvable

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean) {
    super(terraformResource, terraformAttribute, wrapsSet);
  }

  /**
  * @param index the index of the item to return
  */
  public get(index: number): PowerpackV2WidgetCohortDefinitionRequestQueryGroupByOutputReference {
    return new PowerpackV2WidgetCohortDefinitionRequestQueryGroupByOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQuerySearch {
  /**
  * Product Analytics event search query used to filter views or actions.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query PowerpackV2#query}
  */
  readonly query: string;
}

export function powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQuerySearchToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQuerySearch): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchToTerraform(struct);
}

export function powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQuerySearchToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQuerySearch): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchToHclTerraform(struct);
}
export interface PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQuery {
  /**
  * Data source for the Product Analytics event query. Valid values are `product_analytics`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#data_source PowerpackV2#data_source}
  */
  readonly dataSource: string;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#search PowerpackV2#search}
  */
  readonly search: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQuerySearch;
}

export function powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQuery): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    data_source: cdktn.stringToTerraform(struct!.dataSource),
    search: powerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchToTerraform(struct!.search),
  }
}


export function powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQuery): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    data_source: {
      value: cdktn.stringToHclTerraform(struct!.dataSource),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    search: {
      value: powerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchToHclTerraform(struct!.search),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQuery | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._dataSource !== undefined) {
      hasAnyValues = true;
      internalValueResult.dataSource = this._dataSource;
    }
    if (this._search?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.search = this._search?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQuery | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._dataSource = undefined;
      this._search.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._dataSource = value.dataSource;
      this._search.internalValue = value.search;
    }
  }

  // data_source - computed: false, optional: false, required: true
  private _dataSource?: string; 
  public get dataSource() {
    return this.getStringAttribute('data_source');
  }
  public set dataSource(value: string) {
    this._dataSource = value;
  }
  // Temporarily expose input value. Use with caution.
  public get dataSourceInput() {
    return this._dataSource;
  }

  // search - computed: false, optional: false, required: true
  private _search = new PowerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference(this, "search");
  public get search() {
    return this._search;
  }
  public putSearch(value: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQuerySearch) {
    this._search.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get searchInput(): PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQuerySearch | undefined {
    return this._search.internalValue;
  }
}
export interface PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValue {
  /**
  * Alignment of the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#alignment PowerpackV2#alignment}
  */
  readonly alignment?: string;
  /**
  * Quantity of the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#quantity PowerpackV2#quantity}
  */
  readonly quantity?: number;
  /**
  * Timezone for the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#timezone PowerpackV2#timezone}
  */
  readonly timezone?: string;
  /**
  * Type of calendar interval. Valid values are `day`, `week`, `month`, `year`, `quarter`, `minute`, `hour`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#type PowerpackV2#type}
  */
  readonly type: string;
}

export function powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueOutputReference | PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValue): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    alignment: cdktn.stringToTerraform(struct!.alignment),
    quantity: cdktn.numberToTerraform(struct!.quantity),
    timezone: cdktn.stringToTerraform(struct!.timezone),
    type: cdktn.stringToTerraform(struct!.type),
  }
}


export function powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueOutputReference | PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValue): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    alignment: {
      value: cdktn.stringToHclTerraform(struct!.alignment),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    quantity: {
      value: cdktn.numberToHclTerraform(struct!.quantity),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    timezone: {
      value: cdktn.stringToHclTerraform(struct!.timezone),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    type: {
      value: cdktn.stringToHclTerraform(struct!.type),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValue | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._alignment !== undefined) {
      hasAnyValues = true;
      internalValueResult.alignment = this._alignment;
    }
    if (this._quantity !== undefined) {
      hasAnyValues = true;
      internalValueResult.quantity = this._quantity;
    }
    if (this._timezone !== undefined) {
      hasAnyValues = true;
      internalValueResult.timezone = this._timezone;
    }
    if (this._type !== undefined) {
      hasAnyValues = true;
      internalValueResult.type = this._type;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValue | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._alignment = undefined;
      this._quantity = undefined;
      this._timezone = undefined;
      this._type = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._alignment = value.alignment;
      this._quantity = value.quantity;
      this._timezone = value.timezone;
      this._type = value.type;
    }
  }

  // alignment - computed: false, optional: true, required: false
  private _alignment?: string; 
  public get alignment() {
    return this.getStringAttribute('alignment');
  }
  public set alignment(value: string) {
    this._alignment = value;
  }
  public resetAlignment() {
    this._alignment = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get alignmentInput() {
    return this._alignment;
  }

  // quantity - computed: false, optional: true, required: false
  private _quantity?: number; 
  public get quantity() {
    return this.getNumberAttribute('quantity');
  }
  public set quantity(value: number) {
    this._quantity = value;
  }
  public resetQuantity() {
    this._quantity = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get quantityInput() {
    return this._quantity;
  }

  // timezone - computed: false, optional: true, required: false
  private _timezone?: string; 
  public get timezone() {
    return this.getStringAttribute('timezone');
  }
  public set timezone(value: string) {
    this._timezone = value;
  }
  public resetTimezone() {
    this._timezone = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get timezoneInput() {
    return this._timezone;
  }

  // type - computed: false, optional: false, required: true
  private _type?: string; 
  public get type() {
    return this.getStringAttribute('type');
  }
  public set type(value: string) {
    this._type = value;
  }
  // Temporarily expose input value. Use with caution.
  public get typeInput() {
    return this._type;
  }
}
export interface PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeInterval {
  /**
  * Type of cohort time interval. Valid values are `calendar`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#type PowerpackV2#type}
  */
  readonly type: string;
  /**
  * value block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#value PowerpackV2#value}
  */
  readonly value: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValue;
}

export function powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalOutputReference | PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeInterval): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    type: cdktn.stringToTerraform(struct!.type),
    value: powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueToTerraform(struct!.value),
  }
}


export function powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalOutputReference | PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeInterval): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    type: {
      value: cdktn.stringToHclTerraform(struct!.type),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    value: {
      value: powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueToHclTerraform(struct!.value),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeInterval | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._type !== undefined) {
      hasAnyValues = true;
      internalValueResult.type = this._type;
    }
    if (this._value?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.value = this._value?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeInterval | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._type = undefined;
      this._value.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._type = value.type;
      this._value.internalValue = value.value;
    }
  }

  // type - computed: false, optional: false, required: true
  private _type?: string; 
  public get type() {
    return this.getStringAttribute('type');
  }
  public set type(value: string) {
    this._type = value;
  }
  // Temporarily expose input value. Use with caution.
  public get typeInput() {
    return this._type;
  }

  // value - computed: false, optional: false, required: true
  private _value = new PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueOutputReference(this, "value");
  public get value() {
    return this._value;
  }
  public putValue(value: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValue) {
    this._value.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get valueInput() {
    return this._value.internalValue;
  }
}
export interface PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteria {
  /**
  * base_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#base_query PowerpackV2#base_query}
  */
  readonly baseQuery: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQuery;
  /**
  * time_interval block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#time_interval PowerpackV2#time_interval}
  */
  readonly timeInterval: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeInterval;
}

export function powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaOutputReference | PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteria): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    base_query: powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToTerraform(struct!.baseQuery),
    time_interval: powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalToTerraform(struct!.timeInterval),
  }
}


export function powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaOutputReference | PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteria): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    base_query: {
      value: powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToHclTerraform(struct!.baseQuery),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryList",
    },
    time_interval: {
      value: powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalToHclTerraform(struct!.timeInterval),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteria | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._baseQuery?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.baseQuery = this._baseQuery?.internalValue;
    }
    if (this._timeInterval?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.timeInterval = this._timeInterval?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteria | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._baseQuery.internalValue = undefined;
      this._timeInterval.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._baseQuery.internalValue = value.baseQuery;
      this._timeInterval.internalValue = value.timeInterval;
    }
  }

  // base_query - computed: false, optional: false, required: true
  private _baseQuery = new PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference(this, "base_query");
  public get baseQuery() {
    return this._baseQuery;
  }
  public putBaseQuery(value: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQuery) {
    this._baseQuery.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get baseQueryInput() {
    return this._baseQuery.internalValue;
  }

  // time_interval - computed: false, optional: false, required: true
  private _timeInterval = new PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalOutputReference(this, "time_interval");
  public get timeInterval() {
    return this._timeInterval;
  }
  public putTimeInterval(value: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeInterval) {
    this._timeInterval.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get timeIntervalInput() {
    return this._timeInterval.internalValue;
  }
}
export interface PowerpackV2WidgetCohortDefinitionRequestQuerySearchFiltersAudienceFiltersAccount {
  /**
  * The name of the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name?: string;
  /**
  * The query string for the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query PowerpackV2#query}
  */
  readonly query?: string;
}

export function powerpackV2WidgetCohortDefinitionRequestQuerySearchFiltersAudienceFiltersAccountToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchFiltersAudienceFiltersAccount | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function powerpackV2WidgetCohortDefinitionRequestQuerySearchFiltersAudienceFiltersAccountToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchFiltersAudienceFiltersAccount | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface PowerpackV2WidgetCohortDefinitionRequestQuerySearchFiltersAudienceFiltersSegment {
  /**
  * The name of the segment subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name?: string;
  /**
  * The unique identifier of the segment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#segment_id PowerpackV2#segment_id}
  */
  readonly segmentId?: string;
}

export function powerpackV2WidgetCohortDefinitionRequestQuerySearchFiltersAudienceFiltersSegmentToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchFiltersAudienceFiltersSegment | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToTerraform(struct);
}

export function powerpackV2WidgetCohortDefinitionRequestQuerySearchFiltersAudienceFiltersSegmentToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchFiltersAudienceFiltersSegment | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToHclTerraform(struct);
}
export interface PowerpackV2WidgetCohortDefinitionRequestQuerySearchFiltersAudienceFiltersUser {
  /**
  * The name of the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name?: string;
  /**
  * The query string for the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query PowerpackV2#query}
  */
  readonly query?: string;
}

export function powerpackV2WidgetCohortDefinitionRequestQuerySearchFiltersAudienceFiltersUserToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchFiltersAudienceFiltersUser | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function powerpackV2WidgetCohortDefinitionRequestQuerySearchFiltersAudienceFiltersUserToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchFiltersAudienceFiltersUser | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface PowerpackV2WidgetCohortDefinitionRequestQuerySearchFiltersAudienceFilters {
  /**
  * An optional filter condition applied to the audience subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#filter_condition PowerpackV2#filter_condition}
  */
  readonly filterCondition?: string;
  /**
  * account block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#account PowerpackV2#account}
  */
  readonly account?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchFiltersAudienceFiltersAccount[] | cdktn.IResolvable;
  /**
  * segment block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#segment PowerpackV2#segment}
  */
  readonly segment?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchFiltersAudienceFiltersSegment[] | cdktn.IResolvable;
  /**
  * user block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#user PowerpackV2#user}
  */
  readonly user?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchFiltersAudienceFiltersUser[] | cdktn.IResolvable;
}

export function powerpackV2WidgetCohortDefinitionRequestQuerySearchFiltersAudienceFiltersToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | PowerpackV2WidgetCohortDefinitionRequestQuerySearchFiltersAudienceFilters): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToTerraform(struct);
}

export function powerpackV2WidgetCohortDefinitionRequestQuerySearchFiltersAudienceFiltersToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | PowerpackV2WidgetCohortDefinitionRequestQuerySearchFiltersAudienceFilters): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToHclTerraform(struct);
}
export interface PowerpackV2WidgetCohortDefinitionRequestQuerySearchFilters {
  /**
  * String filter for the retention query.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#string_filter PowerpackV2#string_filter}
  */
  readonly stringFilter?: string;
  /**
  * audience_filters block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#audience_filters PowerpackV2#audience_filters}
  */
  readonly audienceFilters?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchFiltersAudienceFilters;
}

export function powerpackV2WidgetCohortDefinitionRequestQuerySearchFiltersToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQueryFiltersOutputReference | PowerpackV2WidgetCohortDefinitionRequestQuerySearchFilters): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersToTerraform(struct);
}

export function powerpackV2WidgetCohortDefinitionRequestQuerySearchFiltersToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQueryFiltersOutputReference | PowerpackV2WidgetCohortDefinitionRequestQuerySearchFilters): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersToHclTerraform(struct);
}
export interface PowerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaBaseQuerySearch {
  /**
  * Product Analytics event search query used to filter views or actions.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query PowerpackV2#query}
  */
  readonly query: string;
}

export function powerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaBaseQuerySearchToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | PowerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaBaseQuerySearch): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchToTerraform(struct);
}

export function powerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaBaseQuerySearchToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | PowerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaBaseQuerySearch): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchToHclTerraform(struct);
}
export interface PowerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaBaseQuery {
  /**
  * Data source for the Product Analytics event query. Valid values are `product_analytics`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#data_source PowerpackV2#data_source}
  */
  readonly dataSource: string;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#search PowerpackV2#search}
  */
  readonly search: PowerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaBaseQuerySearch;
}

export function powerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaBaseQueryToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | PowerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaBaseQuery): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToTerraform(struct);
}

export function powerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaBaseQueryToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | PowerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaBaseQuery): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeInterval {
  /**
  * Type of return interval. Valid values are `fixed`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#type PowerpackV2#type}
  */
  readonly type: string;
  /**
  * Unit of the return interval. Valid values are `day`, `week`, `month`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#unit PowerpackV2#unit}
  */
  readonly unit: string;
  /**
  * Value of the return interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#value PowerpackV2#value}
  */
  readonly value: number;
}

export function powerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalOutputReference | PowerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeInterval): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    type: cdktn.stringToTerraform(struct!.type),
    unit: cdktn.stringToTerraform(struct!.unit),
    value: cdktn.numberToTerraform(struct!.value),
  }
}


export function powerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalOutputReference | PowerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeInterval): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    type: {
      value: cdktn.stringToHclTerraform(struct!.type),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    unit: {
      value: cdktn.stringToHclTerraform(struct!.unit),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    value: {
      value: cdktn.numberToHclTerraform(struct!.value),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class PowerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): PowerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeInterval | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._type !== undefined) {
      hasAnyValues = true;
      internalValueResult.type = this._type;
    }
    if (this._unit !== undefined) {
      hasAnyValues = true;
      internalValueResult.unit = this._unit;
    }
    if (this._value !== undefined) {
      hasAnyValues = true;
      internalValueResult.value = this._value;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: PowerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeInterval | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._type = undefined;
      this._unit = undefined;
      this._value = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._type = value.type;
      this._unit = value.unit;
      this._value = value.value;
    }
  }

  // type - computed: false, optional: false, required: true
  private _type?: string; 
  public get type() {
    return this.getStringAttribute('type');
  }
  public set type(value: string) {
    this._type = value;
  }
  // Temporarily expose input value. Use with caution.
  public get typeInput() {
    return this._type;
  }

  // unit - computed: false, optional: false, required: true
  private _unit?: string; 
  public get unit() {
    return this.getStringAttribute('unit');
  }
  public set unit(value: string) {
    this._unit = value;
  }
  // Temporarily expose input value. Use with caution.
  public get unitInput() {
    return this._unit;
  }

  // value - computed: false, optional: false, required: true
  private _value?: number; 
  public get value() {
    return this.getNumberAttribute('value');
  }
  public set value(value: number) {
    this._value = value;
  }
  // Temporarily expose input value. Use with caution.
  public get valueInput() {
    return this._value;
  }
}
export interface PowerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteria {
  /**
  * base_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#base_query PowerpackV2#base_query}
  */
  readonly baseQuery: PowerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaBaseQuery;
  /**
  * time_interval block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#time_interval PowerpackV2#time_interval}
  */
  readonly timeInterval?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeInterval;
}

export function powerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaOutputReference | PowerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteria): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    base_query: powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToTerraform(struct!.baseQuery),
    time_interval: powerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalToTerraform(struct!.timeInterval),
  }
}


export function powerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaOutputReference | PowerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteria): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    base_query: {
      value: powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToHclTerraform(struct!.baseQuery),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryList",
    },
    time_interval: {
      value: powerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalToHclTerraform(struct!.timeInterval),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class PowerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): PowerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteria | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._baseQuery?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.baseQuery = this._baseQuery?.internalValue;
    }
    if (this._timeInterval?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.timeInterval = this._timeInterval?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: PowerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteria | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._baseQuery.internalValue = undefined;
      this._timeInterval.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._baseQuery.internalValue = value.baseQuery;
      this._timeInterval.internalValue = value.timeInterval;
    }
  }

  // base_query - computed: false, optional: false, required: true
  private _baseQuery = new PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference(this, "base_query");
  public get baseQuery() {
    return this._baseQuery;
  }
  public putBaseQuery(value: PowerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaBaseQuery) {
    this._baseQuery.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get baseQueryInput(): PowerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaBaseQuery | undefined {
    return this._baseQuery.internalValue;
  }

  // time_interval - computed: false, optional: true, required: false
  private _timeInterval = new PowerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalOutputReference(this, "time_interval");
  public get timeInterval() {
    return this._timeInterval;
  }
  public putTimeInterval(value: PowerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeInterval) {
    this._timeInterval.internalValue = value;
  }
  public resetTimeInterval() {
    this._timeInterval.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get timeIntervalInput() {
    return this._timeInterval.internalValue;
  }
}
export interface PowerpackV2WidgetCohortDefinitionRequestQuerySearch {
  /**
  * Entity tracked for retention. Valid values are `@usr.id`, `@account.id`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#retention_entity PowerpackV2#retention_entity}
  */
  readonly retentionEntity: string;
  /**
  * Condition for counting an entity as returned. Valid values are `conversion_on`, `conversion_on_or_after`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#return_condition PowerpackV2#return_condition}
  */
  readonly returnCondition: string;
  /**
  * cohort_criteria block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#cohort_criteria PowerpackV2#cohort_criteria}
  */
  readonly cohortCriteria: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteria;
  /**
  * filters block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#filters PowerpackV2#filters}
  */
  readonly filters?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchFilters;
  /**
  * return_criteria block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#return_criteria PowerpackV2#return_criteria}
  */
  readonly returnCriteria?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteria;
}

export function powerpackV2WidgetCohortDefinitionRequestQuerySearchToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchOutputReference | PowerpackV2WidgetCohortDefinitionRequestQuerySearch): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    retention_entity: cdktn.stringToTerraform(struct!.retentionEntity),
    return_condition: cdktn.stringToTerraform(struct!.returnCondition),
    cohort_criteria: powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaToTerraform(struct!.cohortCriteria),
    filters: powerpackV2WidgetCohortDefinitionRequestQueryFiltersToTerraform(struct!.filters),
    return_criteria: powerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaToTerraform(struct!.returnCriteria),
  }
}


export function powerpackV2WidgetCohortDefinitionRequestQuerySearchToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchOutputReference | PowerpackV2WidgetCohortDefinitionRequestQuerySearch): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    retention_entity: {
      value: cdktn.stringToHclTerraform(struct!.retentionEntity),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    return_condition: {
      value: cdktn.stringToHclTerraform(struct!.returnCondition),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    cohort_criteria: {
      value: powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaToHclTerraform(struct!.cohortCriteria),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaList",
    },
    filters: {
      value: powerpackV2WidgetCohortDefinitionRequestQueryFiltersToHclTerraform(struct!.filters),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetCohortDefinitionRequestQueryFiltersList",
    },
    return_criteria: {
      value: powerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaToHclTerraform(struct!.returnCriteria),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class PowerpackV2WidgetCohortDefinitionRequestQuerySearchOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): PowerpackV2WidgetCohortDefinitionRequestQuerySearch | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._retentionEntity !== undefined) {
      hasAnyValues = true;
      internalValueResult.retentionEntity = this._retentionEntity;
    }
    if (this._returnCondition !== undefined) {
      hasAnyValues = true;
      internalValueResult.returnCondition = this._returnCondition;
    }
    if (this._cohortCriteria?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.cohortCriteria = this._cohortCriteria?.internalValue;
    }
    if (this._filters?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.filters = this._filters?.internalValue;
    }
    if (this._returnCriteria?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.returnCriteria = this._returnCriteria?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: PowerpackV2WidgetCohortDefinitionRequestQuerySearch | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._retentionEntity = undefined;
      this._returnCondition = undefined;
      this._cohortCriteria.internalValue = undefined;
      this._filters.internalValue = undefined;
      this._returnCriteria.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._retentionEntity = value.retentionEntity;
      this._returnCondition = value.returnCondition;
      this._cohortCriteria.internalValue = value.cohortCriteria;
      this._filters.internalValue = value.filters;
      this._returnCriteria.internalValue = value.returnCriteria;
    }
  }

  // retention_entity - computed: false, optional: false, required: true
  private _retentionEntity?: string; 
  public get retentionEntity() {
    return this.getStringAttribute('retention_entity');
  }
  public set retentionEntity(value: string) {
    this._retentionEntity = value;
  }
  // Temporarily expose input value. Use with caution.
  public get retentionEntityInput() {
    return this._retentionEntity;
  }

  // return_condition - computed: false, optional: false, required: true
  private _returnCondition?: string; 
  public get returnCondition() {
    return this.getStringAttribute('return_condition');
  }
  public set returnCondition(value: string) {
    this._returnCondition = value;
  }
  // Temporarily expose input value. Use with caution.
  public get returnConditionInput() {
    return this._returnCondition;
  }

  // cohort_criteria - computed: false, optional: false, required: true
  private _cohortCriteria = new PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaOutputReference(this, "cohort_criteria");
  public get cohortCriteria() {
    return this._cohortCriteria;
  }
  public putCohortCriteria(value: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteria) {
    this._cohortCriteria.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get cohortCriteriaInput() {
    return this._cohortCriteria.internalValue;
  }

  // filters - computed: false, optional: true, required: false
  private _filters = new PowerpackV2WidgetCohortDefinitionRequestQueryFiltersOutputReference(this, "filters");
  public get filters() {
    return this._filters;
  }
  public putFilters(value: PowerpackV2WidgetCohortDefinitionRequestQuerySearchFilters) {
    this._filters.internalValue = value;
  }
  public resetFilters() {
    this._filters.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get filtersInput(): PowerpackV2WidgetCohortDefinitionRequestQuerySearchFilters | undefined {
    return this._filters.internalValue;
  }

  // return_criteria - computed: false, optional: true, required: false
  private _returnCriteria = new PowerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaOutputReference(this, "return_criteria");
  public get returnCriteria() {
    return this._returnCriteria;
  }
  public putReturnCriteria(value: PowerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteria) {
    this._returnCriteria.internalValue = value;
  }
  public resetReturnCriteria() {
    this._returnCriteria.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get returnCriteriaInput() {
    return this._returnCriteria.internalValue;
  }
}
export interface PowerpackV2WidgetCohortDefinitionRequestQuery {
  /**
  * Data source for retention queries. Valid values are `product_analytics_retention`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#data_source PowerpackV2#data_source}
  */
  readonly dataSource: string;
  /**
  * Name of the retention query.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name?: string;
  /**
  * compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#compute PowerpackV2#compute}
  */
  readonly compute: PowerpackV2WidgetCohortDefinitionRequestQueryCompute;
  /**
  * filters block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#filters PowerpackV2#filters}
  */
  readonly filters?: PowerpackV2WidgetCohortDefinitionRequestQueryFilters;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#group_by PowerpackV2#group_by}
  */
  readonly groupBy?: PowerpackV2WidgetCohortDefinitionRequestQueryGroupBy[] | cdktn.IResolvable;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#search PowerpackV2#search}
  */
  readonly search: PowerpackV2WidgetCohortDefinitionRequestQuerySearch;
}

export function powerpackV2WidgetCohortDefinitionRequestQueryToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQueryOutputReference | PowerpackV2WidgetCohortDefinitionRequestQuery): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    data_source: cdktn.stringToTerraform(struct!.dataSource),
    name: cdktn.stringToTerraform(struct!.name),
    compute: powerpackV2WidgetCohortDefinitionRequestQueryComputeToTerraform(struct!.compute),
    filters: powerpackV2WidgetCohortDefinitionRequestQueryFiltersToTerraform(struct!.filters),
    group_by: cdktn.listMapper(powerpackV2WidgetCohortDefinitionRequestQueryGroupByToTerraform, true)(struct!.groupBy),
    search: powerpackV2WidgetCohortDefinitionRequestQuerySearchToTerraform(struct!.search),
  }
}


export function powerpackV2WidgetCohortDefinitionRequestQueryToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQueryOutputReference | PowerpackV2WidgetCohortDefinitionRequestQuery): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    data_source: {
      value: cdktn.stringToHclTerraform(struct!.dataSource),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    name: {
      value: cdktn.stringToHclTerraform(struct!.name),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    compute: {
      value: powerpackV2WidgetCohortDefinitionRequestQueryComputeToHclTerraform(struct!.compute),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetCohortDefinitionRequestQueryComputeList",
    },
    filters: {
      value: powerpackV2WidgetCohortDefinitionRequestQueryFiltersToHclTerraform(struct!.filters),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetCohortDefinitionRequestQueryFiltersList",
    },
    group_by: {
      value: cdktn.listMapperHcl(powerpackV2WidgetCohortDefinitionRequestQueryGroupByToHclTerraform, true)(struct!.groupBy),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetCohortDefinitionRequestQueryGroupByList",
    },
    search: {
      value: powerpackV2WidgetCohortDefinitionRequestQuerySearchToHclTerraform(struct!.search),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetCohortDefinitionRequestQuerySearchList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class PowerpackV2WidgetCohortDefinitionRequestQueryOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): PowerpackV2WidgetCohortDefinitionRequestQuery | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._dataSource !== undefined) {
      hasAnyValues = true;
      internalValueResult.dataSource = this._dataSource;
    }
    if (this._name !== undefined) {
      hasAnyValues = true;
      internalValueResult.name = this._name;
    }
    if (this._compute?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.compute = this._compute?.internalValue;
    }
    if (this._filters?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.filters = this._filters?.internalValue;
    }
    if (this._groupBy?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.groupBy = this._groupBy?.internalValue;
    }
    if (this._search?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.search = this._search?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: PowerpackV2WidgetCohortDefinitionRequestQuery | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._dataSource = undefined;
      this._name = undefined;
      this._compute.internalValue = undefined;
      this._filters.internalValue = undefined;
      this._groupBy.internalValue = undefined;
      this._search.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._dataSource = value.dataSource;
      this._name = value.name;
      this._compute.internalValue = value.compute;
      this._filters.internalValue = value.filters;
      this._groupBy.internalValue = value.groupBy;
      this._search.internalValue = value.search;
    }
  }

  // data_source - computed: false, optional: false, required: true
  private _dataSource?: string; 
  public get dataSource() {
    return this.getStringAttribute('data_source');
  }
  public set dataSource(value: string) {
    this._dataSource = value;
  }
  // Temporarily expose input value. Use with caution.
  public get dataSourceInput() {
    return this._dataSource;
  }

  // name - computed: false, optional: true, required: false
  private _name?: string; 
  public get name() {
    return this.getStringAttribute('name');
  }
  public set name(value: string) {
    this._name = value;
  }
  public resetName() {
    this._name = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get nameInput() {
    return this._name;
  }

  // compute - computed: false, optional: false, required: true
  private _compute = new PowerpackV2WidgetCohortDefinitionRequestQueryComputeOutputReference(this, "compute");
  public get compute() {
    return this._compute;
  }
  public putCompute(value: PowerpackV2WidgetCohortDefinitionRequestQueryCompute) {
    this._compute.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get computeInput() {
    return this._compute.internalValue;
  }

  // filters - computed: false, optional: true, required: false
  private _filters = new PowerpackV2WidgetCohortDefinitionRequestQueryFiltersOutputReference(this, "filters");
  public get filters() {
    return this._filters;
  }
  public putFilters(value: PowerpackV2WidgetCohortDefinitionRequestQueryFilters) {
    this._filters.internalValue = value;
  }
  public resetFilters() {
    this._filters.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get filtersInput() {
    return this._filters.internalValue;
  }

  // group_by - computed: false, optional: true, required: false
  private _groupBy = new PowerpackV2WidgetCohortDefinitionRequestQueryGroupByList(this, "group_by", false);
  public get groupBy() {
    return this._groupBy;
  }
  public putGroupBy(value: PowerpackV2WidgetCohortDefinitionRequestQueryGroupBy[] | cdktn.IResolvable) {
    this._groupBy.internalValue = value;
  }
  public resetGroupBy() {
    this._groupBy.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get groupByInput() {
    return this._groupBy.internalValue;
  }

  // search - computed: false, optional: false, required: true
  private _search = new PowerpackV2WidgetCohortDefinitionRequestQuerySearchOutputReference(this, "search");
  public get search() {
    return this._search;
  }
  public putSearch(value: PowerpackV2WidgetCohortDefinitionRequestQuerySearch) {
    this._search.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get searchInput() {
    return this._search.internalValue;
  }
}
export interface PowerpackV2WidgetCohortDefinitionRequest {
  /**
  * Request type for the retention grid widget. Valid values are `retention_grid`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#request_type PowerpackV2#request_type}
  */
  readonly requestType: string;
  /**
  * query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query PowerpackV2#query}
  */
  readonly query: PowerpackV2WidgetCohortDefinitionRequestQuery;
}

export function powerpackV2WidgetCohortDefinitionRequestToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequest | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    request_type: cdktn.stringToTerraform(struct!.requestType),
    query: powerpackV2WidgetCohortDefinitionRequestQueryToTerraform(struct!.query),
  }
}


export function powerpackV2WidgetCohortDefinitionRequestToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequest | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    request_type: {
      value: cdktn.stringToHclTerraform(struct!.requestType),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    query: {
      value: powerpackV2WidgetCohortDefinitionRequestQueryToHclTerraform(struct!.query),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetCohortDefinitionRequestQueryList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class PowerpackV2WidgetCohortDefinitionRequestOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): PowerpackV2WidgetCohortDefinitionRequest | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._requestType !== undefined) {
      hasAnyValues = true;
      internalValueResult.requestType = this._requestType;
    }
    if (this._query?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.query = this._query?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: PowerpackV2WidgetCohortDefinitionRequest | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._requestType = undefined;
      this._query.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._requestType = value.requestType;
      this._query.internalValue = value.query;
    }
  }

  // request_type - computed: false, optional: false, required: true
  private _requestType?: string; 
  public get requestType() {
    return this.getStringAttribute('request_type');
  }
  public set requestType(value: string) {
    this._requestType = value;
  }
  // Temporarily expose input value. Use with caution.
  public get requestTypeInput() {
    return this._requestType;
  }

  // query - computed: false, optional: false, required: true
  private _query = new PowerpackV2WidgetCohortDefinitionRequestQueryOutputReference(this, "query");
  public get query() {
    return this._query;
  }
  public putQuery(value: PowerpackV2WidgetCohortDefinitionRequestQuery) {
    this._query.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get queryInput() {
    return this._query.internalValue;
  }
}

export class PowerpackV2WidgetCohortDefinitionRequestList extends cdktn.ComplexList {
  public internalValue? : PowerpackV2WidgetCohortDefinitionRequest[] | cdktn.IResolvable

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean) {
    super(terraformResource, terraformAttribute, wrapsSet);
  }

  /**
  * @param index the index of the item to return
  */
  public get(index: number): PowerpackV2WidgetCohortDefinitionRequestOutputReference {
    return new PowerpackV2WidgetCohortDefinitionRequestOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface PowerpackV2WidgetCohortDefinitionTimeFixed {
  /**
  * Start time in seconds since epoch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#from PowerpackV2#from}
  */
  readonly from: number;
  /**
  * End time in seconds since epoch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#to PowerpackV2#to}
  */
  readonly to: number;
}

export function powerpackV2WidgetCohortDefinitionTimeFixedToTerraform(struct?: PowerpackV2WidgetNoteDefinitionTimeFixedOutputReference | PowerpackV2WidgetCohortDefinitionTimeFixed): any {
  return powerpackV2WidgetNoteDefinitionTimeFixedToTerraform(struct);
}

export function powerpackV2WidgetCohortDefinitionTimeFixedToHclTerraform(struct?: PowerpackV2WidgetNoteDefinitionTimeFixedOutputReference | PowerpackV2WidgetCohortDefinitionTimeFixed): any {
  return powerpackV2WidgetNoteDefinitionTimeFixedToHclTerraform(struct);
}
export interface PowerpackV2WidgetCohortDefinitionTimeLive {
  /**
  * Unit of the time span. Valid values are `minute`, `hour`, `day`, `week`, `month`, `year`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#unit PowerpackV2#unit}
  */
  readonly unit: string;
  /**
  * Value of the time span.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#value PowerpackV2#value}
  */
  readonly value: number;
}

export function powerpackV2WidgetCohortDefinitionTimeLiveToTerraform(struct?: PowerpackV2WidgetNoteDefinitionTimeLiveOutputReference | PowerpackV2WidgetCohortDefinitionTimeLive): any {
  return powerpackV2WidgetNoteDefinitionTimeLiveToTerraform(struct);
}

export function powerpackV2WidgetCohortDefinitionTimeLiveToHclTerraform(struct?: PowerpackV2WidgetNoteDefinitionTimeLiveOutputReference | PowerpackV2WidgetCohortDefinitionTimeLive): any {
  return powerpackV2WidgetNoteDefinitionTimeLiveToHclTerraform(struct);
}
export interface PowerpackV2WidgetCohortDefinitionTime {
  /**
  * fixed block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#fixed PowerpackV2#fixed}
  */
  readonly fixed?: PowerpackV2WidgetCohortDefinitionTimeFixed;
  /**
  * live block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#live PowerpackV2#live}
  */
  readonly live?: PowerpackV2WidgetCohortDefinitionTimeLive;
}

export function powerpackV2WidgetCohortDefinitionTimeToTerraform(struct?: PowerpackV2WidgetNoteDefinitionTimeOutputReference | PowerpackV2WidgetCohortDefinitionTime): any {
  return powerpackV2WidgetNoteDefinitionTimeToTerraform(struct);
}

export function powerpackV2WidgetCohortDefinitionTimeToHclTerraform(struct?: PowerpackV2WidgetNoteDefinitionTimeOutputReference | PowerpackV2WidgetCohortDefinitionTime): any {
  return powerpackV2WidgetNoteDefinitionTimeToHclTerraform(struct);
}
export interface PowerpackV2WidgetCohortDefinition {
  /**
  * The description of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#description PowerpackV2#description}
  */
  readonly description?: string;
  /**
  * Hide any portion of the widget's timeframe that is incomplete due to cost data not being available.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#hide_incomplete_cost_data PowerpackV2#hide_incomplete_cost_data}
  */
  readonly hideIncompleteCostData?: boolean | cdktn.IResolvable;
  /**
  * The timeframe to use when displaying the widget. Valid values are `1m`, `5m`, `10m`, `15m`, `30m`, `1h`, `4h`, `1d`, `2d`, `1w`, `1mo`, `3mo`, `6mo`, `week_to_date`, `month_to_date`, `1y`, `alert`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#live_span PowerpackV2#live_span}
  */
  readonly liveSpan?: string;
  /**
  * The title of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#title PowerpackV2#title}
  */
  readonly title?: string;
  /**
  * The alignment of the widget's title. Valid values are `center`, `left`, `right`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#title_align PowerpackV2#title_align}
  */
  readonly titleAlign?: string;
  /**
  * The size of the widget's title (defaults to 16).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#title_size PowerpackV2#title_size}
  */
  readonly titleSize?: string;
  /**
  * request block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#request PowerpackV2#request}
  */
  readonly request: PowerpackV2WidgetCohortDefinitionRequest[] | cdktn.IResolvable;
  /**
  * time block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#time PowerpackV2#time}
  */
  readonly time?: PowerpackV2WidgetCohortDefinitionTime;
}

export function powerpackV2WidgetCohortDefinitionToTerraform(struct?: PowerpackV2WidgetCohortDefinitionOutputReference | PowerpackV2WidgetCohortDefinition): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    description: cdktn.stringToTerraform(struct!.description),
    hide_incomplete_cost_data: cdktn.booleanToTerraform(struct!.hideIncompleteCostData),
    live_span: cdktn.stringToTerraform(struct!.liveSpan),
    title: cdktn.stringToTerraform(struct!.title),
    title_align: cdktn.stringToTerraform(struct!.titleAlign),
    title_size: cdktn.stringToTerraform(struct!.titleSize),
    request: cdktn.listMapper(powerpackV2WidgetCohortDefinitionRequestToTerraform, true)(struct!.request),
    time: powerpackV2WidgetNoteDefinitionTimeToTerraform(struct!.time),
  }
}


export function powerpackV2WidgetCohortDefinitionToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionOutputReference | PowerpackV2WidgetCohortDefinition): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    description: {
      value: cdktn.stringToHclTerraform(struct!.description),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    hide_incomplete_cost_data: {
      value: cdktn.booleanToHclTerraform(struct!.hideIncompleteCostData),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    live_span: {
      value: cdktn.stringToHclTerraform(struct!.liveSpan),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    title: {
      value: cdktn.stringToHclTerraform(struct!.title),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    title_align: {
      value: cdktn.stringToHclTerraform(struct!.titleAlign),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    title_size: {
      value: cdktn.stringToHclTerraform(struct!.titleSize),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    request: {
      value: cdktn.listMapperHcl(powerpackV2WidgetCohortDefinitionRequestToHclTerraform, true)(struct!.request),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetCohortDefinitionRequestList",
    },
    time: {
      value: powerpackV2WidgetNoteDefinitionTimeToHclTerraform(struct!.time),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetNoteDefinitionTimeList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class PowerpackV2WidgetCohortDefinitionOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): PowerpackV2WidgetCohortDefinition | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._description !== undefined) {
      hasAnyValues = true;
      internalValueResult.description = this._description;
    }
    if (this._hideIncompleteCostData !== undefined) {
      hasAnyValues = true;
      internalValueResult.hideIncompleteCostData = this._hideIncompleteCostData;
    }
    if (this._liveSpan !== undefined) {
      hasAnyValues = true;
      internalValueResult.liveSpan = this._liveSpan;
    }
    if (this._title !== undefined) {
      hasAnyValues = true;
      internalValueResult.title = this._title;
    }
    if (this._titleAlign !== undefined) {
      hasAnyValues = true;
      internalValueResult.titleAlign = this._titleAlign;
    }
    if (this._titleSize !== undefined) {
      hasAnyValues = true;
      internalValueResult.titleSize = this._titleSize;
    }
    if (this._request?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.request = this._request?.internalValue;
    }
    if (this._time?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.time = this._time?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: PowerpackV2WidgetCohortDefinition | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._description = undefined;
      this._hideIncompleteCostData = undefined;
      this._liveSpan = undefined;
      this._title = undefined;
      this._titleAlign = undefined;
      this._titleSize = undefined;
      this._request.internalValue = undefined;
      this._time.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._description = value.description;
      this._hideIncompleteCostData = value.hideIncompleteCostData;
      this._liveSpan = value.liveSpan;
      this._title = value.title;
      this._titleAlign = value.titleAlign;
      this._titleSize = value.titleSize;
      this._request.internalValue = value.request;
      this._time.internalValue = value.time;
    }
  }

  // description - computed: false, optional: true, required: false
  private _description?: string; 
  public get description() {
    return this.getStringAttribute('description');
  }
  public set description(value: string) {
    this._description = value;
  }
  public resetDescription() {
    this._description = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get descriptionInput() {
    return this._description;
  }

  // hide_incomplete_cost_data - computed: true, optional: true, required: false
  private _hideIncompleteCostData?: boolean | cdktn.IResolvable; 
  public get hideIncompleteCostData() {
    return this.getBooleanAttribute('hide_incomplete_cost_data');
  }
  public set hideIncompleteCostData(value: boolean | cdktn.IResolvable) {
    this._hideIncompleteCostData = value;
  }
  public resetHideIncompleteCostData() {
    this._hideIncompleteCostData = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get hideIncompleteCostDataInput() {
    return this._hideIncompleteCostData;
  }

  // live_span - computed: false, optional: true, required: false
  private _liveSpan?: string; 
  public get liveSpan() {
    return this.getStringAttribute('live_span');
  }
  public set liveSpan(value: string) {
    this._liveSpan = value;
  }
  public resetLiveSpan() {
    this._liveSpan = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get liveSpanInput() {
    return this._liveSpan;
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

  // title_align - computed: false, optional: true, required: false
  private _titleAlign?: string; 
  public get titleAlign() {
    return this.getStringAttribute('title_align');
  }
  public set titleAlign(value: string) {
    this._titleAlign = value;
  }
  public resetTitleAlign() {
    this._titleAlign = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get titleAlignInput() {
    return this._titleAlign;
  }

  // title_size - computed: false, optional: true, required: false
  private _titleSize?: string; 
  public get titleSize() {
    return this.getStringAttribute('title_size');
  }
  public set titleSize(value: string) {
    this._titleSize = value;
  }
  public resetTitleSize() {
    this._titleSize = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get titleSizeInput() {
    return this._titleSize;
  }

  // request - computed: false, optional: false, required: true
  private _request = new PowerpackV2WidgetCohortDefinitionRequestList(this, "request", false);
  public get request() {
    return this._request;
  }
  public putRequest(value: PowerpackV2WidgetCohortDefinitionRequest[] | cdktn.IResolvable) {
    this._request.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get requestInput() {
    return this._request.internalValue;
  }

  // time - computed: false, optional: true, required: false
  private _time = new PowerpackV2WidgetNoteDefinitionTimeOutputReference(this, "time");
  public get time() {
    return this._time;
  }
  public putTime(value: PowerpackV2WidgetCohortDefinitionTime) {
    this._time.internalValue = value;
  }
  public resetTime() {
    this._time.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get timeInput(): PowerpackV2WidgetCohortDefinitionTime | undefined {
    return this._time.internalValue;
  }
}
export interface PowerpackV2WidgetDistributionDefinitionMarker {
  /**
  * Combination of a severity (`error`, `warning`, `ok`, or `info`) and a line type (`dashed`, `solid`, or `bold`). For Distribution widgets, this can be set to `percentile`. Example: `error dashed`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#display_type PowerpackV2#display_type}
  */
  readonly displayType?: string;
  /**
  * Label to display over the marker.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#label PowerpackV2#label}
  */
  readonly label?: string;
  /**
  * Timestamp for the marker position.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#time PowerpackV2#time}
  */
  readonly time?: string;
  /**
  * Value to apply. Can be a single value `y = 15` or a range of values `0 < y < 10`. For Distribution widgets with `display_type` set to `percentile`, this should be a numeric percentile value (for example, `90` for P90).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#value PowerpackV2#value}
  */
  readonly value: string;
}

export function powerpackV2WidgetDistributionDefinitionMarkerToTerraform(struct?: PowerpackV2WidgetDistributionDefinitionMarker | cdktn.IResolvable): any {
  return powerpackV2WidgetHeatmapDefinitionMarkerToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionMarkerToHclTerraform(struct?: PowerpackV2WidgetDistributionDefinitionMarker | cdktn.IResolvable): any {
  return powerpackV2WidgetHeatmapDefinitionMarkerToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestApmQueryComputeQuery {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#facet PowerpackV2#facet}
  */
  readonly facet?: string;
  /**
  * Define the time interval in seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#interval PowerpackV2#interval}
  */
  readonly interval?: number;
}

export function powerpackV2WidgetDistributionDefinitionRequestApmQueryComputeQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestApmQueryComputeQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryComputeQueryToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestApmQueryComputeQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestApmQueryComputeQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryComputeQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestApmQueryGroupBySortQuery {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#facet PowerpackV2#facet}
  */
  readonly facet?: string;
  /**
  * Widget sorting methods. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#order PowerpackV2#order}
  */
  readonly order: string;
}

export function powerpackV2WidgetDistributionDefinitionRequestApmQueryGroupBySortQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestApmQueryGroupBySortQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestApmQueryGroupBySortQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestApmQueryGroupBySortQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestApmQueryGroupBy {
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#facet PowerpackV2#facet}
  */
  readonly facet?: string;
  /**
  * The maximum number of items in the group.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#limit PowerpackV2#limit}
  */
  readonly limit?: number;
  /**
  * sort_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#sort_query PowerpackV2#sort_query}
  */
  readonly sortQuery?: PowerpackV2WidgetDistributionDefinitionRequestApmQueryGroupBySortQuery;
}

export function powerpackV2WidgetDistributionDefinitionRequestApmQueryGroupByToTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequestApmQueryGroupBy | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryGroupByToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestApmQueryGroupByToHclTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequestApmQueryGroupBy | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryGroupByToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestApmQueryMultiCompute {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#facet PowerpackV2#facet}
  */
  readonly facet?: string;
  /**
  * Define the time interval in seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#interval PowerpackV2#interval}
  */
  readonly interval?: number;
}

export function powerpackV2WidgetDistributionDefinitionRequestApmQueryMultiComputeToTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequestApmQueryMultiCompute | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryMultiComputeToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestApmQueryMultiComputeToHclTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequestApmQueryMultiCompute | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryMultiComputeToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestApmQuery {
  /**
  * A comma separated-list of index names. Use `*` to query all indexes at once. [Multiple Indexes](https://docs.datadoghq.com/logs/indexes/#multiple-indexes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#index PowerpackV2#index}
  */
  readonly index: string;
  /**
  * The search query to use.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#search_query PowerpackV2#search_query}
  */
  readonly searchQuery?: string;
  /**
  * compute_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#compute_query PowerpackV2#compute_query}
  */
  readonly computeQuery?: PowerpackV2WidgetDistributionDefinitionRequestApmQueryComputeQuery;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#group_by PowerpackV2#group_by}
  */
  readonly groupBy?: PowerpackV2WidgetDistributionDefinitionRequestApmQueryGroupBy[] | cdktn.IResolvable;
  /**
  * multi_compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#multi_compute PowerpackV2#multi_compute}
  */
  readonly multiCompute?: PowerpackV2WidgetDistributionDefinitionRequestApmQueryMultiCompute[] | cdktn.IResolvable;
}

export function powerpackV2WidgetDistributionDefinitionRequestApmQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestApmQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestApmQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestApmQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestApmQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestApmQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestApmStatsQueryColumns {
  /**
  * A user-assigned alias for the column.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#alias PowerpackV2#alias}
  */
  readonly alias?: string;
  /**
  * A list of display modes for each table cell. Valid values are `number`, `bar`, `trend`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#cell_display_mode PowerpackV2#cell_display_mode}
  */
  readonly cellDisplayMode?: string;
  /**
  * The column name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name: string;
  /**
  * Widget sorting methods. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#order PowerpackV2#order}
  */
  readonly order?: string;
}

export function powerpackV2WidgetDistributionDefinitionRequestApmStatsQueryColumnsToTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequestApmStatsQueryColumns | cdktn.IResolvable): any {
  return powerpackV2WidgetQueryTableDefinitionRequestApmStatsQueryColumnsToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestApmStatsQueryColumnsToHclTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequestApmStatsQueryColumns | cdktn.IResolvable): any {
  return powerpackV2WidgetQueryTableDefinitionRequestApmStatsQueryColumnsToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestApmStatsQuery {
  /**
  * The environment name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#env PowerpackV2#env}
  */
  readonly env: string;
  /**
  * The operation name associated with the service.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name: string;
  /**
  * The organization's host group name and value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#primary_tag PowerpackV2#primary_tag}
  */
  readonly primaryTag: string;
  /**
  * The resource name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#resource PowerpackV2#resource}
  */
  readonly resource?: string;
  /**
  * The level of detail for the request. Valid values are `service`, `resource`, `span`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#row_type PowerpackV2#row_type}
  */
  readonly rowType: string;
  /**
  * The service name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#service PowerpackV2#service}
  */
  readonly service: string;
  /**
  * columns block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#columns PowerpackV2#columns}
  */
  readonly columns?: PowerpackV2WidgetDistributionDefinitionRequestApmStatsQueryColumns[] | cdktn.IResolvable;
}

export function powerpackV2WidgetDistributionDefinitionRequestApmStatsQueryToTerraform(struct?: PowerpackV2WidgetQueryTableDefinitionRequestApmStatsQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestApmStatsQuery): any {
  return powerpackV2WidgetQueryTableDefinitionRequestApmStatsQueryToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestApmStatsQueryToHclTerraform(struct?: PowerpackV2WidgetQueryTableDefinitionRequestApmStatsQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestApmStatsQuery): any {
  return powerpackV2WidgetQueryTableDefinitionRequestApmStatsQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestFormulaCellDisplayModeOptions {
  /**
  * The type of trend line to display. Valid values are `area`, `line`, and `bars`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#trend_type PowerpackV2#trend_type}
  */
  readonly trendType?: string;
  /**
  * The scale of the y-axis. Valid values are `shared` and `independent`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#y_scale PowerpackV2#y_scale}
  */
  readonly yScale?: string;
}

export function powerpackV2WidgetDistributionDefinitionRequestFormulaCellDisplayModeOptionsToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestFormulaCellDisplayModeOptionsOutputReference | PowerpackV2WidgetDistributionDefinitionRequestFormulaCellDisplayModeOptions): any {
  return powerpackV2WidgetChangeDefinitionRequestFormulaCellDisplayModeOptionsToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestFormulaCellDisplayModeOptionsToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestFormulaCellDisplayModeOptionsOutputReference | PowerpackV2WidgetDistributionDefinitionRequestFormulaCellDisplayModeOptions): any {
  return powerpackV2WidgetChangeDefinitionRequestFormulaCellDisplayModeOptionsToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestFormulaConditionalFormats {
  /**
  * The comparator to use. Valid values are `=`, `>`, `>=`, `<`, `<=`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#comparator PowerpackV2#comparator}
  */
  readonly comparator: string;
  /**
  * The color palette to apply to the background, same values available as palette.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#custom_bg_color PowerpackV2#custom_bg_color}
  */
  readonly customBgColor?: string;
  /**
  * The color palette to apply to the foreground, same values available as palette.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#custom_fg_color PowerpackV2#custom_fg_color}
  */
  readonly customFgColor?: string;
  /**
  * Setting this to True hides values.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#hide_value PowerpackV2#hide_value}
  */
  readonly hideValue?: boolean | cdktn.IResolvable;
  /**
  * Displays an image as the background.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#image_url PowerpackV2#image_url}
  */
  readonly imageUrl?: string;
  /**
  * The metric from the request to correlate with this conditional format.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#metric PowerpackV2#metric}
  */
  readonly metric?: string;
  /**
  * The color palette to apply. Valid values are `blue`, `custom_bg`, `custom_image`, `custom_text`, `gray_on_white`, `grey`, `green`, `orange`, `red`, `red_on_white`, `white_on_gray`, `white_on_green`, `green_on_white`, `white_on_red`, `white_on_yellow`, `yellow_on_white`, `black_on_light_yellow`, `black_on_light_green`, `black_on_light_red`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#palette PowerpackV2#palette}
  */
  readonly palette: string;
  /**
  * Defines the displayed timeframe.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#timeframe PowerpackV2#timeframe}
  */
  readonly timeframe?: string;
  /**
  * A value for the comparator.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#value PowerpackV2#value}
  */
  readonly value: number;
}

export function powerpackV2WidgetDistributionDefinitionRequestFormulaConditionalFormatsToTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequestFormulaConditionalFormats | cdktn.IResolvable): any {
  return powerpackV2WidgetHostmapDefinitionRequestConditionalFormatsToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestFormulaConditionalFormatsToHclTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequestFormulaConditionalFormats | cdktn.IResolvable): any {
  return powerpackV2WidgetHostmapDefinitionRequestConditionalFormatsToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestFormulaLimit {
  /**
  * The number of results to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#count PowerpackV2#count}
  */
  readonly count?: number;
  /**
  * The direction of the sort. Valid values are `asc`, `desc`. Defaults to `"desc"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#order PowerpackV2#order}
  */
  readonly order?: string;
}

export function powerpackV2WidgetDistributionDefinitionRequestFormulaLimitToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestFormulaLimitOutputReference | PowerpackV2WidgetDistributionDefinitionRequestFormulaLimit): any {
  return powerpackV2WidgetChangeDefinitionRequestFormulaLimitToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestFormulaLimitToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestFormulaLimitOutputReference | PowerpackV2WidgetDistributionDefinitionRequestFormulaLimit): any {
  return powerpackV2WidgetChangeDefinitionRequestFormulaLimitToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestFormulaNumberFormatUnitCanonical {
  /**
  * per unit name. If you want to represent megabytes/s, you set 'unit_name' = 'megabyte' and 'per_unit_name = 'second'
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#per_unit_name PowerpackV2#per_unit_name}
  */
  readonly perUnitName?: string;
  /**
  * Unit name. It should be in singular form ('megabyte' and not 'megabytes')
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#unit_name PowerpackV2#unit_name}
  */
  readonly unitName?: string;
}

export function powerpackV2WidgetDistributionDefinitionRequestFormulaNumberFormatUnitCanonicalToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalOutputReference | PowerpackV2WidgetDistributionDefinitionRequestFormulaNumberFormatUnitCanonical): any {
  return powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestFormulaNumberFormatUnitCanonicalToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalOutputReference | PowerpackV2WidgetDistributionDefinitionRequestFormulaNumberFormatUnitCanonical): any {
  return powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestFormulaNumberFormatUnitCustom {
  /**
  * Unit label
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#label PowerpackV2#label}
  */
  readonly label: string;
}

export function powerpackV2WidgetDistributionDefinitionRequestFormulaNumberFormatUnitCustomToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomOutputReference | PowerpackV2WidgetDistributionDefinitionRequestFormulaNumberFormatUnitCustom): any {
  return powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestFormulaNumberFormatUnitCustomToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomOutputReference | PowerpackV2WidgetDistributionDefinitionRequestFormulaNumberFormatUnitCustom): any {
  return powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestFormulaNumberFormatUnit {
  /**
  * canonical block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#canonical PowerpackV2#canonical}
  */
  readonly canonical?: PowerpackV2WidgetDistributionDefinitionRequestFormulaNumberFormatUnitCanonical;
  /**
  * custom block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#custom PowerpackV2#custom}
  */
  readonly custom?: PowerpackV2WidgetDistributionDefinitionRequestFormulaNumberFormatUnitCustom;
}

export function powerpackV2WidgetDistributionDefinitionRequestFormulaNumberFormatUnitToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitOutputReference | PowerpackV2WidgetDistributionDefinitionRequestFormulaNumberFormatUnit): any {
  return powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestFormulaNumberFormatUnitToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitOutputReference | PowerpackV2WidgetDistributionDefinitionRequestFormulaNumberFormatUnit): any {
  return powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestFormulaNumberFormatUnitScale {
  /**
  * The name of the unit.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#unit_name PowerpackV2#unit_name}
  */
  readonly unitName: string;
}

export function powerpackV2WidgetDistributionDefinitionRequestFormulaNumberFormatUnitScaleToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleOutputReference | PowerpackV2WidgetDistributionDefinitionRequestFormulaNumberFormatUnitScale): any {
  return powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestFormulaNumberFormatUnitScaleToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleOutputReference | PowerpackV2WidgetDistributionDefinitionRequestFormulaNumberFormatUnitScale): any {
  return powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestFormulaNumberFormat {
  /**
  * unit block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#unit PowerpackV2#unit}
  */
  readonly unit: PowerpackV2WidgetDistributionDefinitionRequestFormulaNumberFormatUnit;
  /**
  * unit_scale block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#unit_scale PowerpackV2#unit_scale}
  */
  readonly unitScale?: PowerpackV2WidgetDistributionDefinitionRequestFormulaNumberFormatUnitScale;
}

export function powerpackV2WidgetDistributionDefinitionRequestFormulaNumberFormatToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatOutputReference | PowerpackV2WidgetDistributionDefinitionRequestFormulaNumberFormat): any {
  return powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestFormulaNumberFormatToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatOutputReference | PowerpackV2WidgetDistributionDefinitionRequestFormulaNumberFormat): any {
  return powerpackV2WidgetChangeDefinitionRequestFormulaNumberFormatToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestFormulaStyle {
  /**
  * The color palette used to display the formula. A guide to the available color palettes can be found at https://docs.datadoghq.com/dashboards/guide/widget_colors.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#palette PowerpackV2#palette}
  */
  readonly palette?: string;
  /**
  * Index specifying which color to use within the palette.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#palette_index PowerpackV2#palette_index}
  */
  readonly paletteIndex?: number;
}

export function powerpackV2WidgetDistributionDefinitionRequestFormulaStyleToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestFormulaStyleOutputReference | PowerpackV2WidgetDistributionDefinitionRequestFormulaStyle): any {
  return powerpackV2WidgetChangeDefinitionRequestFormulaStyleToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestFormulaStyleToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestFormulaStyleOutputReference | PowerpackV2WidgetDistributionDefinitionRequestFormulaStyle): any {
  return powerpackV2WidgetChangeDefinitionRequestFormulaStyleToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestFormula {
  /**
  * An expression alias.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#alias PowerpackV2#alias}
  */
  readonly alias?: string;
  /**
  * A list of display modes for each table cell. Valid values are `number`, `bar`, and `trend`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#cell_display_mode PowerpackV2#cell_display_mode}
  */
  readonly cellDisplayMode?: string;
  /**
  * A string expression built from queries, formulas, and functions.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#formula_expression PowerpackV2#formula_expression}
  */
  readonly formulaExpression: string;
  /**
  * cell_display_mode_options block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#cell_display_mode_options PowerpackV2#cell_display_mode_options}
  */
  readonly cellDisplayModeOptions?: PowerpackV2WidgetDistributionDefinitionRequestFormulaCellDisplayModeOptions;
  /**
  * conditional_formats block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#conditional_formats PowerpackV2#conditional_formats}
  */
  readonly conditionalFormats?: PowerpackV2WidgetDistributionDefinitionRequestFormulaConditionalFormats[] | cdktn.IResolvable;
  /**
  * limit block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#limit PowerpackV2#limit}
  */
  readonly limit?: PowerpackV2WidgetDistributionDefinitionRequestFormulaLimit;
  /**
  * number_format block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#number_format PowerpackV2#number_format}
  */
  readonly numberFormat?: PowerpackV2WidgetDistributionDefinitionRequestFormulaNumberFormat;
  /**
  * style block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#style PowerpackV2#style}
  */
  readonly style?: PowerpackV2WidgetDistributionDefinitionRequestFormulaStyle;
}

export function powerpackV2WidgetDistributionDefinitionRequestFormulaToTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequestFormula | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestFormulaToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestFormulaToHclTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequestFormula | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestFormulaToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestHistogramQueryApmMetricsQuery {
  /**
  * The data source for APM metrics queries. Valid values are `apm_metrics`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#data_source PowerpackV2#data_source}
  */
  readonly dataSource: string;
  /**
  * Optional fields to group the query results by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#group_by PowerpackV2#group_by}
  */
  readonly groupBy?: string[];
  /**
  * Name of this query to use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name: string;
  /**
  * Optional operation mode used to aggregate across operation names.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#operation_mode PowerpackV2#operation_mode}
  */
  readonly operationMode?: string;
  /**
  * Name of the operation on the service. If omitted, the primary operation name is used.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#operation_name PowerpackV2#operation_name}
  */
  readonly operationName?: string;
  /**
  * Tags to query for a specific downstream entity, such as `peer.service` or `peer.db_instance`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#peer_tags PowerpackV2#peer_tags}
  */
  readonly peerTags?: string[];
  /**
  * Additional filters for the query using metrics query syntax.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query_filter PowerpackV2#query_filter}
  */
  readonly queryFilter?: string;
  /**
  * The hash of a specific resource to filter by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#resource_hash PowerpackV2#resource_hash}
  */
  readonly resourceHash?: string;
  /**
  * The full name of a specific resource to filter by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#resource_name PowerpackV2#resource_name}
  */
  readonly resourceName?: string;
  /**
  * APM service name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#service PowerpackV2#service}
  */
  readonly service?: string;
  /**
  * The relationship between the span, its parents, and its children in a trace. Valid values are `consumer`, `server`, `client`, `producer`, `internal`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#span_kind PowerpackV2#span_kind}
  */
  readonly spanKind?: string;
  /**
  * APM metric stat name. Valid values are `errors`, `error_rate`, `errors_per_second`, `latency_avg`, `latency_max`, `latency_p50`, `latency_p75`, `latency_p90`, `latency_p95`, `latency_p99`, `latency_p999`, `latency_distribution`, `hits`, `hits_per_second`, `total_time`, `apdex`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#stat PowerpackV2#stat}
  */
  readonly stat: string;
}

export function powerpackV2WidgetDistributionDefinitionRequestHistogramQueryApmMetricsQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryApmMetricsQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestHistogramQueryApmMetricsQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryApmMetricsQueryToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestHistogramQueryApmMetricsQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryApmMetricsQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestHistogramQueryApmMetricsQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryApmMetricsQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestHistogramQueryApmResourceStatsQuery {
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#cross_org_uuids PowerpackV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for APM Resource Stats queries. Valid values are `apm_resource_stats`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#data_source PowerpackV2#data_source}
  */
  readonly dataSource: string;
  /**
  * APM environment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#env PowerpackV2#env}
  */
  readonly env: string;
  /**
  * Array of fields to group results by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#group_by PowerpackV2#group_by}
  */
  readonly groupBy?: string[];
  /**
  * The name of query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name: string;
  /**
  * Name of operation on service.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#operation_name PowerpackV2#operation_name}
  */
  readonly operationName?: string;
  /**
  * The name of the second primary tag used within APM; required when `primary_tag_value` is specified. See https://docs.datadoghq.com/tracing/guide/setting_primary_tags_to_scope/#add-a-second-primary-tag-in-datadog.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#primary_tag_name PowerpackV2#primary_tag_name}
  */
  readonly primaryTagName?: string;
  /**
  * Filter APM data by the second primary tag. `primary_tag_name` must also be specified.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#primary_tag_value PowerpackV2#primary_tag_value}
  */
  readonly primaryTagValue?: string;
  /**
  * APM resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#resource_name PowerpackV2#resource_name}
  */
  readonly resourceName?: string;
  /**
  * APM service.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#service PowerpackV2#service}
  */
  readonly service: string;
  /**
  * APM statistic. Valid values are `errors`, `error_rate`, `hits`, `latency_avg`, `latency_distribution`, `latency_max`, `latency_p50`, `latency_p75`, `latency_p90`, `latency_p95`, `latency_p99`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#stat PowerpackV2#stat}
  */
  readonly stat: string;
}

export function powerpackV2WidgetDistributionDefinitionRequestHistogramQueryApmResourceStatsQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestHistogramQueryApmResourceStatsQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestHistogramQueryApmResourceStatsQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestHistogramQueryApmResourceStatsQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestHistogramQueryEventQueryCompute {
  /**
  * The aggregation methods for event platform queries. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * A time interval in milliseconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#interval PowerpackV2#interval}
  */
  readonly interval?: number;
  /**
  * The measurable attribute to compute.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#metric PowerpackV2#metric}
  */
  readonly metric?: string;
}

export function powerpackV2WidgetDistributionDefinitionRequestHistogramQueryEventQueryComputeToTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequestHistogramQueryEventQueryCompute | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryComputeToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestHistogramQueryEventQueryComputeToHclTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequestHistogramQueryEventQueryCompute | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryComputeToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestHistogramQueryEventQueryGroupBySort {
  /**
  * The aggregation methods for the event platform queries. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The metric used for sorting group by results.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#metric PowerpackV2#metric}
  */
  readonly metric?: string;
  /**
  * Direction of sort. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#order PowerpackV2#order}
  */
  readonly order?: string;
}

export function powerpackV2WidgetDistributionDefinitionRequestHistogramQueryEventQueryGroupBySortToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | PowerpackV2WidgetDistributionDefinitionRequestHistogramQueryEventQueryGroupBySort): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestHistogramQueryEventQueryGroupBySortToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | PowerpackV2WidgetDistributionDefinitionRequestHistogramQueryEventQueryGroupBySort): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestHistogramQueryEventQueryGroupBy {
  /**
  * The event facet.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#facet PowerpackV2#facet}
  */
  readonly facet: string;
  /**
  * The number of groups to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#limit PowerpackV2#limit}
  */
  readonly limit?: number;
  /**
  * sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#sort PowerpackV2#sort}
  */
  readonly sort?: PowerpackV2WidgetDistributionDefinitionRequestHistogramQueryEventQueryGroupBySort;
}

export function powerpackV2WidgetDistributionDefinitionRequestHistogramQueryEventQueryGroupByToTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequestHistogramQueryEventQueryGroupBy | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupByToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestHistogramQueryEventQueryGroupByToHclTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequestHistogramQueryEventQueryGroupBy | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupByToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestHistogramQueryEventQueryGroupByFieldsSort {
  /**
  * The aggregation methods for the event platform queries. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The metric used for sorting group by results.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#metric PowerpackV2#metric}
  */
  readonly metric?: string;
  /**
  * Direction of sort. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#order PowerpackV2#order}
  */
  readonly order?: string;
}

export function powerpackV2WidgetDistributionDefinitionRequestHistogramQueryEventQueryGroupByFieldsSortToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | PowerpackV2WidgetDistributionDefinitionRequestHistogramQueryEventQueryGroupByFieldsSort): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestHistogramQueryEventQueryGroupByFieldsSortToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | PowerpackV2WidgetDistributionDefinitionRequestHistogramQueryEventQueryGroupByFieldsSort): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestHistogramQueryEventQueryGroupByFields {
  /**
  * List of event facets to group by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#fields PowerpackV2#fields}
  */
  readonly fields: string[];
  /**
  * The number of groups to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#limit PowerpackV2#limit}
  */
  readonly limit?: number;
  /**
  * sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#sort PowerpackV2#sort}
  */
  readonly sort?: PowerpackV2WidgetDistributionDefinitionRequestHistogramQueryEventQueryGroupByFieldsSort;
}

export function powerpackV2WidgetDistributionDefinitionRequestHistogramQueryEventQueryGroupByFieldsToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsOutputReference | PowerpackV2WidgetDistributionDefinitionRequestHistogramQueryEventQueryGroupByFields): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestHistogramQueryEventQueryGroupByFieldsToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsOutputReference | PowerpackV2WidgetDistributionDefinitionRequestHistogramQueryEventQueryGroupByFields): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestHistogramQueryEventQuerySearch {
  /**
  * The events search string.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query PowerpackV2#query}
  */
  readonly query: string;
}

export function powerpackV2WidgetDistributionDefinitionRequestHistogramQueryEventQuerySearchToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | PowerpackV2WidgetDistributionDefinitionRequestHistogramQueryEventQuerySearch): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestHistogramQueryEventQuerySearchToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | PowerpackV2WidgetDistributionDefinitionRequestHistogramQueryEventQuerySearch): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestHistogramQueryEventQuery {
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#cross_org_uuids PowerpackV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for event platform-based queries. Valid values are `logs`, `spans`, `network`, `network_device_flows`, `rum`, `security_signals`, `profiles`, `audit`, `events`, `ci_tests`, `ci_pipelines`, `incident_analytics`, `product_analytics`, `on_call_events`, `errors`, `llm_observability`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#data_source PowerpackV2#data_source}
  */
  readonly dataSource: string;
  /**
  * An array of index names to query in the stream. Omit or use `[]` to query all indexes at once.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#indexes PowerpackV2#indexes}
  */
  readonly indexes?: string[];
  /**
  * The name of query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name: string;
  /**
  * Option for storage location. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#storage PowerpackV2#storage}
  */
  readonly storage?: string;
  /**
  * compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#compute PowerpackV2#compute}
  */
  readonly compute: PowerpackV2WidgetDistributionDefinitionRequestHistogramQueryEventQueryCompute[] | cdktn.IResolvable;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#group_by PowerpackV2#group_by}
  */
  readonly groupBy?: PowerpackV2WidgetDistributionDefinitionRequestHistogramQueryEventQueryGroupBy[] | cdktn.IResolvable;
  /**
  * group_by_fields block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#group_by_fields PowerpackV2#group_by_fields}
  */
  readonly groupByFields?: PowerpackV2WidgetDistributionDefinitionRequestHistogramQueryEventQueryGroupByFields;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#search PowerpackV2#search}
  */
  readonly search?: PowerpackV2WidgetDistributionDefinitionRequestHistogramQueryEventQuerySearch;
}

export function powerpackV2WidgetDistributionDefinitionRequestHistogramQueryEventQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestHistogramQueryEventQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestHistogramQueryEventQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestHistogramQueryEventQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestHistogramQueryMetricQuery {
  /**
  * The aggregation methods available for metrics queries. Valid values are `avg`, `min`, `max`, `sum`, `last`, `area`, `l2norm`, `percentile`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregator PowerpackV2#aggregator}
  */
  readonly aggregator?: string;
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#cross_org_uuids PowerpackV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for metrics queries. Defaults to `"metrics"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#data_source PowerpackV2#data_source}
  */
  readonly dataSource?: string;
  /**
  * The name of the query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name: string;
  /**
  * The metrics query definition.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query PowerpackV2#query}
  */
  readonly query: string;
  /**
  * Semantic mode for metrics queries. This determines how metrics from different sources are combined or displayed. Valid values are `combined`, `native`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#semantic_mode PowerpackV2#semantic_mode}
  */
  readonly semanticMode?: string;
}

export function powerpackV2WidgetDistributionDefinitionRequestHistogramQueryMetricQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryMetricQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestHistogramQueryMetricQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryMetricQueryToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestHistogramQueryMetricQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryMetricQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestHistogramQueryMetricQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryMetricQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestHistogramQuery {
  /**
  * apm_metrics_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#apm_metrics_query PowerpackV2#apm_metrics_query}
  */
  readonly apmMetricsQuery?: PowerpackV2WidgetDistributionDefinitionRequestHistogramQueryApmMetricsQuery;
  /**
  * apm_resource_stats_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#apm_resource_stats_query PowerpackV2#apm_resource_stats_query}
  */
  readonly apmResourceStatsQuery?: PowerpackV2WidgetDistributionDefinitionRequestHistogramQueryApmResourceStatsQuery;
  /**
  * event_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#event_query PowerpackV2#event_query}
  */
  readonly eventQuery?: PowerpackV2WidgetDistributionDefinitionRequestHistogramQueryEventQuery;
  /**
  * metric_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#metric_query PowerpackV2#metric_query}
  */
  readonly metricQuery?: PowerpackV2WidgetDistributionDefinitionRequestHistogramQueryMetricQuery;
}

export function powerpackV2WidgetDistributionDefinitionRequestHistogramQueryToTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequestHistogramQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestHistogramQuery): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    apm_metrics_query: powerpackV2WidgetChangeDefinitionRequestQueryApmMetricsQueryToTerraform(struct!.apmMetricsQuery),
    apm_resource_stats_query: powerpackV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryToTerraform(struct!.apmResourceStatsQuery),
    event_query: powerpackV2WidgetChangeDefinitionRequestQueryEventQueryToTerraform(struct!.eventQuery),
    metric_query: powerpackV2WidgetChangeDefinitionRequestQueryMetricQueryToTerraform(struct!.metricQuery),
  }
}


export function powerpackV2WidgetDistributionDefinitionRequestHistogramQueryToHclTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequestHistogramQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestHistogramQuery): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    apm_metrics_query: {
      value: powerpackV2WidgetChangeDefinitionRequestQueryApmMetricsQueryToHclTerraform(struct!.apmMetricsQuery),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetChangeDefinitionRequestQueryApmMetricsQueryList",
    },
    apm_resource_stats_query: {
      value: powerpackV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryToHclTerraform(struct!.apmResourceStatsQuery),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryList",
    },
    event_query: {
      value: powerpackV2WidgetChangeDefinitionRequestQueryEventQueryToHclTerraform(struct!.eventQuery),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetChangeDefinitionRequestQueryEventQueryList",
    },
    metric_query: {
      value: powerpackV2WidgetChangeDefinitionRequestQueryMetricQueryToHclTerraform(struct!.metricQuery),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetChangeDefinitionRequestQueryMetricQueryList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class PowerpackV2WidgetDistributionDefinitionRequestHistogramQueryOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): PowerpackV2WidgetDistributionDefinitionRequestHistogramQuery | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._apmMetricsQuery?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.apmMetricsQuery = this._apmMetricsQuery?.internalValue;
    }
    if (this._apmResourceStatsQuery?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.apmResourceStatsQuery = this._apmResourceStatsQuery?.internalValue;
    }
    if (this._eventQuery?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.eventQuery = this._eventQuery?.internalValue;
    }
    if (this._metricQuery?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.metricQuery = this._metricQuery?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: PowerpackV2WidgetDistributionDefinitionRequestHistogramQuery | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._apmMetricsQuery.internalValue = undefined;
      this._apmResourceStatsQuery.internalValue = undefined;
      this._eventQuery.internalValue = undefined;
      this._metricQuery.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._apmMetricsQuery.internalValue = value.apmMetricsQuery;
      this._apmResourceStatsQuery.internalValue = value.apmResourceStatsQuery;
      this._eventQuery.internalValue = value.eventQuery;
      this._metricQuery.internalValue = value.metricQuery;
    }
  }

  // apm_metrics_query - computed: false, optional: true, required: false
  private _apmMetricsQuery = new PowerpackV2WidgetChangeDefinitionRequestQueryApmMetricsQueryOutputReference(this, "apm_metrics_query");
  public get apmMetricsQuery() {
    return this._apmMetricsQuery;
  }
  public putApmMetricsQuery(value: PowerpackV2WidgetDistributionDefinitionRequestHistogramQueryApmMetricsQuery) {
    this._apmMetricsQuery.internalValue = value;
  }
  public resetApmMetricsQuery() {
    this._apmMetricsQuery.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get apmMetricsQueryInput(): PowerpackV2WidgetDistributionDefinitionRequestHistogramQueryApmMetricsQuery | undefined {
    return this._apmMetricsQuery.internalValue;
  }

  // apm_resource_stats_query - computed: false, optional: true, required: false
  private _apmResourceStatsQuery = new PowerpackV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryOutputReference(this, "apm_resource_stats_query");
  public get apmResourceStatsQuery() {
    return this._apmResourceStatsQuery;
  }
  public putApmResourceStatsQuery(value: PowerpackV2WidgetDistributionDefinitionRequestHistogramQueryApmResourceStatsQuery) {
    this._apmResourceStatsQuery.internalValue = value;
  }
  public resetApmResourceStatsQuery() {
    this._apmResourceStatsQuery.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get apmResourceStatsQueryInput(): PowerpackV2WidgetDistributionDefinitionRequestHistogramQueryApmResourceStatsQuery | undefined {
    return this._apmResourceStatsQuery.internalValue;
  }

  // event_query - computed: false, optional: true, required: false
  private _eventQuery = new PowerpackV2WidgetChangeDefinitionRequestQueryEventQueryOutputReference(this, "event_query");
  public get eventQuery() {
    return this._eventQuery;
  }
  public putEventQuery(value: PowerpackV2WidgetDistributionDefinitionRequestHistogramQueryEventQuery) {
    this._eventQuery.internalValue = value;
  }
  public resetEventQuery() {
    this._eventQuery.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get eventQueryInput(): PowerpackV2WidgetDistributionDefinitionRequestHistogramQueryEventQuery | undefined {
    return this._eventQuery.internalValue;
  }

  // metric_query - computed: false, optional: true, required: false
  private _metricQuery = new PowerpackV2WidgetChangeDefinitionRequestQueryMetricQueryOutputReference(this, "metric_query");
  public get metricQuery() {
    return this._metricQuery;
  }
  public putMetricQuery(value: PowerpackV2WidgetDistributionDefinitionRequestHistogramQueryMetricQuery) {
    this._metricQuery.internalValue = value;
  }
  public resetMetricQuery() {
    this._metricQuery.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get metricQueryInput(): PowerpackV2WidgetDistributionDefinitionRequestHistogramQueryMetricQuery | undefined {
    return this._metricQuery.internalValue;
  }
}
export interface PowerpackV2WidgetDistributionDefinitionRequestLogQueryComputeQuery {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#facet PowerpackV2#facet}
  */
  readonly facet?: string;
  /**
  * Define the time interval in seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#interval PowerpackV2#interval}
  */
  readonly interval?: number;
}

export function powerpackV2WidgetDistributionDefinitionRequestLogQueryComputeQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestLogQueryComputeQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryComputeQueryToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestLogQueryComputeQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestLogQueryComputeQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryComputeQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestLogQueryGroupBySortQuery {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#facet PowerpackV2#facet}
  */
  readonly facet?: string;
  /**
  * Widget sorting methods. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#order PowerpackV2#order}
  */
  readonly order: string;
}

export function powerpackV2WidgetDistributionDefinitionRequestLogQueryGroupBySortQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestLogQueryGroupBySortQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestLogQueryGroupBySortQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestLogQueryGroupBySortQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestLogQueryGroupBy {
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#facet PowerpackV2#facet}
  */
  readonly facet?: string;
  /**
  * The maximum number of items in the group.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#limit PowerpackV2#limit}
  */
  readonly limit?: number;
  /**
  * sort_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#sort_query PowerpackV2#sort_query}
  */
  readonly sortQuery?: PowerpackV2WidgetDistributionDefinitionRequestLogQueryGroupBySortQuery;
}

export function powerpackV2WidgetDistributionDefinitionRequestLogQueryGroupByToTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequestLogQueryGroupBy | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryGroupByToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestLogQueryGroupByToHclTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequestLogQueryGroupBy | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryGroupByToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestLogQueryMultiCompute {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#facet PowerpackV2#facet}
  */
  readonly facet?: string;
  /**
  * Define the time interval in seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#interval PowerpackV2#interval}
  */
  readonly interval?: number;
}

export function powerpackV2WidgetDistributionDefinitionRequestLogQueryMultiComputeToTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequestLogQueryMultiCompute | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryMultiComputeToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestLogQueryMultiComputeToHclTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequestLogQueryMultiCompute | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryMultiComputeToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestLogQuery {
  /**
  * A comma separated-list of index names. Use `*` to query all indexes at once. [Multiple Indexes](https://docs.datadoghq.com/logs/indexes/#multiple-indexes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#index PowerpackV2#index}
  */
  readonly index: string;
  /**
  * The search query to use.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#search_query PowerpackV2#search_query}
  */
  readonly searchQuery?: string;
  /**
  * compute_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#compute_query PowerpackV2#compute_query}
  */
  readonly computeQuery?: PowerpackV2WidgetDistributionDefinitionRequestLogQueryComputeQuery;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#group_by PowerpackV2#group_by}
  */
  readonly groupBy?: PowerpackV2WidgetDistributionDefinitionRequestLogQueryGroupBy[] | cdktn.IResolvable;
  /**
  * multi_compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#multi_compute PowerpackV2#multi_compute}
  */
  readonly multiCompute?: PowerpackV2WidgetDistributionDefinitionRequestLogQueryMultiCompute[] | cdktn.IResolvable;
}

export function powerpackV2WidgetDistributionDefinitionRequestLogQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestApmQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestLogQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestLogQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestApmQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestLogQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestProcessQuery {
  /**
  * A list of processes.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#filter_by PowerpackV2#filter_by}
  */
  readonly filterBy?: string[];
  /**
  * The max number of items in the filter list.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#limit PowerpackV2#limit}
  */
  readonly limit?: number;
  /**
  * Your chosen metric.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#metric PowerpackV2#metric}
  */
  readonly metric: string;
  /**
  * Your chosen search term.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#search_by PowerpackV2#search_by}
  */
  readonly searchBy?: string;
}

export function powerpackV2WidgetDistributionDefinitionRequestProcessQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestProcessQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestProcessQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestProcessQueryToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestProcessQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestProcessQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestProcessQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestProcessQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestQueryApmDependencyStatsQuery {
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#cross_org_uuids PowerpackV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for APM Dependency Stats queries. Valid values are `apm_dependency_stats`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#data_source PowerpackV2#data_source}
  */
  readonly dataSource: string;
  /**
  * APM environment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#env PowerpackV2#env}
  */
  readonly env: string;
  /**
  * Determines whether stats for upstream or downstream dependencies should be queried.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#is_upstream PowerpackV2#is_upstream}
  */
  readonly isUpstream?: boolean | cdktn.IResolvable;
  /**
  * The name of query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name: string;
  /**
  * Name of operation on service.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#operation_name PowerpackV2#operation_name}
  */
  readonly operationName: string;
  /**
  * The name of the second primary tag used within APM; required when `primary_tag_value` is specified. See https://docs.datadoghq.com/tracing/guide/setting_primary_tags_to_scope/#add-a-second-primary-tag-in-datadog.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#primary_tag_name PowerpackV2#primary_tag_name}
  */
  readonly primaryTagName?: string;
  /**
  * Filter APM data by the second primary tag. `primary_tag_name` must also be specified.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#primary_tag_value PowerpackV2#primary_tag_value}
  */
  readonly primaryTagValue?: string;
  /**
  * APM resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#resource_name PowerpackV2#resource_name}
  */
  readonly resourceName: string;
  /**
  * APM service.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#service PowerpackV2#service}
  */
  readonly service: string;
  /**
  * APM statistic. Valid values are `avg_duration`, `avg_root_duration`, `avg_spans_per_trace`, `error_rate`, `pct_exec_time`, `pct_of_traces`, `total_traces_count`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#stat PowerpackV2#stat}
  */
  readonly stat: string;
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryApmDependencyStatsQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryApmDependencyStatsQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryApmDependencyStatsQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryApmDependencyStatsQueryToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryApmDependencyStatsQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryApmDependencyStatsQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryApmDependencyStatsQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryApmDependencyStatsQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestQueryApmMetricsQuery {
  /**
  * The data source for APM metrics queries. Valid values are `apm_metrics`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#data_source PowerpackV2#data_source}
  */
  readonly dataSource: string;
  /**
  * Optional fields to group the query results by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#group_by PowerpackV2#group_by}
  */
  readonly groupBy?: string[];
  /**
  * Name of this query to use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name: string;
  /**
  * Optional operation mode used to aggregate across operation names.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#operation_mode PowerpackV2#operation_mode}
  */
  readonly operationMode?: string;
  /**
  * Name of the operation on the service. If omitted, the primary operation name is used.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#operation_name PowerpackV2#operation_name}
  */
  readonly operationName?: string;
  /**
  * Tags to query for a specific downstream entity, such as `peer.service` or `peer.db_instance`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#peer_tags PowerpackV2#peer_tags}
  */
  readonly peerTags?: string[];
  /**
  * Additional filters for the query using metrics query syntax.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query_filter PowerpackV2#query_filter}
  */
  readonly queryFilter?: string;
  /**
  * The hash of a specific resource to filter by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#resource_hash PowerpackV2#resource_hash}
  */
  readonly resourceHash?: string;
  /**
  * The full name of a specific resource to filter by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#resource_name PowerpackV2#resource_name}
  */
  readonly resourceName?: string;
  /**
  * APM service name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#service PowerpackV2#service}
  */
  readonly service?: string;
  /**
  * The relationship between the span, its parents, and its children in a trace. Valid values are `consumer`, `server`, `client`, `producer`, `internal`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#span_kind PowerpackV2#span_kind}
  */
  readonly spanKind?: string;
  /**
  * APM metric stat name. Valid values are `errors`, `error_rate`, `errors_per_second`, `latency_avg`, `latency_max`, `latency_p50`, `latency_p75`, `latency_p90`, `latency_p95`, `latency_p99`, `latency_p999`, `latency_distribution`, `hits`, `hits_per_second`, `total_time`, `apdex`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#stat PowerpackV2#stat}
  */
  readonly stat: string;
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryApmMetricsQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryApmMetricsQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryApmMetricsQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryApmMetricsQueryToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryApmMetricsQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryApmMetricsQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryApmMetricsQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryApmMetricsQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestQueryApmResourceStatsQuery {
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#cross_org_uuids PowerpackV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for APM Resource Stats queries. Valid values are `apm_resource_stats`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#data_source PowerpackV2#data_source}
  */
  readonly dataSource: string;
  /**
  * APM environment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#env PowerpackV2#env}
  */
  readonly env: string;
  /**
  * Array of fields to group results by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#group_by PowerpackV2#group_by}
  */
  readonly groupBy?: string[];
  /**
  * The name of query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name: string;
  /**
  * Name of operation on service.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#operation_name PowerpackV2#operation_name}
  */
  readonly operationName?: string;
  /**
  * The name of the second primary tag used within APM; required when `primary_tag_value` is specified. See https://docs.datadoghq.com/tracing/guide/setting_primary_tags_to_scope/#add-a-second-primary-tag-in-datadog.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#primary_tag_name PowerpackV2#primary_tag_name}
  */
  readonly primaryTagName?: string;
  /**
  * Filter APM data by the second primary tag. `primary_tag_name` must also be specified.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#primary_tag_value PowerpackV2#primary_tag_value}
  */
  readonly primaryTagValue?: string;
  /**
  * APM resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#resource_name PowerpackV2#resource_name}
  */
  readonly resourceName?: string;
  /**
  * APM service.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#service PowerpackV2#service}
  */
  readonly service: string;
  /**
  * APM statistic. Valid values are `errors`, `error_rate`, `hits`, `latency_avg`, `latency_distribution`, `latency_max`, `latency_p50`, `latency_p75`, `latency_p90`, `latency_p95`, `latency_p99`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#stat PowerpackV2#stat}
  */
  readonly stat: string;
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryApmResourceStatsQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryApmResourceStatsQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryApmResourceStatsQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryApmResourceStatsQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestQueryCloudCostQuery {
  /**
  * The aggregation methods available for cloud cost queries. Valid values are `avg`, `min`, `max`, `sum`, `last`, `area`, `l2norm`, `percentile`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregator PowerpackV2#aggregator}
  */
  readonly aggregator?: string;
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#cross_org_uuids PowerpackV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for cloud cost queries. Valid values are `cloud_cost`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#data_source PowerpackV2#data_source}
  */
  readonly dataSource: string;
  /**
  * The name of the query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name: string;
  /**
  * Query for Cloud Cost data.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query PowerpackV2#query}
  */
  readonly query: string;
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryCloudCostQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryCloudCostQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryCloudCostQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryCloudCostQueryToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryCloudCostQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryCloudCostQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryCloudCostQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryCloudCostQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestQueryEventQueryCompute {
  /**
  * The aggregation methods for event platform queries. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * A time interval in milliseconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#interval PowerpackV2#interval}
  */
  readonly interval?: number;
  /**
  * The measurable attribute to compute.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#metric PowerpackV2#metric}
  */
  readonly metric?: string;
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryEventQueryComputeToTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequestQueryEventQueryCompute | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryComputeToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryEventQueryComputeToHclTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequestQueryEventQueryCompute | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryComputeToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestQueryEventQueryGroupBySort {
  /**
  * The aggregation methods for the event platform queries. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The metric used for sorting group by results.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#metric PowerpackV2#metric}
  */
  readonly metric?: string;
  /**
  * Direction of sort. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#order PowerpackV2#order}
  */
  readonly order?: string;
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryEventQueryGroupBySortToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryEventQueryGroupBySort): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryEventQueryGroupBySortToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryEventQueryGroupBySort): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestQueryEventQueryGroupBy {
  /**
  * The event facet.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#facet PowerpackV2#facet}
  */
  readonly facet: string;
  /**
  * The number of groups to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#limit PowerpackV2#limit}
  */
  readonly limit?: number;
  /**
  * sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#sort PowerpackV2#sort}
  */
  readonly sort?: PowerpackV2WidgetDistributionDefinitionRequestQueryEventQueryGroupBySort;
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryEventQueryGroupByToTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequestQueryEventQueryGroupBy | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupByToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryEventQueryGroupByToHclTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequestQueryEventQueryGroupBy | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupByToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestQueryEventQueryGroupByFieldsSort {
  /**
  * The aggregation methods for the event platform queries. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The metric used for sorting group by results.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#metric PowerpackV2#metric}
  */
  readonly metric?: string;
  /**
  * Direction of sort. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#order PowerpackV2#order}
  */
  readonly order?: string;
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryEventQueryGroupByFieldsSortToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryEventQueryGroupByFieldsSort): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryEventQueryGroupByFieldsSortToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryEventQueryGroupByFieldsSort): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestQueryEventQueryGroupByFields {
  /**
  * List of event facets to group by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#fields PowerpackV2#fields}
  */
  readonly fields: string[];
  /**
  * The number of groups to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#limit PowerpackV2#limit}
  */
  readonly limit?: number;
  /**
  * sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#sort PowerpackV2#sort}
  */
  readonly sort?: PowerpackV2WidgetDistributionDefinitionRequestQueryEventQueryGroupByFieldsSort;
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryEventQueryGroupByFieldsToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryEventQueryGroupByFields): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryEventQueryGroupByFieldsToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryEventQueryGroupByFields): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestQueryEventQuerySearch {
  /**
  * The events search string.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query PowerpackV2#query}
  */
  readonly query: string;
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryEventQuerySearchToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryEventQuerySearch): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryEventQuerySearchToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryEventQuerySearch): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestQueryEventQuery {
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#cross_org_uuids PowerpackV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for event platform-based queries. Valid values are `logs`, `spans`, `network`, `network_device_flows`, `rum`, `security_signals`, `profiles`, `audit`, `events`, `ci_tests`, `ci_pipelines`, `incident_analytics`, `product_analytics`, `on_call_events`, `errors`, `llm_observability`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#data_source PowerpackV2#data_source}
  */
  readonly dataSource: string;
  /**
  * An array of index names to query in the stream. Omit or use `[]` to query all indexes at once.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#indexes PowerpackV2#indexes}
  */
  readonly indexes?: string[];
  /**
  * The name of query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name: string;
  /**
  * Option for storage location. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#storage PowerpackV2#storage}
  */
  readonly storage?: string;
  /**
  * compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#compute PowerpackV2#compute}
  */
  readonly compute: PowerpackV2WidgetDistributionDefinitionRequestQueryEventQueryCompute[] | cdktn.IResolvable;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#group_by PowerpackV2#group_by}
  */
  readonly groupBy?: PowerpackV2WidgetDistributionDefinitionRequestQueryEventQueryGroupBy[] | cdktn.IResolvable;
  /**
  * group_by_fields block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#group_by_fields PowerpackV2#group_by_fields}
  */
  readonly groupByFields?: PowerpackV2WidgetDistributionDefinitionRequestQueryEventQueryGroupByFields;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#search PowerpackV2#search}
  */
  readonly search?: PowerpackV2WidgetDistributionDefinitionRequestQueryEventQuerySearch;
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryEventQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryEventQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryEventQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryEventQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestQueryMetricQuery {
  /**
  * The aggregation methods available for metrics queries. Valid values are `avg`, `min`, `max`, `sum`, `last`, `area`, `l2norm`, `percentile`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregator PowerpackV2#aggregator}
  */
  readonly aggregator?: string;
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#cross_org_uuids PowerpackV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for metrics queries. Defaults to `"metrics"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#data_source PowerpackV2#data_source}
  */
  readonly dataSource?: string;
  /**
  * The name of the query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name: string;
  /**
  * The metrics query definition.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query PowerpackV2#query}
  */
  readonly query: string;
  /**
  * Semantic mode for metrics queries. This determines how metrics from different sources are combined or displayed. Valid values are `combined`, `native`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#semantic_mode PowerpackV2#semantic_mode}
  */
  readonly semanticMode?: string;
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryMetricQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryMetricQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryMetricQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryMetricQueryToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryMetricQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryMetricQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryMetricQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryMetricQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestQueryProcessQuery {
  /**
  * The aggregation methods available for metrics queries. Valid values are `avg`, `min`, `max`, `sum`, `last`, `area`, `l2norm`, `percentile`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregator PowerpackV2#aggregator}
  */
  readonly aggregator?: string;
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#cross_org_uuids PowerpackV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for process queries. Valid values are `process`, `container`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#data_source PowerpackV2#data_source}
  */
  readonly dataSource: string;
  /**
  * Whether to normalize the CPU percentages.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#is_normalized_cpu PowerpackV2#is_normalized_cpu}
  */
  readonly isNormalizedCpu?: boolean | cdktn.IResolvable;
  /**
  * The number of hits to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#limit PowerpackV2#limit}
  */
  readonly limit?: number;
  /**
  * The process metric name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#metric PowerpackV2#metric}
  */
  readonly metric: string;
  /**
  * The name of query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name: string;
  /**
  * The direction of the sort. Valid values are `asc`, `desc`. Defaults to `"desc"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#sort PowerpackV2#sort}
  */
  readonly sort?: string;
  /**
  * An array of tags to filter by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#tag_filters PowerpackV2#tag_filters}
  */
  readonly tagFilters?: string[];
  /**
  * The text to use as a filter.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#text_filter PowerpackV2#text_filter}
  */
  readonly textFilter?: string;
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryProcessQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryProcessQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryProcessQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryProcessQueryToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryProcessQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryProcessQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryProcessQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryProcessQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersAccount {
  /**
  * The name of the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name?: string;
  /**
  * The query string for the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query PowerpackV2#query}
  */
  readonly query?: string;
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersAccountToTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersAccount | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersAccountToHclTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersAccount | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersSegment {
  /**
  * The name of the segment subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name?: string;
  /**
  * The unique identifier of the segment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#segment_id PowerpackV2#segment_id}
  */
  readonly segmentId?: string;
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersSegmentToTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersSegment | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersSegmentToHclTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersSegment | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersUser {
  /**
  * The name of the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name?: string;
  /**
  * The query string for the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query PowerpackV2#query}
  */
  readonly query?: string;
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersUserToTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersUser | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersUserToHclTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersUser | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFilters {
  /**
  * An optional filter condition applied to the audience subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#filter_condition PowerpackV2#filter_condition}
  */
  readonly filterCondition?: string;
  /**
  * account block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#account PowerpackV2#account}
  */
  readonly account?: PowerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersAccount[] | cdktn.IResolvable;
  /**
  * segment block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#segment PowerpackV2#segment}
  */
  readonly segment?: PowerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersSegment[] | cdktn.IResolvable;
  /**
  * user block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#user PowerpackV2#user}
  */
  readonly user?: PowerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersUser[] | cdktn.IResolvable;
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFilters): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFilters): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryComputeRollup {
  /**
  * Alignment of the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#alignment PowerpackV2#alignment}
  */
  readonly alignment?: string;
  /**
  * Quantity of the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#quantity PowerpackV2#quantity}
  */
  readonly quantity?: number;
  /**
  * Timezone for the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#timezone PowerpackV2#timezone}
  */
  readonly timezone?: string;
  /**
  * Type of calendar interval. Valid values are `day`, `week`, `month`, `year`, `quarter`, `minute`, `hour`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#type PowerpackV2#type}
  */
  readonly type: string;
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryComputeRollupToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryComputeRollup): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryComputeRollupToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryComputeRollup): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryCompute {
  /**
  * Aggregation method for the Product Analytics Extended query. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * Fixed-width time bucket interval in milliseconds. Mutually exclusive with `rollup`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#interval PowerpackV2#interval}
  */
  readonly interval?: number;
  /**
  * Measurable attribute to compute.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#metric PowerpackV2#metric}
  */
  readonly metric?: string;
  /**
  * Name of the compute for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name?: string;
  /**
  * rollup block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#rollup PowerpackV2#rollup}
  */
  readonly rollup?: PowerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryComputeRollup;
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryComputeToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryCompute): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryComputeToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryCompute): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBySort {
  /**
  * The aggregation methods for the event platform queries. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The metric used for sorting group by results.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#metric PowerpackV2#metric}
  */
  readonly metric?: string;
  /**
  * Direction of sort. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#order PowerpackV2#order}
  */
  readonly order?: string;
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBySortToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBySort): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBySortToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBySort): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBy {
  /**
  * Facet name to group by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#facet PowerpackV2#facet}
  */
  readonly facet: string;
  /**
  * Maximum number of groups to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#limit PowerpackV2#limit}
  */
  readonly limit?: number;
  /**
  * Whether to exclude events missing the group-by facet.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#should_exclude_missing PowerpackV2#should_exclude_missing}
  */
  readonly shouldExcludeMissing?: boolean | cdktn.IResolvable;
  /**
  * sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#sort PowerpackV2#sort}
  */
  readonly sort?: PowerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBySort;
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryGroupByToTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBy | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryGroupByToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryGroupByToHclTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBy | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryGroupByToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryQuerySearch {
  /**
  * Product Analytics event search query used to filter views or actions.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query PowerpackV2#query}
  */
  readonly query: string;
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryQuerySearchToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryQuerySearch): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryQuerySearchToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryQuerySearch): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryQuery {
  /**
  * Data source for the Product Analytics event query. Valid values are `product_analytics`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#data_source PowerpackV2#data_source}
  */
  readonly dataSource: string;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#search PowerpackV2#search}
  */
  readonly search: PowerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryQuerySearch;
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryQueryToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryQuery): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryQueryToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryQuery): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQuery {
  /**
  * Data source for Product Analytics Extended queries. Valid values are `product_analytics_extended`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#data_source PowerpackV2#data_source}
  */
  readonly dataSource: string;
  /**
  * Event indexes to query. Use `*` to query all indexes.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#indexes PowerpackV2#indexes}
  */
  readonly indexes?: string[];
  /**
  * Name of the query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name: string;
  /**
  * audience_filters block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#audience_filters PowerpackV2#audience_filters}
  */
  readonly audienceFilters?: PowerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFilters;
  /**
  * compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#compute PowerpackV2#compute}
  */
  readonly compute: PowerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryCompute;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#group_by PowerpackV2#group_by}
  */
  readonly groupBy?: PowerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBy[] | cdktn.IResolvable;
  /**
  * query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query PowerpackV2#query}
  */
  readonly query: PowerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryQuery;
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQueryCompute {
  /**
  * Aggregation for the retention query, including standard event aggregations and `pcNN` percentiles.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * Metric for the retention computation. Valid values are `__dd.retention`, `__dd.retention_rate`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#metric PowerpackV2#metric}
  */
  readonly metric: string;
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryRetentionQueryComputeToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQueryComputeOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQueryCompute): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryComputeToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryRetentionQueryComputeToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQueryComputeOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQueryCompute): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryComputeToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQueryGroupBySort {
  /**
  * Sort order for retention group by results. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#order PowerpackV2#order}
  */
  readonly order?: string;
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryRetentionQueryGroupBySortToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQueryGroupBySortOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQueryGroupBySort): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryGroupBySortToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryRetentionQueryGroupBySortToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQueryGroupBySortOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQueryGroupBySort): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryGroupBySortToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQueryGroupBy {
  /**
  * Facet to group by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#facet PowerpackV2#facet}
  */
  readonly facet: string;
  /**
  * Maximum number of groups.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#limit PowerpackV2#limit}
  */
  readonly limit?: number;
  /**
  * Whether to exclude missing values.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#should_exclude_missing PowerpackV2#should_exclude_missing}
  */
  readonly shouldExcludeMissing?: boolean | cdktn.IResolvable;
  /**
  * Source field for the retention group by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#source PowerpackV2#source}
  */
  readonly source?: string;
  /**
  * Target for the retention group by. Valid values are `cohort`, `return_period`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#target PowerpackV2#target}
  */
  readonly target: string;
  /**
  * sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#sort PowerpackV2#sort}
  */
  readonly sort?: PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQueryGroupBySort;
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryRetentionQueryGroupByToTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQueryGroupBy | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryGroupByToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryRetentionQueryGroupByToHclTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQueryGroupBy | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryGroupByToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuerySearch {
  /**
  * Product Analytics event search query used to filter views or actions.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query PowerpackV2#query}
  */
  readonly query: string;
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuerySearchToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuerySearch): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuerySearchToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuerySearch): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuery {
  /**
  * Data source for the Product Analytics event query. Valid values are `product_analytics`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#data_source PowerpackV2#data_source}
  */
  readonly dataSource: string;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#search PowerpackV2#search}
  */
  readonly search: PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuerySearch;
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQueryToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuery): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQueryToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuery): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeIntervalValue {
  /**
  * Alignment of the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#alignment PowerpackV2#alignment}
  */
  readonly alignment?: string;
  /**
  * Quantity of the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#quantity PowerpackV2#quantity}
  */
  readonly quantity?: number;
  /**
  * Timezone for the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#timezone PowerpackV2#timezone}
  */
  readonly timezone?: string;
  /**
  * Type of calendar interval. Valid values are `day`, `week`, `month`, `year`, `quarter`, `minute`, `hour`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#type PowerpackV2#type}
  */
  readonly type: string;
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeIntervalValueToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeIntervalValue): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeIntervalValueToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeIntervalValue): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeInterval {
  /**
  * Type of cohort time interval. Valid values are `calendar`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#type PowerpackV2#type}
  */
  readonly type: string;
  /**
  * value block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#value PowerpackV2#value}
  */
  readonly value: PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeIntervalValue;
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeIntervalToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeInterval): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeIntervalToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeInterval): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchCohortCriteria {
  /**
  * base_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#base_query PowerpackV2#base_query}
  */
  readonly baseQuery: PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuery;
  /**
  * time_interval block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#time_interval PowerpackV2#time_interval}
  */
  readonly timeInterval: PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeInterval;
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchCohortCriteriaToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchCohortCriteria): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchCohortCriteriaToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchCohortCriteria): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersAccount {
  /**
  * The name of the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name?: string;
  /**
  * The query string for the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query PowerpackV2#query}
  */
  readonly query?: string;
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersAccountToTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersAccount | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersAccountToHclTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersAccount | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersSegment {
  /**
  * The name of the segment subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name?: string;
  /**
  * The unique identifier of the segment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#segment_id PowerpackV2#segment_id}
  */
  readonly segmentId?: string;
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersSegmentToTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersSegment | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersSegmentToHclTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersSegment | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersUser {
  /**
  * The name of the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name?: string;
  /**
  * The query string for the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query PowerpackV2#query}
  */
  readonly query?: string;
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersUserToTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersUser | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersUserToHclTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersUser | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFilters {
  /**
  * An optional filter condition applied to the audience subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#filter_condition PowerpackV2#filter_condition}
  */
  readonly filterCondition?: string;
  /**
  * account block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#account PowerpackV2#account}
  */
  readonly account?: PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersAccount[] | cdktn.IResolvable;
  /**
  * segment block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#segment PowerpackV2#segment}
  */
  readonly segment?: PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersSegment[] | cdktn.IResolvable;
  /**
  * user block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#user PowerpackV2#user}
  */
  readonly user?: PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersUser[] | cdktn.IResolvable;
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFilters): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFilters): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchFilters {
  /**
  * String filter for the retention query.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#string_filter PowerpackV2#string_filter}
  */
  readonly stringFilter?: string;
  /**
  * audience_filters block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#audience_filters PowerpackV2#audience_filters}
  */
  readonly audienceFilters?: PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFilters;
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchFiltersToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQueryFiltersOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchFilters): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchFiltersToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQueryFiltersOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchFilters): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQuerySearch {
  /**
  * Product Analytics event search query used to filter views or actions.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query PowerpackV2#query}
  */
  readonly query: string;
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQuerySearchToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQuerySearch): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQuerySearchToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQuerySearch): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQuerySearchToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQuery {
  /**
  * Data source for the Product Analytics event query. Valid values are `product_analytics`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#data_source PowerpackV2#data_source}
  */
  readonly dataSource: string;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#search PowerpackV2#search}
  */
  readonly search: PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQuerySearch;
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQueryToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQuery): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQueryToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQuery): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchReturnCriteriaTimeInterval {
  /**
  * Type of return interval. Valid values are `fixed`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#type PowerpackV2#type}
  */
  readonly type: string;
  /**
  * Unit of the return interval. Valid values are `day`, `week`, `month`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#unit PowerpackV2#unit}
  */
  readonly unit: string;
  /**
  * Value of the return interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#value PowerpackV2#value}
  */
  readonly value: number;
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchReturnCriteriaTimeIntervalToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchReturnCriteriaTimeInterval): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchReturnCriteriaTimeIntervalToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchReturnCriteriaTimeInterval): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchReturnCriteria {
  /**
  * base_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#base_query PowerpackV2#base_query}
  */
  readonly baseQuery: PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQuery;
  /**
  * time_interval block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#time_interval PowerpackV2#time_interval}
  */
  readonly timeInterval?: PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchReturnCriteriaTimeInterval;
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchReturnCriteriaToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchReturnCriteria): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchReturnCriteriaToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchReturnCriteria): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearch {
  /**
  * Entity tracked for retention. Valid values are `@usr.id`, `@account.id`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#retention_entity PowerpackV2#retention_entity}
  */
  readonly retentionEntity: string;
  /**
  * Condition for counting an entity as returned. Valid values are `conversion_on`, `conversion_on_or_after`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#return_condition PowerpackV2#return_condition}
  */
  readonly returnCondition: string;
  /**
  * cohort_criteria block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#cohort_criteria PowerpackV2#cohort_criteria}
  */
  readonly cohortCriteria: PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchCohortCriteria;
  /**
  * filters block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#filters PowerpackV2#filters}
  */
  readonly filters?: PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchFilters;
  /**
  * return_criteria block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#return_criteria PowerpackV2#return_criteria}
  */
  readonly returnCriteria?: PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchReturnCriteria;
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearch): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearchToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQuerySearchOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearch): any {
  return powerpackV2WidgetCohortDefinitionRequestQuerySearchToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuery {
  /**
  * Data source for retention queries. Valid values are `product_analytics_retention`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#data_source PowerpackV2#data_source}
  */
  readonly dataSource: string;
  /**
  * Name of the query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name: string;
  /**
  * compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#compute PowerpackV2#compute}
  */
  readonly compute: PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQueryCompute;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#group_by PowerpackV2#group_by}
  */
  readonly groupBy?: PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQueryGroupBy[] | cdktn.IResolvable;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#search PowerpackV2#search}
  */
  readonly search: PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuerySearch;
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryRetentionQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryRetentionQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryRetentionQueryToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryRetentionQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryRetentionQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryRetentionQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestQuerySloQuery {
  /**
  * Additional filters applied to the SLO query.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#additional_query_filters PowerpackV2#additional_query_filters}
  */
  readonly additionalQueryFilters?: string;
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#cross_org_uuids PowerpackV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for SLO queries. Valid values are `slo`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#data_source PowerpackV2#data_source}
  */
  readonly dataSource: string;
  /**
  * Group mode to query measures. Valid values are `overall`, `components`. Defaults to `"overall"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#group_mode PowerpackV2#group_mode}
  */
  readonly groupMode?: string;
  /**
  * SLO measures queries. Valid values are `good_events`, `bad_events`, `good_minutes`, `bad_minutes`, `slo_status`, `error_budget_remaining`, `burn_rate`, `error_budget_burndown`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#measure PowerpackV2#measure}
  */
  readonly measure: string;
  /**
  * The name of query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name?: string;
  /**
  * ID of an SLO to query measures.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#slo_id PowerpackV2#slo_id}
  */
  readonly sloId: string;
  /**
  * type of the SLO to query. Valid values are `metric`, `monitor`, `time_slice`. Defaults to `"metric"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#slo_query_type PowerpackV2#slo_query_type}
  */
  readonly sloQueryType?: string;
}

export function powerpackV2WidgetDistributionDefinitionRequestQuerySloQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQuerySloQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQuerySloQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQuerySloQueryToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestQuerySloQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQuerySloQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQuerySloQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQuerySloQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQueryComputeTarget {
  /**
  * End node of the target range.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#end PowerpackV2#end}
  */
  readonly end?: string;
  /**
  * Start node of the target range.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#start PowerpackV2#start}
  */
  readonly start?: string;
  /**
  * Target type.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#type PowerpackV2#type}
  */
  readonly type: string;
  /**
  * Target node value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#value PowerpackV2#value}
  */
  readonly value?: string;
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQueryComputeTargetToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQueryComputeTarget): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQueryComputeTargetToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQueryComputeTarget): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQueryCompute {
  /**
  * Aggregation method for the User Journey query. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * Time bucket interval in milliseconds for timeseries queries.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#interval PowerpackV2#interval}
  */
  readonly interval?: number;
  /**
  * Metric for the User Journey computation. Valid values are `__dd.conversion`, `__dd.conversion_rate`, `__dd.time_to_convert`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#metric PowerpackV2#metric}
  */
  readonly metric?: string;
  /**
  * target block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#target PowerpackV2#target}
  */
  readonly target?: PowerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQueryComputeTarget;
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQueryComputeToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQueryCompute): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQueryComputeToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQueryCompute): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQueryGroupBySort {
  /**
  * The aggregation methods for the event platform queries. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The metric used for sorting group by results.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#metric PowerpackV2#metric}
  */
  readonly metric?: string;
  /**
  * Direction of sort. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#order PowerpackV2#order}
  */
  readonly order?: string;
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQueryGroupBySortToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQueryGroupBySort): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQueryGroupBySortToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQueryGroupBySort): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQueryGroupByTarget {
  /**
  * End node of the target range.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#end PowerpackV2#end}
  */
  readonly end?: string;
  /**
  * Start node of the target range.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#start PowerpackV2#start}
  */
  readonly start?: string;
  /**
  * Target type.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#type PowerpackV2#type}
  */
  readonly type: string;
  /**
  * Target node value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#value PowerpackV2#value}
  */
  readonly value?: string;
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQueryGroupByTargetToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQueryGroupByTarget): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQueryGroupByTargetToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQueryGroupByTarget): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQueryGroupBy {
  /**
  * Facet name to group by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#facet PowerpackV2#facet}
  */
  readonly facet: string;
  /**
  * Maximum number of groups to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#limit PowerpackV2#limit}
  */
  readonly limit?: number;
  /**
  * Whether to exclude events missing the group-by facet.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#should_exclude_missing PowerpackV2#should_exclude_missing}
  */
  readonly shouldExcludeMissing?: boolean | cdktn.IResolvable;
  /**
  * sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#sort PowerpackV2#sort}
  */
  readonly sort?: PowerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQueryGroupBySort;
  /**
  * target block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#target PowerpackV2#target}
  */
  readonly target?: PowerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQueryGroupByTarget;
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQueryGroupByToTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQueryGroupBy | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryGroupByToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQueryGroupByToHclTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQueryGroupBy | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryGroupByToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersAccount {
  /**
  * The name of the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name?: string;
  /**
  * The query string for the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query PowerpackV2#query}
  */
  readonly query?: string;
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersAccountToTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersAccount | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersAccountToHclTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersAccount | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersSegment {
  /**
  * The name of the segment subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name?: string;
  /**
  * The unique identifier of the segment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#segment_id PowerpackV2#segment_id}
  */
  readonly segmentId?: string;
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersSegmentToTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersSegment | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersSegmentToHclTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersSegment | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersUser {
  /**
  * The name of the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name?: string;
  /**
  * The query string for the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query PowerpackV2#query}
  */
  readonly query?: string;
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersUserToTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersUser | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersUserToHclTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersUser | cdktn.IResolvable): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFilters {
  /**
  * An optional filter condition applied to the audience subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#filter_condition PowerpackV2#filter_condition}
  */
  readonly filterCondition?: string;
  /**
  * account block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#account PowerpackV2#account}
  */
  readonly account?: PowerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersAccount[] | cdktn.IResolvable;
  /**
  * segment block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#segment PowerpackV2#segment}
  */
  readonly segment?: PowerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersSegment[] | cdktn.IResolvable;
  /**
  * user block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#user PowerpackV2#user}
  */
  readonly user?: PowerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersUser[] | cdktn.IResolvable;
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersToTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFilters): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersToHclTerraform(struct?: PowerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFilters): any {
  return powerpackV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterTarget {
  /**
  * End node of the target range.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#end PowerpackV2#end}
  */
  readonly end?: string;
  /**
  * Start node of the target range.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#start PowerpackV2#start}
  */
  readonly start?: string;
  /**
  * Target type.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#type PowerpackV2#type}
  */
  readonly type: string;
  /**
  * Target node value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#value PowerpackV2#value}
  */
  readonly value?: string;
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterTargetToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterTarget): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterTargetToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterTarget): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilter {
  /**
  * Graph filter name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name?: string;
  /**
  * Graph filter operator.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#operator PowerpackV2#operator}
  */
  readonly operator?: string;
  /**
  * Graph filter value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#value PowerpackV2#value}
  */
  readonly value?: number;
  /**
  * target block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#target PowerpackV2#target}
  */
  readonly target?: PowerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterTarget;
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterToTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilter | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterToHclTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilter | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQuerySearchFilters {
  /**
  * String filter for the user journey search.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#string_filter PowerpackV2#string_filter}
  */
  readonly stringFilter?: string;
  /**
  * audience_filters block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#audience_filters PowerpackV2#audience_filters}
  */
  readonly audienceFilters?: PowerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFilters;
  /**
  * graph_filter block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#graph_filter PowerpackV2#graph_filter}
  */
  readonly graphFilter?: PowerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilter[] | cdktn.IResolvable;
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQuerySearchFiltersToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQuerySearchFilters): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQuerySearchFiltersToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQuerySearchFilters): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQuerySearchJoinKeys {
  /**
  * Primary join key.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#primary PowerpackV2#primary}
  */
  readonly primary: string;
  /**
  * Secondary join keys.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#secondary PowerpackV2#secondary}
  */
  readonly secondary?: string[];
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQuerySearchJoinKeysToTerraform(struct?: PowerpackV2WidgetSankeyDefinitionRequestRumRequestQueryJoinKeysOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQuerySearchJoinKeys): any {
  return powerpackV2WidgetSankeyDefinitionRequestRumRequestQueryJoinKeysToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQuerySearchJoinKeysToHclTerraform(struct?: PowerpackV2WidgetSankeyDefinitionRequestRumRequestQueryJoinKeysOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQuerySearchJoinKeys): any {
  return powerpackV2WidgetSankeyDefinitionRequestRumRequestQueryJoinKeysToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQuerySearch {
  /**
  * Expression describing the journey between nodes.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#expression PowerpackV2#expression}
  */
  readonly expression: string;
  /**
  * JSON object mapping journey node names to Product Analytics base queries.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#node_objects PowerpackV2#node_objects}
  */
  readonly nodeObjects: string;
  /**
  * JSON object mapping journey step names to display aliases.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#step_aliases PowerpackV2#step_aliases}
  */
  readonly stepAliases?: string;
  /**
  * filters block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#filters PowerpackV2#filters}
  */
  readonly filters?: PowerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQuerySearchFilters;
  /**
  * join_keys block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#join_keys PowerpackV2#join_keys}
  */
  readonly joinKeys?: PowerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQuerySearchJoinKeys;
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQuerySearchToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQuerySearch): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQuerySearchToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQuerySearch): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQuery {
  /**
  * Data source for User Journey queries. Valid values are `product_analytics_journey`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#data_source PowerpackV2#data_source}
  */
  readonly dataSource: string;
  /**
  * Name of the query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#name PowerpackV2#name}
  */
  readonly name: string;
  /**
  * compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#compute PowerpackV2#compute}
  */
  readonly compute: PowerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQueryCompute;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#group_by PowerpackV2#group_by}
  */
  readonly groupBy?: PowerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQueryGroupBy[] | cdktn.IResolvable;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#search PowerpackV2#search}
  */
  readonly search: PowerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQuerySearch;
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryUserJourneyQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestQuery {
  /**
  * apm_dependency_stats_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#apm_dependency_stats_query PowerpackV2#apm_dependency_stats_query}
  */
  readonly apmDependencyStatsQuery?: PowerpackV2WidgetDistributionDefinitionRequestQueryApmDependencyStatsQuery;
  /**
  * apm_metrics_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#apm_metrics_query PowerpackV2#apm_metrics_query}
  */
  readonly apmMetricsQuery?: PowerpackV2WidgetDistributionDefinitionRequestQueryApmMetricsQuery;
  /**
  * apm_resource_stats_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#apm_resource_stats_query PowerpackV2#apm_resource_stats_query}
  */
  readonly apmResourceStatsQuery?: PowerpackV2WidgetDistributionDefinitionRequestQueryApmResourceStatsQuery;
  /**
  * cloud_cost_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#cloud_cost_query PowerpackV2#cloud_cost_query}
  */
  readonly cloudCostQuery?: PowerpackV2WidgetDistributionDefinitionRequestQueryCloudCostQuery;
  /**
  * event_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#event_query PowerpackV2#event_query}
  */
  readonly eventQuery?: PowerpackV2WidgetDistributionDefinitionRequestQueryEventQuery;
  /**
  * metric_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#metric_query PowerpackV2#metric_query}
  */
  readonly metricQuery?: PowerpackV2WidgetDistributionDefinitionRequestQueryMetricQuery;
  /**
  * process_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#process_query PowerpackV2#process_query}
  */
  readonly processQuery?: PowerpackV2WidgetDistributionDefinitionRequestQueryProcessQuery;
  /**
  * product_analytics_extended_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#product_analytics_extended_query PowerpackV2#product_analytics_extended_query}
  */
  readonly productAnalyticsExtendedQuery?: PowerpackV2WidgetDistributionDefinitionRequestQueryProductAnalyticsExtendedQuery;
  /**
  * retention_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#retention_query PowerpackV2#retention_query}
  */
  readonly retentionQuery?: PowerpackV2WidgetDistributionDefinitionRequestQueryRetentionQuery;
  /**
  * slo_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#slo_query PowerpackV2#slo_query}
  */
  readonly sloQuery?: PowerpackV2WidgetDistributionDefinitionRequestQuerySloQuery;
  /**
  * user_journey_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#user_journey_query PowerpackV2#user_journey_query}
  */
  readonly userJourneyQuery?: PowerpackV2WidgetDistributionDefinitionRequestQueryUserJourneyQuery;
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryToTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequestQuery | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestQueryToHclTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequestQuery | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestRumQueryComputeQuery {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#facet PowerpackV2#facet}
  */
  readonly facet?: string;
  /**
  * Define the time interval in seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#interval PowerpackV2#interval}
  */
  readonly interval?: number;
}

export function powerpackV2WidgetDistributionDefinitionRequestRumQueryComputeQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestRumQueryComputeQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryComputeQueryToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestRumQueryComputeQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestRumQueryComputeQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryComputeQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestRumQueryGroupBySortQuery {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#facet PowerpackV2#facet}
  */
  readonly facet?: string;
  /**
  * Widget sorting methods. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#order PowerpackV2#order}
  */
  readonly order: string;
}

export function powerpackV2WidgetDistributionDefinitionRequestRumQueryGroupBySortQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestRumQueryGroupBySortQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestRumQueryGroupBySortQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestRumQueryGroupBySortQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestRumQueryGroupBy {
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#facet PowerpackV2#facet}
  */
  readonly facet?: string;
  /**
  * The maximum number of items in the group.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#limit PowerpackV2#limit}
  */
  readonly limit?: number;
  /**
  * sort_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#sort_query PowerpackV2#sort_query}
  */
  readonly sortQuery?: PowerpackV2WidgetDistributionDefinitionRequestRumQueryGroupBySortQuery;
}

export function powerpackV2WidgetDistributionDefinitionRequestRumQueryGroupByToTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequestRumQueryGroupBy | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryGroupByToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestRumQueryGroupByToHclTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequestRumQueryGroupBy | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryGroupByToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestRumQueryMultiCompute {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#facet PowerpackV2#facet}
  */
  readonly facet?: string;
  /**
  * Define the time interval in seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#interval PowerpackV2#interval}
  */
  readonly interval?: number;
}

export function powerpackV2WidgetDistributionDefinitionRequestRumQueryMultiComputeToTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequestRumQueryMultiCompute | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryMultiComputeToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestRumQueryMultiComputeToHclTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequestRumQueryMultiCompute | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryMultiComputeToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestRumQuery {
  /**
  * A comma separated-list of index names. Use `*` to query all indexes at once. [Multiple Indexes](https://docs.datadoghq.com/logs/indexes/#multiple-indexes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#index PowerpackV2#index}
  */
  readonly index: string;
  /**
  * The search query to use.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#search_query PowerpackV2#search_query}
  */
  readonly searchQuery?: string;
  /**
  * compute_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#compute_query PowerpackV2#compute_query}
  */
  readonly computeQuery?: PowerpackV2WidgetDistributionDefinitionRequestRumQueryComputeQuery;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#group_by PowerpackV2#group_by}
  */
  readonly groupBy?: PowerpackV2WidgetDistributionDefinitionRequestRumQueryGroupBy[] | cdktn.IResolvable;
  /**
  * multi_compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#multi_compute PowerpackV2#multi_compute}
  */
  readonly multiCompute?: PowerpackV2WidgetDistributionDefinitionRequestRumQueryMultiCompute[] | cdktn.IResolvable;
}

export function powerpackV2WidgetDistributionDefinitionRequestRumQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestApmQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestRumQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestRumQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestApmQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestRumQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestSecurityQueryComputeQuery {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#facet PowerpackV2#facet}
  */
  readonly facet?: string;
  /**
  * Define the time interval in seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#interval PowerpackV2#interval}
  */
  readonly interval?: number;
}

export function powerpackV2WidgetDistributionDefinitionRequestSecurityQueryComputeQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestSecurityQueryComputeQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryComputeQueryToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestSecurityQueryComputeQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestSecurityQueryComputeQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryComputeQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestSecurityQueryGroupBySortQuery {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#facet PowerpackV2#facet}
  */
  readonly facet?: string;
  /**
  * Widget sorting methods. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#order PowerpackV2#order}
  */
  readonly order: string;
}

export function powerpackV2WidgetDistributionDefinitionRequestSecurityQueryGroupBySortQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestSecurityQueryGroupBySortQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestSecurityQueryGroupBySortQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestSecurityQueryGroupBySortQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestSecurityQueryGroupBy {
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#facet PowerpackV2#facet}
  */
  readonly facet?: string;
  /**
  * The maximum number of items in the group.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#limit PowerpackV2#limit}
  */
  readonly limit?: number;
  /**
  * sort_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#sort_query PowerpackV2#sort_query}
  */
  readonly sortQuery?: PowerpackV2WidgetDistributionDefinitionRequestSecurityQueryGroupBySortQuery;
}

export function powerpackV2WidgetDistributionDefinitionRequestSecurityQueryGroupByToTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequestSecurityQueryGroupBy | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryGroupByToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestSecurityQueryGroupByToHclTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequestSecurityQueryGroupBy | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryGroupByToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestSecurityQueryMultiCompute {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#aggregation PowerpackV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#facet PowerpackV2#facet}
  */
  readonly facet?: string;
  /**
  * Define the time interval in seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#interval PowerpackV2#interval}
  */
  readonly interval?: number;
}

export function powerpackV2WidgetDistributionDefinitionRequestSecurityQueryMultiComputeToTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequestSecurityQueryMultiCompute | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryMultiComputeToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestSecurityQueryMultiComputeToHclTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequestSecurityQueryMultiCompute | cdktn.IResolvable): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryMultiComputeToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestSecurityQuery {
  /**
  * A comma separated-list of index names. Use `*` to query all indexes at once. [Multiple Indexes](https://docs.datadoghq.com/logs/indexes/#multiple-indexes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#index PowerpackV2#index}
  */
  readonly index: string;
  /**
  * The search query to use.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#search_query PowerpackV2#search_query}
  */
  readonly searchQuery?: string;
  /**
  * compute_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#compute_query PowerpackV2#compute_query}
  */
  readonly computeQuery?: PowerpackV2WidgetDistributionDefinitionRequestSecurityQueryComputeQuery;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#group_by PowerpackV2#group_by}
  */
  readonly groupBy?: PowerpackV2WidgetDistributionDefinitionRequestSecurityQueryGroupBy[] | cdktn.IResolvable;
  /**
  * multi_compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#multi_compute PowerpackV2#multi_compute}
  */
  readonly multiCompute?: PowerpackV2WidgetDistributionDefinitionRequestSecurityQueryMultiCompute[] | cdktn.IResolvable;
}

export function powerpackV2WidgetDistributionDefinitionRequestSecurityQueryToTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestApmQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestSecurityQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestSecurityQueryToHclTerraform(struct?: PowerpackV2WidgetChangeDefinitionRequestApmQueryOutputReference | PowerpackV2WidgetDistributionDefinitionRequestSecurityQuery): any {
  return powerpackV2WidgetChangeDefinitionRequestApmQueryToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequestStyle {
  /**
  * How to order series. Valid values are `tags`, `values`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#order_by PowerpackV2#order_by}
  */
  readonly orderBy?: string;
  /**
  * A color palette to apply to the widget. The available options are available at: https://docs.datadoghq.com/dashboards/widgets/timeseries/#appearance.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#palette PowerpackV2#palette}
  */
  readonly palette?: string;
}

export function powerpackV2WidgetDistributionDefinitionRequestStyleToTerraform(struct?: PowerpackV2WidgetHeatmapDefinitionRequestStyleOutputReference | PowerpackV2WidgetDistributionDefinitionRequestStyle): any {
  return powerpackV2WidgetHeatmapDefinitionRequestStyleToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionRequestStyleToHclTerraform(struct?: PowerpackV2WidgetHeatmapDefinitionRequestStyleOutputReference | PowerpackV2WidgetDistributionDefinitionRequestStyle): any {
  return powerpackV2WidgetHeatmapDefinitionRequestStyleToHclTerraform(struct);
}
export interface PowerpackV2WidgetDistributionDefinitionRequest {
  /**
  * The metric query to use for this widget. **Deprecated.** Use queries and formulas instead.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#q PowerpackV2#q}
  */
  readonly q?: string;
  /**
  * Set to 'histogram' for distribution-of-point-values requests. Valid values are `histogram`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#request_type PowerpackV2#request_type}
  */
  readonly requestType?: string;
  /**
  * apm_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#apm_query PowerpackV2#apm_query}
  */
  readonly apmQuery?: PowerpackV2WidgetDistributionDefinitionRequestApmQuery;
  /**
  * apm_stats_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#apm_stats_query PowerpackV2#apm_stats_query}
  */
  readonly apmStatsQuery?: PowerpackV2WidgetDistributionDefinitionRequestApmStatsQuery;
  /**
  * formula block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#formula PowerpackV2#formula}
  */
  readonly formula?: PowerpackV2WidgetDistributionDefinitionRequestFormula[] | cdktn.IResolvable;
  /**
  * histogram_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#histogram_query PowerpackV2#histogram_query}
  */
  readonly histogramQuery?: PowerpackV2WidgetDistributionDefinitionRequestHistogramQuery;
  /**
  * log_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#log_query PowerpackV2#log_query}
  */
  readonly logQuery?: PowerpackV2WidgetDistributionDefinitionRequestLogQuery;
  /**
  * process_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#process_query PowerpackV2#process_query}
  */
  readonly processQuery?: PowerpackV2WidgetDistributionDefinitionRequestProcessQuery;
  /**
  * query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#query PowerpackV2#query}
  */
  readonly query?: PowerpackV2WidgetDistributionDefinitionRequestQuery[] | cdktn.IResolvable;
  /**
  * rum_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#rum_query PowerpackV2#rum_query}
  */
  readonly rumQuery?: PowerpackV2WidgetDistributionDefinitionRequestRumQuery;
  /**
  * security_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#security_query PowerpackV2#security_query}
  */
  readonly securityQuery?: PowerpackV2WidgetDistributionDefinitionRequestSecurityQuery;
  /**
  * style block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#style PowerpackV2#style}
  */
  readonly style?: PowerpackV2WidgetDistributionDefinitionRequestStyle;
}

export function powerpackV2WidgetDistributionDefinitionRequestToTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequest | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    q: cdktn.stringToTerraform(struct!.q),
    request_type: cdktn.stringToTerraform(struct!.requestType),
    apm_query: powerpackV2WidgetChangeDefinitionRequestApmQueryToTerraform(struct!.apmQuery),
    apm_stats_query: powerpackV2WidgetQueryTableDefinitionRequestApmStatsQueryToTerraform(struct!.apmStatsQuery),
    formula: cdktn.listMapper(powerpackV2WidgetChangeDefinitionRequestFormulaToTerraform, true)(struct!.formula),
    histogram_query: powerpackV2WidgetDistributionDefinitionRequestHistogramQueryToTerraform(struct!.histogramQuery),
    log_query: powerpackV2WidgetChangeDefinitionRequestApmQueryToTerraform(struct!.logQuery),
    process_query: powerpackV2WidgetChangeDefinitionRequestProcessQueryToTerraform(struct!.processQuery),
    query: cdktn.listMapper(powerpackV2WidgetChangeDefinitionRequestQueryToTerraform, true)(struct!.query),
    rum_query: powerpackV2WidgetChangeDefinitionRequestApmQueryToTerraform(struct!.rumQuery),
    security_query: powerpackV2WidgetChangeDefinitionRequestApmQueryToTerraform(struct!.securityQuery),
    style: powerpackV2WidgetHeatmapDefinitionRequestStyleToTerraform(struct!.style),
  }
}


export function powerpackV2WidgetDistributionDefinitionRequestToHclTerraform(struct?: PowerpackV2WidgetDistributionDefinitionRequest | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    q: {
      value: cdktn.stringToHclTerraform(struct!.q),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    request_type: {
      value: cdktn.stringToHclTerraform(struct!.requestType),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    apm_query: {
      value: powerpackV2WidgetChangeDefinitionRequestApmQueryToHclTerraform(struct!.apmQuery),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetChangeDefinitionRequestApmQueryList",
    },
    apm_stats_query: {
      value: powerpackV2WidgetQueryTableDefinitionRequestApmStatsQueryToHclTerraform(struct!.apmStatsQuery),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetQueryTableDefinitionRequestApmStatsQueryList",
    },
    formula: {
      value: cdktn.listMapperHcl(powerpackV2WidgetChangeDefinitionRequestFormulaToHclTerraform, true)(struct!.formula),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetChangeDefinitionRequestFormulaList",
    },
    histogram_query: {
      value: powerpackV2WidgetDistributionDefinitionRequestHistogramQueryToHclTerraform(struct!.histogramQuery),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetDistributionDefinitionRequestHistogramQueryList",
    },
    log_query: {
      value: powerpackV2WidgetChangeDefinitionRequestApmQueryToHclTerraform(struct!.logQuery),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetChangeDefinitionRequestApmQueryList",
    },
    process_query: {
      value: powerpackV2WidgetChangeDefinitionRequestProcessQueryToHclTerraform(struct!.processQuery),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetChangeDefinitionRequestProcessQueryList",
    },
    query: {
      value: cdktn.listMapperHcl(powerpackV2WidgetChangeDefinitionRequestQueryToHclTerraform, true)(struct!.query),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetChangeDefinitionRequestQueryList",
    },
    rum_query: {
      value: powerpackV2WidgetChangeDefinitionRequestApmQueryToHclTerraform(struct!.rumQuery),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetChangeDefinitionRequestApmQueryList",
    },
    security_query: {
      value: powerpackV2WidgetChangeDefinitionRequestApmQueryToHclTerraform(struct!.securityQuery),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetChangeDefinitionRequestApmQueryList",
    },
    style: {
      value: powerpackV2WidgetHeatmapDefinitionRequestStyleToHclTerraform(struct!.style),
      isBlock: true,
      type: "list",
      storageClassType: "PowerpackV2WidgetHeatmapDefinitionRequestStyleList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class PowerpackV2WidgetDistributionDefinitionRequestOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): PowerpackV2WidgetDistributionDefinitionRequest | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._q !== undefined) {
      hasAnyValues = true;
      internalValueResult.q = this._q;
    }
    if (this._requestType !== undefined) {
      hasAnyValues = true;
      internalValueResult.requestType = this._requestType;
    }
    if (this._apmQuery?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.apmQuery = this._apmQuery?.internalValue;
    }
    if (this._apmStatsQuery?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.apmStatsQuery = this._apmStatsQuery?.internalValue;
    }
    if (this._formula?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.formula = this._formula?.internalValue;
    }
    if (this._histogramQuery?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.histogramQuery = this._histogramQuery?.internalValue;
    }
    if (this._logQuery?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.logQuery = this._logQuery?.internalValue;
    }
    if (this._processQuery?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.processQuery = this._processQuery?.internalValue;
    }
    if (this._query?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.query = this._query?.internalValue;
    }
    if (this._rumQuery?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.rumQuery = this._rumQuery?.internalValue;
    }
    if (this._securityQuery?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.securityQuery = this._securityQuery?.internalValue;
    }
    if (this._style?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.style = this._style?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: PowerpackV2WidgetDistributionDefinitionRequest | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._q = undefined;
      this._requestType = undefined;
      this._apmQuery.internalValue = undefined;
      this._apmStatsQuery.internalValue = undefined;
      this._formula.internalValue = undefined;
      this._histogramQuery.internalValue = undefined;
      this._logQuery.internalValue = undefined;
      this._processQuery.internalValue = undefined;
      this._query.internalValue = undefined;
      this._rumQuery.internalValue = undefined;
      this._securityQuery.internalValue = undefined;
      this._style.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._q = value.q;
      this._requestType = value.requestType;
      this._apmQuery.internalValue = value.apmQuery;
      this._apmStatsQuery.internalValue = value.apmStatsQuery;
      this._formula.internalValue = value.formula;
      this._histogramQuery.internalValue = value.histogramQuery;
      this._logQuery.internalValue = value.logQuery;
      this._processQuery.internalValue = value.processQuery;
      this._query.internalValue = value.query;
      this._rumQuery.internalValue = value.rumQuery;
      this._securityQuery.internalValue = value.securityQuery;
      this._style.internalValue = value.style;
    }
  }

  // q - computed: false, optional: true, required: false
  private _q?: string; 
  public get q() {
    return this.getStringAttribute('q');
  }
  public set q(value: string) {
    this._q = value;
  }
  public resetQ() {
    this._q = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get qInput() {
    return this._q;
  }

  // request_type - computed: false, optional: true, required: false
  private _requestType?: string; 
  public get requestType() {
    return this.getStringAttribute('request_type');
  }
  public set requestType(value: string) {
    this._requestType = value;
  }
  public resetRequestType() {
    this._requestType = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get requestTypeInput() {
    return this._requestType;
  }

  // apm_query - computed: false, optional: true, required: false
  private _apmQuery = new PowerpackV2WidgetChangeDefinitionRequestApmQueryOutputReference(this, "apm_query");
  public get apmQuery() {
    return this._apmQuery;
  }
  public putApmQuery(value: PowerpackV2WidgetDistributionDefinitionRequestApmQuery) {
    this._apmQuery.internalValue = value;
  }
  public resetApmQuery() {
    this._apmQuery.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get apmQueryInput(): PowerpackV2WidgetDistributionDefinitionRequestApmQuery | undefined {
    return this._apmQuery.internalValue;
  }

  // apm_stats_query - computed: false, optional: true, required: false
  private _apmStatsQuery = new PowerpackV2WidgetQueryTableDefinitionRequestApmStatsQueryOutputReference(this, "apm_stats_query");
  public get apmStatsQuery() {
    return this._apmStatsQuery;
  }
  public putApmStatsQuery(value: PowerpackV2WidgetDistributionDefinitionRequestApmStatsQuery) {
    this._apmStatsQuery.internalValue = value;
  }
  public resetApmStatsQuery() {
    this._apmStatsQuery.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get apmStatsQueryInput(): PowerpackV2WidgetDistributionDefinitionRequestApmStatsQuery | undefined {
    return this._apmStatsQuery.internalValue;
  }

  // formula - computed: false, optional: true, required: false
  private _formula = new PowerpackV2WidgetChangeDefinitionRequestFormulaList(this, "formula", false);
  public get formula() {
    return this._formula;
  }
  public putFormula(value: PowerpackV2WidgetDistributionDefinitionRequestFormula[] | cdktn.IResolvable) {
    this._formula.internalValue = value;
  }
  public resetFormula() {
    this._formula.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get formulaInput(): PowerpackV2WidgetDistributionDefinitionRequestFormula[] | cdktn.IResolvable | undefined {
    return this._formula.internalValue;
  }

  // histogram_query - computed: false, optional: true, required: false
  private _histogramQuery = new PowerpackV2WidgetDistributionDefinitionRequestHistogramQueryOutputReference(this, "histogram_query");
  public get histogramQuery() {
    return this._histogramQuery;
  }
  public putHistogramQuery(value: PowerpackV2WidgetDistributionDefinitionRequestHistogramQuery) {
    this._histogramQuery.internalValue = value;
  }
  public resetHistogramQuery() {
    this._histogramQuery.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get histogramQueryInput() {
    return this._histogramQuery.internalValue;
  }

  // log_query - computed: false, optional: true, required: false
  private _logQuery = new PowerpackV2WidgetChangeDefinitionRequestApmQueryOutputReference(this, "log_query");
  public get logQuery() {
    return this._logQuery;
  }
  public putLogQuery(value: PowerpackV2WidgetDistributionDefinitionRequestLogQuery) {
    this._logQuery.internalValue = value;
  }
  public resetLogQuery() {
    this._logQuery.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get logQueryInput(): PowerpackV2WidgetDistributionDefinitionRequestLogQuery | undefined {
    return this._logQuery.internalValue;
  }

  // process_query - computed: false, optional: true, required: false
  private _processQuery = new PowerpackV2WidgetChangeDefinitionRequestProcessQueryOutputReference(this, "process_query");
  public get processQuery() {
    return this._processQuery;
  }
  public putProcessQuery(value: PowerpackV2WidgetDistributionDefinitionRequestProcessQuery) {
    this._processQuery.internalValue = value;
  }
  public resetProcessQuery() {
    this._processQuery.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get processQueryInput(): PowerpackV2WidgetDistributionDefinitionRequestProcessQuery | undefined {
    return this._processQuery.internalValue;
  }

  // query - computed: false, optional: true, required: false
  private _query = new PowerpackV2WidgetChangeDefinitionRequestQueryList(this, "query", false);
  public get query() {
    return this._query;
  }
  public putQuery(value: PowerpackV2WidgetDistributionDefinitionRequestQuery[] | cdktn.IResolvable) {
    this._query.internalValue = value;
  }
  public resetQuery() {
    this._query.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get queryInput(): PowerpackV2WidgetDistributionDefinitionRequestQuery[] | cdktn.IResolvable | undefined {
    return this._query.internalValue;
  }

  // rum_query - computed: false, optional: true, required: false
  private _rumQuery = new PowerpackV2WidgetChangeDefinitionRequestApmQueryOutputReference(this, "rum_query");
  public get rumQuery() {
    return this._rumQuery;
  }
  public putRumQuery(value: PowerpackV2WidgetDistributionDefinitionRequestRumQuery) {
    this._rumQuery.internalValue = value;
  }
  public resetRumQuery() {
    this._rumQuery.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get rumQueryInput(): PowerpackV2WidgetDistributionDefinitionRequestRumQuery | undefined {
    return this._rumQuery.internalValue;
  }

  // security_query - computed: false, optional: true, required: false
  private _securityQuery = new PowerpackV2WidgetChangeDefinitionRequestApmQueryOutputReference(this, "security_query");
  public get securityQuery() {
    return this._securityQuery;
  }
  public putSecurityQuery(value: PowerpackV2WidgetDistributionDefinitionRequestSecurityQuery) {
    this._securityQuery.internalValue = value;
  }
  public resetSecurityQuery() {
    this._securityQuery.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get securityQueryInput(): PowerpackV2WidgetDistributionDefinitionRequestSecurityQuery | undefined {
    return this._securityQuery.internalValue;
  }

  // style - computed: false, optional: true, required: false
  private _style = new PowerpackV2WidgetHeatmapDefinitionRequestStyleOutputReference(this, "style");
  public get style() {
    return this._style;
  }
  public putStyle(value: PowerpackV2WidgetDistributionDefinitionRequestStyle) {
    this._style.internalValue = value;
  }
  public resetStyle() {
    this._style.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get styleInput(): PowerpackV2WidgetDistributionDefinitionRequestStyle | undefined {
    return this._style.internalValue;
  }
}

export class PowerpackV2WidgetDistributionDefinitionRequestList extends cdktn.ComplexList {
  public internalValue? : PowerpackV2WidgetDistributionDefinitionRequest[] | cdktn.IResolvable

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean) {
    super(terraformResource, terraformAttribute, wrapsSet);
  }

  /**
  * @param index the index of the item to return
  */
  public get(index: number): PowerpackV2WidgetDistributionDefinitionRequestOutputReference {
    return new PowerpackV2WidgetDistributionDefinitionRequestOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface PowerpackV2WidgetDistributionDefinitionTimeFixed {
  /**
  * Start time in seconds since epoch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#from PowerpackV2#from}
  */
  readonly from: number;
  /**
  * End time in seconds since epoch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/powerpack_v2#to PowerpackV2#to}
  */
  readonly to: number;
}

export function powerpackV2WidgetDistributionDefinitionTimeFixedToTerraform(struct?: PowerpackV2WidgetNoteDefinitionTimeFixedOutputReference | PowerpackV2WidgetDistributionDefinitionTimeFixed): any {
  return powerpackV2WidgetNoteDefinitionTimeFixedToTerraform(struct);
}

export function powerpackV2WidgetDistributionDefinitionTimeFixedToHclTerraform(struct?: PowerpackV2WidgetNoteDefinitionTimeFixedOutputReference | PowerpackV2WidgetDistributionDefinitionTimeFixed): any {
  return powerpackV2WidgetNoteDefinitionTimeFixedToHclTerraform(struct);
}
