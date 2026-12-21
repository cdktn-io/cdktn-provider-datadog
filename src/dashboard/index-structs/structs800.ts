/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

import * as cdktn from 'cdktn';
import { dashboardWidgetChangeDefinitionRequestApmQueryComputeQueryToTerraform,
dashboardWidgetChangeDefinitionRequestApmQueryComputeQueryToHclTerraform,
DashboardWidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference,
dashboardWidgetChangeDefinitionRequestApmQueryGroupBySortQueryToTerraform,
dashboardWidgetChangeDefinitionRequestApmQueryGroupBySortQueryToHclTerraform,
DashboardWidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference,
dashboardWidgetChangeDefinitionRequestApmQueryGroupByToTerraform,
dashboardWidgetChangeDefinitionRequestApmQueryGroupByToHclTerraform,
dashboardWidgetChangeDefinitionRequestApmQueryMultiComputeToTerraform,
dashboardWidgetChangeDefinitionRequestApmQueryMultiComputeToHclTerraform,
dashboardWidgetChangeDefinitionRequestApmQueryToTerraform,
dashboardWidgetChangeDefinitionRequestApmQueryToHclTerraform,
DashboardWidgetChangeDefinitionRequestApmQueryOutputReference,
dashboardWidgetChangeDefinitionRequestFormulaToTerraform,
dashboardWidgetChangeDefinitionRequestFormulaToHclTerraform,
DashboardWidgetChangeDefinitionRequestFormulaList,
dashboardWidgetChangeDefinitionRequestProcessQueryToTerraform,
dashboardWidgetChangeDefinitionRequestProcessQueryToHclTerraform,
DashboardWidgetChangeDefinitionRequestProcessQueryOutputReference,
dashboardDefaultTimeframeFixedToTerraform,
dashboardDefaultTimeframeFixedToHclTerraform,
DashboardDefaultTimeframeFixedOutputReference,
dashboardDefaultTimeframeLiveToTerraform,
dashboardDefaultTimeframeLiveToHclTerraform,
DashboardDefaultTimeframeLiveOutputReference,
dashboardDefaultTimeframeToTerraform,
dashboardDefaultTimeframeToHclTerraform,
DashboardDefaultTimeframeOutputReference,
dashboardWidgetChangeDefinitionCustomLinkToTerraform,
dashboardWidgetChangeDefinitionCustomLinkToHclTerraform,
DashboardWidgetChangeDefinitionCustomLinkList,
dashboardWidgetChangeDefinitionRequestFormulaCellDisplayModeOptionsToTerraform,
dashboardWidgetChangeDefinitionRequestFormulaCellDisplayModeOptionsToHclTerraform,
DashboardWidgetChangeDefinitionRequestFormulaCellDisplayModeOptionsOutputReference,
dashboardWidgetChangeDefinitionRequestFormulaLimitToTerraform,
dashboardWidgetChangeDefinitionRequestFormulaLimitToHclTerraform,
DashboardWidgetChangeDefinitionRequestFormulaLimitOutputReference,
dashboardWidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalToTerraform,
dashboardWidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalToHclTerraform,
DashboardWidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalOutputReference,
dashboardWidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomToTerraform,
dashboardWidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomToHclTerraform,
DashboardWidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomOutputReference,
dashboardWidgetChangeDefinitionRequestFormulaNumberFormatUnitToTerraform,
dashboardWidgetChangeDefinitionRequestFormulaNumberFormatUnitToHclTerraform,
DashboardWidgetChangeDefinitionRequestFormulaNumberFormatUnitOutputReference,
dashboardWidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleToTerraform,
dashboardWidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleToHclTerraform,
DashboardWidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleOutputReference,
dashboardWidgetChangeDefinitionRequestFormulaNumberFormatToTerraform,
dashboardWidgetChangeDefinitionRequestFormulaNumberFormatToHclTerraform,
DashboardWidgetChangeDefinitionRequestFormulaNumberFormatOutputReference,
dashboardWidgetChangeDefinitionRequestFormulaStyleToTerraform,
dashboardWidgetChangeDefinitionRequestFormulaStyleToHclTerraform,
DashboardWidgetChangeDefinitionRequestFormulaStyleOutputReference,
dashboardWidgetChangeDefinitionRequestQueryApmDependencyStatsQueryToTerraform,
dashboardWidgetChangeDefinitionRequestQueryApmDependencyStatsQueryToHclTerraform,
DashboardWidgetChangeDefinitionRequestQueryApmDependencyStatsQueryOutputReference,
dashboardWidgetChangeDefinitionRequestQueryApmMetricsQueryToTerraform,
dashboardWidgetChangeDefinitionRequestQueryApmMetricsQueryToHclTerraform,
DashboardWidgetChangeDefinitionRequestQueryApmMetricsQueryOutputReference,
dashboardWidgetChangeDefinitionRequestQueryApmResourceStatsQueryToTerraform,
dashboardWidgetChangeDefinitionRequestQueryApmResourceStatsQueryToHclTerraform,
DashboardWidgetChangeDefinitionRequestQueryApmResourceStatsQueryOutputReference,
dashboardWidgetChangeDefinitionRequestQueryCloudCostQueryToTerraform,
dashboardWidgetChangeDefinitionRequestQueryCloudCostQueryToHclTerraform,
DashboardWidgetChangeDefinitionRequestQueryCloudCostQueryOutputReference,
dashboardWidgetChangeDefinitionRequestQueryEventQueryComputeToTerraform,
dashboardWidgetChangeDefinitionRequestQueryEventQueryComputeToHclTerraform,
dashboardWidgetChangeDefinitionRequestQueryEventQueryGroupBySortToTerraform,
dashboardWidgetChangeDefinitionRequestQueryEventQueryGroupBySortToHclTerraform,
DashboardWidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference,
dashboardWidgetChangeDefinitionRequestQueryEventQueryGroupByToTerraform,
dashboardWidgetChangeDefinitionRequestQueryEventQueryGroupByToHclTerraform,
dashboardWidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsToTerraform,
dashboardWidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsToHclTerraform,
DashboardWidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsOutputReference,
dashboardWidgetChangeDefinitionRequestQueryEventQuerySearchToTerraform,
dashboardWidgetChangeDefinitionRequestQueryEventQuerySearchToHclTerraform,
DashboardWidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference,
dashboardWidgetChangeDefinitionRequestQueryEventQueryToTerraform,
dashboardWidgetChangeDefinitionRequestQueryEventQueryToHclTerraform,
DashboardWidgetChangeDefinitionRequestQueryEventQueryOutputReference,
dashboardWidgetChangeDefinitionRequestQueryMetricQueryToTerraform,
dashboardWidgetChangeDefinitionRequestQueryMetricQueryToHclTerraform,
DashboardWidgetChangeDefinitionRequestQueryMetricQueryOutputReference,
dashboardWidgetChangeDefinitionRequestQueryProcessQueryToTerraform,
dashboardWidgetChangeDefinitionRequestQueryProcessQueryToHclTerraform,
DashboardWidgetChangeDefinitionRequestQueryProcessQueryOutputReference,
dashboardWidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeToTerraform,
dashboardWidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeToHclTerraform,
DashboardWidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeOutputReference,
dashboardWidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryGroupByToTerraform,
dashboardWidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryGroupByToHclTerraform,
dashboardWidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryToTerraform,
dashboardWidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryToHclTerraform,
DashboardWidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryOutputReference,
dashboardWidgetAlertGraphDefinitionToTerraform,
dashboardWidgetAlertGraphDefinitionToHclTerraform,
DashboardWidgetAlertGraphDefinitionOutputReference,
dashboardWidgetAlertValueDefinitionToTerraform,
dashboardWidgetAlertValueDefinitionToHclTerraform,
DashboardWidgetAlertValueDefinitionOutputReference } from './structs0';
import { dashboardWidgetHeatmapDefinitionRequestStyleToTerraform,
dashboardWidgetHeatmapDefinitionRequestStyleToHclTerraform,
DashboardWidgetHeatmapDefinitionRequestStyleOutputReference,
dashboardWidgetHeatmapDefinitionYaxisToTerraform,
dashboardWidgetHeatmapDefinitionYaxisToHclTerraform,
DashboardWidgetHeatmapDefinitionYaxisOutputReference,
dashboardWidgetHostmapDefinitionRequestConditionalFormatsToTerraform,
dashboardWidgetHostmapDefinitionRequestConditionalFormatsToHclTerraform } from './structs5600';
import { DashboardWidgetDistributionDefinitionRequestApmQuery,
DashboardWidgetDistributionDefinitionRequestApmStatsQuery,
DashboardWidgetDistributionDefinitionRequestFormula,
DashboardWidgetDistributionDefinitionRequestHistogramQuery,
dashboardWidgetDistributionDefinitionRequestHistogramQueryToTerraform,
dashboardWidgetDistributionDefinitionRequestHistogramQueryToHclTerraform,
DashboardWidgetDistributionDefinitionRequestHistogramQueryOutputReference,
DashboardWidgetDistributionDefinitionRequestLogQuery,
DashboardWidgetDistributionDefinitionRequestProcessQuery,
DashboardWidgetDistributionDefinitionRequestQuery,
dashboardWidgetChangeDefinitionRequestQueryToTerraform,
dashboardWidgetChangeDefinitionRequestQueryToHclTerraform,
DashboardWidgetChangeDefinitionRequestQueryList,
DashboardWidgetDistributionDefinitionRequestRumQuery,
DashboardWidgetDistributionDefinitionMarker,
dashboardWidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform,
dashboardWidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform,
dashboardWidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToTerraform,
dashboardWidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToHclTerraform,
dashboardWidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToTerraform,
dashboardWidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToHclTerraform,
DashboardWidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference,
dashboardWidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueToTerraform,
dashboardWidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueToHclTerraform,
DashboardWidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueOutputReference,
dashboardWidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToTerraform,
dashboardWidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToHclTerraform,
DashboardWidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference,
dashboardWidgetCohortDefinitionRequestQueryComputeToTerraform,
dashboardWidgetCohortDefinitionRequestQueryComputeToHclTerraform,
DashboardWidgetCohortDefinitionRequestQueryComputeOutputReference,
dashboardWidgetCohortDefinitionRequestQueryGroupBySortToTerraform,
dashboardWidgetCohortDefinitionRequestQueryGroupBySortToHclTerraform,
DashboardWidgetCohortDefinitionRequestQueryGroupBySortOutputReference,
dashboardWidgetCohortDefinitionRequestQueryGroupByToTerraform,
dashboardWidgetCohortDefinitionRequestQueryGroupByToHclTerraform,
dashboardWidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalToTerraform,
dashboardWidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalToHclTerraform,
DashboardWidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalOutputReference,
dashboardWidgetCohortDefinitionRequestQuerySearchCohortCriteriaToTerraform,
dashboardWidgetCohortDefinitionRequestQuerySearchCohortCriteriaToHclTerraform,
DashboardWidgetCohortDefinitionRequestQuerySearchCohortCriteriaOutputReference,
dashboardWidgetCohortDefinitionRequestQueryFiltersToTerraform,
dashboardWidgetCohortDefinitionRequestQueryFiltersToHclTerraform,
DashboardWidgetCohortDefinitionRequestQueryFiltersOutputReference,
dashboardWidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalToTerraform,
dashboardWidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalToHclTerraform,
DashboardWidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalOutputReference,
dashboardWidgetCohortDefinitionRequestQuerySearchReturnCriteriaToTerraform,
dashboardWidgetCohortDefinitionRequestQuerySearchReturnCriteriaToHclTerraform,
DashboardWidgetCohortDefinitionRequestQuerySearchReturnCriteriaOutputReference,
dashboardWidgetCohortDefinitionRequestQuerySearchToTerraform,
dashboardWidgetCohortDefinitionRequestQuerySearchToHclTerraform,
DashboardWidgetCohortDefinitionRequestQuerySearchOutputReference,
dashboardWidgetChangeDefinitionRequestQueryRetentionQueryToTerraform,
dashboardWidgetChangeDefinitionRequestQueryRetentionQueryToHclTerraform,
DashboardWidgetChangeDefinitionRequestQueryRetentionQueryOutputReference,
dashboardWidgetChangeDefinitionRequestQuerySloQueryToTerraform,
dashboardWidgetChangeDefinitionRequestQuerySloQueryToHclTerraform,
DashboardWidgetChangeDefinitionRequestQuerySloQueryOutputReference,
dashboardWidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToTerraform,
dashboardWidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToHclTerraform,
DashboardWidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference,
dashboardWidgetChangeDefinitionRequestQueryUserJourneyQueryComputeToTerraform,
dashboardWidgetChangeDefinitionRequestQueryUserJourneyQueryComputeToHclTerraform,
DashboardWidgetChangeDefinitionRequestQueryUserJourneyQueryComputeOutputReference,
dashboardWidgetChangeDefinitionRequestQueryUserJourneyQueryGroupByToTerraform,
dashboardWidgetChangeDefinitionRequestQueryUserJourneyQueryGroupByToHclTerraform,
dashboardWidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterToTerraform,
dashboardWidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterToHclTerraform,
dashboardWidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersToTerraform,
dashboardWidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersToHclTerraform,
DashboardWidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersOutputReference,
dashboardWidgetChangeDefinitionRequestQueryUserJourneyQuerySearchToTerraform,
dashboardWidgetChangeDefinitionRequestQueryUserJourneyQuerySearchToHclTerraform,
DashboardWidgetChangeDefinitionRequestQueryUserJourneyQuerySearchOutputReference,
dashboardWidgetChangeDefinitionRequestQueryUserJourneyQueryToTerraform,
dashboardWidgetChangeDefinitionRequestQueryUserJourneyQueryToHclTerraform,
DashboardWidgetChangeDefinitionRequestQueryUserJourneyQueryOutputReference } from './structs400';
import { dashboardWidgetQueryTableDefinitionRequestApmStatsQueryToTerraform,
dashboardWidgetQueryTableDefinitionRequestApmStatsQueryToHclTerraform,
DashboardWidgetQueryTableDefinitionRequestApmStatsQueryOutputReference } from './structs6400';
import { dashboardWidgetHeatmapDefinitionMarkerToTerraform,
dashboardWidgetHeatmapDefinitionMarkerToHclTerraform,
DashboardWidgetHeatmapDefinitionMarkerList } from './structs5200';
import { dashboardWidgetSankeyDefinitionRequestRumRequestQueryJoinKeysToTerraform,
dashboardWidgetSankeyDefinitionRequestRumRequestQueryJoinKeysToHclTerraform,
DashboardWidgetSankeyDefinitionRequestRumRequestQueryJoinKeysOutputReference } from './structs6800';
export interface DashboardWidgetDistributionDefinitionRequestSecurityQueryComputeQuery {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#aggregation Dashboard#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#facet Dashboard#facet}
  */
  readonly facet?: string;
  /**
  * Define the time interval in seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#interval Dashboard#interval}
  */
  readonly interval?: number;
}

export function dashboardWidgetDistributionDefinitionRequestSecurityQueryComputeQueryToTerraform(struct?: DashboardWidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | DashboardWidgetDistributionDefinitionRequestSecurityQueryComputeQuery): any {
  return dashboardWidgetChangeDefinitionRequestApmQueryComputeQueryToTerraform(struct);
}

export function dashboardWidgetDistributionDefinitionRequestSecurityQueryComputeQueryToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | DashboardWidgetDistributionDefinitionRequestSecurityQueryComputeQuery): any {
  return dashboardWidgetChangeDefinitionRequestApmQueryComputeQueryToHclTerraform(struct);
}
export interface DashboardWidgetDistributionDefinitionRequestSecurityQueryGroupBySortQuery {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#aggregation Dashboard#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#facet Dashboard#facet}
  */
  readonly facet?: string;
  /**
  * Widget sorting methods. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#order Dashboard#order}
  */
  readonly order: string;
}

export function dashboardWidgetDistributionDefinitionRequestSecurityQueryGroupBySortQueryToTerraform(struct?: DashboardWidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | DashboardWidgetDistributionDefinitionRequestSecurityQueryGroupBySortQuery): any {
  return dashboardWidgetChangeDefinitionRequestApmQueryGroupBySortQueryToTerraform(struct);
}

export function dashboardWidgetDistributionDefinitionRequestSecurityQueryGroupBySortQueryToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | DashboardWidgetDistributionDefinitionRequestSecurityQueryGroupBySortQuery): any {
  return dashboardWidgetChangeDefinitionRequestApmQueryGroupBySortQueryToHclTerraform(struct);
}
export interface DashboardWidgetDistributionDefinitionRequestSecurityQueryGroupBy {
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#facet Dashboard#facet}
  */
  readonly facet?: string;
  /**
  * The maximum number of items in the group.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#limit Dashboard#limit}
  */
  readonly limit?: number;
  /**
  * sort_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#sort_query Dashboard#sort_query}
  */
  readonly sortQuery?: DashboardWidgetDistributionDefinitionRequestSecurityQueryGroupBySortQuery;
}

export function dashboardWidgetDistributionDefinitionRequestSecurityQueryGroupByToTerraform(struct?: DashboardWidgetDistributionDefinitionRequestSecurityQueryGroupBy | cdktn.IResolvable): any {
  return dashboardWidgetChangeDefinitionRequestApmQueryGroupByToTerraform(struct);
}

export function dashboardWidgetDistributionDefinitionRequestSecurityQueryGroupByToHclTerraform(struct?: DashboardWidgetDistributionDefinitionRequestSecurityQueryGroupBy | cdktn.IResolvable): any {
  return dashboardWidgetChangeDefinitionRequestApmQueryGroupByToHclTerraform(struct);
}
export interface DashboardWidgetDistributionDefinitionRequestSecurityQueryMultiCompute {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#aggregation Dashboard#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#facet Dashboard#facet}
  */
  readonly facet?: string;
  /**
  * Define the time interval in seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#interval Dashboard#interval}
  */
  readonly interval?: number;
}

export function dashboardWidgetDistributionDefinitionRequestSecurityQueryMultiComputeToTerraform(struct?: DashboardWidgetDistributionDefinitionRequestSecurityQueryMultiCompute | cdktn.IResolvable): any {
  return dashboardWidgetChangeDefinitionRequestApmQueryMultiComputeToTerraform(struct);
}

export function dashboardWidgetDistributionDefinitionRequestSecurityQueryMultiComputeToHclTerraform(struct?: DashboardWidgetDistributionDefinitionRequestSecurityQueryMultiCompute | cdktn.IResolvable): any {
  return dashboardWidgetChangeDefinitionRequestApmQueryMultiComputeToHclTerraform(struct);
}
export interface DashboardWidgetDistributionDefinitionRequestSecurityQuery {
  /**
  * A comma separated-list of index names. Use `*` to query all indexes at once. [Multiple Indexes](https://docs.datadoghq.com/logs/indexes/#multiple-indexes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#index Dashboard#index}
  */
  readonly index: string;
  /**
  * The search query to use.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#search_query Dashboard#search_query}
  */
  readonly searchQuery?: string;
  /**
  * compute_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#compute_query Dashboard#compute_query}
  */
  readonly computeQuery?: DashboardWidgetDistributionDefinitionRequestSecurityQueryComputeQuery;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#group_by Dashboard#group_by}
  */
  readonly groupBy?: DashboardWidgetDistributionDefinitionRequestSecurityQueryGroupBy[] | cdktn.IResolvable;
  /**
  * multi_compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#multi_compute Dashboard#multi_compute}
  */
  readonly multiCompute?: DashboardWidgetDistributionDefinitionRequestSecurityQueryMultiCompute[] | cdktn.IResolvable;
}

export function dashboardWidgetDistributionDefinitionRequestSecurityQueryToTerraform(struct?: DashboardWidgetChangeDefinitionRequestApmQueryOutputReference | DashboardWidgetDistributionDefinitionRequestSecurityQuery): any {
  return dashboardWidgetChangeDefinitionRequestApmQueryToTerraform(struct);
}

export function dashboardWidgetDistributionDefinitionRequestSecurityQueryToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestApmQueryOutputReference | DashboardWidgetDistributionDefinitionRequestSecurityQuery): any {
  return dashboardWidgetChangeDefinitionRequestApmQueryToHclTerraform(struct);
}
export interface DashboardWidgetDistributionDefinitionRequestStyle {
  /**
  * How to order series. Valid values are `tags`, `values`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#order_by Dashboard#order_by}
  */
  readonly orderBy?: string;
  /**
  * A color palette to apply to the widget. The available options are available at: https://docs.datadoghq.com/dashboards/widgets/timeseries/#appearance.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#palette Dashboard#palette}
  */
  readonly palette?: string;
}

export function dashboardWidgetDistributionDefinitionRequestStyleToTerraform(struct?: DashboardWidgetHeatmapDefinitionRequestStyleOutputReference | DashboardWidgetDistributionDefinitionRequestStyle): any {
  return dashboardWidgetHeatmapDefinitionRequestStyleToTerraform(struct);
}

export function dashboardWidgetDistributionDefinitionRequestStyleToHclTerraform(struct?: DashboardWidgetHeatmapDefinitionRequestStyleOutputReference | DashboardWidgetDistributionDefinitionRequestStyle): any {
  return dashboardWidgetHeatmapDefinitionRequestStyleToHclTerraform(struct);
}
export interface DashboardWidgetDistributionDefinitionRequest {
  /**
  * The metric query to use for this widget. **Deprecated.** Use queries and formulas instead.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#q Dashboard#q}
  */
  readonly q?: string;
  /**
  * Set to 'histogram' for distribution-of-point-values requests. Valid values are `histogram`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#request_type Dashboard#request_type}
  */
  readonly requestType?: string;
  /**
  * apm_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#apm_query Dashboard#apm_query}
  */
  readonly apmQuery?: DashboardWidgetDistributionDefinitionRequestApmQuery;
  /**
  * apm_stats_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#apm_stats_query Dashboard#apm_stats_query}
  */
  readonly apmStatsQuery?: DashboardWidgetDistributionDefinitionRequestApmStatsQuery;
  /**
  * formula block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#formula Dashboard#formula}
  */
  readonly formula?: DashboardWidgetDistributionDefinitionRequestFormula[] | cdktn.IResolvable;
  /**
  * histogram_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#histogram_query Dashboard#histogram_query}
  */
  readonly histogramQuery?: DashboardWidgetDistributionDefinitionRequestHistogramQuery;
  /**
  * log_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#log_query Dashboard#log_query}
  */
  readonly logQuery?: DashboardWidgetDistributionDefinitionRequestLogQuery;
  /**
  * process_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#process_query Dashboard#process_query}
  */
  readonly processQuery?: DashboardWidgetDistributionDefinitionRequestProcessQuery;
  /**
  * query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#query Dashboard#query}
  */
  readonly query?: DashboardWidgetDistributionDefinitionRequestQuery[] | cdktn.IResolvable;
  /**
  * rum_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#rum_query Dashboard#rum_query}
  */
  readonly rumQuery?: DashboardWidgetDistributionDefinitionRequestRumQuery;
  /**
  * security_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#security_query Dashboard#security_query}
  */
  readonly securityQuery?: DashboardWidgetDistributionDefinitionRequestSecurityQuery;
  /**
  * style block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#style Dashboard#style}
  */
  readonly style?: DashboardWidgetDistributionDefinitionRequestStyle;
}

export function dashboardWidgetDistributionDefinitionRequestToTerraform(struct?: DashboardWidgetDistributionDefinitionRequest | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    q: cdktn.stringToTerraform(struct!.q),
    request_type: cdktn.stringToTerraform(struct!.requestType),
    apm_query: dashboardWidgetChangeDefinitionRequestApmQueryToTerraform(struct!.apmQuery),
    apm_stats_query: dashboardWidgetQueryTableDefinitionRequestApmStatsQueryToTerraform(struct!.apmStatsQuery),
    formula: cdktn.listMapper(dashboardWidgetChangeDefinitionRequestFormulaToTerraform, true)(struct!.formula),
    histogram_query: dashboardWidgetDistributionDefinitionRequestHistogramQueryToTerraform(struct!.histogramQuery),
    log_query: dashboardWidgetChangeDefinitionRequestApmQueryToTerraform(struct!.logQuery),
    process_query: dashboardWidgetChangeDefinitionRequestProcessQueryToTerraform(struct!.processQuery),
    query: cdktn.listMapper(dashboardWidgetChangeDefinitionRequestQueryToTerraform, true)(struct!.query),
    rum_query: dashboardWidgetChangeDefinitionRequestApmQueryToTerraform(struct!.rumQuery),
    security_query: dashboardWidgetChangeDefinitionRequestApmQueryToTerraform(struct!.securityQuery),
    style: dashboardWidgetHeatmapDefinitionRequestStyleToTerraform(struct!.style),
  }
}


export function dashboardWidgetDistributionDefinitionRequestToHclTerraform(struct?: DashboardWidgetDistributionDefinitionRequest | cdktn.IResolvable): any {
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
      value: dashboardWidgetChangeDefinitionRequestApmQueryToHclTerraform(struct!.apmQuery),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetChangeDefinitionRequestApmQueryList",
    },
    apm_stats_query: {
      value: dashboardWidgetQueryTableDefinitionRequestApmStatsQueryToHclTerraform(struct!.apmStatsQuery),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetQueryTableDefinitionRequestApmStatsQueryList",
    },
    formula: {
      value: cdktn.listMapperHcl(dashboardWidgetChangeDefinitionRequestFormulaToHclTerraform, true)(struct!.formula),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetChangeDefinitionRequestFormulaList",
    },
    histogram_query: {
      value: dashboardWidgetDistributionDefinitionRequestHistogramQueryToHclTerraform(struct!.histogramQuery),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetDistributionDefinitionRequestHistogramQueryList",
    },
    log_query: {
      value: dashboardWidgetChangeDefinitionRequestApmQueryToHclTerraform(struct!.logQuery),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetChangeDefinitionRequestApmQueryList",
    },
    process_query: {
      value: dashboardWidgetChangeDefinitionRequestProcessQueryToHclTerraform(struct!.processQuery),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetChangeDefinitionRequestProcessQueryList",
    },
    query: {
      value: cdktn.listMapperHcl(dashboardWidgetChangeDefinitionRequestQueryToHclTerraform, true)(struct!.query),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetChangeDefinitionRequestQueryList",
    },
    rum_query: {
      value: dashboardWidgetChangeDefinitionRequestApmQueryToHclTerraform(struct!.rumQuery),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetChangeDefinitionRequestApmQueryList",
    },
    security_query: {
      value: dashboardWidgetChangeDefinitionRequestApmQueryToHclTerraform(struct!.securityQuery),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetChangeDefinitionRequestApmQueryList",
    },
    style: {
      value: dashboardWidgetHeatmapDefinitionRequestStyleToHclTerraform(struct!.style),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetHeatmapDefinitionRequestStyleList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DashboardWidgetDistributionDefinitionRequestOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DashboardWidgetDistributionDefinitionRequest | cdktn.IResolvable | undefined {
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

  public set internalValue(value: DashboardWidgetDistributionDefinitionRequest | cdktn.IResolvable | undefined) {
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
  private _apmQuery = new DashboardWidgetChangeDefinitionRequestApmQueryOutputReference(this, "apm_query");
  public get apmQuery() {
    return this._apmQuery;
  }
  public putApmQuery(value: DashboardWidgetDistributionDefinitionRequestApmQuery) {
    this._apmQuery.internalValue = value;
  }
  public resetApmQuery() {
    this._apmQuery.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get apmQueryInput(): DashboardWidgetDistributionDefinitionRequestApmQuery | undefined {
    return this._apmQuery.internalValue;
  }

  // apm_stats_query - computed: false, optional: true, required: false
  private _apmStatsQuery = new DashboardWidgetQueryTableDefinitionRequestApmStatsQueryOutputReference(this, "apm_stats_query");
  public get apmStatsQuery() {
    return this._apmStatsQuery;
  }
  public putApmStatsQuery(value: DashboardWidgetDistributionDefinitionRequestApmStatsQuery) {
    this._apmStatsQuery.internalValue = value;
  }
  public resetApmStatsQuery() {
    this._apmStatsQuery.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get apmStatsQueryInput(): DashboardWidgetDistributionDefinitionRequestApmStatsQuery | undefined {
    return this._apmStatsQuery.internalValue;
  }

  // formula - computed: false, optional: true, required: false
  private _formula = new DashboardWidgetChangeDefinitionRequestFormulaList(this, "formula", false);
  public get formula() {
    return this._formula;
  }
  public putFormula(value: DashboardWidgetDistributionDefinitionRequestFormula[] | cdktn.IResolvable) {
    this._formula.internalValue = value;
  }
  public resetFormula() {
    this._formula.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get formulaInput(): DashboardWidgetDistributionDefinitionRequestFormula[] | cdktn.IResolvable | undefined {
    return this._formula.internalValue;
  }

  // histogram_query - computed: false, optional: true, required: false
  private _histogramQuery = new DashboardWidgetDistributionDefinitionRequestHistogramQueryOutputReference(this, "histogram_query");
  public get histogramQuery() {
    return this._histogramQuery;
  }
  public putHistogramQuery(value: DashboardWidgetDistributionDefinitionRequestHistogramQuery) {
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
  private _logQuery = new DashboardWidgetChangeDefinitionRequestApmQueryOutputReference(this, "log_query");
  public get logQuery() {
    return this._logQuery;
  }
  public putLogQuery(value: DashboardWidgetDistributionDefinitionRequestLogQuery) {
    this._logQuery.internalValue = value;
  }
  public resetLogQuery() {
    this._logQuery.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get logQueryInput(): DashboardWidgetDistributionDefinitionRequestLogQuery | undefined {
    return this._logQuery.internalValue;
  }

  // process_query - computed: false, optional: true, required: false
  private _processQuery = new DashboardWidgetChangeDefinitionRequestProcessQueryOutputReference(this, "process_query");
  public get processQuery() {
    return this._processQuery;
  }
  public putProcessQuery(value: DashboardWidgetDistributionDefinitionRequestProcessQuery) {
    this._processQuery.internalValue = value;
  }
  public resetProcessQuery() {
    this._processQuery.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get processQueryInput(): DashboardWidgetDistributionDefinitionRequestProcessQuery | undefined {
    return this._processQuery.internalValue;
  }

  // query - computed: false, optional: true, required: false
  private _query = new DashboardWidgetChangeDefinitionRequestQueryList(this, "query", false);
  public get query() {
    return this._query;
  }
  public putQuery(value: DashboardWidgetDistributionDefinitionRequestQuery[] | cdktn.IResolvable) {
    this._query.internalValue = value;
  }
  public resetQuery() {
    this._query.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get queryInput(): DashboardWidgetDistributionDefinitionRequestQuery[] | cdktn.IResolvable | undefined {
    return this._query.internalValue;
  }

  // rum_query - computed: false, optional: true, required: false
  private _rumQuery = new DashboardWidgetChangeDefinitionRequestApmQueryOutputReference(this, "rum_query");
  public get rumQuery() {
    return this._rumQuery;
  }
  public putRumQuery(value: DashboardWidgetDistributionDefinitionRequestRumQuery) {
    this._rumQuery.internalValue = value;
  }
  public resetRumQuery() {
    this._rumQuery.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get rumQueryInput(): DashboardWidgetDistributionDefinitionRequestRumQuery | undefined {
    return this._rumQuery.internalValue;
  }

  // security_query - computed: false, optional: true, required: false
  private _securityQuery = new DashboardWidgetChangeDefinitionRequestApmQueryOutputReference(this, "security_query");
  public get securityQuery() {
    return this._securityQuery;
  }
  public putSecurityQuery(value: DashboardWidgetDistributionDefinitionRequestSecurityQuery) {
    this._securityQuery.internalValue = value;
  }
  public resetSecurityQuery() {
    this._securityQuery.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get securityQueryInput(): DashboardWidgetDistributionDefinitionRequestSecurityQuery | undefined {
    return this._securityQuery.internalValue;
  }

  // style - computed: false, optional: true, required: false
  private _style = new DashboardWidgetHeatmapDefinitionRequestStyleOutputReference(this, "style");
  public get style() {
    return this._style;
  }
  public putStyle(value: DashboardWidgetDistributionDefinitionRequestStyle) {
    this._style.internalValue = value;
  }
  public resetStyle() {
    this._style.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get styleInput(): DashboardWidgetDistributionDefinitionRequestStyle | undefined {
    return this._style.internalValue;
  }
}

export class DashboardWidgetDistributionDefinitionRequestList extends cdktn.ComplexList {
  public internalValue? : DashboardWidgetDistributionDefinitionRequest[] | cdktn.IResolvable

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
  public get(index: number): DashboardWidgetDistributionDefinitionRequestOutputReference {
    return new DashboardWidgetDistributionDefinitionRequestOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DashboardWidgetDistributionDefinitionTimeFixed {
  /**
  * Start time in seconds since epoch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#from Dashboard#from}
  */
  readonly from: number;
  /**
  * End time in seconds since epoch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#to Dashboard#to}
  */
  readonly to: number;
}

export function dashboardWidgetDistributionDefinitionTimeFixedToTerraform(struct?: DashboardDefaultTimeframeFixedOutputReference | DashboardWidgetDistributionDefinitionTimeFixed): any {
  return dashboardDefaultTimeframeFixedToTerraform(struct);
}

export function dashboardWidgetDistributionDefinitionTimeFixedToHclTerraform(struct?: DashboardDefaultTimeframeFixedOutputReference | DashboardWidgetDistributionDefinitionTimeFixed): any {
  return dashboardDefaultTimeframeFixedToHclTerraform(struct);
}
export interface DashboardWidgetDistributionDefinitionTimeLive {
  /**
  * Unit of the time span. Valid values are `minute`, `hour`, `day`, `week`, `month`, `year`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#unit Dashboard#unit}
  */
  readonly unit: string;
  /**
  * Value of the time span.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#value Dashboard#value}
  */
  readonly value: number;
}

export function dashboardWidgetDistributionDefinitionTimeLiveToTerraform(struct?: DashboardDefaultTimeframeLiveOutputReference | DashboardWidgetDistributionDefinitionTimeLive): any {
  return dashboardDefaultTimeframeLiveToTerraform(struct);
}

export function dashboardWidgetDistributionDefinitionTimeLiveToHclTerraform(struct?: DashboardDefaultTimeframeLiveOutputReference | DashboardWidgetDistributionDefinitionTimeLive): any {
  return dashboardDefaultTimeframeLiveToHclTerraform(struct);
}
export interface DashboardWidgetDistributionDefinitionTime {
  /**
  * fixed block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#fixed Dashboard#fixed}
  */
  readonly fixed?: DashboardWidgetDistributionDefinitionTimeFixed;
  /**
  * live block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#live Dashboard#live}
  */
  readonly live?: DashboardWidgetDistributionDefinitionTimeLive;
}

export function dashboardWidgetDistributionDefinitionTimeToTerraform(struct?: DashboardDefaultTimeframeOutputReference | DashboardWidgetDistributionDefinitionTime): any {
  return dashboardDefaultTimeframeToTerraform(struct);
}

export function dashboardWidgetDistributionDefinitionTimeToHclTerraform(struct?: DashboardDefaultTimeframeOutputReference | DashboardWidgetDistributionDefinitionTime): any {
  return dashboardDefaultTimeframeToHclTerraform(struct);
}
export interface DashboardWidgetDistributionDefinitionXaxis {
  /**
  * True includes zero.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#include_zero Dashboard#include_zero}
  */
  readonly includeZero?: boolean | cdktn.IResolvable;
  /**
  * Specifies maximum value to show on the x-axis. It takes a number, percentile (p90 === 90th percentile), or auto for default behavior.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#max Dashboard#max}
  */
  readonly max?: string;
  /**
  * Specifies minimum value to show on the x-axis. It takes a number, percentile (p90 === 90th percentile), or auto for default behavior.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#min Dashboard#min}
  */
  readonly min?: string;
  /**
  * Number of value buckets to target, also known as the resolution of the value bins.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#num_buckets Dashboard#num_buckets}
  */
  readonly numBuckets?: number;
  /**
  * Specifies the scale type. Possible values are `linear`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#scale Dashboard#scale}
  */
  readonly scale?: string;
}

export function dashboardWidgetDistributionDefinitionXaxisToTerraform(struct?: DashboardWidgetDistributionDefinitionXaxisOutputReference | DashboardWidgetDistributionDefinitionXaxis): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    include_zero: cdktn.booleanToTerraform(struct!.includeZero),
    max: cdktn.stringToTerraform(struct!.max),
    min: cdktn.stringToTerraform(struct!.min),
    num_buckets: cdktn.numberToTerraform(struct!.numBuckets),
    scale: cdktn.stringToTerraform(struct!.scale),
  }
}


export function dashboardWidgetDistributionDefinitionXaxisToHclTerraform(struct?: DashboardWidgetDistributionDefinitionXaxisOutputReference | DashboardWidgetDistributionDefinitionXaxis): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    include_zero: {
      value: cdktn.booleanToHclTerraform(struct!.includeZero),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    max: {
      value: cdktn.stringToHclTerraform(struct!.max),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    min: {
      value: cdktn.stringToHclTerraform(struct!.min),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    num_buckets: {
      value: cdktn.numberToHclTerraform(struct!.numBuckets),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    scale: {
      value: cdktn.stringToHclTerraform(struct!.scale),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DashboardWidgetDistributionDefinitionXaxisOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): DashboardWidgetDistributionDefinitionXaxis | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._includeZero !== undefined) {
      hasAnyValues = true;
      internalValueResult.includeZero = this._includeZero;
    }
    if (this._max !== undefined) {
      hasAnyValues = true;
      internalValueResult.max = this._max;
    }
    if (this._min !== undefined) {
      hasAnyValues = true;
      internalValueResult.min = this._min;
    }
    if (this._numBuckets !== undefined) {
      hasAnyValues = true;
      internalValueResult.numBuckets = this._numBuckets;
    }
    if (this._scale !== undefined) {
      hasAnyValues = true;
      internalValueResult.scale = this._scale;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DashboardWidgetDistributionDefinitionXaxis | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._includeZero = undefined;
      this._max = undefined;
      this._min = undefined;
      this._numBuckets = undefined;
      this._scale = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._includeZero = value.includeZero;
      this._max = value.max;
      this._min = value.min;
      this._numBuckets = value.numBuckets;
      this._scale = value.scale;
    }
  }

  // include_zero - computed: false, optional: true, required: false
  private _includeZero?: boolean | cdktn.IResolvable; 
  public get includeZero() {
    return this.getBooleanAttribute('include_zero');
  }
  public set includeZero(value: boolean | cdktn.IResolvable) {
    this._includeZero = value;
  }
  public resetIncludeZero() {
    this._includeZero = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get includeZeroInput() {
    return this._includeZero;
  }

  // max - computed: false, optional: true, required: false
  private _max?: string; 
  public get max() {
    return this.getStringAttribute('max');
  }
  public set max(value: string) {
    this._max = value;
  }
  public resetMax() {
    this._max = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get maxInput() {
    return this._max;
  }

  // min - computed: false, optional: true, required: false
  private _min?: string; 
  public get min() {
    return this.getStringAttribute('min');
  }
  public set min(value: string) {
    this._min = value;
  }
  public resetMin() {
    this._min = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get minInput() {
    return this._min;
  }

  // num_buckets - computed: false, optional: true, required: false
  private _numBuckets?: number; 
  public get numBuckets() {
    return this.getNumberAttribute('num_buckets');
  }
  public set numBuckets(value: number) {
    this._numBuckets = value;
  }
  public resetNumBuckets() {
    this._numBuckets = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get numBucketsInput() {
    return this._numBuckets;
  }

  // scale - computed: false, optional: true, required: false
  private _scale?: string; 
  public get scale() {
    return this.getStringAttribute('scale');
  }
  public set scale(value: string) {
    this._scale = value;
  }
  public resetScale() {
    this._scale = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get scaleInput() {
    return this._scale;
  }
}
export interface DashboardWidgetDistributionDefinitionYaxis {
  /**
  * True includes zero.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#include_zero Dashboard#include_zero}
  */
  readonly includeZero?: boolean | cdktn.IResolvable;
  /**
  * The label of the axis to display on the graph.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#label Dashboard#label}
  */
  readonly label?: string;
  /**
  * Specifies the maximum value to show on the y-axis. It takes a number, or auto for default behavior.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#max Dashboard#max}
  */
  readonly max?: string;
  /**
  * Specifies minimum value to show on the y-axis. It takes a number, or auto for default behavior.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#min Dashboard#min}
  */
  readonly min?: string;
  /**
  * Specifies the scale type. Possible values are `linear` or `log`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#scale Dashboard#scale}
  */
  readonly scale?: string;
}

export function dashboardWidgetDistributionDefinitionYaxisToTerraform(struct?: DashboardWidgetHeatmapDefinitionYaxisOutputReference | DashboardWidgetDistributionDefinitionYaxis): any {
  return dashboardWidgetHeatmapDefinitionYaxisToTerraform(struct);
}

export function dashboardWidgetDistributionDefinitionYaxisToHclTerraform(struct?: DashboardWidgetHeatmapDefinitionYaxisOutputReference | DashboardWidgetDistributionDefinitionYaxis): any {
  return dashboardWidgetHeatmapDefinitionYaxisToHclTerraform(struct);
}
export interface DashboardWidgetDistributionDefinition {
  /**
  * The description of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#description Dashboard#description}
  */
  readonly description?: string;
  /**
  * Hide any portion of the widget's timeframe that is incomplete due to cost data not being available.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#hide_incomplete_cost_data Dashboard#hide_incomplete_cost_data}
  */
  readonly hideIncompleteCostData?: boolean | cdktn.IResolvable;
  /**
  * The size of the legend displayed in the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#legend_size Dashboard#legend_size}
  */
  readonly legendSize?: string;
  /**
  * The timeframe to use when displaying the widget. Valid values are `1m`, `5m`, `10m`, `15m`, `30m`, `1h`, `4h`, `1d`, `2d`, `1w`, `1mo`, `3mo`, `6mo`, `week_to_date`, `month_to_date`, `1y`, `alert`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#live_span Dashboard#live_span}
  */
  readonly liveSpan?: string;
  /**
  * Whether or not to show the legend on this widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#show_legend Dashboard#show_legend}
  */
  readonly showLegend?: boolean | cdktn.IResolvable;
  /**
  * The title of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#title Dashboard#title}
  */
  readonly title?: string;
  /**
  * The alignment of the widget's title. Valid values are `center`, `left`, `right`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#title_align Dashboard#title_align}
  */
  readonly titleAlign?: string;
  /**
  * The size of the widget's title (defaults to 16).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#title_size Dashboard#title_size}
  */
  readonly titleSize?: string;
  /**
  * marker block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#marker Dashboard#marker}
  */
  readonly marker?: DashboardWidgetDistributionDefinitionMarker[] | cdktn.IResolvable;
  /**
  * request block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#request Dashboard#request}
  */
  readonly request?: DashboardWidgetDistributionDefinitionRequest[] | cdktn.IResolvable;
  /**
  * time block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#time Dashboard#time}
  */
  readonly time?: DashboardWidgetDistributionDefinitionTime;
  /**
  * xaxis block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#xaxis Dashboard#xaxis}
  */
  readonly xaxis?: DashboardWidgetDistributionDefinitionXaxis;
  /**
  * yaxis block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#yaxis Dashboard#yaxis}
  */
  readonly yaxis?: DashboardWidgetDistributionDefinitionYaxis;
}

export function dashboardWidgetDistributionDefinitionToTerraform(struct?: DashboardWidgetDistributionDefinitionOutputReference | DashboardWidgetDistributionDefinition): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    description: cdktn.stringToTerraform(struct!.description),
    hide_incomplete_cost_data: cdktn.booleanToTerraform(struct!.hideIncompleteCostData),
    legend_size: cdktn.stringToTerraform(struct!.legendSize),
    live_span: cdktn.stringToTerraform(struct!.liveSpan),
    show_legend: cdktn.booleanToTerraform(struct!.showLegend),
    title: cdktn.stringToTerraform(struct!.title),
    title_align: cdktn.stringToTerraform(struct!.titleAlign),
    title_size: cdktn.stringToTerraform(struct!.titleSize),
    marker: cdktn.listMapper(dashboardWidgetHeatmapDefinitionMarkerToTerraform, true)(struct!.marker),
    request: cdktn.listMapper(dashboardWidgetDistributionDefinitionRequestToTerraform, true)(struct!.request),
    time: dashboardDefaultTimeframeToTerraform(struct!.time),
    xaxis: dashboardWidgetDistributionDefinitionXaxisToTerraform(struct!.xaxis),
    yaxis: dashboardWidgetHeatmapDefinitionYaxisToTerraform(struct!.yaxis),
  }
}


export function dashboardWidgetDistributionDefinitionToHclTerraform(struct?: DashboardWidgetDistributionDefinitionOutputReference | DashboardWidgetDistributionDefinition): any {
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
    legend_size: {
      value: cdktn.stringToHclTerraform(struct!.legendSize),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    live_span: {
      value: cdktn.stringToHclTerraform(struct!.liveSpan),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    show_legend: {
      value: cdktn.booleanToHclTerraform(struct!.showLegend),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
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
    marker: {
      value: cdktn.listMapperHcl(dashboardWidgetHeatmapDefinitionMarkerToHclTerraform, true)(struct!.marker),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetHeatmapDefinitionMarkerList",
    },
    request: {
      value: cdktn.listMapperHcl(dashboardWidgetDistributionDefinitionRequestToHclTerraform, true)(struct!.request),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetDistributionDefinitionRequestList",
    },
    time: {
      value: dashboardDefaultTimeframeToHclTerraform(struct!.time),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardDefaultTimeframeList",
    },
    xaxis: {
      value: dashboardWidgetDistributionDefinitionXaxisToHclTerraform(struct!.xaxis),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetDistributionDefinitionXaxisList",
    },
    yaxis: {
      value: dashboardWidgetHeatmapDefinitionYaxisToHclTerraform(struct!.yaxis),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetHeatmapDefinitionYaxisList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DashboardWidgetDistributionDefinitionOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): DashboardWidgetDistributionDefinition | undefined {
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
    if (this._legendSize !== undefined) {
      hasAnyValues = true;
      internalValueResult.legendSize = this._legendSize;
    }
    if (this._liveSpan !== undefined) {
      hasAnyValues = true;
      internalValueResult.liveSpan = this._liveSpan;
    }
    if (this._showLegend !== undefined) {
      hasAnyValues = true;
      internalValueResult.showLegend = this._showLegend;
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
    if (this._marker?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.marker = this._marker?.internalValue;
    }
    if (this._request?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.request = this._request?.internalValue;
    }
    if (this._time?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.time = this._time?.internalValue;
    }
    if (this._xaxis?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.xaxis = this._xaxis?.internalValue;
    }
    if (this._yaxis?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.yaxis = this._yaxis?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DashboardWidgetDistributionDefinition | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._description = undefined;
      this._hideIncompleteCostData = undefined;
      this._legendSize = undefined;
      this._liveSpan = undefined;
      this._showLegend = undefined;
      this._title = undefined;
      this._titleAlign = undefined;
      this._titleSize = undefined;
      this._marker.internalValue = undefined;
      this._request.internalValue = undefined;
      this._time.internalValue = undefined;
      this._xaxis.internalValue = undefined;
      this._yaxis.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._description = value.description;
      this._hideIncompleteCostData = value.hideIncompleteCostData;
      this._legendSize = value.legendSize;
      this._liveSpan = value.liveSpan;
      this._showLegend = value.showLegend;
      this._title = value.title;
      this._titleAlign = value.titleAlign;
      this._titleSize = value.titleSize;
      this._marker.internalValue = value.marker;
      this._request.internalValue = value.request;
      this._time.internalValue = value.time;
      this._xaxis.internalValue = value.xaxis;
      this._yaxis.internalValue = value.yaxis;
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

  // legend_size - computed: false, optional: true, required: false
  private _legendSize?: string; 
  public get legendSize() {
    return this.getStringAttribute('legend_size');
  }
  public set legendSize(value: string) {
    this._legendSize = value;
  }
  public resetLegendSize() {
    this._legendSize = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get legendSizeInput() {
    return this._legendSize;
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

  // show_legend - computed: false, optional: true, required: false
  private _showLegend?: boolean | cdktn.IResolvable; 
  public get showLegend() {
    return this.getBooleanAttribute('show_legend');
  }
  public set showLegend(value: boolean | cdktn.IResolvable) {
    this._showLegend = value;
  }
  public resetShowLegend() {
    this._showLegend = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get showLegendInput() {
    return this._showLegend;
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

  // marker - computed: false, optional: true, required: false
  private _marker = new DashboardWidgetHeatmapDefinitionMarkerList(this, "marker", false);
  public get marker() {
    return this._marker;
  }
  public putMarker(value: DashboardWidgetDistributionDefinitionMarker[] | cdktn.IResolvable) {
    this._marker.internalValue = value;
  }
  public resetMarker() {
    this._marker.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get markerInput(): DashboardWidgetDistributionDefinitionMarker[] | cdktn.IResolvable | undefined {
    return this._marker.internalValue;
  }

  // request - computed: false, optional: true, required: false
  private _request = new DashboardWidgetDistributionDefinitionRequestList(this, "request", false);
  public get request() {
    return this._request;
  }
  public putRequest(value: DashboardWidgetDistributionDefinitionRequest[] | cdktn.IResolvable) {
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
  private _time = new DashboardDefaultTimeframeOutputReference(this, "time");
  public get time() {
    return this._time;
  }
  public putTime(value: DashboardWidgetDistributionDefinitionTime) {
    this._time.internalValue = value;
  }
  public resetTime() {
    this._time.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get timeInput(): DashboardWidgetDistributionDefinitionTime | undefined {
    return this._time.internalValue;
  }

  // xaxis - computed: false, optional: true, required: false
  private _xaxis = new DashboardWidgetDistributionDefinitionXaxisOutputReference(this, "xaxis");
  public get xaxis() {
    return this._xaxis;
  }
  public putXaxis(value: DashboardWidgetDistributionDefinitionXaxis) {
    this._xaxis.internalValue = value;
  }
  public resetXaxis() {
    this._xaxis.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get xaxisInput() {
    return this._xaxis.internalValue;
  }

  // yaxis - computed: false, optional: true, required: false
  private _yaxis = new DashboardWidgetHeatmapDefinitionYaxisOutputReference(this, "yaxis");
  public get yaxis() {
    return this._yaxis;
  }
  public putYaxis(value: DashboardWidgetDistributionDefinitionYaxis) {
    this._yaxis.internalValue = value;
  }
  public resetYaxis() {
    this._yaxis.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get yaxisInput(): DashboardWidgetDistributionDefinitionYaxis | undefined {
    return this._yaxis.internalValue;
  }
}
export interface DashboardWidgetEmbeddedAppDefinitionCustomLink {
  /**
  * The flag for toggling context menu link visibility.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#is_hidden Dashboard#is_hidden}
  */
  readonly isHidden?: boolean | cdktn.IResolvable;
  /**
  * The label for the custom link URL. Keep the label short and descriptive. Use metrics and tags as variables.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#label Dashboard#label}
  */
  readonly label?: string;
  /**
  * The URL of the custom link. URL must include `http` or `https`. A relative URL must start with `/`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#link Dashboard#link}
  */
  readonly link?: string;
  /**
  * The label ID that refers to a context menu link. Can be `logs`, `hosts`, `traces`, `profiles`, `processes`, `containers`, or `rum`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#override_label Dashboard#override_label}
  */
  readonly overrideLabel?: string;
}

export function dashboardWidgetEmbeddedAppDefinitionCustomLinkToTerraform(struct?: DashboardWidgetEmbeddedAppDefinitionCustomLink | cdktn.IResolvable): any {
  return dashboardWidgetChangeDefinitionCustomLinkToTerraform(struct);
}

export function dashboardWidgetEmbeddedAppDefinitionCustomLinkToHclTerraform(struct?: DashboardWidgetEmbeddedAppDefinitionCustomLink | cdktn.IResolvable): any {
  return dashboardWidgetChangeDefinitionCustomLinkToHclTerraform(struct);
}
export interface DashboardWidgetEmbeddedAppDefinitionInput {
  /**
  * Name of the app input.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#name Dashboard#name}
  */
  readonly name: string;
  /**
  * JSON-encoded value of the app input. Use `jsonencode()` for strings, numbers, booleans, objects, and arrays.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#value Dashboard#value}
  */
  readonly value: string;
}

export function dashboardWidgetEmbeddedAppDefinitionInputToTerraform(struct?: DashboardWidgetEmbeddedAppDefinitionInput | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    name: cdktn.stringToTerraform(struct!.name),
    value: cdktn.stringToTerraform(struct!.value),
  }
}


export function dashboardWidgetEmbeddedAppDefinitionInputToHclTerraform(struct?: DashboardWidgetEmbeddedAppDefinitionInput | cdktn.IResolvable): any {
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

export class DashboardWidgetEmbeddedAppDefinitionInputOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DashboardWidgetEmbeddedAppDefinitionInput | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._name !== undefined) {
      hasAnyValues = true;
      internalValueResult.name = this._name;
    }
    if (this._value !== undefined) {
      hasAnyValues = true;
      internalValueResult.value = this._value;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DashboardWidgetEmbeddedAppDefinitionInput | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._name = undefined;
      this._value = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._name = value.name;
      this._value = value.value;
    }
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

  // value - computed: false, optional: false, required: true
  private _value?: string; 
  public get value() {
    return this.getStringAttribute('value');
  }
  public set value(value: string) {
    this._value = value;
  }
  // Temporarily expose input value. Use with caution.
  public get valueInput() {
    return this._value;
  }
}

export class DashboardWidgetEmbeddedAppDefinitionInputList extends cdktn.ComplexList {
  public internalValue? : DashboardWidgetEmbeddedAppDefinitionInput[] | cdktn.IResolvable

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
  public get(index: number): DashboardWidgetEmbeddedAppDefinitionInputOutputReference {
    return new DashboardWidgetEmbeddedAppDefinitionInputOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DashboardWidgetEmbeddedAppDefinitionTimeFixed {
  /**
  * Start time in seconds since epoch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#from Dashboard#from}
  */
  readonly from: number;
  /**
  * End time in seconds since epoch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#to Dashboard#to}
  */
  readonly to: number;
}

export function dashboardWidgetEmbeddedAppDefinitionTimeFixedToTerraform(struct?: DashboardDefaultTimeframeFixedOutputReference | DashboardWidgetEmbeddedAppDefinitionTimeFixed): any {
  return dashboardDefaultTimeframeFixedToTerraform(struct);
}

export function dashboardWidgetEmbeddedAppDefinitionTimeFixedToHclTerraform(struct?: DashboardDefaultTimeframeFixedOutputReference | DashboardWidgetEmbeddedAppDefinitionTimeFixed): any {
  return dashboardDefaultTimeframeFixedToHclTerraform(struct);
}
export interface DashboardWidgetEmbeddedAppDefinitionTimeLive {
  /**
  * Unit of the time span. Valid values are `minute`, `hour`, `day`, `week`, `month`, `year`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#unit Dashboard#unit}
  */
  readonly unit: string;
  /**
  * Value of the time span.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#value Dashboard#value}
  */
  readonly value: number;
}

export function dashboardWidgetEmbeddedAppDefinitionTimeLiveToTerraform(struct?: DashboardDefaultTimeframeLiveOutputReference | DashboardWidgetEmbeddedAppDefinitionTimeLive): any {
  return dashboardDefaultTimeframeLiveToTerraform(struct);
}

export function dashboardWidgetEmbeddedAppDefinitionTimeLiveToHclTerraform(struct?: DashboardDefaultTimeframeLiveOutputReference | DashboardWidgetEmbeddedAppDefinitionTimeLive): any {
  return dashboardDefaultTimeframeLiveToHclTerraform(struct);
}
export interface DashboardWidgetEmbeddedAppDefinitionTime {
  /**
  * fixed block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#fixed Dashboard#fixed}
  */
  readonly fixed?: DashboardWidgetEmbeddedAppDefinitionTimeFixed;
  /**
  * live block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#live Dashboard#live}
  */
  readonly live?: DashboardWidgetEmbeddedAppDefinitionTimeLive;
}

export function dashboardWidgetEmbeddedAppDefinitionTimeToTerraform(struct?: DashboardDefaultTimeframeOutputReference | DashboardWidgetEmbeddedAppDefinitionTime): any {
  return dashboardDefaultTimeframeToTerraform(struct);
}

export function dashboardWidgetEmbeddedAppDefinitionTimeToHclTerraform(struct?: DashboardDefaultTimeframeOutputReference | DashboardWidgetEmbeddedAppDefinitionTime): any {
  return dashboardDefaultTimeframeToHclTerraform(struct);
}
export interface DashboardWidgetEmbeddedAppDefinition {
  /**
  * UUID of the App Builder app to embed. Exactly one of `app_id` or `template_id` must be provided.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#app_id Dashboard#app_id}
  */
  readonly appId?: string;
  /**
  * The description of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#description Dashboard#description}
  */
  readonly description?: string;
  /**
  * Hide any portion of the widget's timeframe that is incomplete due to cost data not being available.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#hide_incomplete_cost_data Dashboard#hide_incomplete_cost_data}
  */
  readonly hideIncompleteCostData?: boolean | cdktn.IResolvable;
  /**
  * The timeframe to use when displaying the widget. Valid values are `1m`, `5m`, `10m`, `15m`, `30m`, `1h`, `4h`, `1d`, `2d`, `1w`, `1mo`, `3mo`, `6mo`, `week_to_date`, `month_to_date`, `1y`, `alert`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#live_span Dashboard#live_span}
  */
  readonly liveSpan?: string;
  /**
  * ID of the built-in app template to embed. Exactly one of `app_id` or `template_id` must be provided.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#template_id Dashboard#template_id}
  */
  readonly templateId?: string;
  /**
  * The title of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#title Dashboard#title}
  */
  readonly title?: string;
  /**
  * The alignment of the widget's title. Valid values are `center`, `left`, `right`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#title_align Dashboard#title_align}
  */
  readonly titleAlign?: string;
  /**
  * The size of the widget's title (defaults to 16).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#title_size Dashboard#title_size}
  */
  readonly titleSize?: string;
  /**
  * custom_link block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#custom_link Dashboard#custom_link}
  */
  readonly customLink?: DashboardWidgetEmbeddedAppDefinitionCustomLink[] | cdktn.IResolvable;
  /**
  * input block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#input Dashboard#input}
  */
  readonly input?: DashboardWidgetEmbeddedAppDefinitionInput[] | cdktn.IResolvable;
  /**
  * time block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#time Dashboard#time}
  */
  readonly time?: DashboardWidgetEmbeddedAppDefinitionTime;
}

export function dashboardWidgetEmbeddedAppDefinitionToTerraform(struct?: DashboardWidgetEmbeddedAppDefinitionOutputReference | DashboardWidgetEmbeddedAppDefinition): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    app_id: cdktn.stringToTerraform(struct!.appId),
    description: cdktn.stringToTerraform(struct!.description),
    hide_incomplete_cost_data: cdktn.booleanToTerraform(struct!.hideIncompleteCostData),
    live_span: cdktn.stringToTerraform(struct!.liveSpan),
    template_id: cdktn.stringToTerraform(struct!.templateId),
    title: cdktn.stringToTerraform(struct!.title),
    title_align: cdktn.stringToTerraform(struct!.titleAlign),
    title_size: cdktn.stringToTerraform(struct!.titleSize),
    custom_link: cdktn.listMapper(dashboardWidgetChangeDefinitionCustomLinkToTerraform, true)(struct!.customLink),
    input: cdktn.listMapper(dashboardWidgetEmbeddedAppDefinitionInputToTerraform, true)(struct!.input),
    time: dashboardDefaultTimeframeToTerraform(struct!.time),
  }
}


export function dashboardWidgetEmbeddedAppDefinitionToHclTerraform(struct?: DashboardWidgetEmbeddedAppDefinitionOutputReference | DashboardWidgetEmbeddedAppDefinition): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    app_id: {
      value: cdktn.stringToHclTerraform(struct!.appId),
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
    template_id: {
      value: cdktn.stringToHclTerraform(struct!.templateId),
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
      value: cdktn.listMapperHcl(dashboardWidgetChangeDefinitionCustomLinkToHclTerraform, true)(struct!.customLink),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetChangeDefinitionCustomLinkList",
    },
    input: {
      value: cdktn.listMapperHcl(dashboardWidgetEmbeddedAppDefinitionInputToHclTerraform, true)(struct!.input),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetEmbeddedAppDefinitionInputList",
    },
    time: {
      value: dashboardDefaultTimeframeToHclTerraform(struct!.time),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardDefaultTimeframeList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DashboardWidgetEmbeddedAppDefinitionOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): DashboardWidgetEmbeddedAppDefinition | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._appId !== undefined) {
      hasAnyValues = true;
      internalValueResult.appId = this._appId;
    }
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
    if (this._templateId !== undefined) {
      hasAnyValues = true;
      internalValueResult.templateId = this._templateId;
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
    if (this._input?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.input = this._input?.internalValue;
    }
    if (this._time?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.time = this._time?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DashboardWidgetEmbeddedAppDefinition | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._appId = undefined;
      this._description = undefined;
      this._hideIncompleteCostData = undefined;
      this._liveSpan = undefined;
      this._templateId = undefined;
      this._title = undefined;
      this._titleAlign = undefined;
      this._titleSize = undefined;
      this._customLink.internalValue = undefined;
      this._input.internalValue = undefined;
      this._time.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._appId = value.appId;
      this._description = value.description;
      this._hideIncompleteCostData = value.hideIncompleteCostData;
      this._liveSpan = value.liveSpan;
      this._templateId = value.templateId;
      this._title = value.title;
      this._titleAlign = value.titleAlign;
      this._titleSize = value.titleSize;
      this._customLink.internalValue = value.customLink;
      this._input.internalValue = value.input;
      this._time.internalValue = value.time;
    }
  }

  // app_id - computed: false, optional: true, required: false
  private _appId?: string; 
  public get appId() {
    return this.getStringAttribute('app_id');
  }
  public set appId(value: string) {
    this._appId = value;
  }
  public resetAppId() {
    this._appId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get appIdInput() {
    return this._appId;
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

  // template_id - computed: false, optional: true, required: false
  private _templateId?: string; 
  public get templateId() {
    return this.getStringAttribute('template_id');
  }
  public set templateId(value: string) {
    this._templateId = value;
  }
  public resetTemplateId() {
    this._templateId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get templateIdInput() {
    return this._templateId;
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
  private _customLink = new DashboardWidgetChangeDefinitionCustomLinkList(this, "custom_link", false);
  public get customLink() {
    return this._customLink;
  }
  public putCustomLink(value: DashboardWidgetEmbeddedAppDefinitionCustomLink[] | cdktn.IResolvable) {
    this._customLink.internalValue = value;
  }
  public resetCustomLink() {
    this._customLink.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get customLinkInput(): DashboardWidgetEmbeddedAppDefinitionCustomLink[] | cdktn.IResolvable | undefined {
    return this._customLink.internalValue;
  }

  // input - computed: false, optional: true, required: false
  private _input = new DashboardWidgetEmbeddedAppDefinitionInputList(this, "input", false);
  public get input() {
    return this._input;
  }
  public putInput(value: DashboardWidgetEmbeddedAppDefinitionInput[] | cdktn.IResolvable) {
    this._input.internalValue = value;
  }
  public resetInput() {
    this._input.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get inputInput() {
    return this._input.internalValue;
  }

  // time - computed: false, optional: true, required: false
  private _time = new DashboardDefaultTimeframeOutputReference(this, "time");
  public get time() {
    return this._time;
  }
  public putTime(value: DashboardWidgetEmbeddedAppDefinitionTime) {
    this._time.internalValue = value;
  }
  public resetTime() {
    this._time.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get timeInput(): DashboardWidgetEmbeddedAppDefinitionTime | undefined {
    return this._time.internalValue;
  }
}
export interface DashboardWidgetEventStreamDefinitionTimeFixed {
  /**
  * Start time in seconds since epoch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#from Dashboard#from}
  */
  readonly from: number;
  /**
  * End time in seconds since epoch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#to Dashboard#to}
  */
  readonly to: number;
}

export function dashboardWidgetEventStreamDefinitionTimeFixedToTerraform(struct?: DashboardDefaultTimeframeFixedOutputReference | DashboardWidgetEventStreamDefinitionTimeFixed): any {
  return dashboardDefaultTimeframeFixedToTerraform(struct);
}

export function dashboardWidgetEventStreamDefinitionTimeFixedToHclTerraform(struct?: DashboardDefaultTimeframeFixedOutputReference | DashboardWidgetEventStreamDefinitionTimeFixed): any {
  return dashboardDefaultTimeframeFixedToHclTerraform(struct);
}
export interface DashboardWidgetEventStreamDefinitionTimeLive {
  /**
  * Unit of the time span. Valid values are `minute`, `hour`, `day`, `week`, `month`, `year`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#unit Dashboard#unit}
  */
  readonly unit: string;
  /**
  * Value of the time span.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#value Dashboard#value}
  */
  readonly value: number;
}

export function dashboardWidgetEventStreamDefinitionTimeLiveToTerraform(struct?: DashboardDefaultTimeframeLiveOutputReference | DashboardWidgetEventStreamDefinitionTimeLive): any {
  return dashboardDefaultTimeframeLiveToTerraform(struct);
}

export function dashboardWidgetEventStreamDefinitionTimeLiveToHclTerraform(struct?: DashboardDefaultTimeframeLiveOutputReference | DashboardWidgetEventStreamDefinitionTimeLive): any {
  return dashboardDefaultTimeframeLiveToHclTerraform(struct);
}
export interface DashboardWidgetEventStreamDefinitionTime {
  /**
  * fixed block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#fixed Dashboard#fixed}
  */
  readonly fixed?: DashboardWidgetEventStreamDefinitionTimeFixed;
  /**
  * live block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#live Dashboard#live}
  */
  readonly live?: DashboardWidgetEventStreamDefinitionTimeLive;
}

export function dashboardWidgetEventStreamDefinitionTimeToTerraform(struct?: DashboardDefaultTimeframeOutputReference | DashboardWidgetEventStreamDefinitionTime): any {
  return dashboardDefaultTimeframeToTerraform(struct);
}

export function dashboardWidgetEventStreamDefinitionTimeToHclTerraform(struct?: DashboardDefaultTimeframeOutputReference | DashboardWidgetEventStreamDefinitionTime): any {
  return dashboardDefaultTimeframeToHclTerraform(struct);
}
export interface DashboardWidgetEventStreamDefinition {
  /**
  * The description of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#description Dashboard#description}
  */
  readonly description?: string;
  /**
  * Size to use to display an event. Valid values are `s`, `l`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#event_size Dashboard#event_size}
  */
  readonly eventSize?: string;
  /**
  * Hide any portion of the widget's timeframe that is incomplete due to cost data not being available.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#hide_incomplete_cost_data Dashboard#hide_incomplete_cost_data}
  */
  readonly hideIncompleteCostData?: boolean | cdktn.IResolvable;
  /**
  * The timeframe to use when displaying the widget. Valid values are `1m`, `5m`, `10m`, `15m`, `30m`, `1h`, `4h`, `1d`, `2d`, `1w`, `1mo`, `3mo`, `6mo`, `week_to_date`, `month_to_date`, `1y`, `alert`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#live_span Dashboard#live_span}
  */
  readonly liveSpan?: string;
  /**
  * Query to filter the event stream with.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#query Dashboard#query}
  */
  readonly query: string;
  /**
  * The execution method for multi-value filters, options: `and` or `or`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#tags_execution Dashboard#tags_execution}
  */
  readonly tagsExecution?: string;
  /**
  * The title of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#title Dashboard#title}
  */
  readonly title?: string;
  /**
  * The alignment of the widget's title. Valid values are `center`, `left`, `right`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#title_align Dashboard#title_align}
  */
  readonly titleAlign?: string;
  /**
  * The size of the widget's title (defaults to 16).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#title_size Dashboard#title_size}
  */
  readonly titleSize?: string;
  /**
  * time block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#time Dashboard#time}
  */
  readonly time?: DashboardWidgetEventStreamDefinitionTime;
}

export function dashboardWidgetEventStreamDefinitionToTerraform(struct?: DashboardWidgetEventStreamDefinitionOutputReference | DashboardWidgetEventStreamDefinition): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    description: cdktn.stringToTerraform(struct!.description),
    event_size: cdktn.stringToTerraform(struct!.eventSize),
    hide_incomplete_cost_data: cdktn.booleanToTerraform(struct!.hideIncompleteCostData),
    live_span: cdktn.stringToTerraform(struct!.liveSpan),
    query: cdktn.stringToTerraform(struct!.query),
    tags_execution: cdktn.stringToTerraform(struct!.tagsExecution),
    title: cdktn.stringToTerraform(struct!.title),
    title_align: cdktn.stringToTerraform(struct!.titleAlign),
    title_size: cdktn.stringToTerraform(struct!.titleSize),
    time: dashboardDefaultTimeframeToTerraform(struct!.time),
  }
}


export function dashboardWidgetEventStreamDefinitionToHclTerraform(struct?: DashboardWidgetEventStreamDefinitionOutputReference | DashboardWidgetEventStreamDefinition): any {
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
    event_size: {
      value: cdktn.stringToHclTerraform(struct!.eventSize),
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
    query: {
      value: cdktn.stringToHclTerraform(struct!.query),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    tags_execution: {
      value: cdktn.stringToHclTerraform(struct!.tagsExecution),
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
    time: {
      value: dashboardDefaultTimeframeToHclTerraform(struct!.time),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardDefaultTimeframeList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DashboardWidgetEventStreamDefinitionOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): DashboardWidgetEventStreamDefinition | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._description !== undefined) {
      hasAnyValues = true;
      internalValueResult.description = this._description;
    }
    if (this._eventSize !== undefined) {
      hasAnyValues = true;
      internalValueResult.eventSize = this._eventSize;
    }
    if (this._hideIncompleteCostData !== undefined) {
      hasAnyValues = true;
      internalValueResult.hideIncompleteCostData = this._hideIncompleteCostData;
    }
    if (this._liveSpan !== undefined) {
      hasAnyValues = true;
      internalValueResult.liveSpan = this._liveSpan;
    }
    if (this._query !== undefined) {
      hasAnyValues = true;
      internalValueResult.query = this._query;
    }
    if (this._tagsExecution !== undefined) {
      hasAnyValues = true;
      internalValueResult.tagsExecution = this._tagsExecution;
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

  public set internalValue(value: DashboardWidgetEventStreamDefinition | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._description = undefined;
      this._eventSize = undefined;
      this._hideIncompleteCostData = undefined;
      this._liveSpan = undefined;
      this._query = undefined;
      this._tagsExecution = undefined;
      this._title = undefined;
      this._titleAlign = undefined;
      this._titleSize = undefined;
      this._time.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._description = value.description;
      this._eventSize = value.eventSize;
      this._hideIncompleteCostData = value.hideIncompleteCostData;
      this._liveSpan = value.liveSpan;
      this._query = value.query;
      this._tagsExecution = value.tagsExecution;
      this._title = value.title;
      this._titleAlign = value.titleAlign;
      this._titleSize = value.titleSize;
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

  // event_size - computed: false, optional: true, required: false
  private _eventSize?: string; 
  public get eventSize() {
    return this.getStringAttribute('event_size');
  }
  public set eventSize(value: string) {
    this._eventSize = value;
  }
  public resetEventSize() {
    this._eventSize = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get eventSizeInput() {
    return this._eventSize;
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

  // query - computed: false, optional: false, required: true
  private _query?: string; 
  public get query() {
    return this.getStringAttribute('query');
  }
  public set query(value: string) {
    this._query = value;
  }
  // Temporarily expose input value. Use with caution.
  public get queryInput() {
    return this._query;
  }

  // tags_execution - computed: false, optional: true, required: false
  private _tagsExecution?: string; 
  public get tagsExecution() {
    return this.getStringAttribute('tags_execution');
  }
  public set tagsExecution(value: string) {
    this._tagsExecution = value;
  }
  public resetTagsExecution() {
    this._tagsExecution = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tagsExecutionInput() {
    return this._tagsExecution;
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
  private _time = new DashboardDefaultTimeframeOutputReference(this, "time");
  public get time() {
    return this._time;
  }
  public putTime(value: DashboardWidgetEventStreamDefinitionTime) {
    this._time.internalValue = value;
  }
  public resetTime() {
    this._time.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get timeInput(): DashboardWidgetEventStreamDefinitionTime | undefined {
    return this._time.internalValue;
  }
}
export interface DashboardWidgetEventTimelineDefinitionTimeFixed {
  /**
  * Start time in seconds since epoch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#from Dashboard#from}
  */
  readonly from: number;
  /**
  * End time in seconds since epoch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#to Dashboard#to}
  */
  readonly to: number;
}

export function dashboardWidgetEventTimelineDefinitionTimeFixedToTerraform(struct?: DashboardDefaultTimeframeFixedOutputReference | DashboardWidgetEventTimelineDefinitionTimeFixed): any {
  return dashboardDefaultTimeframeFixedToTerraform(struct);
}

export function dashboardWidgetEventTimelineDefinitionTimeFixedToHclTerraform(struct?: DashboardDefaultTimeframeFixedOutputReference | DashboardWidgetEventTimelineDefinitionTimeFixed): any {
  return dashboardDefaultTimeframeFixedToHclTerraform(struct);
}
export interface DashboardWidgetEventTimelineDefinitionTimeLive {
  /**
  * Unit of the time span. Valid values are `minute`, `hour`, `day`, `week`, `month`, `year`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#unit Dashboard#unit}
  */
  readonly unit: string;
  /**
  * Value of the time span.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#value Dashboard#value}
  */
  readonly value: number;
}

export function dashboardWidgetEventTimelineDefinitionTimeLiveToTerraform(struct?: DashboardDefaultTimeframeLiveOutputReference | DashboardWidgetEventTimelineDefinitionTimeLive): any {
  return dashboardDefaultTimeframeLiveToTerraform(struct);
}

export function dashboardWidgetEventTimelineDefinitionTimeLiveToHclTerraform(struct?: DashboardDefaultTimeframeLiveOutputReference | DashboardWidgetEventTimelineDefinitionTimeLive): any {
  return dashboardDefaultTimeframeLiveToHclTerraform(struct);
}
export interface DashboardWidgetEventTimelineDefinitionTime {
  /**
  * fixed block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#fixed Dashboard#fixed}
  */
  readonly fixed?: DashboardWidgetEventTimelineDefinitionTimeFixed;
  /**
  * live block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#live Dashboard#live}
  */
  readonly live?: DashboardWidgetEventTimelineDefinitionTimeLive;
}

export function dashboardWidgetEventTimelineDefinitionTimeToTerraform(struct?: DashboardDefaultTimeframeOutputReference | DashboardWidgetEventTimelineDefinitionTime): any {
  return dashboardDefaultTimeframeToTerraform(struct);
}

export function dashboardWidgetEventTimelineDefinitionTimeToHclTerraform(struct?: DashboardDefaultTimeframeOutputReference | DashboardWidgetEventTimelineDefinitionTime): any {
  return dashboardDefaultTimeframeToHclTerraform(struct);
}
export interface DashboardWidgetEventTimelineDefinition {
  /**
  * The description of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#description Dashboard#description}
  */
  readonly description?: string;
  /**
  * Hide any portion of the widget's timeframe that is incomplete due to cost data not being available.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#hide_incomplete_cost_data Dashboard#hide_incomplete_cost_data}
  */
  readonly hideIncompleteCostData?: boolean | cdktn.IResolvable;
  /**
  * The timeframe to use when displaying the widget. Valid values are `1m`, `5m`, `10m`, `15m`, `30m`, `1h`, `4h`, `1d`, `2d`, `1w`, `1mo`, `3mo`, `6mo`, `week_to_date`, `month_to_date`, `1y`, `alert`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#live_span Dashboard#live_span}
  */
  readonly liveSpan?: string;
  /**
  * Query to filter the event timeline with.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#query Dashboard#query}
  */
  readonly query: string;
  /**
  * The execution method for multi-value filters, options: `and` or `or`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#tags_execution Dashboard#tags_execution}
  */
  readonly tagsExecution?: string;
  /**
  * The title of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#title Dashboard#title}
  */
  readonly title?: string;
  /**
  * The alignment of the widget's title. Valid values are `center`, `left`, `right`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#title_align Dashboard#title_align}
  */
  readonly titleAlign?: string;
  /**
  * The size of the widget's title (defaults to 16).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#title_size Dashboard#title_size}
  */
  readonly titleSize?: string;
  /**
  * time block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#time Dashboard#time}
  */
  readonly time?: DashboardWidgetEventTimelineDefinitionTime;
}

export function dashboardWidgetEventTimelineDefinitionToTerraform(struct?: DashboardWidgetEventTimelineDefinitionOutputReference | DashboardWidgetEventTimelineDefinition): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    description: cdktn.stringToTerraform(struct!.description),
    hide_incomplete_cost_data: cdktn.booleanToTerraform(struct!.hideIncompleteCostData),
    live_span: cdktn.stringToTerraform(struct!.liveSpan),
    query: cdktn.stringToTerraform(struct!.query),
    tags_execution: cdktn.stringToTerraform(struct!.tagsExecution),
    title: cdktn.stringToTerraform(struct!.title),
    title_align: cdktn.stringToTerraform(struct!.titleAlign),
    title_size: cdktn.stringToTerraform(struct!.titleSize),
    time: dashboardDefaultTimeframeToTerraform(struct!.time),
  }
}


export function dashboardWidgetEventTimelineDefinitionToHclTerraform(struct?: DashboardWidgetEventTimelineDefinitionOutputReference | DashboardWidgetEventTimelineDefinition): any {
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
    query: {
      value: cdktn.stringToHclTerraform(struct!.query),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    tags_execution: {
      value: cdktn.stringToHclTerraform(struct!.tagsExecution),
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
    time: {
      value: dashboardDefaultTimeframeToHclTerraform(struct!.time),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardDefaultTimeframeList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DashboardWidgetEventTimelineDefinitionOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): DashboardWidgetEventTimelineDefinition | undefined {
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
    if (this._query !== undefined) {
      hasAnyValues = true;
      internalValueResult.query = this._query;
    }
    if (this._tagsExecution !== undefined) {
      hasAnyValues = true;
      internalValueResult.tagsExecution = this._tagsExecution;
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

  public set internalValue(value: DashboardWidgetEventTimelineDefinition | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._description = undefined;
      this._hideIncompleteCostData = undefined;
      this._liveSpan = undefined;
      this._query = undefined;
      this._tagsExecution = undefined;
      this._title = undefined;
      this._titleAlign = undefined;
      this._titleSize = undefined;
      this._time.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._description = value.description;
      this._hideIncompleteCostData = value.hideIncompleteCostData;
      this._liveSpan = value.liveSpan;
      this._query = value.query;
      this._tagsExecution = value.tagsExecution;
      this._title = value.title;
      this._titleAlign = value.titleAlign;
      this._titleSize = value.titleSize;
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

  // query - computed: false, optional: false, required: true
  private _query?: string; 
  public get query() {
    return this.getStringAttribute('query');
  }
  public set query(value: string) {
    this._query = value;
  }
  // Temporarily expose input value. Use with caution.
  public get queryInput() {
    return this._query;
  }

  // tags_execution - computed: false, optional: true, required: false
  private _tagsExecution?: string; 
  public get tagsExecution() {
    return this.getStringAttribute('tags_execution');
  }
  public set tagsExecution(value: string) {
    this._tagsExecution = value;
  }
  public resetTagsExecution() {
    this._tagsExecution = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tagsExecutionInput() {
    return this._tagsExecution;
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
  private _time = new DashboardDefaultTimeframeOutputReference(this, "time");
  public get time() {
    return this._time;
  }
  public putTime(value: DashboardWidgetEventTimelineDefinitionTime) {
    this._time.internalValue = value;
  }
  public resetTime() {
    this._time.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get timeInput(): DashboardWidgetEventTimelineDefinitionTime | undefined {
    return this._time.internalValue;
  }
}
export interface DashboardWidgetFreeTextDefinitionTimeFixed {
  /**
  * Start time in seconds since epoch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#from Dashboard#from}
  */
  readonly from: number;
  /**
  * End time in seconds since epoch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#to Dashboard#to}
  */
  readonly to: number;
}

export function dashboardWidgetFreeTextDefinitionTimeFixedToTerraform(struct?: DashboardDefaultTimeframeFixedOutputReference | DashboardWidgetFreeTextDefinitionTimeFixed): any {
  return dashboardDefaultTimeframeFixedToTerraform(struct);
}

export function dashboardWidgetFreeTextDefinitionTimeFixedToHclTerraform(struct?: DashboardDefaultTimeframeFixedOutputReference | DashboardWidgetFreeTextDefinitionTimeFixed): any {
  return dashboardDefaultTimeframeFixedToHclTerraform(struct);
}
export interface DashboardWidgetFreeTextDefinitionTimeLive {
  /**
  * Unit of the time span. Valid values are `minute`, `hour`, `day`, `week`, `month`, `year`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#unit Dashboard#unit}
  */
  readonly unit: string;
  /**
  * Value of the time span.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#value Dashboard#value}
  */
  readonly value: number;
}

export function dashboardWidgetFreeTextDefinitionTimeLiveToTerraform(struct?: DashboardDefaultTimeframeLiveOutputReference | DashboardWidgetFreeTextDefinitionTimeLive): any {
  return dashboardDefaultTimeframeLiveToTerraform(struct);
}

export function dashboardWidgetFreeTextDefinitionTimeLiveToHclTerraform(struct?: DashboardDefaultTimeframeLiveOutputReference | DashboardWidgetFreeTextDefinitionTimeLive): any {
  return dashboardDefaultTimeframeLiveToHclTerraform(struct);
}
export interface DashboardWidgetFreeTextDefinitionTime {
  /**
  * fixed block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#fixed Dashboard#fixed}
  */
  readonly fixed?: DashboardWidgetFreeTextDefinitionTimeFixed;
  /**
  * live block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#live Dashboard#live}
  */
  readonly live?: DashboardWidgetFreeTextDefinitionTimeLive;
}

export function dashboardWidgetFreeTextDefinitionTimeToTerraform(struct?: DashboardDefaultTimeframeOutputReference | DashboardWidgetFreeTextDefinitionTime): any {
  return dashboardDefaultTimeframeToTerraform(struct);
}

export function dashboardWidgetFreeTextDefinitionTimeToHclTerraform(struct?: DashboardDefaultTimeframeOutputReference | DashboardWidgetFreeTextDefinitionTime): any {
  return dashboardDefaultTimeframeToHclTerraform(struct);
}
export interface DashboardWidgetFreeTextDefinition {
  /**
  * The background color of the text widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#background_color Dashboard#background_color}
  */
  readonly backgroundColor?: string;
  /**
  * The color of the text in the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#color Dashboard#color}
  */
  readonly color?: string;
  /**
  * The description of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#description Dashboard#description}
  */
  readonly description?: string;
  /**
  * The size of the text in the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#font_size Dashboard#font_size}
  */
  readonly fontSize?: string;
  /**
  * Hide any portion of the widget's timeframe that is incomplete due to cost data not being available.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#hide_incomplete_cost_data Dashboard#hide_incomplete_cost_data}
  */
  readonly hideIncompleteCostData?: boolean | cdktn.IResolvable;
  /**
  * The timeframe to use when displaying the widget. Valid values are `1m`, `5m`, `10m`, `15m`, `30m`, `1h`, `4h`, `1d`, `2d`, `1w`, `1mo`, `3mo`, `6mo`, `week_to_date`, `month_to_date`, `1y`, `alert`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#live_span Dashboard#live_span}
  */
  readonly liveSpan?: string;
  /**
  * The text to display in the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#text Dashboard#text}
  */
  readonly text: string;
  /**
  * The alignment of the text in the widget. Valid values are `center`, `left`, `right`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#text_align Dashboard#text_align}
  */
  readonly textAlign?: string;
  /**
  * The title of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#title Dashboard#title}
  */
  readonly title?: string;
  /**
  * The alignment of the widget's title. Valid values are `center`, `left`, `right`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#title_align Dashboard#title_align}
  */
  readonly titleAlign?: string;
  /**
  * The size of the widget's title (defaults to 16).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#title_size Dashboard#title_size}
  */
  readonly titleSize?: string;
  /**
  * time block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#time Dashboard#time}
  */
  readonly time?: DashboardWidgetFreeTextDefinitionTime;
}

export function dashboardWidgetFreeTextDefinitionToTerraform(struct?: DashboardWidgetFreeTextDefinitionOutputReference | DashboardWidgetFreeTextDefinition): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    background_color: cdktn.stringToTerraform(struct!.backgroundColor),
    color: cdktn.stringToTerraform(struct!.color),
    description: cdktn.stringToTerraform(struct!.description),
    font_size: cdktn.stringToTerraform(struct!.fontSize),
    hide_incomplete_cost_data: cdktn.booleanToTerraform(struct!.hideIncompleteCostData),
    live_span: cdktn.stringToTerraform(struct!.liveSpan),
    text: cdktn.stringToTerraform(struct!.text),
    text_align: cdktn.stringToTerraform(struct!.textAlign),
    title: cdktn.stringToTerraform(struct!.title),
    title_align: cdktn.stringToTerraform(struct!.titleAlign),
    title_size: cdktn.stringToTerraform(struct!.titleSize),
    time: dashboardDefaultTimeframeToTerraform(struct!.time),
  }
}


export function dashboardWidgetFreeTextDefinitionToHclTerraform(struct?: DashboardWidgetFreeTextDefinitionOutputReference | DashboardWidgetFreeTextDefinition): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    background_color: {
      value: cdktn.stringToHclTerraform(struct!.backgroundColor),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    color: {
      value: cdktn.stringToHclTerraform(struct!.color),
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
    font_size: {
      value: cdktn.stringToHclTerraform(struct!.fontSize),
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
    text: {
      value: cdktn.stringToHclTerraform(struct!.text),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    text_align: {
      value: cdktn.stringToHclTerraform(struct!.textAlign),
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
    time: {
      value: dashboardDefaultTimeframeToHclTerraform(struct!.time),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardDefaultTimeframeList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DashboardWidgetFreeTextDefinitionOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): DashboardWidgetFreeTextDefinition | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._backgroundColor !== undefined) {
      hasAnyValues = true;
      internalValueResult.backgroundColor = this._backgroundColor;
    }
    if (this._color !== undefined) {
      hasAnyValues = true;
      internalValueResult.color = this._color;
    }
    if (this._description !== undefined) {
      hasAnyValues = true;
      internalValueResult.description = this._description;
    }
    if (this._fontSize !== undefined) {
      hasAnyValues = true;
      internalValueResult.fontSize = this._fontSize;
    }
    if (this._hideIncompleteCostData !== undefined) {
      hasAnyValues = true;
      internalValueResult.hideIncompleteCostData = this._hideIncompleteCostData;
    }
    if (this._liveSpan !== undefined) {
      hasAnyValues = true;
      internalValueResult.liveSpan = this._liveSpan;
    }
    if (this._text !== undefined) {
      hasAnyValues = true;
      internalValueResult.text = this._text;
    }
    if (this._textAlign !== undefined) {
      hasAnyValues = true;
      internalValueResult.textAlign = this._textAlign;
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

  public set internalValue(value: DashboardWidgetFreeTextDefinition | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._backgroundColor = undefined;
      this._color = undefined;
      this._description = undefined;
      this._fontSize = undefined;
      this._hideIncompleteCostData = undefined;
      this._liveSpan = undefined;
      this._text = undefined;
      this._textAlign = undefined;
      this._title = undefined;
      this._titleAlign = undefined;
      this._titleSize = undefined;
      this._time.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._backgroundColor = value.backgroundColor;
      this._color = value.color;
      this._description = value.description;
      this._fontSize = value.fontSize;
      this._hideIncompleteCostData = value.hideIncompleteCostData;
      this._liveSpan = value.liveSpan;
      this._text = value.text;
      this._textAlign = value.textAlign;
      this._title = value.title;
      this._titleAlign = value.titleAlign;
      this._titleSize = value.titleSize;
      this._time.internalValue = value.time;
    }
  }

  // background_color - computed: false, optional: true, required: false
  private _backgroundColor?: string; 
  public get backgroundColor() {
    return this.getStringAttribute('background_color');
  }
  public set backgroundColor(value: string) {
    this._backgroundColor = value;
  }
  public resetBackgroundColor() {
    this._backgroundColor = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get backgroundColorInput() {
    return this._backgroundColor;
  }

  // color - computed: false, optional: true, required: false
  private _color?: string; 
  public get color() {
    return this.getStringAttribute('color');
  }
  public set color(value: string) {
    this._color = value;
  }
  public resetColor() {
    this._color = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get colorInput() {
    return this._color;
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

  // font_size - computed: false, optional: true, required: false
  private _fontSize?: string; 
  public get fontSize() {
    return this.getStringAttribute('font_size');
  }
  public set fontSize(value: string) {
    this._fontSize = value;
  }
  public resetFontSize() {
    this._fontSize = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get fontSizeInput() {
    return this._fontSize;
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

  // text - computed: false, optional: false, required: true
  private _text?: string; 
  public get text() {
    return this.getStringAttribute('text');
  }
  public set text(value: string) {
    this._text = value;
  }
  // Temporarily expose input value. Use with caution.
  public get textInput() {
    return this._text;
  }

  // text_align - computed: false, optional: true, required: false
  private _textAlign?: string; 
  public get textAlign() {
    return this.getStringAttribute('text_align');
  }
  public set textAlign(value: string) {
    this._textAlign = value;
  }
  public resetTextAlign() {
    this._textAlign = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get textAlignInput() {
    return this._textAlign;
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
  private _time = new DashboardDefaultTimeframeOutputReference(this, "time");
  public get time() {
    return this._time;
  }
  public putTime(value: DashboardWidgetFreeTextDefinitionTime) {
    this._time.internalValue = value;
  }
  public resetTime() {
    this._time.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get timeInput(): DashboardWidgetFreeTextDefinitionTime | undefined {
    return this._time.internalValue;
  }
}
export interface DashboardWidgetFunnelDefinitionRequestQueryStep {
  /**
  * The facet of the step.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#facet Dashboard#facet}
  */
  readonly facet: string;
  /**
  * The value of the step.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#value Dashboard#value}
  */
  readonly value: string;
}

export function dashboardWidgetFunnelDefinitionRequestQueryStepToTerraform(struct?: DashboardWidgetFunnelDefinitionRequestQueryStep | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    facet: cdktn.stringToTerraform(struct!.facet),
    value: cdktn.stringToTerraform(struct!.value),
  }
}


export function dashboardWidgetFunnelDefinitionRequestQueryStepToHclTerraform(struct?: DashboardWidgetFunnelDefinitionRequestQueryStep | cdktn.IResolvable): any {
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

export class DashboardWidgetFunnelDefinitionRequestQueryStepOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DashboardWidgetFunnelDefinitionRequestQueryStep | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._facet !== undefined) {
      hasAnyValues = true;
      internalValueResult.facet = this._facet;
    }
    if (this._value !== undefined) {
      hasAnyValues = true;
      internalValueResult.value = this._value;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DashboardWidgetFunnelDefinitionRequestQueryStep | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._facet = undefined;
      this._value = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._facet = value.facet;
      this._value = value.value;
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

  // value - computed: false, optional: false, required: true
  private _value?: string; 
  public get value() {
    return this.getStringAttribute('value');
  }
  public set value(value: string) {
    this._value = value;
  }
  // Temporarily expose input value. Use with caution.
  public get valueInput() {
    return this._value;
  }
}

export class DashboardWidgetFunnelDefinitionRequestQueryStepList extends cdktn.ComplexList {
  public internalValue? : DashboardWidgetFunnelDefinitionRequestQueryStep[] | cdktn.IResolvable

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
  public get(index: number): DashboardWidgetFunnelDefinitionRequestQueryStepOutputReference {
    return new DashboardWidgetFunnelDefinitionRequestQueryStepOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DashboardWidgetFunnelDefinitionRequestQuery {
  /**
  * The data source for funnel queries. Valid values are `rum`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#data_source Dashboard#data_source}
  */
  readonly dataSource: string;
  /**
  * The widget query.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#query_string Dashboard#query_string}
  */
  readonly queryString: string;
  /**
  * step block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#step Dashboard#step}
  */
  readonly step?: DashboardWidgetFunnelDefinitionRequestQueryStep[] | cdktn.IResolvable;
}

export function dashboardWidgetFunnelDefinitionRequestQueryToTerraform(struct?: DashboardWidgetFunnelDefinitionRequestQueryOutputReference | DashboardWidgetFunnelDefinitionRequestQuery): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    data_source: cdktn.stringToTerraform(struct!.dataSource),
    query_string: cdktn.stringToTerraform(struct!.queryString),
    step: cdktn.listMapper(dashboardWidgetFunnelDefinitionRequestQueryStepToTerraform, true)(struct!.step),
  }
}


export function dashboardWidgetFunnelDefinitionRequestQueryToHclTerraform(struct?: DashboardWidgetFunnelDefinitionRequestQueryOutputReference | DashboardWidgetFunnelDefinitionRequestQuery): any {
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
    query_string: {
      value: cdktn.stringToHclTerraform(struct!.queryString),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    step: {
      value: cdktn.listMapperHcl(dashboardWidgetFunnelDefinitionRequestQueryStepToHclTerraform, true)(struct!.step),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetFunnelDefinitionRequestQueryStepList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DashboardWidgetFunnelDefinitionRequestQueryOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): DashboardWidgetFunnelDefinitionRequestQuery | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._dataSource !== undefined) {
      hasAnyValues = true;
      internalValueResult.dataSource = this._dataSource;
    }
    if (this._queryString !== undefined) {
      hasAnyValues = true;
      internalValueResult.queryString = this._queryString;
    }
    if (this._step?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.step = this._step?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DashboardWidgetFunnelDefinitionRequestQuery | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._dataSource = undefined;
      this._queryString = undefined;
      this._step.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._dataSource = value.dataSource;
      this._queryString = value.queryString;
      this._step.internalValue = value.step;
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

  // query_string - computed: false, optional: false, required: true
  private _queryString?: string; 
  public get queryString() {
    return this.getStringAttribute('query_string');
  }
  public set queryString(value: string) {
    this._queryString = value;
  }
  // Temporarily expose input value. Use with caution.
  public get queryStringInput() {
    return this._queryString;
  }

  // step - computed: false, optional: true, required: false
  private _step = new DashboardWidgetFunnelDefinitionRequestQueryStepList(this, "step", false);
  public get step() {
    return this._step;
  }
  public putStep(value: DashboardWidgetFunnelDefinitionRequestQueryStep[] | cdktn.IResolvable) {
    this._step.internalValue = value;
  }
  public resetStep() {
    this._step.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get stepInput() {
    return this._step.internalValue;
  }
}
export interface DashboardWidgetFunnelDefinitionRequest {
  /**
  * query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#query Dashboard#query}
  */
  readonly query: DashboardWidgetFunnelDefinitionRequestQuery;
}

export function dashboardWidgetFunnelDefinitionRequestToTerraform(struct?: DashboardWidgetFunnelDefinitionRequestOutputReference | DashboardWidgetFunnelDefinitionRequest): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    query: dashboardWidgetFunnelDefinitionRequestQueryToTerraform(struct!.query),
  }
}


export function dashboardWidgetFunnelDefinitionRequestToHclTerraform(struct?: DashboardWidgetFunnelDefinitionRequestOutputReference | DashboardWidgetFunnelDefinitionRequest): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    query: {
      value: dashboardWidgetFunnelDefinitionRequestQueryToHclTerraform(struct!.query),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetFunnelDefinitionRequestQueryList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DashboardWidgetFunnelDefinitionRequestOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): DashboardWidgetFunnelDefinitionRequest | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._query?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.query = this._query?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DashboardWidgetFunnelDefinitionRequest | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._query.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._query.internalValue = value.query;
    }
  }

  // query - computed: false, optional: false, required: true
  private _query = new DashboardWidgetFunnelDefinitionRequestQueryOutputReference(this, "query");
  public get query() {
    return this._query;
  }
  public putQuery(value: DashboardWidgetFunnelDefinitionRequestQuery) {
    this._query.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get queryInput() {
    return this._query.internalValue;
  }
}
export interface DashboardWidgetFunnelDefinitionTimeFixed {
  /**
  * Start time in seconds since epoch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#from Dashboard#from}
  */
  readonly from: number;
  /**
  * End time in seconds since epoch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#to Dashboard#to}
  */
  readonly to: number;
}

export function dashboardWidgetFunnelDefinitionTimeFixedToTerraform(struct?: DashboardDefaultTimeframeFixedOutputReference | DashboardWidgetFunnelDefinitionTimeFixed): any {
  return dashboardDefaultTimeframeFixedToTerraform(struct);
}

export function dashboardWidgetFunnelDefinitionTimeFixedToHclTerraform(struct?: DashboardDefaultTimeframeFixedOutputReference | DashboardWidgetFunnelDefinitionTimeFixed): any {
  return dashboardDefaultTimeframeFixedToHclTerraform(struct);
}
export interface DashboardWidgetFunnelDefinitionTimeLive {
  /**
  * Unit of the time span. Valid values are `minute`, `hour`, `day`, `week`, `month`, `year`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#unit Dashboard#unit}
  */
  readonly unit: string;
  /**
  * Value of the time span.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#value Dashboard#value}
  */
  readonly value: number;
}

export function dashboardWidgetFunnelDefinitionTimeLiveToTerraform(struct?: DashboardDefaultTimeframeLiveOutputReference | DashboardWidgetFunnelDefinitionTimeLive): any {
  return dashboardDefaultTimeframeLiveToTerraform(struct);
}

export function dashboardWidgetFunnelDefinitionTimeLiveToHclTerraform(struct?: DashboardDefaultTimeframeLiveOutputReference | DashboardWidgetFunnelDefinitionTimeLive): any {
  return dashboardDefaultTimeframeLiveToHclTerraform(struct);
}
export interface DashboardWidgetFunnelDefinitionTime {
  /**
  * fixed block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#fixed Dashboard#fixed}
  */
  readonly fixed?: DashboardWidgetFunnelDefinitionTimeFixed;
  /**
  * live block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#live Dashboard#live}
  */
  readonly live?: DashboardWidgetFunnelDefinitionTimeLive;
}

export function dashboardWidgetFunnelDefinitionTimeToTerraform(struct?: DashboardDefaultTimeframeOutputReference | DashboardWidgetFunnelDefinitionTime): any {
  return dashboardDefaultTimeframeToTerraform(struct);
}

export function dashboardWidgetFunnelDefinitionTimeToHclTerraform(struct?: DashboardDefaultTimeframeOutputReference | DashboardWidgetFunnelDefinitionTime): any {
  return dashboardDefaultTimeframeToHclTerraform(struct);
}
export interface DashboardWidgetFunnelDefinition {
  /**
  * The description of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#description Dashboard#description}
  */
  readonly description?: string;
  /**
  * Display mode for grouped funnel results. Valid values are `stacked`, `side_by_side`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#grouped_display Dashboard#grouped_display}
  */
  readonly groupedDisplay?: string;
  /**
  * Hide any portion of the widget's timeframe that is incomplete due to cost data not being available.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#hide_incomplete_cost_data Dashboard#hide_incomplete_cost_data}
  */
  readonly hideIncompleteCostData?: boolean | cdktn.IResolvable;
  /**
  * The timeframe to use when displaying the widget. Valid values are `1m`, `5m`, `10m`, `15m`, `30m`, `1h`, `4h`, `1d`, `2d`, `1w`, `1mo`, `3mo`, `6mo`, `week_to_date`, `month_to_date`, `1y`, `alert`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#live_span Dashboard#live_span}
  */
  readonly liveSpan?: string;
  /**
  * The title of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#title Dashboard#title}
  */
  readonly title?: string;
  /**
  * The alignment of the widget's title. Valid values are `center`, `left`, `right`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#title_align Dashboard#title_align}
  */
  readonly titleAlign?: string;
  /**
  * The size of the widget's title (defaults to 16).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#title_size Dashboard#title_size}
  */
  readonly titleSize?: string;
  /**
  * request block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#request Dashboard#request}
  */
  readonly request?: DashboardWidgetFunnelDefinitionRequest;
  /**
  * time block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#time Dashboard#time}
  */
  readonly time?: DashboardWidgetFunnelDefinitionTime;
}

export function dashboardWidgetFunnelDefinitionToTerraform(struct?: DashboardWidgetFunnelDefinitionOutputReference | DashboardWidgetFunnelDefinition): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    description: cdktn.stringToTerraform(struct!.description),
    grouped_display: cdktn.stringToTerraform(struct!.groupedDisplay),
    hide_incomplete_cost_data: cdktn.booleanToTerraform(struct!.hideIncompleteCostData),
    live_span: cdktn.stringToTerraform(struct!.liveSpan),
    title: cdktn.stringToTerraform(struct!.title),
    title_align: cdktn.stringToTerraform(struct!.titleAlign),
    title_size: cdktn.stringToTerraform(struct!.titleSize),
    request: dashboardWidgetFunnelDefinitionRequestToTerraform(struct!.request),
    time: dashboardDefaultTimeframeToTerraform(struct!.time),
  }
}


export function dashboardWidgetFunnelDefinitionToHclTerraform(struct?: DashboardWidgetFunnelDefinitionOutputReference | DashboardWidgetFunnelDefinition): any {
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
    grouped_display: {
      value: cdktn.stringToHclTerraform(struct!.groupedDisplay),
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
      value: dashboardWidgetFunnelDefinitionRequestToHclTerraform(struct!.request),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetFunnelDefinitionRequestList",
    },
    time: {
      value: dashboardDefaultTimeframeToHclTerraform(struct!.time),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardDefaultTimeframeList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DashboardWidgetFunnelDefinitionOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): DashboardWidgetFunnelDefinition | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._description !== undefined) {
      hasAnyValues = true;
      internalValueResult.description = this._description;
    }
    if (this._groupedDisplay !== undefined) {
      hasAnyValues = true;
      internalValueResult.groupedDisplay = this._groupedDisplay;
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

  public set internalValue(value: DashboardWidgetFunnelDefinition | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._description = undefined;
      this._groupedDisplay = undefined;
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
      this._groupedDisplay = value.groupedDisplay;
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

  // grouped_display - computed: false, optional: true, required: false
  private _groupedDisplay?: string; 
  public get groupedDisplay() {
    return this.getStringAttribute('grouped_display');
  }
  public set groupedDisplay(value: string) {
    this._groupedDisplay = value;
  }
  public resetGroupedDisplay() {
    this._groupedDisplay = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get groupedDisplayInput() {
    return this._groupedDisplay;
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

  // request - computed: false, optional: true, required: false
  private _request = new DashboardWidgetFunnelDefinitionRequestOutputReference(this, "request");
  public get request() {
    return this._request;
  }
  public putRequest(value: DashboardWidgetFunnelDefinitionRequest) {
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
  private _time = new DashboardDefaultTimeframeOutputReference(this, "time");
  public get time() {
    return this._time;
  }
  public putTime(value: DashboardWidgetFunnelDefinitionTime) {
    this._time.internalValue = value;
  }
  public resetTime() {
    this._time.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get timeInput(): DashboardWidgetFunnelDefinitionTime | undefined {
    return this._time.internalValue;
  }
}
export interface DashboardWidgetGeomapDefinitionCustomLink {
  /**
  * The flag for toggling context menu link visibility.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#is_hidden Dashboard#is_hidden}
  */
  readonly isHidden?: boolean | cdktn.IResolvable;
  /**
  * The label for the custom link URL. Keep the label short and descriptive. Use metrics and tags as variables.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#label Dashboard#label}
  */
  readonly label?: string;
  /**
  * The URL of the custom link. URL must include `http` or `https`. A relative URL must start with `/`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#link Dashboard#link}
  */
  readonly link?: string;
  /**
  * The label ID that refers to a context menu link. Can be `logs`, `hosts`, `traces`, `profiles`, `processes`, `containers`, or `rum`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#override_label Dashboard#override_label}
  */
  readonly overrideLabel?: string;
}

export function dashboardWidgetGeomapDefinitionCustomLinkToTerraform(struct?: DashboardWidgetGeomapDefinitionCustomLink | cdktn.IResolvable): any {
  return dashboardWidgetChangeDefinitionCustomLinkToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionCustomLinkToHclTerraform(struct?: DashboardWidgetGeomapDefinitionCustomLink | cdktn.IResolvable): any {
  return dashboardWidgetChangeDefinitionCustomLinkToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestFormulaCellDisplayModeOptions {
  /**
  * The type of trend line to display. Valid values are `area`, `line`, and `bars`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#trend_type Dashboard#trend_type}
  */
  readonly trendType?: string;
  /**
  * The scale of the y-axis. Valid values are `shared` and `independent`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#y_scale Dashboard#y_scale}
  */
  readonly yScale?: string;
}

export function dashboardWidgetGeomapDefinitionRequestFormulaCellDisplayModeOptionsToTerraform(struct?: DashboardWidgetChangeDefinitionRequestFormulaCellDisplayModeOptionsOutputReference | DashboardWidgetGeomapDefinitionRequestFormulaCellDisplayModeOptions): any {
  return dashboardWidgetChangeDefinitionRequestFormulaCellDisplayModeOptionsToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestFormulaCellDisplayModeOptionsToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestFormulaCellDisplayModeOptionsOutputReference | DashboardWidgetGeomapDefinitionRequestFormulaCellDisplayModeOptions): any {
  return dashboardWidgetChangeDefinitionRequestFormulaCellDisplayModeOptionsToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestFormulaConditionalFormats {
  /**
  * The comparator to use. Valid values are `=`, `>`, `>=`, `<`, `<=`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#comparator Dashboard#comparator}
  */
  readonly comparator: string;
  /**
  * The color palette to apply to the background, same values available as palette.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#custom_bg_color Dashboard#custom_bg_color}
  */
  readonly customBgColor?: string;
  /**
  * The color palette to apply to the foreground, same values available as palette.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#custom_fg_color Dashboard#custom_fg_color}
  */
  readonly customFgColor?: string;
  /**
  * Setting this to True hides values.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#hide_value Dashboard#hide_value}
  */
  readonly hideValue?: boolean | cdktn.IResolvable;
  /**
  * Displays an image as the background.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#image_url Dashboard#image_url}
  */
  readonly imageUrl?: string;
  /**
  * The metric from the request to correlate with this conditional format.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#metric Dashboard#metric}
  */
  readonly metric?: string;
  /**
  * The color palette to apply. Valid values are `blue`, `custom_bg`, `custom_image`, `custom_text`, `gray_on_white`, `grey`, `green`, `orange`, `red`, `red_on_white`, `white_on_gray`, `white_on_green`, `green_on_white`, `white_on_red`, `white_on_yellow`, `yellow_on_white`, `black_on_light_yellow`, `black_on_light_green`, `black_on_light_red`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#palette Dashboard#palette}
  */
  readonly palette: string;
  /**
  * Defines the displayed timeframe.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#timeframe Dashboard#timeframe}
  */
  readonly timeframe?: string;
  /**
  * A value for the comparator.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#value Dashboard#value}
  */
  readonly value: number;
}

export function dashboardWidgetGeomapDefinitionRequestFormulaConditionalFormatsToTerraform(struct?: DashboardWidgetGeomapDefinitionRequestFormulaConditionalFormats | cdktn.IResolvable): any {
  return dashboardWidgetHostmapDefinitionRequestConditionalFormatsToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestFormulaConditionalFormatsToHclTerraform(struct?: DashboardWidgetGeomapDefinitionRequestFormulaConditionalFormats | cdktn.IResolvable): any {
  return dashboardWidgetHostmapDefinitionRequestConditionalFormatsToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestFormulaLimit {
  /**
  * The number of results to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#count Dashboard#count}
  */
  readonly count?: number;
  /**
  * The direction of the sort. Valid values are `asc`, `desc`. Defaults to `"desc"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#order Dashboard#order}
  */
  readonly order?: string;
}

export function dashboardWidgetGeomapDefinitionRequestFormulaLimitToTerraform(struct?: DashboardWidgetChangeDefinitionRequestFormulaLimitOutputReference | DashboardWidgetGeomapDefinitionRequestFormulaLimit): any {
  return dashboardWidgetChangeDefinitionRequestFormulaLimitToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestFormulaLimitToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestFormulaLimitOutputReference | DashboardWidgetGeomapDefinitionRequestFormulaLimit): any {
  return dashboardWidgetChangeDefinitionRequestFormulaLimitToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestFormulaNumberFormatUnitCanonical {
  /**
  * per unit name. If you want to represent megabytes/s, you set 'unit_name' = 'megabyte' and 'per_unit_name = 'second'
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#per_unit_name Dashboard#per_unit_name}
  */
  readonly perUnitName?: string;
  /**
  * Unit name. It should be in singular form ('megabyte' and not 'megabytes')
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#unit_name Dashboard#unit_name}
  */
  readonly unitName?: string;
}

export function dashboardWidgetGeomapDefinitionRequestFormulaNumberFormatUnitCanonicalToTerraform(struct?: DashboardWidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalOutputReference | DashboardWidgetGeomapDefinitionRequestFormulaNumberFormatUnitCanonical): any {
  return dashboardWidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestFormulaNumberFormatUnitCanonicalToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalOutputReference | DashboardWidgetGeomapDefinitionRequestFormulaNumberFormatUnitCanonical): any {
  return dashboardWidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestFormulaNumberFormatUnitCustom {
  /**
  * Unit label
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#label Dashboard#label}
  */
  readonly label: string;
}

export function dashboardWidgetGeomapDefinitionRequestFormulaNumberFormatUnitCustomToTerraform(struct?: DashboardWidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomOutputReference | DashboardWidgetGeomapDefinitionRequestFormulaNumberFormatUnitCustom): any {
  return dashboardWidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestFormulaNumberFormatUnitCustomToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomOutputReference | DashboardWidgetGeomapDefinitionRequestFormulaNumberFormatUnitCustom): any {
  return dashboardWidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestFormulaNumberFormatUnit {
  /**
  * canonical block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#canonical Dashboard#canonical}
  */
  readonly canonical?: DashboardWidgetGeomapDefinitionRequestFormulaNumberFormatUnitCanonical;
  /**
  * custom block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#custom Dashboard#custom}
  */
  readonly custom?: DashboardWidgetGeomapDefinitionRequestFormulaNumberFormatUnitCustom;
}

export function dashboardWidgetGeomapDefinitionRequestFormulaNumberFormatUnitToTerraform(struct?: DashboardWidgetChangeDefinitionRequestFormulaNumberFormatUnitOutputReference | DashboardWidgetGeomapDefinitionRequestFormulaNumberFormatUnit): any {
  return dashboardWidgetChangeDefinitionRequestFormulaNumberFormatUnitToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestFormulaNumberFormatUnitToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestFormulaNumberFormatUnitOutputReference | DashboardWidgetGeomapDefinitionRequestFormulaNumberFormatUnit): any {
  return dashboardWidgetChangeDefinitionRequestFormulaNumberFormatUnitToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestFormulaNumberFormatUnitScale {
  /**
  * The name of the unit.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#unit_name Dashboard#unit_name}
  */
  readonly unitName: string;
}

export function dashboardWidgetGeomapDefinitionRequestFormulaNumberFormatUnitScaleToTerraform(struct?: DashboardWidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleOutputReference | DashboardWidgetGeomapDefinitionRequestFormulaNumberFormatUnitScale): any {
  return dashboardWidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestFormulaNumberFormatUnitScaleToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleOutputReference | DashboardWidgetGeomapDefinitionRequestFormulaNumberFormatUnitScale): any {
  return dashboardWidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestFormulaNumberFormat {
  /**
  * unit block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#unit Dashboard#unit}
  */
  readonly unit: DashboardWidgetGeomapDefinitionRequestFormulaNumberFormatUnit;
  /**
  * unit_scale block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#unit_scale Dashboard#unit_scale}
  */
  readonly unitScale?: DashboardWidgetGeomapDefinitionRequestFormulaNumberFormatUnitScale;
}

export function dashboardWidgetGeomapDefinitionRequestFormulaNumberFormatToTerraform(struct?: DashboardWidgetChangeDefinitionRequestFormulaNumberFormatOutputReference | DashboardWidgetGeomapDefinitionRequestFormulaNumberFormat): any {
  return dashboardWidgetChangeDefinitionRequestFormulaNumberFormatToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestFormulaNumberFormatToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestFormulaNumberFormatOutputReference | DashboardWidgetGeomapDefinitionRequestFormulaNumberFormat): any {
  return dashboardWidgetChangeDefinitionRequestFormulaNumberFormatToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestFormulaStyle {
  /**
  * The color palette used to display the formula. A guide to the available color palettes can be found at https://docs.datadoghq.com/dashboards/guide/widget_colors.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#palette Dashboard#palette}
  */
  readonly palette?: string;
  /**
  * Index specifying which color to use within the palette.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#palette_index Dashboard#palette_index}
  */
  readonly paletteIndex?: number;
}

export function dashboardWidgetGeomapDefinitionRequestFormulaStyleToTerraform(struct?: DashboardWidgetChangeDefinitionRequestFormulaStyleOutputReference | DashboardWidgetGeomapDefinitionRequestFormulaStyle): any {
  return dashboardWidgetChangeDefinitionRequestFormulaStyleToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestFormulaStyleToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestFormulaStyleOutputReference | DashboardWidgetGeomapDefinitionRequestFormulaStyle): any {
  return dashboardWidgetChangeDefinitionRequestFormulaStyleToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestFormula {
  /**
  * An expression alias.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#alias Dashboard#alias}
  */
  readonly alias?: string;
  /**
  * A list of display modes for each table cell. Valid values are `number`, `bar`, and `trend`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#cell_display_mode Dashboard#cell_display_mode}
  */
  readonly cellDisplayMode?: string;
  /**
  * A string expression built from queries, formulas, and functions.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#formula_expression Dashboard#formula_expression}
  */
  readonly formulaExpression: string;
  /**
  * cell_display_mode_options block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#cell_display_mode_options Dashboard#cell_display_mode_options}
  */
  readonly cellDisplayModeOptions?: DashboardWidgetGeomapDefinitionRequestFormulaCellDisplayModeOptions;
  /**
  * conditional_formats block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#conditional_formats Dashboard#conditional_formats}
  */
  readonly conditionalFormats?: DashboardWidgetGeomapDefinitionRequestFormulaConditionalFormats[] | cdktn.IResolvable;
  /**
  * limit block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#limit Dashboard#limit}
  */
  readonly limit?: DashboardWidgetGeomapDefinitionRequestFormulaLimit;
  /**
  * number_format block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#number_format Dashboard#number_format}
  */
  readonly numberFormat?: DashboardWidgetGeomapDefinitionRequestFormulaNumberFormat;
  /**
  * style block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#style Dashboard#style}
  */
  readonly style?: DashboardWidgetGeomapDefinitionRequestFormulaStyle;
}

export function dashboardWidgetGeomapDefinitionRequestFormulaToTerraform(struct?: DashboardWidgetGeomapDefinitionRequestFormula | cdktn.IResolvable): any {
  return dashboardWidgetChangeDefinitionRequestFormulaToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestFormulaToHclTerraform(struct?: DashboardWidgetGeomapDefinitionRequestFormula | cdktn.IResolvable): any {
  return dashboardWidgetChangeDefinitionRequestFormulaToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestLogQueryComputeQuery {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#aggregation Dashboard#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#facet Dashboard#facet}
  */
  readonly facet?: string;
  /**
  * Define the time interval in seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#interval Dashboard#interval}
  */
  readonly interval?: number;
}

export function dashboardWidgetGeomapDefinitionRequestLogQueryComputeQueryToTerraform(struct?: DashboardWidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | DashboardWidgetGeomapDefinitionRequestLogQueryComputeQuery): any {
  return dashboardWidgetChangeDefinitionRequestApmQueryComputeQueryToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestLogQueryComputeQueryToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | DashboardWidgetGeomapDefinitionRequestLogQueryComputeQuery): any {
  return dashboardWidgetChangeDefinitionRequestApmQueryComputeQueryToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestLogQueryGroupBySortQuery {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#aggregation Dashboard#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#facet Dashboard#facet}
  */
  readonly facet?: string;
  /**
  * Widget sorting methods. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#order Dashboard#order}
  */
  readonly order: string;
}

export function dashboardWidgetGeomapDefinitionRequestLogQueryGroupBySortQueryToTerraform(struct?: DashboardWidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | DashboardWidgetGeomapDefinitionRequestLogQueryGroupBySortQuery): any {
  return dashboardWidgetChangeDefinitionRequestApmQueryGroupBySortQueryToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestLogQueryGroupBySortQueryToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | DashboardWidgetGeomapDefinitionRequestLogQueryGroupBySortQuery): any {
  return dashboardWidgetChangeDefinitionRequestApmQueryGroupBySortQueryToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestLogQueryGroupBy {
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#facet Dashboard#facet}
  */
  readonly facet?: string;
  /**
  * The maximum number of items in the group.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#limit Dashboard#limit}
  */
  readonly limit?: number;
  /**
  * sort_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#sort_query Dashboard#sort_query}
  */
  readonly sortQuery?: DashboardWidgetGeomapDefinitionRequestLogQueryGroupBySortQuery;
}

export function dashboardWidgetGeomapDefinitionRequestLogQueryGroupByToTerraform(struct?: DashboardWidgetGeomapDefinitionRequestLogQueryGroupBy | cdktn.IResolvable): any {
  return dashboardWidgetChangeDefinitionRequestApmQueryGroupByToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestLogQueryGroupByToHclTerraform(struct?: DashboardWidgetGeomapDefinitionRequestLogQueryGroupBy | cdktn.IResolvable): any {
  return dashboardWidgetChangeDefinitionRequestApmQueryGroupByToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestLogQueryMultiCompute {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#aggregation Dashboard#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#facet Dashboard#facet}
  */
  readonly facet?: string;
  /**
  * Define the time interval in seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#interval Dashboard#interval}
  */
  readonly interval?: number;
}

export function dashboardWidgetGeomapDefinitionRequestLogQueryMultiComputeToTerraform(struct?: DashboardWidgetGeomapDefinitionRequestLogQueryMultiCompute | cdktn.IResolvable): any {
  return dashboardWidgetChangeDefinitionRequestApmQueryMultiComputeToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestLogQueryMultiComputeToHclTerraform(struct?: DashboardWidgetGeomapDefinitionRequestLogQueryMultiCompute | cdktn.IResolvable): any {
  return dashboardWidgetChangeDefinitionRequestApmQueryMultiComputeToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestLogQuery {
  /**
  * A comma separated-list of index names. Use `*` to query all indexes at once. [Multiple Indexes](https://docs.datadoghq.com/logs/indexes/#multiple-indexes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#index Dashboard#index}
  */
  readonly index: string;
  /**
  * The search query to use.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#search_query Dashboard#search_query}
  */
  readonly searchQuery?: string;
  /**
  * compute_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#compute_query Dashboard#compute_query}
  */
  readonly computeQuery?: DashboardWidgetGeomapDefinitionRequestLogQueryComputeQuery;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#group_by Dashboard#group_by}
  */
  readonly groupBy?: DashboardWidgetGeomapDefinitionRequestLogQueryGroupBy[] | cdktn.IResolvable;
  /**
  * multi_compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#multi_compute Dashboard#multi_compute}
  */
  readonly multiCompute?: DashboardWidgetGeomapDefinitionRequestLogQueryMultiCompute[] | cdktn.IResolvable;
}

export function dashboardWidgetGeomapDefinitionRequestLogQueryToTerraform(struct?: DashboardWidgetChangeDefinitionRequestApmQueryOutputReference | DashboardWidgetGeomapDefinitionRequestLogQuery): any {
  return dashboardWidgetChangeDefinitionRequestApmQueryToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestLogQueryToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestApmQueryOutputReference | DashboardWidgetGeomapDefinitionRequestLogQuery): any {
  return dashboardWidgetChangeDefinitionRequestApmQueryToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestQueryApmDependencyStatsQuery {
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#cross_org_uuids Dashboard#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for APM Dependency Stats queries. Valid values are `apm_dependency_stats`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#data_source Dashboard#data_source}
  */
  readonly dataSource: string;
  /**
  * APM environment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#env Dashboard#env}
  */
  readonly env: string;
  /**
  * Determines whether stats for upstream or downstream dependencies should be queried.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#is_upstream Dashboard#is_upstream}
  */
  readonly isUpstream?: boolean | cdktn.IResolvable;
  /**
  * The name of query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#name Dashboard#name}
  */
  readonly name: string;
  /**
  * Name of operation on service.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#operation_name Dashboard#operation_name}
  */
  readonly operationName: string;
  /**
  * The name of the second primary tag used within APM; required when `primary_tag_value` is specified. See https://docs.datadoghq.com/tracing/guide/setting_primary_tags_to_scope/#add-a-second-primary-tag-in-datadog.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#primary_tag_name Dashboard#primary_tag_name}
  */
  readonly primaryTagName?: string;
  /**
  * Filter APM data by the second primary tag. `primary_tag_name` must also be specified.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#primary_tag_value Dashboard#primary_tag_value}
  */
  readonly primaryTagValue?: string;
  /**
  * APM resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#resource_name Dashboard#resource_name}
  */
  readonly resourceName: string;
  /**
  * APM service.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#service Dashboard#service}
  */
  readonly service: string;
  /**
  * APM statistic. Valid values are `avg_duration`, `avg_root_duration`, `avg_spans_per_trace`, `error_rate`, `pct_exec_time`, `pct_of_traces`, `total_traces_count`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#stat Dashboard#stat}
  */
  readonly stat: string;
}

export function dashboardWidgetGeomapDefinitionRequestQueryApmDependencyStatsQueryToTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryApmDependencyStatsQueryOutputReference | DashboardWidgetGeomapDefinitionRequestQueryApmDependencyStatsQuery): any {
  return dashboardWidgetChangeDefinitionRequestQueryApmDependencyStatsQueryToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestQueryApmDependencyStatsQueryToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryApmDependencyStatsQueryOutputReference | DashboardWidgetGeomapDefinitionRequestQueryApmDependencyStatsQuery): any {
  return dashboardWidgetChangeDefinitionRequestQueryApmDependencyStatsQueryToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestQueryApmMetricsQuery {
  /**
  * The data source for APM metrics queries. Valid values are `apm_metrics`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#data_source Dashboard#data_source}
  */
  readonly dataSource: string;
  /**
  * Optional fields to group the query results by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#group_by Dashboard#group_by}
  */
  readonly groupBy?: string[];
  /**
  * Name of this query to use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#name Dashboard#name}
  */
  readonly name: string;
  /**
  * Optional operation mode used to aggregate across operation names.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#operation_mode Dashboard#operation_mode}
  */
  readonly operationMode?: string;
  /**
  * Name of the operation on the service. If omitted, the primary operation name is used.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#operation_name Dashboard#operation_name}
  */
  readonly operationName?: string;
  /**
  * Tags to query for a specific downstream entity, such as `peer.service` or `peer.db_instance`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#peer_tags Dashboard#peer_tags}
  */
  readonly peerTags?: string[];
  /**
  * Additional filters for the query using metrics query syntax.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#query_filter Dashboard#query_filter}
  */
  readonly queryFilter?: string;
  /**
  * The hash of a specific resource to filter by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#resource_hash Dashboard#resource_hash}
  */
  readonly resourceHash?: string;
  /**
  * The full name of a specific resource to filter by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#resource_name Dashboard#resource_name}
  */
  readonly resourceName?: string;
  /**
  * APM service name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#service Dashboard#service}
  */
  readonly service?: string;
  /**
  * The relationship between the span, its parents, and its children in a trace. Valid values are `consumer`, `server`, `client`, `producer`, `internal`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#span_kind Dashboard#span_kind}
  */
  readonly spanKind?: string;
  /**
  * APM metric stat name. Valid values are `errors`, `error_rate`, `errors_per_second`, `latency_avg`, `latency_max`, `latency_p50`, `latency_p75`, `latency_p90`, `latency_p95`, `latency_p99`, `latency_p999`, `latency_distribution`, `hits`, `hits_per_second`, `total_time`, `apdex`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#stat Dashboard#stat}
  */
  readonly stat: string;
}

export function dashboardWidgetGeomapDefinitionRequestQueryApmMetricsQueryToTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryApmMetricsQueryOutputReference | DashboardWidgetGeomapDefinitionRequestQueryApmMetricsQuery): any {
  return dashboardWidgetChangeDefinitionRequestQueryApmMetricsQueryToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestQueryApmMetricsQueryToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryApmMetricsQueryOutputReference | DashboardWidgetGeomapDefinitionRequestQueryApmMetricsQuery): any {
  return dashboardWidgetChangeDefinitionRequestQueryApmMetricsQueryToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestQueryApmResourceStatsQuery {
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#cross_org_uuids Dashboard#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for APM Resource Stats queries. Valid values are `apm_resource_stats`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#data_source Dashboard#data_source}
  */
  readonly dataSource: string;
  /**
  * APM environment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#env Dashboard#env}
  */
  readonly env: string;
  /**
  * Array of fields to group results by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#group_by Dashboard#group_by}
  */
  readonly groupBy?: string[];
  /**
  * The name of query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#name Dashboard#name}
  */
  readonly name: string;
  /**
  * Name of operation on service.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#operation_name Dashboard#operation_name}
  */
  readonly operationName?: string;
  /**
  * The name of the second primary tag used within APM; required when `primary_tag_value` is specified. See https://docs.datadoghq.com/tracing/guide/setting_primary_tags_to_scope/#add-a-second-primary-tag-in-datadog.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#primary_tag_name Dashboard#primary_tag_name}
  */
  readonly primaryTagName?: string;
  /**
  * Filter APM data by the second primary tag. `primary_tag_name` must also be specified.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#primary_tag_value Dashboard#primary_tag_value}
  */
  readonly primaryTagValue?: string;
  /**
  * APM resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#resource_name Dashboard#resource_name}
  */
  readonly resourceName?: string;
  /**
  * APM service.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#service Dashboard#service}
  */
  readonly service: string;
  /**
  * APM statistic. Valid values are `errors`, `error_rate`, `hits`, `latency_avg`, `latency_distribution`, `latency_max`, `latency_p50`, `latency_p75`, `latency_p90`, `latency_p95`, `latency_p99`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#stat Dashboard#stat}
  */
  readonly stat: string;
}

export function dashboardWidgetGeomapDefinitionRequestQueryApmResourceStatsQueryToTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryApmResourceStatsQueryOutputReference | DashboardWidgetGeomapDefinitionRequestQueryApmResourceStatsQuery): any {
  return dashboardWidgetChangeDefinitionRequestQueryApmResourceStatsQueryToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestQueryApmResourceStatsQueryToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryApmResourceStatsQueryOutputReference | DashboardWidgetGeomapDefinitionRequestQueryApmResourceStatsQuery): any {
  return dashboardWidgetChangeDefinitionRequestQueryApmResourceStatsQueryToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestQueryCloudCostQuery {
  /**
  * The aggregation methods available for cloud cost queries. Valid values are `avg`, `min`, `max`, `sum`, `last`, `area`, `l2norm`, `percentile`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#aggregator Dashboard#aggregator}
  */
  readonly aggregator?: string;
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#cross_org_uuids Dashboard#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for cloud cost queries. Valid values are `cloud_cost`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#data_source Dashboard#data_source}
  */
  readonly dataSource: string;
  /**
  * The name of the query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#name Dashboard#name}
  */
  readonly name: string;
  /**
  * Query for Cloud Cost data.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#query Dashboard#query}
  */
  readonly query: string;
}

export function dashboardWidgetGeomapDefinitionRequestQueryCloudCostQueryToTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryCloudCostQueryOutputReference | DashboardWidgetGeomapDefinitionRequestQueryCloudCostQuery): any {
  return dashboardWidgetChangeDefinitionRequestQueryCloudCostQueryToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestQueryCloudCostQueryToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryCloudCostQueryOutputReference | DashboardWidgetGeomapDefinitionRequestQueryCloudCostQuery): any {
  return dashboardWidgetChangeDefinitionRequestQueryCloudCostQueryToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestQueryEventQueryCompute {
  /**
  * The aggregation methods for event platform queries. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#aggregation Dashboard#aggregation}
  */
  readonly aggregation: string;
  /**
  * A time interval in milliseconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#interval Dashboard#interval}
  */
  readonly interval?: number;
  /**
  * The measurable attribute to compute.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#metric Dashboard#metric}
  */
  readonly metric?: string;
}

export function dashboardWidgetGeomapDefinitionRequestQueryEventQueryComputeToTerraform(struct?: DashboardWidgetGeomapDefinitionRequestQueryEventQueryCompute | cdktn.IResolvable): any {
  return dashboardWidgetChangeDefinitionRequestQueryEventQueryComputeToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestQueryEventQueryComputeToHclTerraform(struct?: DashboardWidgetGeomapDefinitionRequestQueryEventQueryCompute | cdktn.IResolvable): any {
  return dashboardWidgetChangeDefinitionRequestQueryEventQueryComputeToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestQueryEventQueryGroupBySort {
  /**
  * The aggregation methods for the event platform queries. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#aggregation Dashboard#aggregation}
  */
  readonly aggregation: string;
  /**
  * The metric used for sorting group by results.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#metric Dashboard#metric}
  */
  readonly metric?: string;
  /**
  * Direction of sort. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#order Dashboard#order}
  */
  readonly order?: string;
}

export function dashboardWidgetGeomapDefinitionRequestQueryEventQueryGroupBySortToTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | DashboardWidgetGeomapDefinitionRequestQueryEventQueryGroupBySort): any {
  return dashboardWidgetChangeDefinitionRequestQueryEventQueryGroupBySortToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestQueryEventQueryGroupBySortToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | DashboardWidgetGeomapDefinitionRequestQueryEventQueryGroupBySort): any {
  return dashboardWidgetChangeDefinitionRequestQueryEventQueryGroupBySortToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestQueryEventQueryGroupBy {
  /**
  * The event facet.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#facet Dashboard#facet}
  */
  readonly facet: string;
  /**
  * The number of groups to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#limit Dashboard#limit}
  */
  readonly limit?: number;
  /**
  * sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#sort Dashboard#sort}
  */
  readonly sort?: DashboardWidgetGeomapDefinitionRequestQueryEventQueryGroupBySort;
}

export function dashboardWidgetGeomapDefinitionRequestQueryEventQueryGroupByToTerraform(struct?: DashboardWidgetGeomapDefinitionRequestQueryEventQueryGroupBy | cdktn.IResolvable): any {
  return dashboardWidgetChangeDefinitionRequestQueryEventQueryGroupByToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestQueryEventQueryGroupByToHclTerraform(struct?: DashboardWidgetGeomapDefinitionRequestQueryEventQueryGroupBy | cdktn.IResolvable): any {
  return dashboardWidgetChangeDefinitionRequestQueryEventQueryGroupByToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestQueryEventQueryGroupByFieldsSort {
  /**
  * The aggregation methods for the event platform queries. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#aggregation Dashboard#aggregation}
  */
  readonly aggregation: string;
  /**
  * The metric used for sorting group by results.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#metric Dashboard#metric}
  */
  readonly metric?: string;
  /**
  * Direction of sort. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#order Dashboard#order}
  */
  readonly order?: string;
}

export function dashboardWidgetGeomapDefinitionRequestQueryEventQueryGroupByFieldsSortToTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | DashboardWidgetGeomapDefinitionRequestQueryEventQueryGroupByFieldsSort): any {
  return dashboardWidgetChangeDefinitionRequestQueryEventQueryGroupBySortToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestQueryEventQueryGroupByFieldsSortToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | DashboardWidgetGeomapDefinitionRequestQueryEventQueryGroupByFieldsSort): any {
  return dashboardWidgetChangeDefinitionRequestQueryEventQueryGroupBySortToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestQueryEventQueryGroupByFields {
  /**
  * List of event facets to group by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#fields Dashboard#fields}
  */
  readonly fields: string[];
  /**
  * The number of groups to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#limit Dashboard#limit}
  */
  readonly limit?: number;
  /**
  * sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#sort Dashboard#sort}
  */
  readonly sort?: DashboardWidgetGeomapDefinitionRequestQueryEventQueryGroupByFieldsSort;
}

export function dashboardWidgetGeomapDefinitionRequestQueryEventQueryGroupByFieldsToTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsOutputReference | DashboardWidgetGeomapDefinitionRequestQueryEventQueryGroupByFields): any {
  return dashboardWidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestQueryEventQueryGroupByFieldsToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsOutputReference | DashboardWidgetGeomapDefinitionRequestQueryEventQueryGroupByFields): any {
  return dashboardWidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestQueryEventQuerySearch {
  /**
  * The events search string.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#query Dashboard#query}
  */
  readonly query: string;
}

export function dashboardWidgetGeomapDefinitionRequestQueryEventQuerySearchToTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | DashboardWidgetGeomapDefinitionRequestQueryEventQuerySearch): any {
  return dashboardWidgetChangeDefinitionRequestQueryEventQuerySearchToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestQueryEventQuerySearchToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | DashboardWidgetGeomapDefinitionRequestQueryEventQuerySearch): any {
  return dashboardWidgetChangeDefinitionRequestQueryEventQuerySearchToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestQueryEventQuery {
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#cross_org_uuids Dashboard#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for event platform-based queries. Valid values are `logs`, `spans`, `network`, `network_device_flows`, `rum`, `security_signals`, `profiles`, `audit`, `events`, `ci_tests`, `ci_pipelines`, `incident_analytics`, `product_analytics`, `on_call_events`, `errors`, `llm_observability`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#data_source Dashboard#data_source}
  */
  readonly dataSource: string;
  /**
  * An array of index names to query in the stream. Omit or use `[]` to query all indexes at once.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#indexes Dashboard#indexes}
  */
  readonly indexes?: string[];
  /**
  * The name of query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#name Dashboard#name}
  */
  readonly name: string;
  /**
  * Option for storage location. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#storage Dashboard#storage}
  */
  readonly storage?: string;
  /**
  * compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#compute Dashboard#compute}
  */
  readonly compute: DashboardWidgetGeomapDefinitionRequestQueryEventQueryCompute[] | cdktn.IResolvable;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#group_by Dashboard#group_by}
  */
  readonly groupBy?: DashboardWidgetGeomapDefinitionRequestQueryEventQueryGroupBy[] | cdktn.IResolvable;
  /**
  * group_by_fields block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#group_by_fields Dashboard#group_by_fields}
  */
  readonly groupByFields?: DashboardWidgetGeomapDefinitionRequestQueryEventQueryGroupByFields;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#search Dashboard#search}
  */
  readonly search?: DashboardWidgetGeomapDefinitionRequestQueryEventQuerySearch;
}

export function dashboardWidgetGeomapDefinitionRequestQueryEventQueryToTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryEventQueryOutputReference | DashboardWidgetGeomapDefinitionRequestQueryEventQuery): any {
  return dashboardWidgetChangeDefinitionRequestQueryEventQueryToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestQueryEventQueryToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryEventQueryOutputReference | DashboardWidgetGeomapDefinitionRequestQueryEventQuery): any {
  return dashboardWidgetChangeDefinitionRequestQueryEventQueryToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestQueryMetricQuery {
  /**
  * The aggregation methods available for metrics queries. Valid values are `avg`, `min`, `max`, `sum`, `last`, `area`, `l2norm`, `percentile`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#aggregator Dashboard#aggregator}
  */
  readonly aggregator?: string;
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#cross_org_uuids Dashboard#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for metrics queries. Defaults to `"metrics"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#data_source Dashboard#data_source}
  */
  readonly dataSource?: string;
  /**
  * The name of the query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#name Dashboard#name}
  */
  readonly name: string;
  /**
  * The metrics query definition.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#query Dashboard#query}
  */
  readonly query: string;
  /**
  * Semantic mode for metrics queries. This determines how metrics from different sources are combined or displayed. Valid values are `combined`, `native`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#semantic_mode Dashboard#semantic_mode}
  */
  readonly semanticMode?: string;
}

export function dashboardWidgetGeomapDefinitionRequestQueryMetricQueryToTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryMetricQueryOutputReference | DashboardWidgetGeomapDefinitionRequestQueryMetricQuery): any {
  return dashboardWidgetChangeDefinitionRequestQueryMetricQueryToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestQueryMetricQueryToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryMetricQueryOutputReference | DashboardWidgetGeomapDefinitionRequestQueryMetricQuery): any {
  return dashboardWidgetChangeDefinitionRequestQueryMetricQueryToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestQueryProcessQuery {
  /**
  * The aggregation methods available for metrics queries. Valid values are `avg`, `min`, `max`, `sum`, `last`, `area`, `l2norm`, `percentile`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#aggregator Dashboard#aggregator}
  */
  readonly aggregator?: string;
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#cross_org_uuids Dashboard#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for process queries. Valid values are `process`, `container`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#data_source Dashboard#data_source}
  */
  readonly dataSource: string;
  /**
  * Whether to normalize the CPU percentages.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#is_normalized_cpu Dashboard#is_normalized_cpu}
  */
  readonly isNormalizedCpu?: boolean | cdktn.IResolvable;
  /**
  * The number of hits to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#limit Dashboard#limit}
  */
  readonly limit?: number;
  /**
  * The process metric name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#metric Dashboard#metric}
  */
  readonly metric: string;
  /**
  * The name of query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#name Dashboard#name}
  */
  readonly name: string;
  /**
  * The direction of the sort. Valid values are `asc`, `desc`. Defaults to `"desc"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#sort Dashboard#sort}
  */
  readonly sort?: string;
  /**
  * An array of tags to filter by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#tag_filters Dashboard#tag_filters}
  */
  readonly tagFilters?: string[];
  /**
  * The text to use as a filter.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#text_filter Dashboard#text_filter}
  */
  readonly textFilter?: string;
}

export function dashboardWidgetGeomapDefinitionRequestQueryProcessQueryToTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryProcessQueryOutputReference | DashboardWidgetGeomapDefinitionRequestQueryProcessQuery): any {
  return dashboardWidgetChangeDefinitionRequestQueryProcessQueryToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestQueryProcessQueryToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryProcessQueryOutputReference | DashboardWidgetGeomapDefinitionRequestQueryProcessQuery): any {
  return dashboardWidgetChangeDefinitionRequestQueryProcessQueryToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersAccount {
  /**
  * The name of the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#name Dashboard#name}
  */
  readonly name?: string;
  /**
  * The query string for the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#query Dashboard#query}
  */
  readonly query?: string;
}

export function dashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersAccountToTerraform(struct?: DashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersAccount | cdktn.IResolvable): any {
  return dashboardWidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersAccountToHclTerraform(struct?: DashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersAccount | cdktn.IResolvable): any {
  return dashboardWidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersSegment {
  /**
  * The name of the segment subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#name Dashboard#name}
  */
  readonly name?: string;
  /**
  * The unique identifier of the segment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#segment_id Dashboard#segment_id}
  */
  readonly segmentId?: string;
}

export function dashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersSegmentToTerraform(struct?: DashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersSegment | cdktn.IResolvable): any {
  return dashboardWidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersSegmentToHclTerraform(struct?: DashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersSegment | cdktn.IResolvable): any {
  return dashboardWidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersUser {
  /**
  * The name of the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#name Dashboard#name}
  */
  readonly name?: string;
  /**
  * The query string for the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#query Dashboard#query}
  */
  readonly query?: string;
}

export function dashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersUserToTerraform(struct?: DashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersUser | cdktn.IResolvable): any {
  return dashboardWidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersUserToHclTerraform(struct?: DashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersUser | cdktn.IResolvable): any {
  return dashboardWidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFilters {
  /**
  * An optional filter condition applied to the audience subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#filter_condition Dashboard#filter_condition}
  */
  readonly filterCondition?: string;
  /**
  * account block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#account Dashboard#account}
  */
  readonly account?: DashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersAccount[] | cdktn.IResolvable;
  /**
  * segment block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#segment Dashboard#segment}
  */
  readonly segment?: DashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersSegment[] | cdktn.IResolvable;
  /**
  * user block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#user Dashboard#user}
  */
  readonly user?: DashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersUser[] | cdktn.IResolvable;
}

export function dashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersToTerraform(struct?: DashboardWidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | DashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFilters): any {
  return dashboardWidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersToHclTerraform(struct?: DashboardWidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | DashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFilters): any {
  return dashboardWidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryComputeRollup {
  /**
  * Alignment of the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#alignment Dashboard#alignment}
  */
  readonly alignment?: string;
  /**
  * Quantity of the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#quantity Dashboard#quantity}
  */
  readonly quantity?: number;
  /**
  * Timezone for the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#timezone Dashboard#timezone}
  */
  readonly timezone?: string;
  /**
  * Type of calendar interval. Valid values are `day`, `week`, `month`, `year`, `quarter`, `minute`, `hour`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#type Dashboard#type}
  */
  readonly type: string;
}

export function dashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryComputeRollupToTerraform(struct?: DashboardWidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueOutputReference | DashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryComputeRollup): any {
  return dashboardWidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryComputeRollupToHclTerraform(struct?: DashboardWidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueOutputReference | DashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryComputeRollup): any {
  return dashboardWidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryCompute {
  /**
  * Aggregation method for the Product Analytics Extended query. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#aggregation Dashboard#aggregation}
  */
  readonly aggregation: string;
  /**
  * Fixed-width time bucket interval in milliseconds. Mutually exclusive with `rollup`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#interval Dashboard#interval}
  */
  readonly interval?: number;
  /**
  * Measurable attribute to compute.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#metric Dashboard#metric}
  */
  readonly metric?: string;
  /**
  * Name of the compute for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#name Dashboard#name}
  */
  readonly name?: string;
  /**
  * rollup block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#rollup Dashboard#rollup}
  */
  readonly rollup?: DashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryComputeRollup;
}

export function dashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryComputeToTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeOutputReference | DashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryCompute): any {
  return dashboardWidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryComputeToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeOutputReference | DashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryCompute): any {
  return dashboardWidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBySort {
  /**
  * The aggregation methods for the event platform queries. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#aggregation Dashboard#aggregation}
  */
  readonly aggregation: string;
  /**
  * The metric used for sorting group by results.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#metric Dashboard#metric}
  */
  readonly metric?: string;
  /**
  * Direction of sort. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#order Dashboard#order}
  */
  readonly order?: string;
}

export function dashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBySortToTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | DashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBySort): any {
  return dashboardWidgetChangeDefinitionRequestQueryEventQueryGroupBySortToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBySortToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | DashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBySort): any {
  return dashboardWidgetChangeDefinitionRequestQueryEventQueryGroupBySortToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBy {
  /**
  * Facet name to group by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#facet Dashboard#facet}
  */
  readonly facet: string;
  /**
  * Maximum number of groups to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#limit Dashboard#limit}
  */
  readonly limit?: number;
  /**
  * Whether to exclude events missing the group-by facet.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#should_exclude_missing Dashboard#should_exclude_missing}
  */
  readonly shouldExcludeMissing?: boolean | cdktn.IResolvable;
  /**
  * sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#sort Dashboard#sort}
  */
  readonly sort?: DashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBySort;
}

export function dashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryGroupByToTerraform(struct?: DashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBy | cdktn.IResolvable): any {
  return dashboardWidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryGroupByToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryGroupByToHclTerraform(struct?: DashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBy | cdktn.IResolvable): any {
  return dashboardWidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryGroupByToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryQuerySearch {
  /**
  * Product Analytics event search query used to filter views or actions.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#query Dashboard#query}
  */
  readonly query: string;
}

export function dashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryQuerySearchToTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | DashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryQuerySearch): any {
  return dashboardWidgetChangeDefinitionRequestQueryEventQuerySearchToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryQuerySearchToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | DashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryQuerySearch): any {
  return dashboardWidgetChangeDefinitionRequestQueryEventQuerySearchToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryQuery {
  /**
  * Data source for the Product Analytics event query. Valid values are `product_analytics`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#data_source Dashboard#data_source}
  */
  readonly dataSource: string;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#search Dashboard#search}
  */
  readonly search: DashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryQuerySearch;
}

export function dashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryQueryToTerraform(struct?: DashboardWidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | DashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryQuery): any {
  return dashboardWidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryQueryToHclTerraform(struct?: DashboardWidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | DashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryQuery): any {
  return dashboardWidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQuery {
  /**
  * Data source for Product Analytics Extended queries. Valid values are `product_analytics_extended`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#data_source Dashboard#data_source}
  */
  readonly dataSource: string;
  /**
  * Event indexes to query. Use `*` to query all indexes.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#indexes Dashboard#indexes}
  */
  readonly indexes?: string[];
  /**
  * Name of the query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#name Dashboard#name}
  */
  readonly name: string;
  /**
  * audience_filters block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#audience_filters Dashboard#audience_filters}
  */
  readonly audienceFilters?: DashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFilters;
  /**
  * compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#compute Dashboard#compute}
  */
  readonly compute: DashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryCompute;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#group_by Dashboard#group_by}
  */
  readonly groupBy?: DashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBy[] | cdktn.IResolvable;
  /**
  * query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#query Dashboard#query}
  */
  readonly query: DashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryQuery;
}

export function dashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryToTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryOutputReference | DashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQuery): any {
  return dashboardWidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryOutputReference | DashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQuery): any {
  return dashboardWidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestQueryRetentionQueryCompute {
  /**
  * Aggregation for the retention query, including standard event aggregations and `pcNN` percentiles.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#aggregation Dashboard#aggregation}
  */
  readonly aggregation: string;
  /**
  * Metric for the retention computation. Valid values are `__dd.retention`, `__dd.retention_rate`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#metric Dashboard#metric}
  */
  readonly metric: string;
}

export function dashboardWidgetGeomapDefinitionRequestQueryRetentionQueryComputeToTerraform(struct?: DashboardWidgetCohortDefinitionRequestQueryComputeOutputReference | DashboardWidgetGeomapDefinitionRequestQueryRetentionQueryCompute): any {
  return dashboardWidgetCohortDefinitionRequestQueryComputeToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestQueryRetentionQueryComputeToHclTerraform(struct?: DashboardWidgetCohortDefinitionRequestQueryComputeOutputReference | DashboardWidgetGeomapDefinitionRequestQueryRetentionQueryCompute): any {
  return dashboardWidgetCohortDefinitionRequestQueryComputeToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestQueryRetentionQueryGroupBySort {
  /**
  * Sort order for retention group by results. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#order Dashboard#order}
  */
  readonly order?: string;
}

export function dashboardWidgetGeomapDefinitionRequestQueryRetentionQueryGroupBySortToTerraform(struct?: DashboardWidgetCohortDefinitionRequestQueryGroupBySortOutputReference | DashboardWidgetGeomapDefinitionRequestQueryRetentionQueryGroupBySort): any {
  return dashboardWidgetCohortDefinitionRequestQueryGroupBySortToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestQueryRetentionQueryGroupBySortToHclTerraform(struct?: DashboardWidgetCohortDefinitionRequestQueryGroupBySortOutputReference | DashboardWidgetGeomapDefinitionRequestQueryRetentionQueryGroupBySort): any {
  return dashboardWidgetCohortDefinitionRequestQueryGroupBySortToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestQueryRetentionQueryGroupBy {
  /**
  * Facet to group by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#facet Dashboard#facet}
  */
  readonly facet: string;
  /**
  * Maximum number of groups.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#limit Dashboard#limit}
  */
  readonly limit?: number;
  /**
  * Whether to exclude missing values.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#should_exclude_missing Dashboard#should_exclude_missing}
  */
  readonly shouldExcludeMissing?: boolean | cdktn.IResolvable;
  /**
  * Source field for the retention group by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#source Dashboard#source}
  */
  readonly source?: string;
  /**
  * Target for the retention group by. Valid values are `cohort`, `return_period`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#target Dashboard#target}
  */
  readonly target: string;
  /**
  * sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#sort Dashboard#sort}
  */
  readonly sort?: DashboardWidgetGeomapDefinitionRequestQueryRetentionQueryGroupBySort;
}

export function dashboardWidgetGeomapDefinitionRequestQueryRetentionQueryGroupByToTerraform(struct?: DashboardWidgetGeomapDefinitionRequestQueryRetentionQueryGroupBy | cdktn.IResolvable): any {
  return dashboardWidgetCohortDefinitionRequestQueryGroupByToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestQueryRetentionQueryGroupByToHclTerraform(struct?: DashboardWidgetGeomapDefinitionRequestQueryRetentionQueryGroupBy | cdktn.IResolvable): any {
  return dashboardWidgetCohortDefinitionRequestQueryGroupByToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuerySearch {
  /**
  * Product Analytics event search query used to filter views or actions.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#query Dashboard#query}
  */
  readonly query: string;
}

export function dashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuerySearchToTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | DashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuerySearch): any {
  return dashboardWidgetChangeDefinitionRequestQueryEventQuerySearchToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuerySearchToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | DashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuerySearch): any {
  return dashboardWidgetChangeDefinitionRequestQueryEventQuerySearchToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuery {
  /**
  * Data source for the Product Analytics event query. Valid values are `product_analytics`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#data_source Dashboard#data_source}
  */
  readonly dataSource: string;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#search Dashboard#search}
  */
  readonly search: DashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuerySearch;
}

export function dashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQueryToTerraform(struct?: DashboardWidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | DashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuery): any {
  return dashboardWidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQueryToHclTerraform(struct?: DashboardWidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | DashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuery): any {
  return dashboardWidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeIntervalValue {
  /**
  * Alignment of the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#alignment Dashboard#alignment}
  */
  readonly alignment?: string;
  /**
  * Quantity of the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#quantity Dashboard#quantity}
  */
  readonly quantity?: number;
  /**
  * Timezone for the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#timezone Dashboard#timezone}
  */
  readonly timezone?: string;
  /**
  * Type of calendar interval. Valid values are `day`, `week`, `month`, `year`, `quarter`, `minute`, `hour`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#type Dashboard#type}
  */
  readonly type: string;
}

export function dashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeIntervalValueToTerraform(struct?: DashboardWidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueOutputReference | DashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeIntervalValue): any {
  return dashboardWidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeIntervalValueToHclTerraform(struct?: DashboardWidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueOutputReference | DashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeIntervalValue): any {
  return dashboardWidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeInterval {
  /**
  * Type of cohort time interval. Valid values are `calendar`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#type Dashboard#type}
  */
  readonly type: string;
  /**
  * value block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#value Dashboard#value}
  */
  readonly value: DashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeIntervalValue;
}

export function dashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeIntervalToTerraform(struct?: DashboardWidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalOutputReference | DashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeInterval): any {
  return dashboardWidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeIntervalToHclTerraform(struct?: DashboardWidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalOutputReference | DashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeInterval): any {
  return dashboardWidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteria {
  /**
  * base_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#base_query Dashboard#base_query}
  */
  readonly baseQuery: DashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuery;
  /**
  * time_interval block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#time_interval Dashboard#time_interval}
  */
  readonly timeInterval: DashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeInterval;
}

export function dashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaToTerraform(struct?: DashboardWidgetCohortDefinitionRequestQuerySearchCohortCriteriaOutputReference | DashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteria): any {
  return dashboardWidgetCohortDefinitionRequestQuerySearchCohortCriteriaToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaToHclTerraform(struct?: DashboardWidgetCohortDefinitionRequestQuerySearchCohortCriteriaOutputReference | DashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteria): any {
  return dashboardWidgetCohortDefinitionRequestQuerySearchCohortCriteriaToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersAccount {
  /**
  * The name of the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#name Dashboard#name}
  */
  readonly name?: string;
  /**
  * The query string for the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#query Dashboard#query}
  */
  readonly query?: string;
}

export function dashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersAccountToTerraform(struct?: DashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersAccount | cdktn.IResolvable): any {
  return dashboardWidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersAccountToHclTerraform(struct?: DashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersAccount | cdktn.IResolvable): any {
  return dashboardWidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersSegment {
  /**
  * The name of the segment subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#name Dashboard#name}
  */
  readonly name?: string;
  /**
  * The unique identifier of the segment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#segment_id Dashboard#segment_id}
  */
  readonly segmentId?: string;
}

export function dashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersSegmentToTerraform(struct?: DashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersSegment | cdktn.IResolvable): any {
  return dashboardWidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersSegmentToHclTerraform(struct?: DashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersSegment | cdktn.IResolvable): any {
  return dashboardWidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersUser {
  /**
  * The name of the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#name Dashboard#name}
  */
  readonly name?: string;
  /**
  * The query string for the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#query Dashboard#query}
  */
  readonly query?: string;
}

export function dashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersUserToTerraform(struct?: DashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersUser | cdktn.IResolvable): any {
  return dashboardWidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersUserToHclTerraform(struct?: DashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersUser | cdktn.IResolvable): any {
  return dashboardWidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFilters {
  /**
  * An optional filter condition applied to the audience subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#filter_condition Dashboard#filter_condition}
  */
  readonly filterCondition?: string;
  /**
  * account block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#account Dashboard#account}
  */
  readonly account?: DashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersAccount[] | cdktn.IResolvable;
  /**
  * segment block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#segment Dashboard#segment}
  */
  readonly segment?: DashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersSegment[] | cdktn.IResolvable;
  /**
  * user block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#user Dashboard#user}
  */
  readonly user?: DashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersUser[] | cdktn.IResolvable;
}

export function dashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersToTerraform(struct?: DashboardWidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | DashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFilters): any {
  return dashboardWidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersToHclTerraform(struct?: DashboardWidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | DashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFilters): any {
  return dashboardWidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchFilters {
  /**
  * String filter for the retention query.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#string_filter Dashboard#string_filter}
  */
  readonly stringFilter?: string;
  /**
  * audience_filters block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#audience_filters Dashboard#audience_filters}
  */
  readonly audienceFilters?: DashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFilters;
}

export function dashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchFiltersToTerraform(struct?: DashboardWidgetCohortDefinitionRequestQueryFiltersOutputReference | DashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchFilters): any {
  return dashboardWidgetCohortDefinitionRequestQueryFiltersToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchFiltersToHclTerraform(struct?: DashboardWidgetCohortDefinitionRequestQueryFiltersOutputReference | DashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchFilters): any {
  return dashboardWidgetCohortDefinitionRequestQueryFiltersToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQuerySearch {
  /**
  * Product Analytics event search query used to filter views or actions.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#query Dashboard#query}
  */
  readonly query: string;
}

export function dashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQuerySearchToTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | DashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQuerySearch): any {
  return dashboardWidgetChangeDefinitionRequestQueryEventQuerySearchToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQuerySearchToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | DashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQuerySearch): any {
  return dashboardWidgetChangeDefinitionRequestQueryEventQuerySearchToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQuery {
  /**
  * Data source for the Product Analytics event query. Valid values are `product_analytics`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#data_source Dashboard#data_source}
  */
  readonly dataSource: string;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#search Dashboard#search}
  */
  readonly search: DashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQuerySearch;
}

export function dashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQueryToTerraform(struct?: DashboardWidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | DashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQuery): any {
  return dashboardWidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQueryToHclTerraform(struct?: DashboardWidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | DashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQuery): any {
  return dashboardWidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteriaTimeInterval {
  /**
  * Type of return interval. Valid values are `fixed`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#type Dashboard#type}
  */
  readonly type: string;
  /**
  * Unit of the return interval. Valid values are `day`, `week`, `month`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#unit Dashboard#unit}
  */
  readonly unit: string;
  /**
  * Value of the return interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#value Dashboard#value}
  */
  readonly value: number;
}

export function dashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteriaTimeIntervalToTerraform(struct?: DashboardWidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalOutputReference | DashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteriaTimeInterval): any {
  return dashboardWidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteriaTimeIntervalToHclTerraform(struct?: DashboardWidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalOutputReference | DashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteriaTimeInterval): any {
  return dashboardWidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteria {
  /**
  * base_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#base_query Dashboard#base_query}
  */
  readonly baseQuery: DashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQuery;
  /**
  * time_interval block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#time_interval Dashboard#time_interval}
  */
  readonly timeInterval?: DashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteriaTimeInterval;
}

export function dashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteriaToTerraform(struct?: DashboardWidgetCohortDefinitionRequestQuerySearchReturnCriteriaOutputReference | DashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteria): any {
  return dashboardWidgetCohortDefinitionRequestQuerySearchReturnCriteriaToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteriaToHclTerraform(struct?: DashboardWidgetCohortDefinitionRequestQuerySearchReturnCriteriaOutputReference | DashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteria): any {
  return dashboardWidgetCohortDefinitionRequestQuerySearchReturnCriteriaToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearch {
  /**
  * Entity tracked for retention. Valid values are `@usr.id`, `@account.id`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#retention_entity Dashboard#retention_entity}
  */
  readonly retentionEntity: string;
  /**
  * Condition for counting an entity as returned. Valid values are `conversion_on`, `conversion_on_or_after`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#return_condition Dashboard#return_condition}
  */
  readonly returnCondition: string;
  /**
  * cohort_criteria block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#cohort_criteria Dashboard#cohort_criteria}
  */
  readonly cohortCriteria: DashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteria;
  /**
  * filters block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#filters Dashboard#filters}
  */
  readonly filters?: DashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchFilters;
  /**
  * return_criteria block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#return_criteria Dashboard#return_criteria}
  */
  readonly returnCriteria?: DashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteria;
}

export function dashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchToTerraform(struct?: DashboardWidgetCohortDefinitionRequestQuerySearchOutputReference | DashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearch): any {
  return dashboardWidgetCohortDefinitionRequestQuerySearchToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearchToHclTerraform(struct?: DashboardWidgetCohortDefinitionRequestQuerySearchOutputReference | DashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearch): any {
  return dashboardWidgetCohortDefinitionRequestQuerySearchToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestQueryRetentionQuery {
  /**
  * Data source for retention queries. Valid values are `product_analytics_retention`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#data_source Dashboard#data_source}
  */
  readonly dataSource: string;
  /**
  * Name of the query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#name Dashboard#name}
  */
  readonly name: string;
  /**
  * compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#compute Dashboard#compute}
  */
  readonly compute: DashboardWidgetGeomapDefinitionRequestQueryRetentionQueryCompute;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#group_by Dashboard#group_by}
  */
  readonly groupBy?: DashboardWidgetGeomapDefinitionRequestQueryRetentionQueryGroupBy[] | cdktn.IResolvable;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#search Dashboard#search}
  */
  readonly search: DashboardWidgetGeomapDefinitionRequestQueryRetentionQuerySearch;
}

export function dashboardWidgetGeomapDefinitionRequestQueryRetentionQueryToTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryRetentionQueryOutputReference | DashboardWidgetGeomapDefinitionRequestQueryRetentionQuery): any {
  return dashboardWidgetChangeDefinitionRequestQueryRetentionQueryToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestQueryRetentionQueryToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryRetentionQueryOutputReference | DashboardWidgetGeomapDefinitionRequestQueryRetentionQuery): any {
  return dashboardWidgetChangeDefinitionRequestQueryRetentionQueryToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestQuerySloQuery {
  /**
  * Additional filters applied to the SLO query.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#additional_query_filters Dashboard#additional_query_filters}
  */
  readonly additionalQueryFilters?: string;
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#cross_org_uuids Dashboard#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for SLO queries. Valid values are `slo`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#data_source Dashboard#data_source}
  */
  readonly dataSource: string;
  /**
  * Group mode to query measures. Valid values are `overall`, `components`. Defaults to `"overall"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#group_mode Dashboard#group_mode}
  */
  readonly groupMode?: string;
  /**
  * SLO measures queries. Valid values are `good_events`, `bad_events`, `good_minutes`, `bad_minutes`, `slo_status`, `error_budget_remaining`, `burn_rate`, `error_budget_burndown`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#measure Dashboard#measure}
  */
  readonly measure: string;
  /**
  * The name of query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#name Dashboard#name}
  */
  readonly name?: string;
  /**
  * ID of an SLO to query measures.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#slo_id Dashboard#slo_id}
  */
  readonly sloId: string;
  /**
  * type of the SLO to query. Valid values are `metric`, `monitor`, `time_slice`. Defaults to `"metric"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#slo_query_type Dashboard#slo_query_type}
  */
  readonly sloQueryType?: string;
}

export function dashboardWidgetGeomapDefinitionRequestQuerySloQueryToTerraform(struct?: DashboardWidgetChangeDefinitionRequestQuerySloQueryOutputReference | DashboardWidgetGeomapDefinitionRequestQuerySloQuery): any {
  return dashboardWidgetChangeDefinitionRequestQuerySloQueryToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestQuerySloQueryToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestQuerySloQueryOutputReference | DashboardWidgetGeomapDefinitionRequestQuerySloQuery): any {
  return dashboardWidgetChangeDefinitionRequestQuerySloQueryToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestQueryUserJourneyQueryComputeTarget {
  /**
  * End node of the target range.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#end Dashboard#end}
  */
  readonly end?: string;
  /**
  * Start node of the target range.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#start Dashboard#start}
  */
  readonly start?: string;
  /**
  * Target type.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#type Dashboard#type}
  */
  readonly type: string;
  /**
  * Target node value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#value Dashboard#value}
  */
  readonly value?: string;
}

export function dashboardWidgetGeomapDefinitionRequestQueryUserJourneyQueryComputeTargetToTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference | DashboardWidgetGeomapDefinitionRequestQueryUserJourneyQueryComputeTarget): any {
  return dashboardWidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestQueryUserJourneyQueryComputeTargetToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference | DashboardWidgetGeomapDefinitionRequestQueryUserJourneyQueryComputeTarget): any {
  return dashboardWidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestQueryUserJourneyQueryCompute {
  /**
  * Aggregation method for the User Journey query. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#aggregation Dashboard#aggregation}
  */
  readonly aggregation: string;
  /**
  * Time bucket interval in milliseconds for timeseries queries.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#interval Dashboard#interval}
  */
  readonly interval?: number;
  /**
  * Metric for the User Journey computation. Valid values are `__dd.conversion`, `__dd.conversion_rate`, `__dd.time_to_convert`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#metric Dashboard#metric}
  */
  readonly metric?: string;
  /**
  * target block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#target Dashboard#target}
  */
  readonly target?: DashboardWidgetGeomapDefinitionRequestQueryUserJourneyQueryComputeTarget;
}

export function dashboardWidgetGeomapDefinitionRequestQueryUserJourneyQueryComputeToTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryUserJourneyQueryComputeOutputReference | DashboardWidgetGeomapDefinitionRequestQueryUserJourneyQueryCompute): any {
  return dashboardWidgetChangeDefinitionRequestQueryUserJourneyQueryComputeToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestQueryUserJourneyQueryComputeToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryUserJourneyQueryComputeOutputReference | DashboardWidgetGeomapDefinitionRequestQueryUserJourneyQueryCompute): any {
  return dashboardWidgetChangeDefinitionRequestQueryUserJourneyQueryComputeToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestQueryUserJourneyQueryGroupBySort {
  /**
  * The aggregation methods for the event platform queries. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#aggregation Dashboard#aggregation}
  */
  readonly aggregation: string;
  /**
  * The metric used for sorting group by results.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#metric Dashboard#metric}
  */
  readonly metric?: string;
  /**
  * Direction of sort. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#order Dashboard#order}
  */
  readonly order?: string;
}

export function dashboardWidgetGeomapDefinitionRequestQueryUserJourneyQueryGroupBySortToTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | DashboardWidgetGeomapDefinitionRequestQueryUserJourneyQueryGroupBySort): any {
  return dashboardWidgetChangeDefinitionRequestQueryEventQueryGroupBySortToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestQueryUserJourneyQueryGroupBySortToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | DashboardWidgetGeomapDefinitionRequestQueryUserJourneyQueryGroupBySort): any {
  return dashboardWidgetChangeDefinitionRequestQueryEventQueryGroupBySortToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestQueryUserJourneyQueryGroupByTarget {
  /**
  * End node of the target range.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#end Dashboard#end}
  */
  readonly end?: string;
  /**
  * Start node of the target range.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#start Dashboard#start}
  */
  readonly start?: string;
  /**
  * Target type.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#type Dashboard#type}
  */
  readonly type: string;
  /**
  * Target node value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#value Dashboard#value}
  */
  readonly value?: string;
}

export function dashboardWidgetGeomapDefinitionRequestQueryUserJourneyQueryGroupByTargetToTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference | DashboardWidgetGeomapDefinitionRequestQueryUserJourneyQueryGroupByTarget): any {
  return dashboardWidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestQueryUserJourneyQueryGroupByTargetToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference | DashboardWidgetGeomapDefinitionRequestQueryUserJourneyQueryGroupByTarget): any {
  return dashboardWidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestQueryUserJourneyQueryGroupBy {
  /**
  * Facet name to group by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#facet Dashboard#facet}
  */
  readonly facet: string;
  /**
  * Maximum number of groups to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#limit Dashboard#limit}
  */
  readonly limit?: number;
  /**
  * Whether to exclude events missing the group-by facet.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#should_exclude_missing Dashboard#should_exclude_missing}
  */
  readonly shouldExcludeMissing?: boolean | cdktn.IResolvable;
  /**
  * sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#sort Dashboard#sort}
  */
  readonly sort?: DashboardWidgetGeomapDefinitionRequestQueryUserJourneyQueryGroupBySort;
  /**
  * target block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#target Dashboard#target}
  */
  readonly target?: DashboardWidgetGeomapDefinitionRequestQueryUserJourneyQueryGroupByTarget;
}

export function dashboardWidgetGeomapDefinitionRequestQueryUserJourneyQueryGroupByToTerraform(struct?: DashboardWidgetGeomapDefinitionRequestQueryUserJourneyQueryGroupBy | cdktn.IResolvable): any {
  return dashboardWidgetChangeDefinitionRequestQueryUserJourneyQueryGroupByToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestQueryUserJourneyQueryGroupByToHclTerraform(struct?: DashboardWidgetGeomapDefinitionRequestQueryUserJourneyQueryGroupBy | cdktn.IResolvable): any {
  return dashboardWidgetChangeDefinitionRequestQueryUserJourneyQueryGroupByToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersAccount {
  /**
  * The name of the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#name Dashboard#name}
  */
  readonly name?: string;
  /**
  * The query string for the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#query Dashboard#query}
  */
  readonly query?: string;
}

export function dashboardWidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersAccountToTerraform(struct?: DashboardWidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersAccount | cdktn.IResolvable): any {
  return dashboardWidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersAccountToHclTerraform(struct?: DashboardWidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersAccount | cdktn.IResolvable): any {
  return dashboardWidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersSegment {
  /**
  * The name of the segment subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#name Dashboard#name}
  */
  readonly name?: string;
  /**
  * The unique identifier of the segment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#segment_id Dashboard#segment_id}
  */
  readonly segmentId?: string;
}

export function dashboardWidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersSegmentToTerraform(struct?: DashboardWidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersSegment | cdktn.IResolvable): any {
  return dashboardWidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersSegmentToHclTerraform(struct?: DashboardWidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersSegment | cdktn.IResolvable): any {
  return dashboardWidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersUser {
  /**
  * The name of the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#name Dashboard#name}
  */
  readonly name?: string;
  /**
  * The query string for the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#query Dashboard#query}
  */
  readonly query?: string;
}

export function dashboardWidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersUserToTerraform(struct?: DashboardWidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersUser | cdktn.IResolvable): any {
  return dashboardWidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersUserToHclTerraform(struct?: DashboardWidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersUser | cdktn.IResolvable): any {
  return dashboardWidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFilters {
  /**
  * An optional filter condition applied to the audience subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#filter_condition Dashboard#filter_condition}
  */
  readonly filterCondition?: string;
  /**
  * account block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#account Dashboard#account}
  */
  readonly account?: DashboardWidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersAccount[] | cdktn.IResolvable;
  /**
  * segment block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#segment Dashboard#segment}
  */
  readonly segment?: DashboardWidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersSegment[] | cdktn.IResolvable;
  /**
  * user block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#user Dashboard#user}
  */
  readonly user?: DashboardWidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersUser[] | cdktn.IResolvable;
}

export function dashboardWidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersToTerraform(struct?: DashboardWidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | DashboardWidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFilters): any {
  return dashboardWidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersToHclTerraform(struct?: DashboardWidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | DashboardWidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFilters): any {
  return dashboardWidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterTarget {
  /**
  * End node of the target range.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#end Dashboard#end}
  */
  readonly end?: string;
  /**
  * Start node of the target range.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#start Dashboard#start}
  */
  readonly start?: string;
  /**
  * Target type.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#type Dashboard#type}
  */
  readonly type: string;
  /**
  * Target node value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#value Dashboard#value}
  */
  readonly value?: string;
}

export function dashboardWidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterTargetToTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference | DashboardWidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterTarget): any {
  return dashboardWidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterTargetToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference | DashboardWidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterTarget): any {
  return dashboardWidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilter {
  /**
  * Graph filter name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#name Dashboard#name}
  */
  readonly name?: string;
  /**
  * Graph filter operator.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#operator Dashboard#operator}
  */
  readonly operator?: string;
  /**
  * Graph filter value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#value Dashboard#value}
  */
  readonly value?: number;
  /**
  * target block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#target Dashboard#target}
  */
  readonly target?: DashboardWidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterTarget;
}

export function dashboardWidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterToTerraform(struct?: DashboardWidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilter | cdktn.IResolvable): any {
  return dashboardWidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterToHclTerraform(struct?: DashboardWidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilter | cdktn.IResolvable): any {
  return dashboardWidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFilters {
  /**
  * String filter for the user journey search.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#string_filter Dashboard#string_filter}
  */
  readonly stringFilter?: string;
  /**
  * audience_filters block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#audience_filters Dashboard#audience_filters}
  */
  readonly audienceFilters?: DashboardWidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFilters;
  /**
  * graph_filter block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#graph_filter Dashboard#graph_filter}
  */
  readonly graphFilter?: DashboardWidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilter[] | cdktn.IResolvable;
}

export function dashboardWidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersToTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersOutputReference | DashboardWidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFilters): any {
  return dashboardWidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersOutputReference | DashboardWidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFilters): any {
  return dashboardWidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchJoinKeys {
  /**
  * Primary join key.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#primary Dashboard#primary}
  */
  readonly primary: string;
  /**
  * Secondary join keys.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#secondary Dashboard#secondary}
  */
  readonly secondary?: string[];
}

export function dashboardWidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchJoinKeysToTerraform(struct?: DashboardWidgetSankeyDefinitionRequestRumRequestQueryJoinKeysOutputReference | DashboardWidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchJoinKeys): any {
  return dashboardWidgetSankeyDefinitionRequestRumRequestQueryJoinKeysToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchJoinKeysToHclTerraform(struct?: DashboardWidgetSankeyDefinitionRequestRumRequestQueryJoinKeysOutputReference | DashboardWidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchJoinKeys): any {
  return dashboardWidgetSankeyDefinitionRequestRumRequestQueryJoinKeysToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestQueryUserJourneyQuerySearch {
  /**
  * Expression describing the journey between nodes.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#expression Dashboard#expression}
  */
  readonly expression: string;
  /**
  * JSON object mapping journey node names to Product Analytics base queries.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#node_objects Dashboard#node_objects}
  */
  readonly nodeObjects: string;
  /**
  * JSON object mapping journey step names to display aliases.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#step_aliases Dashboard#step_aliases}
  */
  readonly stepAliases?: string;
  /**
  * filters block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#filters Dashboard#filters}
  */
  readonly filters?: DashboardWidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFilters;
  /**
  * join_keys block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#join_keys Dashboard#join_keys}
  */
  readonly joinKeys?: DashboardWidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchJoinKeys;
}

export function dashboardWidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchToTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryUserJourneyQuerySearchOutputReference | DashboardWidgetGeomapDefinitionRequestQueryUserJourneyQuerySearch): any {
  return dashboardWidgetChangeDefinitionRequestQueryUserJourneyQuerySearchToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryUserJourneyQuerySearchOutputReference | DashboardWidgetGeomapDefinitionRequestQueryUserJourneyQuerySearch): any {
  return dashboardWidgetChangeDefinitionRequestQueryUserJourneyQuerySearchToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestQueryUserJourneyQuery {
  /**
  * Data source for User Journey queries. Valid values are `product_analytics_journey`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#data_source Dashboard#data_source}
  */
  readonly dataSource: string;
  /**
  * Name of the query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#name Dashboard#name}
  */
  readonly name: string;
  /**
  * compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#compute Dashboard#compute}
  */
  readonly compute: DashboardWidgetGeomapDefinitionRequestQueryUserJourneyQueryCompute;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#group_by Dashboard#group_by}
  */
  readonly groupBy?: DashboardWidgetGeomapDefinitionRequestQueryUserJourneyQueryGroupBy[] | cdktn.IResolvable;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#search Dashboard#search}
  */
  readonly search: DashboardWidgetGeomapDefinitionRequestQueryUserJourneyQuerySearch;
}

export function dashboardWidgetGeomapDefinitionRequestQueryUserJourneyQueryToTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryUserJourneyQueryOutputReference | DashboardWidgetGeomapDefinitionRequestQueryUserJourneyQuery): any {
  return dashboardWidgetChangeDefinitionRequestQueryUserJourneyQueryToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestQueryUserJourneyQueryToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryUserJourneyQueryOutputReference | DashboardWidgetGeomapDefinitionRequestQueryUserJourneyQuery): any {
  return dashboardWidgetChangeDefinitionRequestQueryUserJourneyQueryToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestQuery {
  /**
  * apm_dependency_stats_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#apm_dependency_stats_query Dashboard#apm_dependency_stats_query}
  */
  readonly apmDependencyStatsQuery?: DashboardWidgetGeomapDefinitionRequestQueryApmDependencyStatsQuery;
  /**
  * apm_metrics_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#apm_metrics_query Dashboard#apm_metrics_query}
  */
  readonly apmMetricsQuery?: DashboardWidgetGeomapDefinitionRequestQueryApmMetricsQuery;
  /**
  * apm_resource_stats_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#apm_resource_stats_query Dashboard#apm_resource_stats_query}
  */
  readonly apmResourceStatsQuery?: DashboardWidgetGeomapDefinitionRequestQueryApmResourceStatsQuery;
  /**
  * cloud_cost_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#cloud_cost_query Dashboard#cloud_cost_query}
  */
  readonly cloudCostQuery?: DashboardWidgetGeomapDefinitionRequestQueryCloudCostQuery;
  /**
  * event_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#event_query Dashboard#event_query}
  */
  readonly eventQuery?: DashboardWidgetGeomapDefinitionRequestQueryEventQuery;
  /**
  * metric_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#metric_query Dashboard#metric_query}
  */
  readonly metricQuery?: DashboardWidgetGeomapDefinitionRequestQueryMetricQuery;
  /**
  * process_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#process_query Dashboard#process_query}
  */
  readonly processQuery?: DashboardWidgetGeomapDefinitionRequestQueryProcessQuery;
  /**
  * product_analytics_extended_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#product_analytics_extended_query Dashboard#product_analytics_extended_query}
  */
  readonly productAnalyticsExtendedQuery?: DashboardWidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQuery;
  /**
  * retention_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#retention_query Dashboard#retention_query}
  */
  readonly retentionQuery?: DashboardWidgetGeomapDefinitionRequestQueryRetentionQuery;
  /**
  * slo_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#slo_query Dashboard#slo_query}
  */
  readonly sloQuery?: DashboardWidgetGeomapDefinitionRequestQuerySloQuery;
  /**
  * user_journey_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#user_journey_query Dashboard#user_journey_query}
  */
  readonly userJourneyQuery?: DashboardWidgetGeomapDefinitionRequestQueryUserJourneyQuery;
}

export function dashboardWidgetGeomapDefinitionRequestQueryToTerraform(struct?: DashboardWidgetGeomapDefinitionRequestQuery | cdktn.IResolvable): any {
  return dashboardWidgetChangeDefinitionRequestQueryToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestQueryToHclTerraform(struct?: DashboardWidgetGeomapDefinitionRequestQuery | cdktn.IResolvable): any {
  return dashboardWidgetChangeDefinitionRequestQueryToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestRumQueryComputeQuery {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#aggregation Dashboard#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#facet Dashboard#facet}
  */
  readonly facet?: string;
  /**
  * Define the time interval in seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#interval Dashboard#interval}
  */
  readonly interval?: number;
}

export function dashboardWidgetGeomapDefinitionRequestRumQueryComputeQueryToTerraform(struct?: DashboardWidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | DashboardWidgetGeomapDefinitionRequestRumQueryComputeQuery): any {
  return dashboardWidgetChangeDefinitionRequestApmQueryComputeQueryToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestRumQueryComputeQueryToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | DashboardWidgetGeomapDefinitionRequestRumQueryComputeQuery): any {
  return dashboardWidgetChangeDefinitionRequestApmQueryComputeQueryToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestRumQueryGroupBySortQuery {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#aggregation Dashboard#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#facet Dashboard#facet}
  */
  readonly facet?: string;
  /**
  * Widget sorting methods. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#order Dashboard#order}
  */
  readonly order: string;
}

export function dashboardWidgetGeomapDefinitionRequestRumQueryGroupBySortQueryToTerraform(struct?: DashboardWidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | DashboardWidgetGeomapDefinitionRequestRumQueryGroupBySortQuery): any {
  return dashboardWidgetChangeDefinitionRequestApmQueryGroupBySortQueryToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestRumQueryGroupBySortQueryToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | DashboardWidgetGeomapDefinitionRequestRumQueryGroupBySortQuery): any {
  return dashboardWidgetChangeDefinitionRequestApmQueryGroupBySortQueryToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestRumQueryGroupBy {
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#facet Dashboard#facet}
  */
  readonly facet?: string;
  /**
  * The maximum number of items in the group.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#limit Dashboard#limit}
  */
  readonly limit?: number;
  /**
  * sort_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#sort_query Dashboard#sort_query}
  */
  readonly sortQuery?: DashboardWidgetGeomapDefinitionRequestRumQueryGroupBySortQuery;
}

export function dashboardWidgetGeomapDefinitionRequestRumQueryGroupByToTerraform(struct?: DashboardWidgetGeomapDefinitionRequestRumQueryGroupBy | cdktn.IResolvable): any {
  return dashboardWidgetChangeDefinitionRequestApmQueryGroupByToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestRumQueryGroupByToHclTerraform(struct?: DashboardWidgetGeomapDefinitionRequestRumQueryGroupBy | cdktn.IResolvable): any {
  return dashboardWidgetChangeDefinitionRequestApmQueryGroupByToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestRumQueryMultiCompute {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#aggregation Dashboard#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#facet Dashboard#facet}
  */
  readonly facet?: string;
  /**
  * Define the time interval in seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#interval Dashboard#interval}
  */
  readonly interval?: number;
}

export function dashboardWidgetGeomapDefinitionRequestRumQueryMultiComputeToTerraform(struct?: DashboardWidgetGeomapDefinitionRequestRumQueryMultiCompute | cdktn.IResolvable): any {
  return dashboardWidgetChangeDefinitionRequestApmQueryMultiComputeToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestRumQueryMultiComputeToHclTerraform(struct?: DashboardWidgetGeomapDefinitionRequestRumQueryMultiCompute | cdktn.IResolvable): any {
  return dashboardWidgetChangeDefinitionRequestApmQueryMultiComputeToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequestRumQuery {
  /**
  * A comma separated-list of index names. Use `*` to query all indexes at once. [Multiple Indexes](https://docs.datadoghq.com/logs/indexes/#multiple-indexes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#index Dashboard#index}
  */
  readonly index: string;
  /**
  * The search query to use.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#search_query Dashboard#search_query}
  */
  readonly searchQuery?: string;
  /**
  * compute_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#compute_query Dashboard#compute_query}
  */
  readonly computeQuery?: DashboardWidgetGeomapDefinitionRequestRumQueryComputeQuery;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#group_by Dashboard#group_by}
  */
  readonly groupBy?: DashboardWidgetGeomapDefinitionRequestRumQueryGroupBy[] | cdktn.IResolvable;
  /**
  * multi_compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#multi_compute Dashboard#multi_compute}
  */
  readonly multiCompute?: DashboardWidgetGeomapDefinitionRequestRumQueryMultiCompute[] | cdktn.IResolvable;
}

export function dashboardWidgetGeomapDefinitionRequestRumQueryToTerraform(struct?: DashboardWidgetChangeDefinitionRequestApmQueryOutputReference | DashboardWidgetGeomapDefinitionRequestRumQuery): any {
  return dashboardWidgetChangeDefinitionRequestApmQueryToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionRequestRumQueryToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestApmQueryOutputReference | DashboardWidgetGeomapDefinitionRequestRumQuery): any {
  return dashboardWidgetChangeDefinitionRequestApmQueryToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionRequest {
  /**
  * The metric query to use for this widget. **Deprecated.** Use queries and formulas instead.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#q Dashboard#q}
  */
  readonly q?: string;
  /**
  * formula block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#formula Dashboard#formula}
  */
  readonly formula?: DashboardWidgetGeomapDefinitionRequestFormula[] | cdktn.IResolvable;
  /**
  * log_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#log_query Dashboard#log_query}
  */
  readonly logQuery?: DashboardWidgetGeomapDefinitionRequestLogQuery;
  /**
  * query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#query Dashboard#query}
  */
  readonly query?: DashboardWidgetGeomapDefinitionRequestQuery[] | cdktn.IResolvable;
  /**
  * rum_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#rum_query Dashboard#rum_query}
  */
  readonly rumQuery?: DashboardWidgetGeomapDefinitionRequestRumQuery;
}

export function dashboardWidgetGeomapDefinitionRequestToTerraform(struct?: DashboardWidgetGeomapDefinitionRequest | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    q: cdktn.stringToTerraform(struct!.q),
    formula: cdktn.listMapper(dashboardWidgetChangeDefinitionRequestFormulaToTerraform, true)(struct!.formula),
    log_query: dashboardWidgetChangeDefinitionRequestApmQueryToTerraform(struct!.logQuery),
    query: cdktn.listMapper(dashboardWidgetChangeDefinitionRequestQueryToTerraform, true)(struct!.query),
    rum_query: dashboardWidgetChangeDefinitionRequestApmQueryToTerraform(struct!.rumQuery),
  }
}


export function dashboardWidgetGeomapDefinitionRequestToHclTerraform(struct?: DashboardWidgetGeomapDefinitionRequest | cdktn.IResolvable): any {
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
    formula: {
      value: cdktn.listMapperHcl(dashboardWidgetChangeDefinitionRequestFormulaToHclTerraform, true)(struct!.formula),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetChangeDefinitionRequestFormulaList",
    },
    log_query: {
      value: dashboardWidgetChangeDefinitionRequestApmQueryToHclTerraform(struct!.logQuery),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetChangeDefinitionRequestApmQueryList",
    },
    query: {
      value: cdktn.listMapperHcl(dashboardWidgetChangeDefinitionRequestQueryToHclTerraform, true)(struct!.query),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetChangeDefinitionRequestQueryList",
    },
    rum_query: {
      value: dashboardWidgetChangeDefinitionRequestApmQueryToHclTerraform(struct!.rumQuery),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetChangeDefinitionRequestApmQueryList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DashboardWidgetGeomapDefinitionRequestOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DashboardWidgetGeomapDefinitionRequest | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._q !== undefined) {
      hasAnyValues = true;
      internalValueResult.q = this._q;
    }
    if (this._formula?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.formula = this._formula?.internalValue;
    }
    if (this._logQuery?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.logQuery = this._logQuery?.internalValue;
    }
    if (this._query?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.query = this._query?.internalValue;
    }
    if (this._rumQuery?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.rumQuery = this._rumQuery?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DashboardWidgetGeomapDefinitionRequest | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._q = undefined;
      this._formula.internalValue = undefined;
      this._logQuery.internalValue = undefined;
      this._query.internalValue = undefined;
      this._rumQuery.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._q = value.q;
      this._formula.internalValue = value.formula;
      this._logQuery.internalValue = value.logQuery;
      this._query.internalValue = value.query;
      this._rumQuery.internalValue = value.rumQuery;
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

  // formula - computed: false, optional: true, required: false
  private _formula = new DashboardWidgetChangeDefinitionRequestFormulaList(this, "formula", false);
  public get formula() {
    return this._formula;
  }
  public putFormula(value: DashboardWidgetGeomapDefinitionRequestFormula[] | cdktn.IResolvable) {
    this._formula.internalValue = value;
  }
  public resetFormula() {
    this._formula.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get formulaInput(): DashboardWidgetGeomapDefinitionRequestFormula[] | cdktn.IResolvable | undefined {
    return this._formula.internalValue;
  }

  // log_query - computed: false, optional: true, required: false
  private _logQuery = new DashboardWidgetChangeDefinitionRequestApmQueryOutputReference(this, "log_query");
  public get logQuery() {
    return this._logQuery;
  }
  public putLogQuery(value: DashboardWidgetGeomapDefinitionRequestLogQuery) {
    this._logQuery.internalValue = value;
  }
  public resetLogQuery() {
    this._logQuery.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get logQueryInput(): DashboardWidgetGeomapDefinitionRequestLogQuery | undefined {
    return this._logQuery.internalValue;
  }

  // query - computed: false, optional: true, required: false
  private _query = new DashboardWidgetChangeDefinitionRequestQueryList(this, "query", false);
  public get query() {
    return this._query;
  }
  public putQuery(value: DashboardWidgetGeomapDefinitionRequestQuery[] | cdktn.IResolvable) {
    this._query.internalValue = value;
  }
  public resetQuery() {
    this._query.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get queryInput(): DashboardWidgetGeomapDefinitionRequestQuery[] | cdktn.IResolvable | undefined {
    return this._query.internalValue;
  }

  // rum_query - computed: false, optional: true, required: false
  private _rumQuery = new DashboardWidgetChangeDefinitionRequestApmQueryOutputReference(this, "rum_query");
  public get rumQuery() {
    return this._rumQuery;
  }
  public putRumQuery(value: DashboardWidgetGeomapDefinitionRequestRumQuery) {
    this._rumQuery.internalValue = value;
  }
  public resetRumQuery() {
    this._rumQuery.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get rumQueryInput(): DashboardWidgetGeomapDefinitionRequestRumQuery | undefined {
    return this._rumQuery.internalValue;
  }
}

export class DashboardWidgetGeomapDefinitionRequestList extends cdktn.ComplexList {
  public internalValue? : DashboardWidgetGeomapDefinitionRequest[] | cdktn.IResolvable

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
  public get(index: number): DashboardWidgetGeomapDefinitionRequestOutputReference {
    return new DashboardWidgetGeomapDefinitionRequestOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DashboardWidgetGeomapDefinitionStyle {
  /**
  * The color palette to apply to the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#palette Dashboard#palette}
  */
  readonly palette: string;
  /**
  * A Boolean indicating whether to flip the palette tones.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#palette_flip Dashboard#palette_flip}
  */
  readonly paletteFlip: boolean | cdktn.IResolvable;
}

export function dashboardWidgetGeomapDefinitionStyleToTerraform(struct?: DashboardWidgetGeomapDefinitionStyleOutputReference | DashboardWidgetGeomapDefinitionStyle): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    palette: cdktn.stringToTerraform(struct!.palette),
    palette_flip: cdktn.booleanToTerraform(struct!.paletteFlip),
  }
}


export function dashboardWidgetGeomapDefinitionStyleToHclTerraform(struct?: DashboardWidgetGeomapDefinitionStyleOutputReference | DashboardWidgetGeomapDefinitionStyle): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    palette: {
      value: cdktn.stringToHclTerraform(struct!.palette),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    palette_flip: {
      value: cdktn.booleanToHclTerraform(struct!.paletteFlip),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DashboardWidgetGeomapDefinitionStyleOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): DashboardWidgetGeomapDefinitionStyle | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._palette !== undefined) {
      hasAnyValues = true;
      internalValueResult.palette = this._palette;
    }
    if (this._paletteFlip !== undefined) {
      hasAnyValues = true;
      internalValueResult.paletteFlip = this._paletteFlip;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DashboardWidgetGeomapDefinitionStyle | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._palette = undefined;
      this._paletteFlip = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._palette = value.palette;
      this._paletteFlip = value.paletteFlip;
    }
  }

  // palette - computed: false, optional: false, required: true
  private _palette?: string; 
  public get palette() {
    return this.getStringAttribute('palette');
  }
  public set palette(value: string) {
    this._palette = value;
  }
  // Temporarily expose input value. Use with caution.
  public get paletteInput() {
    return this._palette;
  }

  // palette_flip - computed: false, optional: false, required: true
  private _paletteFlip?: boolean | cdktn.IResolvable; 
  public get paletteFlip() {
    return this.getBooleanAttribute('palette_flip');
  }
  public set paletteFlip(value: boolean | cdktn.IResolvable) {
    this._paletteFlip = value;
  }
  // Temporarily expose input value. Use with caution.
  public get paletteFlipInput() {
    return this._paletteFlip;
  }
}
export interface DashboardWidgetGeomapDefinitionTimeFixed {
  /**
  * Start time in seconds since epoch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#from Dashboard#from}
  */
  readonly from: number;
  /**
  * End time in seconds since epoch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#to Dashboard#to}
  */
  readonly to: number;
}

export function dashboardWidgetGeomapDefinitionTimeFixedToTerraform(struct?: DashboardDefaultTimeframeFixedOutputReference | DashboardWidgetGeomapDefinitionTimeFixed): any {
  return dashboardDefaultTimeframeFixedToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionTimeFixedToHclTerraform(struct?: DashboardDefaultTimeframeFixedOutputReference | DashboardWidgetGeomapDefinitionTimeFixed): any {
  return dashboardDefaultTimeframeFixedToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionTimeLive {
  /**
  * Unit of the time span. Valid values are `minute`, `hour`, `day`, `week`, `month`, `year`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#unit Dashboard#unit}
  */
  readonly unit: string;
  /**
  * Value of the time span.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#value Dashboard#value}
  */
  readonly value: number;
}

export function dashboardWidgetGeomapDefinitionTimeLiveToTerraform(struct?: DashboardDefaultTimeframeLiveOutputReference | DashboardWidgetGeomapDefinitionTimeLive): any {
  return dashboardDefaultTimeframeLiveToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionTimeLiveToHclTerraform(struct?: DashboardDefaultTimeframeLiveOutputReference | DashboardWidgetGeomapDefinitionTimeLive): any {
  return dashboardDefaultTimeframeLiveToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionTime {
  /**
  * fixed block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#fixed Dashboard#fixed}
  */
  readonly fixed?: DashboardWidgetGeomapDefinitionTimeFixed;
  /**
  * live block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#live Dashboard#live}
  */
  readonly live?: DashboardWidgetGeomapDefinitionTimeLive;
}

export function dashboardWidgetGeomapDefinitionTimeToTerraform(struct?: DashboardDefaultTimeframeOutputReference | DashboardWidgetGeomapDefinitionTime): any {
  return dashboardDefaultTimeframeToTerraform(struct);
}

export function dashboardWidgetGeomapDefinitionTimeToHclTerraform(struct?: DashboardDefaultTimeframeOutputReference | DashboardWidgetGeomapDefinitionTime): any {
  return dashboardDefaultTimeframeToHclTerraform(struct);
}
export interface DashboardWidgetGeomapDefinitionView {
  /**
  * The 2-letter ISO code of a country to focus the map on, or `WORLD` for global view, or a region (`EMEA`, `APAC`, `LATAM`), or a continent (`NORTH_AMERICA`, `SOUTH_AMERICA`, `EUROPE`, `AFRICA`, `ASIA`, `OCEANIA`).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#focus Dashboard#focus}
  */
  readonly focus: string;
}

export function dashboardWidgetGeomapDefinitionViewToTerraform(struct?: DashboardWidgetGeomapDefinitionViewOutputReference | DashboardWidgetGeomapDefinitionView): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    focus: cdktn.stringToTerraform(struct!.focus),
  }
}


export function dashboardWidgetGeomapDefinitionViewToHclTerraform(struct?: DashboardWidgetGeomapDefinitionViewOutputReference | DashboardWidgetGeomapDefinitionView): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    focus: {
      value: cdktn.stringToHclTerraform(struct!.focus),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DashboardWidgetGeomapDefinitionViewOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): DashboardWidgetGeomapDefinitionView | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._focus !== undefined) {
      hasAnyValues = true;
      internalValueResult.focus = this._focus;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DashboardWidgetGeomapDefinitionView | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._focus = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._focus = value.focus;
    }
  }

  // focus - computed: false, optional: false, required: true
  private _focus?: string; 
  public get focus() {
    return this.getStringAttribute('focus');
  }
  public set focus(value: string) {
    this._focus = value;
  }
  // Temporarily expose input value. Use with caution.
  public get focusInput() {
    return this._focus;
  }
}
export interface DashboardWidgetGeomapDefinition {
  /**
  * The description of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#description Dashboard#description}
  */
  readonly description?: string;
  /**
  * Hide any portion of the widget's timeframe that is incomplete due to cost data not being available.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#hide_incomplete_cost_data Dashboard#hide_incomplete_cost_data}
  */
  readonly hideIncompleteCostData?: boolean | cdktn.IResolvable;
  /**
  * The timeframe to use when displaying the widget. Valid values are `1m`, `5m`, `10m`, `15m`, `30m`, `1h`, `4h`, `1d`, `2d`, `1w`, `1mo`, `3mo`, `6mo`, `week_to_date`, `month_to_date`, `1y`, `alert`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#live_span Dashboard#live_span}
  */
  readonly liveSpan?: string;
  /**
  * The title of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#title Dashboard#title}
  */
  readonly title?: string;
  /**
  * The alignment of the widget's title. Valid values are `center`, `left`, `right`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#title_align Dashboard#title_align}
  */
  readonly titleAlign?: string;
  /**
  * The size of the widget's title (defaults to 16).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#title_size Dashboard#title_size}
  */
  readonly titleSize?: string;
  /**
  * custom_link block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#custom_link Dashboard#custom_link}
  */
  readonly customLink?: DashboardWidgetGeomapDefinitionCustomLink[] | cdktn.IResolvable;
  /**
  * request block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#request Dashboard#request}
  */
  readonly request?: DashboardWidgetGeomapDefinitionRequest[] | cdktn.IResolvable;
  /**
  * style block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#style Dashboard#style}
  */
  readonly style?: DashboardWidgetGeomapDefinitionStyle;
  /**
  * time block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#time Dashboard#time}
  */
  readonly time?: DashboardWidgetGeomapDefinitionTime;
  /**
  * view block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#view Dashboard#view}
  */
  readonly view?: DashboardWidgetGeomapDefinitionView;
}

export function dashboardWidgetGeomapDefinitionToTerraform(struct?: DashboardWidgetGeomapDefinitionOutputReference | DashboardWidgetGeomapDefinition): any {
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
    custom_link: cdktn.listMapper(dashboardWidgetChangeDefinitionCustomLinkToTerraform, true)(struct!.customLink),
    request: cdktn.listMapper(dashboardWidgetGeomapDefinitionRequestToTerraform, true)(struct!.request),
    style: dashboardWidgetGeomapDefinitionStyleToTerraform(struct!.style),
    time: dashboardDefaultTimeframeToTerraform(struct!.time),
    view: dashboardWidgetGeomapDefinitionViewToTerraform(struct!.view),
  }
}


export function dashboardWidgetGeomapDefinitionToHclTerraform(struct?: DashboardWidgetGeomapDefinitionOutputReference | DashboardWidgetGeomapDefinition): any {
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
      value: cdktn.listMapperHcl(dashboardWidgetChangeDefinitionCustomLinkToHclTerraform, true)(struct!.customLink),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetChangeDefinitionCustomLinkList",
    },
    request: {
      value: cdktn.listMapperHcl(dashboardWidgetGeomapDefinitionRequestToHclTerraform, true)(struct!.request),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetGeomapDefinitionRequestList",
    },
    style: {
      value: dashboardWidgetGeomapDefinitionStyleToHclTerraform(struct!.style),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetGeomapDefinitionStyleList",
    },
    time: {
      value: dashboardDefaultTimeframeToHclTerraform(struct!.time),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardDefaultTimeframeList",
    },
    view: {
      value: dashboardWidgetGeomapDefinitionViewToHclTerraform(struct!.view),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardWidgetGeomapDefinitionViewList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DashboardWidgetGeomapDefinitionOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): DashboardWidgetGeomapDefinition | undefined {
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
    if (this._style?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.style = this._style?.internalValue;
    }
    if (this._time?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.time = this._time?.internalValue;
    }
    if (this._view?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.view = this._view?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DashboardWidgetGeomapDefinition | undefined) {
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
      this._style.internalValue = undefined;
      this._time.internalValue = undefined;
      this._view.internalValue = undefined;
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
      this._style.internalValue = value.style;
      this._time.internalValue = value.time;
      this._view.internalValue = value.view;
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
  private _customLink = new DashboardWidgetChangeDefinitionCustomLinkList(this, "custom_link", false);
  public get customLink() {
    return this._customLink;
  }
  public putCustomLink(value: DashboardWidgetGeomapDefinitionCustomLink[] | cdktn.IResolvable) {
    this._customLink.internalValue = value;
  }
  public resetCustomLink() {
    this._customLink.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get customLinkInput(): DashboardWidgetGeomapDefinitionCustomLink[] | cdktn.IResolvable | undefined {
    return this._customLink.internalValue;
  }

  // request - computed: false, optional: true, required: false
  private _request = new DashboardWidgetGeomapDefinitionRequestList(this, "request", false);
  public get request() {
    return this._request;
  }
  public putRequest(value: DashboardWidgetGeomapDefinitionRequest[] | cdktn.IResolvable) {
    this._request.internalValue = value;
  }
  public resetRequest() {
    this._request.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get requestInput() {
    return this._request.internalValue;
  }

  // style - computed: false, optional: true, required: false
  private _style = new DashboardWidgetGeomapDefinitionStyleOutputReference(this, "style");
  public get style() {
    return this._style;
  }
  public putStyle(value: DashboardWidgetGeomapDefinitionStyle) {
    this._style.internalValue = value;
  }
  public resetStyle() {
    this._style.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get styleInput() {
    return this._style.internalValue;
  }

  // time - computed: false, optional: true, required: false
  private _time = new DashboardDefaultTimeframeOutputReference(this, "time");
  public get time() {
    return this._time;
  }
  public putTime(value: DashboardWidgetGeomapDefinitionTime) {
    this._time.internalValue = value;
  }
  public resetTime() {
    this._time.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get timeInput(): DashboardWidgetGeomapDefinitionTime | undefined {
    return this._time.internalValue;
  }

  // view - computed: false, optional: true, required: false
  private _view = new DashboardWidgetGeomapDefinitionViewOutputReference(this, "view");
  public get view() {
    return this._view;
  }
  public putView(value: DashboardWidgetGeomapDefinitionView) {
    this._view.internalValue = value;
  }
  public resetView() {
    this._view.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get viewInput() {
    return this._view.internalValue;
  }
}
export interface DashboardWidgetGroupDefinitionTimeFixed {
  /**
  * Start time in seconds since epoch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#from Dashboard#from}
  */
  readonly from: number;
  /**
  * End time in seconds since epoch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#to Dashboard#to}
  */
  readonly to: number;
}

export function dashboardWidgetGroupDefinitionTimeFixedToTerraform(struct?: DashboardDefaultTimeframeFixedOutputReference | DashboardWidgetGroupDefinitionTimeFixed): any {
  return dashboardDefaultTimeframeFixedToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionTimeFixedToHclTerraform(struct?: DashboardDefaultTimeframeFixedOutputReference | DashboardWidgetGroupDefinitionTimeFixed): any {
  return dashboardDefaultTimeframeFixedToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionTimeLive {
  /**
  * Unit of the time span. Valid values are `minute`, `hour`, `day`, `week`, `month`, `year`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#unit Dashboard#unit}
  */
  readonly unit: string;
  /**
  * Value of the time span.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#value Dashboard#value}
  */
  readonly value: number;
}

export function dashboardWidgetGroupDefinitionTimeLiveToTerraform(struct?: DashboardDefaultTimeframeLiveOutputReference | DashboardWidgetGroupDefinitionTimeLive): any {
  return dashboardDefaultTimeframeLiveToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionTimeLiveToHclTerraform(struct?: DashboardDefaultTimeframeLiveOutputReference | DashboardWidgetGroupDefinitionTimeLive): any {
  return dashboardDefaultTimeframeLiveToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionTime {
  /**
  * fixed block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#fixed Dashboard#fixed}
  */
  readonly fixed?: DashboardWidgetGroupDefinitionTimeFixed;
  /**
  * live block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#live Dashboard#live}
  */
  readonly live?: DashboardWidgetGroupDefinitionTimeLive;
}

export function dashboardWidgetGroupDefinitionTimeToTerraform(struct?: DashboardDefaultTimeframeOutputReference | DashboardWidgetGroupDefinitionTime): any {
  return dashboardDefaultTimeframeToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionTimeToHclTerraform(struct?: DashboardDefaultTimeframeOutputReference | DashboardWidgetGroupDefinitionTime): any {
  return dashboardDefaultTimeframeToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetAlertGraphDefinitionTimeFixed {
  /**
  * Start time in seconds since epoch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#from Dashboard#from}
  */
  readonly from: number;
  /**
  * End time in seconds since epoch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#to Dashboard#to}
  */
  readonly to: number;
}

export function dashboardWidgetGroupDefinitionWidgetAlertGraphDefinitionTimeFixedToTerraform(struct?: DashboardDefaultTimeframeFixedOutputReference | DashboardWidgetGroupDefinitionWidgetAlertGraphDefinitionTimeFixed): any {
  return dashboardDefaultTimeframeFixedToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetAlertGraphDefinitionTimeFixedToHclTerraform(struct?: DashboardDefaultTimeframeFixedOutputReference | DashboardWidgetGroupDefinitionWidgetAlertGraphDefinitionTimeFixed): any {
  return dashboardDefaultTimeframeFixedToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetAlertGraphDefinitionTimeLive {
  /**
  * Unit of the time span. Valid values are `minute`, `hour`, `day`, `week`, `month`, `year`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#unit Dashboard#unit}
  */
  readonly unit: string;
  /**
  * Value of the time span.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#value Dashboard#value}
  */
  readonly value: number;
}

export function dashboardWidgetGroupDefinitionWidgetAlertGraphDefinitionTimeLiveToTerraform(struct?: DashboardDefaultTimeframeLiveOutputReference | DashboardWidgetGroupDefinitionWidgetAlertGraphDefinitionTimeLive): any {
  return dashboardDefaultTimeframeLiveToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetAlertGraphDefinitionTimeLiveToHclTerraform(struct?: DashboardDefaultTimeframeLiveOutputReference | DashboardWidgetGroupDefinitionWidgetAlertGraphDefinitionTimeLive): any {
  return dashboardDefaultTimeframeLiveToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetAlertGraphDefinitionTime {
  /**
  * fixed block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#fixed Dashboard#fixed}
  */
  readonly fixed?: DashboardWidgetGroupDefinitionWidgetAlertGraphDefinitionTimeFixed;
  /**
  * live block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#live Dashboard#live}
  */
  readonly live?: DashboardWidgetGroupDefinitionWidgetAlertGraphDefinitionTimeLive;
}

export function dashboardWidgetGroupDefinitionWidgetAlertGraphDefinitionTimeToTerraform(struct?: DashboardDefaultTimeframeOutputReference | DashboardWidgetGroupDefinitionWidgetAlertGraphDefinitionTime): any {
  return dashboardDefaultTimeframeToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetAlertGraphDefinitionTimeToHclTerraform(struct?: DashboardDefaultTimeframeOutputReference | DashboardWidgetGroupDefinitionWidgetAlertGraphDefinitionTime): any {
  return dashboardDefaultTimeframeToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetAlertGraphDefinition {
  /**
  * The ID of the monitor used by the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#alert_id Dashboard#alert_id}
  */
  readonly alertId: string;
  /**
  * The description of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#description Dashboard#description}
  */
  readonly description?: string;
  /**
  * Hide any portion of the widget's timeframe that is incomplete due to cost data not being available.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#hide_incomplete_cost_data Dashboard#hide_incomplete_cost_data}
  */
  readonly hideIncompleteCostData?: boolean | cdktn.IResolvable;
  /**
  * The timeframe to use when displaying the widget. Valid values are `1m`, `5m`, `10m`, `15m`, `30m`, `1h`, `4h`, `1d`, `2d`, `1w`, `1mo`, `3mo`, `6mo`, `week_to_date`, `month_to_date`, `1y`, `alert`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#live_span Dashboard#live_span}
  */
  readonly liveSpan?: string;
  /**
  * The title of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#title Dashboard#title}
  */
  readonly title?: string;
  /**
  * The alignment of the widget's title. Valid values are `center`, `left`, `right`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#title_align Dashboard#title_align}
  */
  readonly titleAlign?: string;
  /**
  * The size of the widget's title (defaults to 16).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#title_size Dashboard#title_size}
  */
  readonly titleSize?: string;
  /**
  * Whether to display the Alert Graph as a timeseries or a top list. Valid values are `timeseries`, `toplist`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#viz_type Dashboard#viz_type}
  */
  readonly vizType: string;
  /**
  * time block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#time Dashboard#time}
  */
  readonly time?: DashboardWidgetGroupDefinitionWidgetAlertGraphDefinitionTime;
}

export function dashboardWidgetGroupDefinitionWidgetAlertGraphDefinitionToTerraform(struct?: DashboardWidgetAlertGraphDefinitionOutputReference | DashboardWidgetGroupDefinitionWidgetAlertGraphDefinition): any {
  return dashboardWidgetAlertGraphDefinitionToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetAlertGraphDefinitionToHclTerraform(struct?: DashboardWidgetAlertGraphDefinitionOutputReference | DashboardWidgetGroupDefinitionWidgetAlertGraphDefinition): any {
  return dashboardWidgetAlertGraphDefinitionToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetAlertValueDefinitionTimeFixed {
  /**
  * Start time in seconds since epoch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#from Dashboard#from}
  */
  readonly from: number;
  /**
  * End time in seconds since epoch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#to Dashboard#to}
  */
  readonly to: number;
}

export function dashboardWidgetGroupDefinitionWidgetAlertValueDefinitionTimeFixedToTerraform(struct?: DashboardDefaultTimeframeFixedOutputReference | DashboardWidgetGroupDefinitionWidgetAlertValueDefinitionTimeFixed): any {
  return dashboardDefaultTimeframeFixedToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetAlertValueDefinitionTimeFixedToHclTerraform(struct?: DashboardDefaultTimeframeFixedOutputReference | DashboardWidgetGroupDefinitionWidgetAlertValueDefinitionTimeFixed): any {
  return dashboardDefaultTimeframeFixedToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetAlertValueDefinitionTimeLive {
  /**
  * Unit of the time span. Valid values are `minute`, `hour`, `day`, `week`, `month`, `year`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#unit Dashboard#unit}
  */
  readonly unit: string;
  /**
  * Value of the time span.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#value Dashboard#value}
  */
  readonly value: number;
}

export function dashboardWidgetGroupDefinitionWidgetAlertValueDefinitionTimeLiveToTerraform(struct?: DashboardDefaultTimeframeLiveOutputReference | DashboardWidgetGroupDefinitionWidgetAlertValueDefinitionTimeLive): any {
  return dashboardDefaultTimeframeLiveToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetAlertValueDefinitionTimeLiveToHclTerraform(struct?: DashboardDefaultTimeframeLiveOutputReference | DashboardWidgetGroupDefinitionWidgetAlertValueDefinitionTimeLive): any {
  return dashboardDefaultTimeframeLiveToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetAlertValueDefinitionTime {
  /**
  * fixed block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#fixed Dashboard#fixed}
  */
  readonly fixed?: DashboardWidgetGroupDefinitionWidgetAlertValueDefinitionTimeFixed;
  /**
  * live block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#live Dashboard#live}
  */
  readonly live?: DashboardWidgetGroupDefinitionWidgetAlertValueDefinitionTimeLive;
}

export function dashboardWidgetGroupDefinitionWidgetAlertValueDefinitionTimeToTerraform(struct?: DashboardDefaultTimeframeOutputReference | DashboardWidgetGroupDefinitionWidgetAlertValueDefinitionTime): any {
  return dashboardDefaultTimeframeToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetAlertValueDefinitionTimeToHclTerraform(struct?: DashboardDefaultTimeframeOutputReference | DashboardWidgetGroupDefinitionWidgetAlertValueDefinitionTime): any {
  return dashboardDefaultTimeframeToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetAlertValueDefinition {
  /**
  * The ID of the monitor used by the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#alert_id Dashboard#alert_id}
  */
  readonly alertId: string;
  /**
  * The description of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#description Dashboard#description}
  */
  readonly description?: string;
  /**
  * Hide any portion of the widget's timeframe that is incomplete due to cost data not being available.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#hide_incomplete_cost_data Dashboard#hide_incomplete_cost_data}
  */
  readonly hideIncompleteCostData?: boolean | cdktn.IResolvable;
  /**
  * The timeframe to use when displaying the widget. Valid values are `1m`, `5m`, `10m`, `15m`, `30m`, `1h`, `4h`, `1d`, `2d`, `1w`, `1mo`, `3mo`, `6mo`, `week_to_date`, `month_to_date`, `1y`, `alert`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#live_span Dashboard#live_span}
  */
  readonly liveSpan?: string;
  /**
  * The precision to use when displaying the value. Use `*` for maximum precision.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#precision Dashboard#precision}
  */
  readonly precision?: number;
  /**
  * The alignment of the text in the widget. Valid values are `center`, `left`, `right`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#text_align Dashboard#text_align}
  */
  readonly textAlign?: string;
  /**
  * The title of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#title Dashboard#title}
  */
  readonly title?: string;
  /**
  * The alignment of the widget's title. Valid values are `center`, `left`, `right`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#title_align Dashboard#title_align}
  */
  readonly titleAlign?: string;
  /**
  * The size of the widget's title (defaults to 16).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#title_size Dashboard#title_size}
  */
  readonly titleSize?: string;
  /**
  * The unit for the value displayed in the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#unit Dashboard#unit}
  */
  readonly unit?: string;
  /**
  * time block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#time Dashboard#time}
  */
  readonly time?: DashboardWidgetGroupDefinitionWidgetAlertValueDefinitionTime;
}

export function dashboardWidgetGroupDefinitionWidgetAlertValueDefinitionToTerraform(struct?: DashboardWidgetAlertValueDefinitionOutputReference | DashboardWidgetGroupDefinitionWidgetAlertValueDefinition): any {
  return dashboardWidgetAlertValueDefinitionToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetAlertValueDefinitionToHclTerraform(struct?: DashboardWidgetAlertValueDefinitionOutputReference | DashboardWidgetGroupDefinitionWidgetAlertValueDefinition): any {
  return dashboardWidgetAlertValueDefinitionToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetBarChartDefinitionCustomLink {
  /**
  * The flag for toggling context menu link visibility.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#is_hidden Dashboard#is_hidden}
  */
  readonly isHidden?: boolean | cdktn.IResolvable;
  /**
  * The label for the custom link URL. Keep the label short and descriptive. Use metrics and tags as variables.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#label Dashboard#label}
  */
  readonly label?: string;
  /**
  * The URL of the custom link. URL must include `http` or `https`. A relative URL must start with `/`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#link Dashboard#link}
  */
  readonly link?: string;
  /**
  * The label ID that refers to a context menu link. Can be `logs`, `hosts`, `traces`, `profiles`, `processes`, `containers`, or `rum`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#override_label Dashboard#override_label}
  */
  readonly overrideLabel?: string;
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionCustomLinkToTerraform(struct?: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionCustomLink | cdktn.IResolvable): any {
  return dashboardWidgetChangeDefinitionCustomLinkToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionCustomLinkToHclTerraform(struct?: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionCustomLink | cdktn.IResolvable): any {
  return dashboardWidgetChangeDefinitionCustomLinkToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestApmQueryComputeQuery {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#aggregation Dashboard#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#facet Dashboard#facet}
  */
  readonly facet?: string;
  /**
  * Define the time interval in seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#interval Dashboard#interval}
  */
  readonly interval?: number;
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestApmQueryComputeQueryToTerraform(struct?: DashboardWidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestApmQueryComputeQuery): any {
  return dashboardWidgetChangeDefinitionRequestApmQueryComputeQueryToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestApmQueryComputeQueryToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestApmQueryComputeQuery): any {
  return dashboardWidgetChangeDefinitionRequestApmQueryComputeQueryToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestApmQueryGroupBySortQuery {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#aggregation Dashboard#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#facet Dashboard#facet}
  */
  readonly facet?: string;
  /**
  * Widget sorting methods. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#order Dashboard#order}
  */
  readonly order: string;
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestApmQueryGroupBySortQueryToTerraform(struct?: DashboardWidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestApmQueryGroupBySortQuery): any {
  return dashboardWidgetChangeDefinitionRequestApmQueryGroupBySortQueryToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestApmQueryGroupBySortQueryToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestApmQueryGroupBySortQuery): any {
  return dashboardWidgetChangeDefinitionRequestApmQueryGroupBySortQueryToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestApmQueryGroupBy {
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#facet Dashboard#facet}
  */
  readonly facet?: string;
  /**
  * The maximum number of items in the group.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#limit Dashboard#limit}
  */
  readonly limit?: number;
  /**
  * sort_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#sort_query Dashboard#sort_query}
  */
  readonly sortQuery?: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestApmQueryGroupBySortQuery;
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestApmQueryGroupByToTerraform(struct?: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestApmQueryGroupBy | cdktn.IResolvable): any {
  return dashboardWidgetChangeDefinitionRequestApmQueryGroupByToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestApmQueryGroupByToHclTerraform(struct?: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestApmQueryGroupBy | cdktn.IResolvable): any {
  return dashboardWidgetChangeDefinitionRequestApmQueryGroupByToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestApmQueryMultiCompute {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#aggregation Dashboard#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#facet Dashboard#facet}
  */
  readonly facet?: string;
  /**
  * Define the time interval in seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#interval Dashboard#interval}
  */
  readonly interval?: number;
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestApmQueryMultiComputeToTerraform(struct?: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestApmQueryMultiCompute | cdktn.IResolvable): any {
  return dashboardWidgetChangeDefinitionRequestApmQueryMultiComputeToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestApmQueryMultiComputeToHclTerraform(struct?: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestApmQueryMultiCompute | cdktn.IResolvable): any {
  return dashboardWidgetChangeDefinitionRequestApmQueryMultiComputeToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestApmQuery {
  /**
  * A comma separated-list of index names. Use `*` to query all indexes at once. [Multiple Indexes](https://docs.datadoghq.com/logs/indexes/#multiple-indexes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#index Dashboard#index}
  */
  readonly index: string;
  /**
  * The search query to use.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#search_query Dashboard#search_query}
  */
  readonly searchQuery?: string;
  /**
  * compute_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#compute_query Dashboard#compute_query}
  */
  readonly computeQuery?: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestApmQueryComputeQuery;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#group_by Dashboard#group_by}
  */
  readonly groupBy?: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestApmQueryGroupBy[] | cdktn.IResolvable;
  /**
  * multi_compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#multi_compute Dashboard#multi_compute}
  */
  readonly multiCompute?: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestApmQueryMultiCompute[] | cdktn.IResolvable;
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestApmQueryToTerraform(struct?: DashboardWidgetChangeDefinitionRequestApmQueryOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestApmQuery): any {
  return dashboardWidgetChangeDefinitionRequestApmQueryToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestApmQueryToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestApmQueryOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestApmQuery): any {
  return dashboardWidgetChangeDefinitionRequestApmQueryToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestConditionalFormats {
  /**
  * The comparator to use. Valid values are `=`, `>`, `>=`, `<`, `<=`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#comparator Dashboard#comparator}
  */
  readonly comparator: string;
  /**
  * The color palette to apply to the background, same values available as palette.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#custom_bg_color Dashboard#custom_bg_color}
  */
  readonly customBgColor?: string;
  /**
  * The color palette to apply to the foreground, same values available as palette.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#custom_fg_color Dashboard#custom_fg_color}
  */
  readonly customFgColor?: string;
  /**
  * Setting this to True hides values.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#hide_value Dashboard#hide_value}
  */
  readonly hideValue?: boolean | cdktn.IResolvable;
  /**
  * Displays an image as the background.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#image_url Dashboard#image_url}
  */
  readonly imageUrl?: string;
  /**
  * The metric from the request to correlate with this conditional format.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#metric Dashboard#metric}
  */
  readonly metric?: string;
  /**
  * The color palette to apply. Valid values are `blue`, `custom_bg`, `custom_image`, `custom_text`, `gray_on_white`, `grey`, `green`, `orange`, `red`, `red_on_white`, `white_on_gray`, `white_on_green`, `green_on_white`, `white_on_red`, `white_on_yellow`, `yellow_on_white`, `black_on_light_yellow`, `black_on_light_green`, `black_on_light_red`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#palette Dashboard#palette}
  */
  readonly palette: string;
  /**
  * Defines the displayed timeframe.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#timeframe Dashboard#timeframe}
  */
  readonly timeframe?: string;
  /**
  * A value for the comparator.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#value Dashboard#value}
  */
  readonly value: number;
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestConditionalFormatsToTerraform(struct?: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestConditionalFormats | cdktn.IResolvable): any {
  return dashboardWidgetHostmapDefinitionRequestConditionalFormatsToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestConditionalFormatsToHclTerraform(struct?: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestConditionalFormats | cdktn.IResolvable): any {
  return dashboardWidgetHostmapDefinitionRequestConditionalFormatsToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaCellDisplayModeOptions {
  /**
  * The type of trend line to display. Valid values are `area`, `line`, and `bars`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#trend_type Dashboard#trend_type}
  */
  readonly trendType?: string;
  /**
  * The scale of the y-axis. Valid values are `shared` and `independent`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#y_scale Dashboard#y_scale}
  */
  readonly yScale?: string;
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaCellDisplayModeOptionsToTerraform(struct?: DashboardWidgetChangeDefinitionRequestFormulaCellDisplayModeOptionsOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaCellDisplayModeOptions): any {
  return dashboardWidgetChangeDefinitionRequestFormulaCellDisplayModeOptionsToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaCellDisplayModeOptionsToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestFormulaCellDisplayModeOptionsOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaCellDisplayModeOptions): any {
  return dashboardWidgetChangeDefinitionRequestFormulaCellDisplayModeOptionsToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaConditionalFormats {
  /**
  * The comparator to use. Valid values are `=`, `>`, `>=`, `<`, `<=`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#comparator Dashboard#comparator}
  */
  readonly comparator: string;
  /**
  * The color palette to apply to the background, same values available as palette.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#custom_bg_color Dashboard#custom_bg_color}
  */
  readonly customBgColor?: string;
  /**
  * The color palette to apply to the foreground, same values available as palette.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#custom_fg_color Dashboard#custom_fg_color}
  */
  readonly customFgColor?: string;
  /**
  * Setting this to True hides values.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#hide_value Dashboard#hide_value}
  */
  readonly hideValue?: boolean | cdktn.IResolvable;
  /**
  * Displays an image as the background.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#image_url Dashboard#image_url}
  */
  readonly imageUrl?: string;
  /**
  * The metric from the request to correlate with this conditional format.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#metric Dashboard#metric}
  */
  readonly metric?: string;
  /**
  * The color palette to apply. Valid values are `blue`, `custom_bg`, `custom_image`, `custom_text`, `gray_on_white`, `grey`, `green`, `orange`, `red`, `red_on_white`, `white_on_gray`, `white_on_green`, `green_on_white`, `white_on_red`, `white_on_yellow`, `yellow_on_white`, `black_on_light_yellow`, `black_on_light_green`, `black_on_light_red`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#palette Dashboard#palette}
  */
  readonly palette: string;
  /**
  * Defines the displayed timeframe.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#timeframe Dashboard#timeframe}
  */
  readonly timeframe?: string;
  /**
  * A value for the comparator.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#value Dashboard#value}
  */
  readonly value: number;
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaConditionalFormatsToTerraform(struct?: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaConditionalFormats | cdktn.IResolvable): any {
  return dashboardWidgetHostmapDefinitionRequestConditionalFormatsToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaConditionalFormatsToHclTerraform(struct?: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaConditionalFormats | cdktn.IResolvable): any {
  return dashboardWidgetHostmapDefinitionRequestConditionalFormatsToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaLimit {
  /**
  * The number of results to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#count Dashboard#count}
  */
  readonly count?: number;
  /**
  * The direction of the sort. Valid values are `asc`, `desc`. Defaults to `"desc"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#order Dashboard#order}
  */
  readonly order?: string;
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaLimitToTerraform(struct?: DashboardWidgetChangeDefinitionRequestFormulaLimitOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaLimit): any {
  return dashboardWidgetChangeDefinitionRequestFormulaLimitToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaLimitToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestFormulaLimitOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaLimit): any {
  return dashboardWidgetChangeDefinitionRequestFormulaLimitToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaNumberFormatUnitCanonical {
  /**
  * per unit name. If you want to represent megabytes/s, you set 'unit_name' = 'megabyte' and 'per_unit_name = 'second'
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#per_unit_name Dashboard#per_unit_name}
  */
  readonly perUnitName?: string;
  /**
  * Unit name. It should be in singular form ('megabyte' and not 'megabytes')
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#unit_name Dashboard#unit_name}
  */
  readonly unitName?: string;
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaNumberFormatUnitCanonicalToTerraform(struct?: DashboardWidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaNumberFormatUnitCanonical): any {
  return dashboardWidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaNumberFormatUnitCanonicalToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaNumberFormatUnitCanonical): any {
  return dashboardWidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaNumberFormatUnitCustom {
  /**
  * Unit label
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#label Dashboard#label}
  */
  readonly label: string;
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaNumberFormatUnitCustomToTerraform(struct?: DashboardWidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaNumberFormatUnitCustom): any {
  return dashboardWidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaNumberFormatUnitCustomToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaNumberFormatUnitCustom): any {
  return dashboardWidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaNumberFormatUnit {
  /**
  * canonical block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#canonical Dashboard#canonical}
  */
  readonly canonical?: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaNumberFormatUnitCanonical;
  /**
  * custom block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#custom Dashboard#custom}
  */
  readonly custom?: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaNumberFormatUnitCustom;
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaNumberFormatUnitToTerraform(struct?: DashboardWidgetChangeDefinitionRequestFormulaNumberFormatUnitOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaNumberFormatUnit): any {
  return dashboardWidgetChangeDefinitionRequestFormulaNumberFormatUnitToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaNumberFormatUnitToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestFormulaNumberFormatUnitOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaNumberFormatUnit): any {
  return dashboardWidgetChangeDefinitionRequestFormulaNumberFormatUnitToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaNumberFormatUnitScale {
  /**
  * The name of the unit.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#unit_name Dashboard#unit_name}
  */
  readonly unitName: string;
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaNumberFormatUnitScaleToTerraform(struct?: DashboardWidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaNumberFormatUnitScale): any {
  return dashboardWidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaNumberFormatUnitScaleToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaNumberFormatUnitScale): any {
  return dashboardWidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaNumberFormat {
  /**
  * unit block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#unit Dashboard#unit}
  */
  readonly unit: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaNumberFormatUnit;
  /**
  * unit_scale block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#unit_scale Dashboard#unit_scale}
  */
  readonly unitScale?: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaNumberFormatUnitScale;
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaNumberFormatToTerraform(struct?: DashboardWidgetChangeDefinitionRequestFormulaNumberFormatOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaNumberFormat): any {
  return dashboardWidgetChangeDefinitionRequestFormulaNumberFormatToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaNumberFormatToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestFormulaNumberFormatOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaNumberFormat): any {
  return dashboardWidgetChangeDefinitionRequestFormulaNumberFormatToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaStyle {
  /**
  * The color palette used to display the formula. A guide to the available color palettes can be found at https://docs.datadoghq.com/dashboards/guide/widget_colors.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#palette Dashboard#palette}
  */
  readonly palette?: string;
  /**
  * Index specifying which color to use within the palette.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#palette_index Dashboard#palette_index}
  */
  readonly paletteIndex?: number;
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaStyleToTerraform(struct?: DashboardWidgetChangeDefinitionRequestFormulaStyleOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaStyle): any {
  return dashboardWidgetChangeDefinitionRequestFormulaStyleToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaStyleToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestFormulaStyleOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaStyle): any {
  return dashboardWidgetChangeDefinitionRequestFormulaStyleToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestFormula {
  /**
  * An expression alias.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#alias Dashboard#alias}
  */
  readonly alias?: string;
  /**
  * A list of display modes for each table cell. Valid values are `number`, `bar`, and `trend`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#cell_display_mode Dashboard#cell_display_mode}
  */
  readonly cellDisplayMode?: string;
  /**
  * A string expression built from queries, formulas, and functions.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#formula_expression Dashboard#formula_expression}
  */
  readonly formulaExpression: string;
  /**
  * cell_display_mode_options block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#cell_display_mode_options Dashboard#cell_display_mode_options}
  */
  readonly cellDisplayModeOptions?: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaCellDisplayModeOptions;
  /**
  * conditional_formats block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#conditional_formats Dashboard#conditional_formats}
  */
  readonly conditionalFormats?: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaConditionalFormats[] | cdktn.IResolvable;
  /**
  * limit block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#limit Dashboard#limit}
  */
  readonly limit?: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaLimit;
  /**
  * number_format block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#number_format Dashboard#number_format}
  */
  readonly numberFormat?: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaNumberFormat;
  /**
  * style block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#style Dashboard#style}
  */
  readonly style?: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaStyle;
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaToTerraform(struct?: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestFormula | cdktn.IResolvable): any {
  return dashboardWidgetChangeDefinitionRequestFormulaToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaToHclTerraform(struct?: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestFormula | cdktn.IResolvable): any {
  return dashboardWidgetChangeDefinitionRequestFormulaToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestLogQueryComputeQuery {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#aggregation Dashboard#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#facet Dashboard#facet}
  */
  readonly facet?: string;
  /**
  * Define the time interval in seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#interval Dashboard#interval}
  */
  readonly interval?: number;
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestLogQueryComputeQueryToTerraform(struct?: DashboardWidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestLogQueryComputeQuery): any {
  return dashboardWidgetChangeDefinitionRequestApmQueryComputeQueryToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestLogQueryComputeQueryToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestLogQueryComputeQuery): any {
  return dashboardWidgetChangeDefinitionRequestApmQueryComputeQueryToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestLogQueryGroupBySortQuery {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#aggregation Dashboard#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#facet Dashboard#facet}
  */
  readonly facet?: string;
  /**
  * Widget sorting methods. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#order Dashboard#order}
  */
  readonly order: string;
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestLogQueryGroupBySortQueryToTerraform(struct?: DashboardWidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestLogQueryGroupBySortQuery): any {
  return dashboardWidgetChangeDefinitionRequestApmQueryGroupBySortQueryToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestLogQueryGroupBySortQueryToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestLogQueryGroupBySortQuery): any {
  return dashboardWidgetChangeDefinitionRequestApmQueryGroupBySortQueryToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestLogQueryGroupBy {
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#facet Dashboard#facet}
  */
  readonly facet?: string;
  /**
  * The maximum number of items in the group.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#limit Dashboard#limit}
  */
  readonly limit?: number;
  /**
  * sort_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#sort_query Dashboard#sort_query}
  */
  readonly sortQuery?: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestLogQueryGroupBySortQuery;
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestLogQueryGroupByToTerraform(struct?: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestLogQueryGroupBy | cdktn.IResolvable): any {
  return dashboardWidgetChangeDefinitionRequestApmQueryGroupByToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestLogQueryGroupByToHclTerraform(struct?: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestLogQueryGroupBy | cdktn.IResolvable): any {
  return dashboardWidgetChangeDefinitionRequestApmQueryGroupByToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestLogQueryMultiCompute {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#aggregation Dashboard#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#facet Dashboard#facet}
  */
  readonly facet?: string;
  /**
  * Define the time interval in seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#interval Dashboard#interval}
  */
  readonly interval?: number;
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestLogQueryMultiComputeToTerraform(struct?: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestLogQueryMultiCompute | cdktn.IResolvable): any {
  return dashboardWidgetChangeDefinitionRequestApmQueryMultiComputeToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestLogQueryMultiComputeToHclTerraform(struct?: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestLogQueryMultiCompute | cdktn.IResolvable): any {
  return dashboardWidgetChangeDefinitionRequestApmQueryMultiComputeToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestLogQuery {
  /**
  * A comma separated-list of index names. Use `*` to query all indexes at once. [Multiple Indexes](https://docs.datadoghq.com/logs/indexes/#multiple-indexes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#index Dashboard#index}
  */
  readonly index: string;
  /**
  * The search query to use.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#search_query Dashboard#search_query}
  */
  readonly searchQuery?: string;
  /**
  * compute_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#compute_query Dashboard#compute_query}
  */
  readonly computeQuery?: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestLogQueryComputeQuery;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#group_by Dashboard#group_by}
  */
  readonly groupBy?: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestLogQueryGroupBy[] | cdktn.IResolvable;
  /**
  * multi_compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#multi_compute Dashboard#multi_compute}
  */
  readonly multiCompute?: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestLogQueryMultiCompute[] | cdktn.IResolvable;
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestLogQueryToTerraform(struct?: DashboardWidgetChangeDefinitionRequestApmQueryOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestLogQuery): any {
  return dashboardWidgetChangeDefinitionRequestApmQueryToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestLogQueryToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestApmQueryOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestLogQuery): any {
  return dashboardWidgetChangeDefinitionRequestApmQueryToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestProcessQuery {
  /**
  * A list of processes.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#filter_by Dashboard#filter_by}
  */
  readonly filterBy?: string[];
  /**
  * The max number of items in the filter list.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#limit Dashboard#limit}
  */
  readonly limit?: number;
  /**
  * Your chosen metric.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#metric Dashboard#metric}
  */
  readonly metric: string;
  /**
  * Your chosen search term.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#search_by Dashboard#search_by}
  */
  readonly searchBy?: string;
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestProcessQueryToTerraform(struct?: DashboardWidgetChangeDefinitionRequestProcessQueryOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestProcessQuery): any {
  return dashboardWidgetChangeDefinitionRequestProcessQueryToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestProcessQueryToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestProcessQueryOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestProcessQuery): any {
  return dashboardWidgetChangeDefinitionRequestProcessQueryToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryApmDependencyStatsQuery {
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#cross_org_uuids Dashboard#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for APM Dependency Stats queries. Valid values are `apm_dependency_stats`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#data_source Dashboard#data_source}
  */
  readonly dataSource: string;
  /**
  * APM environment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#env Dashboard#env}
  */
  readonly env: string;
  /**
  * Determines whether stats for upstream or downstream dependencies should be queried.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#is_upstream Dashboard#is_upstream}
  */
  readonly isUpstream?: boolean | cdktn.IResolvable;
  /**
  * The name of query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#name Dashboard#name}
  */
  readonly name: string;
  /**
  * Name of operation on service.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#operation_name Dashboard#operation_name}
  */
  readonly operationName: string;
  /**
  * The name of the second primary tag used within APM; required when `primary_tag_value` is specified. See https://docs.datadoghq.com/tracing/guide/setting_primary_tags_to_scope/#add-a-second-primary-tag-in-datadog.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#primary_tag_name Dashboard#primary_tag_name}
  */
  readonly primaryTagName?: string;
  /**
  * Filter APM data by the second primary tag. `primary_tag_name` must also be specified.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#primary_tag_value Dashboard#primary_tag_value}
  */
  readonly primaryTagValue?: string;
  /**
  * APM resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#resource_name Dashboard#resource_name}
  */
  readonly resourceName: string;
  /**
  * APM service.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#service Dashboard#service}
  */
  readonly service: string;
  /**
  * APM statistic. Valid values are `avg_duration`, `avg_root_duration`, `avg_spans_per_trace`, `error_rate`, `pct_exec_time`, `pct_of_traces`, `total_traces_count`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#stat Dashboard#stat}
  */
  readonly stat: string;
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryApmDependencyStatsQueryToTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryApmDependencyStatsQueryOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryApmDependencyStatsQuery): any {
  return dashboardWidgetChangeDefinitionRequestQueryApmDependencyStatsQueryToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryApmDependencyStatsQueryToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryApmDependencyStatsQueryOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryApmDependencyStatsQuery): any {
  return dashboardWidgetChangeDefinitionRequestQueryApmDependencyStatsQueryToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryApmMetricsQuery {
  /**
  * The data source for APM metrics queries. Valid values are `apm_metrics`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#data_source Dashboard#data_source}
  */
  readonly dataSource: string;
  /**
  * Optional fields to group the query results by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#group_by Dashboard#group_by}
  */
  readonly groupBy?: string[];
  /**
  * Name of this query to use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#name Dashboard#name}
  */
  readonly name: string;
  /**
  * Optional operation mode used to aggregate across operation names.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#operation_mode Dashboard#operation_mode}
  */
  readonly operationMode?: string;
  /**
  * Name of the operation on the service. If omitted, the primary operation name is used.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#operation_name Dashboard#operation_name}
  */
  readonly operationName?: string;
  /**
  * Tags to query for a specific downstream entity, such as `peer.service` or `peer.db_instance`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#peer_tags Dashboard#peer_tags}
  */
  readonly peerTags?: string[];
  /**
  * Additional filters for the query using metrics query syntax.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#query_filter Dashboard#query_filter}
  */
  readonly queryFilter?: string;
  /**
  * The hash of a specific resource to filter by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#resource_hash Dashboard#resource_hash}
  */
  readonly resourceHash?: string;
  /**
  * The full name of a specific resource to filter by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#resource_name Dashboard#resource_name}
  */
  readonly resourceName?: string;
  /**
  * APM service name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#service Dashboard#service}
  */
  readonly service?: string;
  /**
  * The relationship between the span, its parents, and its children in a trace. Valid values are `consumer`, `server`, `client`, `producer`, `internal`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#span_kind Dashboard#span_kind}
  */
  readonly spanKind?: string;
  /**
  * APM metric stat name. Valid values are `errors`, `error_rate`, `errors_per_second`, `latency_avg`, `latency_max`, `latency_p50`, `latency_p75`, `latency_p90`, `latency_p95`, `latency_p99`, `latency_p999`, `latency_distribution`, `hits`, `hits_per_second`, `total_time`, `apdex`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#stat Dashboard#stat}
  */
  readonly stat: string;
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryApmMetricsQueryToTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryApmMetricsQueryOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryApmMetricsQuery): any {
  return dashboardWidgetChangeDefinitionRequestQueryApmMetricsQueryToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryApmMetricsQueryToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryApmMetricsQueryOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryApmMetricsQuery): any {
  return dashboardWidgetChangeDefinitionRequestQueryApmMetricsQueryToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryApmResourceStatsQuery {
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#cross_org_uuids Dashboard#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for APM Resource Stats queries. Valid values are `apm_resource_stats`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#data_source Dashboard#data_source}
  */
  readonly dataSource: string;
  /**
  * APM environment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#env Dashboard#env}
  */
  readonly env: string;
  /**
  * Array of fields to group results by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#group_by Dashboard#group_by}
  */
  readonly groupBy?: string[];
  /**
  * The name of query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#name Dashboard#name}
  */
  readonly name: string;
  /**
  * Name of operation on service.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#operation_name Dashboard#operation_name}
  */
  readonly operationName?: string;
  /**
  * The name of the second primary tag used within APM; required when `primary_tag_value` is specified. See https://docs.datadoghq.com/tracing/guide/setting_primary_tags_to_scope/#add-a-second-primary-tag-in-datadog.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#primary_tag_name Dashboard#primary_tag_name}
  */
  readonly primaryTagName?: string;
  /**
  * Filter APM data by the second primary tag. `primary_tag_name` must also be specified.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#primary_tag_value Dashboard#primary_tag_value}
  */
  readonly primaryTagValue?: string;
  /**
  * APM resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#resource_name Dashboard#resource_name}
  */
  readonly resourceName?: string;
  /**
  * APM service.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#service Dashboard#service}
  */
  readonly service: string;
  /**
  * APM statistic. Valid values are `errors`, `error_rate`, `hits`, `latency_avg`, `latency_distribution`, `latency_max`, `latency_p50`, `latency_p75`, `latency_p90`, `latency_p95`, `latency_p99`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#stat Dashboard#stat}
  */
  readonly stat: string;
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryApmResourceStatsQueryToTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryApmResourceStatsQueryOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryApmResourceStatsQuery): any {
  return dashboardWidgetChangeDefinitionRequestQueryApmResourceStatsQueryToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryApmResourceStatsQueryToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryApmResourceStatsQueryOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryApmResourceStatsQuery): any {
  return dashboardWidgetChangeDefinitionRequestQueryApmResourceStatsQueryToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryCloudCostQuery {
  /**
  * The aggregation methods available for cloud cost queries. Valid values are `avg`, `min`, `max`, `sum`, `last`, `area`, `l2norm`, `percentile`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#aggregator Dashboard#aggregator}
  */
  readonly aggregator?: string;
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#cross_org_uuids Dashboard#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for cloud cost queries. Valid values are `cloud_cost`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#data_source Dashboard#data_source}
  */
  readonly dataSource: string;
  /**
  * The name of the query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#name Dashboard#name}
  */
  readonly name: string;
  /**
  * Query for Cloud Cost data.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#query Dashboard#query}
  */
  readonly query: string;
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryCloudCostQueryToTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryCloudCostQueryOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryCloudCostQuery): any {
  return dashboardWidgetChangeDefinitionRequestQueryCloudCostQueryToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryCloudCostQueryToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryCloudCostQueryOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryCloudCostQuery): any {
  return dashboardWidgetChangeDefinitionRequestQueryCloudCostQueryToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryCompute {
  /**
  * The aggregation methods for event platform queries. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#aggregation Dashboard#aggregation}
  */
  readonly aggregation: string;
  /**
  * A time interval in milliseconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#interval Dashboard#interval}
  */
  readonly interval?: number;
  /**
  * The measurable attribute to compute.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#metric Dashboard#metric}
  */
  readonly metric?: string;
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryComputeToTerraform(struct?: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryCompute | cdktn.IResolvable): any {
  return dashboardWidgetChangeDefinitionRequestQueryEventQueryComputeToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryComputeToHclTerraform(struct?: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryCompute | cdktn.IResolvable): any {
  return dashboardWidgetChangeDefinitionRequestQueryEventQueryComputeToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryGroupBySort {
  /**
  * The aggregation methods for the event platform queries. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#aggregation Dashboard#aggregation}
  */
  readonly aggregation: string;
  /**
  * The metric used for sorting group by results.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#metric Dashboard#metric}
  */
  readonly metric?: string;
  /**
  * Direction of sort. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#order Dashboard#order}
  */
  readonly order?: string;
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryGroupBySortToTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryGroupBySort): any {
  return dashboardWidgetChangeDefinitionRequestQueryEventQueryGroupBySortToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryGroupBySortToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryGroupBySort): any {
  return dashboardWidgetChangeDefinitionRequestQueryEventQueryGroupBySortToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryGroupBy {
  /**
  * The event facet.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#facet Dashboard#facet}
  */
  readonly facet: string;
  /**
  * The number of groups to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#limit Dashboard#limit}
  */
  readonly limit?: number;
  /**
  * sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#sort Dashboard#sort}
  */
  readonly sort?: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryGroupBySort;
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryGroupByToTerraform(struct?: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryGroupBy | cdktn.IResolvable): any {
  return dashboardWidgetChangeDefinitionRequestQueryEventQueryGroupByToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryGroupByToHclTerraform(struct?: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryGroupBy | cdktn.IResolvable): any {
  return dashboardWidgetChangeDefinitionRequestQueryEventQueryGroupByToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryGroupByFieldsSort {
  /**
  * The aggregation methods for the event platform queries. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#aggregation Dashboard#aggregation}
  */
  readonly aggregation: string;
  /**
  * The metric used for sorting group by results.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#metric Dashboard#metric}
  */
  readonly metric?: string;
  /**
  * Direction of sort. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#order Dashboard#order}
  */
  readonly order?: string;
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryGroupByFieldsSortToTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryGroupByFieldsSort): any {
  return dashboardWidgetChangeDefinitionRequestQueryEventQueryGroupBySortToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryGroupByFieldsSortToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryGroupByFieldsSort): any {
  return dashboardWidgetChangeDefinitionRequestQueryEventQueryGroupBySortToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryGroupByFields {
  /**
  * List of event facets to group by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#fields Dashboard#fields}
  */
  readonly fields: string[];
  /**
  * The number of groups to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#limit Dashboard#limit}
  */
  readonly limit?: number;
  /**
  * sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#sort Dashboard#sort}
  */
  readonly sort?: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryGroupByFieldsSort;
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryGroupByFieldsToTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryGroupByFields): any {
  return dashboardWidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryGroupByFieldsToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryGroupByFields): any {
  return dashboardWidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQuerySearch {
  /**
  * The events search string.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#query Dashboard#query}
  */
  readonly query: string;
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQuerySearchToTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQuerySearch): any {
  return dashboardWidgetChangeDefinitionRequestQueryEventQuerySearchToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQuerySearchToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQuerySearch): any {
  return dashboardWidgetChangeDefinitionRequestQueryEventQuerySearchToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQuery {
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#cross_org_uuids Dashboard#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for event platform-based queries. Valid values are `logs`, `spans`, `network`, `network_device_flows`, `rum`, `security_signals`, `profiles`, `audit`, `events`, `ci_tests`, `ci_pipelines`, `incident_analytics`, `product_analytics`, `on_call_events`, `errors`, `llm_observability`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#data_source Dashboard#data_source}
  */
  readonly dataSource: string;
  /**
  * An array of index names to query in the stream. Omit or use `[]` to query all indexes at once.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#indexes Dashboard#indexes}
  */
  readonly indexes?: string[];
  /**
  * The name of query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#name Dashboard#name}
  */
  readonly name: string;
  /**
  * Option for storage location. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#storage Dashboard#storage}
  */
  readonly storage?: string;
  /**
  * compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#compute Dashboard#compute}
  */
  readonly compute: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryCompute[] | cdktn.IResolvable;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#group_by Dashboard#group_by}
  */
  readonly groupBy?: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryGroupBy[] | cdktn.IResolvable;
  /**
  * group_by_fields block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#group_by_fields Dashboard#group_by_fields}
  */
  readonly groupByFields?: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryGroupByFields;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#search Dashboard#search}
  */
  readonly search?: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQuerySearch;
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryToTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryEventQueryOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQuery): any {
  return dashboardWidgetChangeDefinitionRequestQueryEventQueryToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryEventQueryOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQuery): any {
  return dashboardWidgetChangeDefinitionRequestQueryEventQueryToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryMetricQuery {
  /**
  * The aggregation methods available for metrics queries. Valid values are `avg`, `min`, `max`, `sum`, `last`, `area`, `l2norm`, `percentile`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#aggregator Dashboard#aggregator}
  */
  readonly aggregator?: string;
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#cross_org_uuids Dashboard#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for metrics queries. Defaults to `"metrics"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#data_source Dashboard#data_source}
  */
  readonly dataSource?: string;
  /**
  * The name of the query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#name Dashboard#name}
  */
  readonly name: string;
  /**
  * The metrics query definition.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#query Dashboard#query}
  */
  readonly query: string;
  /**
  * Semantic mode for metrics queries. This determines how metrics from different sources are combined or displayed. Valid values are `combined`, `native`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#semantic_mode Dashboard#semantic_mode}
  */
  readonly semanticMode?: string;
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryMetricQueryToTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryMetricQueryOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryMetricQuery): any {
  return dashboardWidgetChangeDefinitionRequestQueryMetricQueryToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryMetricQueryToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryMetricQueryOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryMetricQuery): any {
  return dashboardWidgetChangeDefinitionRequestQueryMetricQueryToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProcessQuery {
  /**
  * The aggregation methods available for metrics queries. Valid values are `avg`, `min`, `max`, `sum`, `last`, `area`, `l2norm`, `percentile`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#aggregator Dashboard#aggregator}
  */
  readonly aggregator?: string;
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#cross_org_uuids Dashboard#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for process queries. Valid values are `process`, `container`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#data_source Dashboard#data_source}
  */
  readonly dataSource: string;
  /**
  * Whether to normalize the CPU percentages.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#is_normalized_cpu Dashboard#is_normalized_cpu}
  */
  readonly isNormalizedCpu?: boolean | cdktn.IResolvable;
  /**
  * The number of hits to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#limit Dashboard#limit}
  */
  readonly limit?: number;
  /**
  * The process metric name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#metric Dashboard#metric}
  */
  readonly metric: string;
  /**
  * The name of query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#name Dashboard#name}
  */
  readonly name: string;
  /**
  * The direction of the sort. Valid values are `asc`, `desc`. Defaults to `"desc"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#sort Dashboard#sort}
  */
  readonly sort?: string;
  /**
  * An array of tags to filter by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#tag_filters Dashboard#tag_filters}
  */
  readonly tagFilters?: string[];
  /**
  * The text to use as a filter.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#text_filter Dashboard#text_filter}
  */
  readonly textFilter?: string;
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProcessQueryToTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryProcessQueryOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProcessQuery): any {
  return dashboardWidgetChangeDefinitionRequestQueryProcessQueryToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProcessQueryToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryProcessQueryOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProcessQuery): any {
  return dashboardWidgetChangeDefinitionRequestQueryProcessQueryToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersAccount {
  /**
  * The name of the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#name Dashboard#name}
  */
  readonly name?: string;
  /**
  * The query string for the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#query Dashboard#query}
  */
  readonly query?: string;
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersAccountToTerraform(struct?: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersAccount | cdktn.IResolvable): any {
  return dashboardWidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersAccountToHclTerraform(struct?: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersAccount | cdktn.IResolvable): any {
  return dashboardWidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersSegment {
  /**
  * The name of the segment subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#name Dashboard#name}
  */
  readonly name?: string;
  /**
  * The unique identifier of the segment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#segment_id Dashboard#segment_id}
  */
  readonly segmentId?: string;
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersSegmentToTerraform(struct?: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersSegment | cdktn.IResolvable): any {
  return dashboardWidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersSegmentToHclTerraform(struct?: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersSegment | cdktn.IResolvable): any {
  return dashboardWidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersUser {
  /**
  * The name of the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#name Dashboard#name}
  */
  readonly name?: string;
  /**
  * The query string for the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#query Dashboard#query}
  */
  readonly query?: string;
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersUserToTerraform(struct?: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersUser | cdktn.IResolvable): any {
  return dashboardWidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersUserToHclTerraform(struct?: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersUser | cdktn.IResolvable): any {
  return dashboardWidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFilters {
  /**
  * An optional filter condition applied to the audience subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#filter_condition Dashboard#filter_condition}
  */
  readonly filterCondition?: string;
  /**
  * account block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#account Dashboard#account}
  */
  readonly account?: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersAccount[] | cdktn.IResolvable;
  /**
  * segment block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#segment Dashboard#segment}
  */
  readonly segment?: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersSegment[] | cdktn.IResolvable;
  /**
  * user block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#user Dashboard#user}
  */
  readonly user?: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersUser[] | cdktn.IResolvable;
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersToTerraform(struct?: DashboardWidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFilters): any {
  return dashboardWidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersToHclTerraform(struct?: DashboardWidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFilters): any {
  return dashboardWidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryComputeRollup {
  /**
  * Alignment of the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#alignment Dashboard#alignment}
  */
  readonly alignment?: string;
  /**
  * Quantity of the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#quantity Dashboard#quantity}
  */
  readonly quantity?: number;
  /**
  * Timezone for the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#timezone Dashboard#timezone}
  */
  readonly timezone?: string;
  /**
  * Type of calendar interval. Valid values are `day`, `week`, `month`, `year`, `quarter`, `minute`, `hour`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#type Dashboard#type}
  */
  readonly type: string;
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryComputeRollupToTerraform(struct?: DashboardWidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryComputeRollup): any {
  return dashboardWidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryComputeRollupToHclTerraform(struct?: DashboardWidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryComputeRollup): any {
  return dashboardWidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryCompute {
  /**
  * Aggregation method for the Product Analytics Extended query. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#aggregation Dashboard#aggregation}
  */
  readonly aggregation: string;
  /**
  * Fixed-width time bucket interval in milliseconds. Mutually exclusive with `rollup`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#interval Dashboard#interval}
  */
  readonly interval?: number;
  /**
  * Measurable attribute to compute.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#metric Dashboard#metric}
  */
  readonly metric?: string;
  /**
  * Name of the compute for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#name Dashboard#name}
  */
  readonly name?: string;
  /**
  * rollup block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#rollup Dashboard#rollup}
  */
  readonly rollup?: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryComputeRollup;
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryComputeToTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryCompute): any {
  return dashboardWidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryComputeToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryCompute): any {
  return dashboardWidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBySort {
  /**
  * The aggregation methods for the event platform queries. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#aggregation Dashboard#aggregation}
  */
  readonly aggregation: string;
  /**
  * The metric used for sorting group by results.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#metric Dashboard#metric}
  */
  readonly metric?: string;
  /**
  * Direction of sort. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#order Dashboard#order}
  */
  readonly order?: string;
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBySortToTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBySort): any {
  return dashboardWidgetChangeDefinitionRequestQueryEventQueryGroupBySortToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBySortToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBySort): any {
  return dashboardWidgetChangeDefinitionRequestQueryEventQueryGroupBySortToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBy {
  /**
  * Facet name to group by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#facet Dashboard#facet}
  */
  readonly facet: string;
  /**
  * Maximum number of groups to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#limit Dashboard#limit}
  */
  readonly limit?: number;
  /**
  * Whether to exclude events missing the group-by facet.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#should_exclude_missing Dashboard#should_exclude_missing}
  */
  readonly shouldExcludeMissing?: boolean | cdktn.IResolvable;
  /**
  * sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#sort Dashboard#sort}
  */
  readonly sort?: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBySort;
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryGroupByToTerraform(struct?: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBy | cdktn.IResolvable): any {
  return dashboardWidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryGroupByToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryGroupByToHclTerraform(struct?: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBy | cdktn.IResolvable): any {
  return dashboardWidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryGroupByToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryQuerySearch {
  /**
  * Product Analytics event search query used to filter views or actions.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#query Dashboard#query}
  */
  readonly query: string;
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryQuerySearchToTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryQuerySearch): any {
  return dashboardWidgetChangeDefinitionRequestQueryEventQuerySearchToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryQuerySearchToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryQuerySearch): any {
  return dashboardWidgetChangeDefinitionRequestQueryEventQuerySearchToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryQuery {
  /**
  * Data source for the Product Analytics event query. Valid values are `product_analytics`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#data_source Dashboard#data_source}
  */
  readonly dataSource: string;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#search Dashboard#search}
  */
  readonly search: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryQuerySearch;
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryQueryToTerraform(struct?: DashboardWidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryQuery): any {
  return dashboardWidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryQueryToHclTerraform(struct?: DashboardWidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryQuery): any {
  return dashboardWidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQuery {
  /**
  * Data source for Product Analytics Extended queries. Valid values are `product_analytics_extended`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#data_source Dashboard#data_source}
  */
  readonly dataSource: string;
  /**
  * Event indexes to query. Use `*` to query all indexes.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#indexes Dashboard#indexes}
  */
  readonly indexes?: string[];
  /**
  * Name of the query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#name Dashboard#name}
  */
  readonly name: string;
  /**
  * audience_filters block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#audience_filters Dashboard#audience_filters}
  */
  readonly audienceFilters?: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFilters;
  /**
  * compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#compute Dashboard#compute}
  */
  readonly compute: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryCompute;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#group_by Dashboard#group_by}
  */
  readonly groupBy?: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBy[] | cdktn.IResolvable;
  /**
  * query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#query Dashboard#query}
  */
  readonly query: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryQuery;
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryToTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQuery): any {
  return dashboardWidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQuery): any {
  return dashboardWidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQueryCompute {
  /**
  * Aggregation for the retention query, including standard event aggregations and `pcNN` percentiles.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#aggregation Dashboard#aggregation}
  */
  readonly aggregation: string;
  /**
  * Metric for the retention computation. Valid values are `__dd.retention`, `__dd.retention_rate`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#metric Dashboard#metric}
  */
  readonly metric: string;
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQueryComputeToTerraform(struct?: DashboardWidgetCohortDefinitionRequestQueryComputeOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQueryCompute): any {
  return dashboardWidgetCohortDefinitionRequestQueryComputeToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQueryComputeToHclTerraform(struct?: DashboardWidgetCohortDefinitionRequestQueryComputeOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQueryCompute): any {
  return dashboardWidgetCohortDefinitionRequestQueryComputeToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQueryGroupBySort {
  /**
  * Sort order for retention group by results. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#order Dashboard#order}
  */
  readonly order?: string;
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQueryGroupBySortToTerraform(struct?: DashboardWidgetCohortDefinitionRequestQueryGroupBySortOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQueryGroupBySort): any {
  return dashboardWidgetCohortDefinitionRequestQueryGroupBySortToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQueryGroupBySortToHclTerraform(struct?: DashboardWidgetCohortDefinitionRequestQueryGroupBySortOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQueryGroupBySort): any {
  return dashboardWidgetCohortDefinitionRequestQueryGroupBySortToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQueryGroupBy {
  /**
  * Facet to group by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#facet Dashboard#facet}
  */
  readonly facet: string;
  /**
  * Maximum number of groups.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#limit Dashboard#limit}
  */
  readonly limit?: number;
  /**
  * Whether to exclude missing values.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#should_exclude_missing Dashboard#should_exclude_missing}
  */
  readonly shouldExcludeMissing?: boolean | cdktn.IResolvable;
  /**
  * Source field for the retention group by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#source Dashboard#source}
  */
  readonly source?: string;
  /**
  * Target for the retention group by. Valid values are `cohort`, `return_period`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#target Dashboard#target}
  */
  readonly target: string;
  /**
  * sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#sort Dashboard#sort}
  */
  readonly sort?: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQueryGroupBySort;
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQueryGroupByToTerraform(struct?: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQueryGroupBy | cdktn.IResolvable): any {
  return dashboardWidgetCohortDefinitionRequestQueryGroupByToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQueryGroupByToHclTerraform(struct?: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQueryGroupBy | cdktn.IResolvable): any {
  return dashboardWidgetCohortDefinitionRequestQueryGroupByToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuerySearch {
  /**
  * Product Analytics event search query used to filter views or actions.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#query Dashboard#query}
  */
  readonly query: string;
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuerySearchToTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuerySearch): any {
  return dashboardWidgetChangeDefinitionRequestQueryEventQuerySearchToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuerySearchToHclTerraform(struct?: DashboardWidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuerySearch): any {
  return dashboardWidgetChangeDefinitionRequestQueryEventQuerySearchToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuery {
  /**
  * Data source for the Product Analytics event query. Valid values are `product_analytics`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#data_source Dashboard#data_source}
  */
  readonly dataSource: string;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#search Dashboard#search}
  */
  readonly search: DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuerySearch;
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQueryToTerraform(struct?: DashboardWidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuery): any {
  return dashboardWidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQueryToHclTerraform(struct?: DashboardWidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuery): any {
  return dashboardWidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToHclTerraform(struct);
}
export interface DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeIntervalValue {
  /**
  * Alignment of the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#alignment Dashboard#alignment}
  */
  readonly alignment?: string;
  /**
  * Quantity of the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#quantity Dashboard#quantity}
  */
  readonly quantity?: number;
  /**
  * Timezone for the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#timezone Dashboard#timezone}
  */
  readonly timezone?: string;
  /**
  * Type of calendar interval. Valid values are `day`, `week`, `month`, `year`, `quarter`, `minute`, `hour`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard#type Dashboard#type}
  */
  readonly type: string;
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeIntervalValueToTerraform(struct?: DashboardWidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeIntervalValue): any {
  return dashboardWidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueToTerraform(struct);
}

export function dashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeIntervalValueToHclTerraform(struct?: DashboardWidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueOutputReference | DashboardWidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeIntervalValue): any {
  return dashboardWidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueToHclTerraform(struct);
}
