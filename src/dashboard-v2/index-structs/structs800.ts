/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

import * as cdktn from 'cdktn';
import { dashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryToTerraform,
dashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference,
dashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToTerraform,
dashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference,
dashboardV2WidgetChangeDefinitionRequestApmQueryGroupByToTerraform,
dashboardV2WidgetChangeDefinitionRequestApmQueryGroupByToHclTerraform,
dashboardV2WidgetChangeDefinitionRequestApmQueryMultiComputeToTerraform,
dashboardV2WidgetChangeDefinitionRequestApmQueryMultiComputeToHclTerraform,
dashboardV2WidgetChangeDefinitionRequestApmQueryToTerraform,
dashboardV2WidgetChangeDefinitionRequestApmQueryToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestApmQueryOutputReference,
dashboardV2WidgetChangeDefinitionRequestFormulaToTerraform,
dashboardV2WidgetChangeDefinitionRequestFormulaToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestFormulaList,
dashboardV2WidgetChangeDefinitionRequestProcessQueryToTerraform,
dashboardV2WidgetChangeDefinitionRequestProcessQueryToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestProcessQueryOutputReference,
dashboardV2DefaultTimeframeFixedToTerraform,
dashboardV2DefaultTimeframeFixedToHclTerraform,
DashboardV2DefaultTimeframeFixedOutputReference,
dashboardV2DefaultTimeframeLiveToTerraform,
dashboardV2DefaultTimeframeLiveToHclTerraform,
DashboardV2DefaultTimeframeLiveOutputReference,
dashboardV2DefaultTimeframeToTerraform,
dashboardV2DefaultTimeframeToHclTerraform,
DashboardV2DefaultTimeframeOutputReference,
dashboardV2WidgetChangeDefinitionCustomLinkToTerraform,
dashboardV2WidgetChangeDefinitionCustomLinkToHclTerraform,
DashboardV2WidgetChangeDefinitionCustomLinkList,
dashboardV2WidgetChangeDefinitionRequestFormulaCellDisplayModeOptionsToTerraform,
dashboardV2WidgetChangeDefinitionRequestFormulaCellDisplayModeOptionsToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestFormulaCellDisplayModeOptionsOutputReference,
dashboardV2WidgetChangeDefinitionRequestFormulaLimitToTerraform,
dashboardV2WidgetChangeDefinitionRequestFormulaLimitToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestFormulaLimitOutputReference,
dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalToTerraform,
dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalOutputReference,
dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomToTerraform,
dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomOutputReference,
dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitToTerraform,
dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitOutputReference,
dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleToTerraform,
dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleOutputReference,
dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatToTerraform,
dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatOutputReference,
dashboardV2WidgetChangeDefinitionRequestFormulaStyleToTerraform,
dashboardV2WidgetChangeDefinitionRequestFormulaStyleToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestFormulaStyleOutputReference,
dashboardV2WidgetChangeDefinitionRequestQueryApmDependencyStatsQueryToTerraform,
dashboardV2WidgetChangeDefinitionRequestQueryApmDependencyStatsQueryToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestQueryApmDependencyStatsQueryOutputReference,
dashboardV2WidgetChangeDefinitionRequestQueryApmMetricsQueryToTerraform,
dashboardV2WidgetChangeDefinitionRequestQueryApmMetricsQueryToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestQueryApmMetricsQueryOutputReference,
dashboardV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryToTerraform,
dashboardV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryOutputReference,
dashboardV2WidgetChangeDefinitionRequestQueryCloudCostQueryToTerraform,
dashboardV2WidgetChangeDefinitionRequestQueryCloudCostQueryToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestQueryCloudCostQueryOutputReference,
dashboardV2WidgetChangeDefinitionRequestQueryEventQueryComputeToTerraform,
dashboardV2WidgetChangeDefinitionRequestQueryEventQueryComputeToHclTerraform,
dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToTerraform,
dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference,
dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupByToTerraform,
dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupByToHclTerraform,
dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsToTerraform,
dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsOutputReference,
dashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchToTerraform,
dashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference,
dashboardV2WidgetChangeDefinitionRequestQueryEventQueryToTerraform,
dashboardV2WidgetChangeDefinitionRequestQueryEventQueryToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestQueryEventQueryOutputReference,
dashboardV2WidgetChangeDefinitionRequestQueryMetricQueryToTerraform,
dashboardV2WidgetChangeDefinitionRequestQueryMetricQueryToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestQueryMetricQueryOutputReference,
dashboardV2WidgetChangeDefinitionRequestQueryProcessQueryToTerraform,
dashboardV2WidgetChangeDefinitionRequestQueryProcessQueryToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestQueryProcessQueryOutputReference,
dashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeToTerraform,
dashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeOutputReference,
dashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryGroupByToTerraform,
dashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryGroupByToHclTerraform,
dashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryToTerraform,
dashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryOutputReference,
dashboardV2WidgetAlertGraphDefinitionToTerraform,
dashboardV2WidgetAlertGraphDefinitionToHclTerraform,
DashboardV2WidgetAlertGraphDefinitionOutputReference,
dashboardV2WidgetAlertValueDefinitionToTerraform,
dashboardV2WidgetAlertValueDefinitionToHclTerraform,
DashboardV2WidgetAlertValueDefinitionOutputReference } from './structs0';
import { dashboardV2WidgetHeatmapDefinitionRequestStyleToTerraform,
dashboardV2WidgetHeatmapDefinitionRequestStyleToHclTerraform,
DashboardV2WidgetHeatmapDefinitionRequestStyleOutputReference,
dashboardV2WidgetHeatmapDefinitionYaxisToTerraform,
dashboardV2WidgetHeatmapDefinitionYaxisToHclTerraform,
DashboardV2WidgetHeatmapDefinitionYaxisOutputReference,
dashboardV2WidgetHostmapDefinitionRequestConditionalFormatsToTerraform,
dashboardV2WidgetHostmapDefinitionRequestConditionalFormatsToHclTerraform } from './structs5600';
import { DashboardV2WidgetDistributionDefinitionRequestApmQuery,
DashboardV2WidgetDistributionDefinitionRequestApmStatsQuery,
DashboardV2WidgetDistributionDefinitionRequestFormula,
DashboardV2WidgetDistributionDefinitionRequestHistogramQuery,
dashboardV2WidgetDistributionDefinitionRequestHistogramQueryToTerraform,
dashboardV2WidgetDistributionDefinitionRequestHistogramQueryToHclTerraform,
DashboardV2WidgetDistributionDefinitionRequestHistogramQueryOutputReference,
DashboardV2WidgetDistributionDefinitionRequestLogQuery,
DashboardV2WidgetDistributionDefinitionRequestProcessQuery,
DashboardV2WidgetDistributionDefinitionRequestQuery,
dashboardV2WidgetChangeDefinitionRequestQueryToTerraform,
dashboardV2WidgetChangeDefinitionRequestQueryToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestQueryList,
DashboardV2WidgetDistributionDefinitionRequestRumQuery,
DashboardV2WidgetDistributionDefinitionMarker,
dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform,
dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform,
dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToTerraform,
dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToHclTerraform,
dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToTerraform,
dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToHclTerraform,
DashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference,
dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueToTerraform,
dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueToHclTerraform,
DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueOutputReference,
dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToTerraform,
dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToHclTerraform,
DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference,
dashboardV2WidgetCohortDefinitionRequestQueryComputeToTerraform,
dashboardV2WidgetCohortDefinitionRequestQueryComputeToHclTerraform,
DashboardV2WidgetCohortDefinitionRequestQueryComputeOutputReference,
dashboardV2WidgetCohortDefinitionRequestQueryGroupBySortToTerraform,
dashboardV2WidgetCohortDefinitionRequestQueryGroupBySortToHclTerraform,
DashboardV2WidgetCohortDefinitionRequestQueryGroupBySortOutputReference,
dashboardV2WidgetCohortDefinitionRequestQueryGroupByToTerraform,
dashboardV2WidgetCohortDefinitionRequestQueryGroupByToHclTerraform,
dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalToTerraform,
dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalToHclTerraform,
DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalOutputReference,
dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaToTerraform,
dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaToHclTerraform,
DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaOutputReference,
dashboardV2WidgetCohortDefinitionRequestQueryFiltersToTerraform,
dashboardV2WidgetCohortDefinitionRequestQueryFiltersToHclTerraform,
DashboardV2WidgetCohortDefinitionRequestQueryFiltersOutputReference,
dashboardV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalToTerraform,
dashboardV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalToHclTerraform,
DashboardV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalOutputReference,
dashboardV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaToTerraform,
dashboardV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaToHclTerraform,
DashboardV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaOutputReference,
dashboardV2WidgetCohortDefinitionRequestQuerySearchToTerraform,
dashboardV2WidgetCohortDefinitionRequestQuerySearchToHclTerraform,
DashboardV2WidgetCohortDefinitionRequestQuerySearchOutputReference,
dashboardV2WidgetChangeDefinitionRequestQueryRetentionQueryToTerraform,
dashboardV2WidgetChangeDefinitionRequestQueryRetentionQueryToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestQueryRetentionQueryOutputReference,
dashboardV2WidgetChangeDefinitionRequestQuerySloQueryToTerraform,
dashboardV2WidgetChangeDefinitionRequestQuerySloQueryToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestQuerySloQueryOutputReference,
dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToTerraform,
dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference,
dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeToTerraform,
dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeOutputReference,
dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryGroupByToTerraform,
dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryGroupByToHclTerraform,
dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterToTerraform,
dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterToHclTerraform,
dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersToTerraform,
dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersOutputReference,
dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchToTerraform,
dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchOutputReference,
dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryToTerraform,
dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryOutputReference } from './structs400';
import { dashboardV2WidgetQueryTableDefinitionRequestApmStatsQueryToTerraform,
dashboardV2WidgetQueryTableDefinitionRequestApmStatsQueryToHclTerraform,
DashboardV2WidgetQueryTableDefinitionRequestApmStatsQueryOutputReference } from './structs6400';
import { dashboardV2WidgetHeatmapDefinitionMarkerToTerraform,
dashboardV2WidgetHeatmapDefinitionMarkerToHclTerraform,
DashboardV2WidgetHeatmapDefinitionMarkerList } from './structs5200';
import { dashboardV2WidgetSankeyDefinitionRequestRumRequestQueryJoinKeysToTerraform,
dashboardV2WidgetSankeyDefinitionRequestRumRequestQueryJoinKeysToHclTerraform,
DashboardV2WidgetSankeyDefinitionRequestRumRequestQueryJoinKeysOutputReference } from './structs6800';
export interface DashboardV2WidgetDistributionDefinitionRequestSecurityQueryComputeQuery {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet?: string;
  /**
  * Define the time interval in seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#interval DashboardV2#interval}
  */
  readonly interval?: number;
}

export function dashboardV2WidgetDistributionDefinitionRequestSecurityQueryComputeQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | DashboardV2WidgetDistributionDefinitionRequestSecurityQueryComputeQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryToTerraform(struct);
}

export function dashboardV2WidgetDistributionDefinitionRequestSecurityQueryComputeQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | DashboardV2WidgetDistributionDefinitionRequestSecurityQueryComputeQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetDistributionDefinitionRequestSecurityQueryGroupBySortQuery {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet?: string;
  /**
  * Widget sorting methods. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#order DashboardV2#order}
  */
  readonly order: string;
}

export function dashboardV2WidgetDistributionDefinitionRequestSecurityQueryGroupBySortQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | DashboardV2WidgetDistributionDefinitionRequestSecurityQueryGroupBySortQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToTerraform(struct);
}

export function dashboardV2WidgetDistributionDefinitionRequestSecurityQueryGroupBySortQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | DashboardV2WidgetDistributionDefinitionRequestSecurityQueryGroupBySortQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetDistributionDefinitionRequestSecurityQueryGroupBy {
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet?: string;
  /**
  * The maximum number of items in the group.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#limit DashboardV2#limit}
  */
  readonly limit?: number;
  /**
  * sort_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#sort_query DashboardV2#sort_query}
  */
  readonly sortQuery?: DashboardV2WidgetDistributionDefinitionRequestSecurityQueryGroupBySortQuery;
}

export function dashboardV2WidgetDistributionDefinitionRequestSecurityQueryGroupByToTerraform(struct?: DashboardV2WidgetDistributionDefinitionRequestSecurityQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupByToTerraform(struct);
}

export function dashboardV2WidgetDistributionDefinitionRequestSecurityQueryGroupByToHclTerraform(struct?: DashboardV2WidgetDistributionDefinitionRequestSecurityQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupByToHclTerraform(struct);
}
export interface DashboardV2WidgetDistributionDefinitionRequestSecurityQueryMultiCompute {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet?: string;
  /**
  * Define the time interval in seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#interval DashboardV2#interval}
  */
  readonly interval?: number;
}

export function dashboardV2WidgetDistributionDefinitionRequestSecurityQueryMultiComputeToTerraform(struct?: DashboardV2WidgetDistributionDefinitionRequestSecurityQueryMultiCompute | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryMultiComputeToTerraform(struct);
}

export function dashboardV2WidgetDistributionDefinitionRequestSecurityQueryMultiComputeToHclTerraform(struct?: DashboardV2WidgetDistributionDefinitionRequestSecurityQueryMultiCompute | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryMultiComputeToHclTerraform(struct);
}
export interface DashboardV2WidgetDistributionDefinitionRequestSecurityQuery {
  /**
  * A comma separated-list of index names. Use `*` to query all indexes at once. [Multiple Indexes](https://docs.datadoghq.com/logs/indexes/#multiple-indexes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#index DashboardV2#index}
  */
  readonly index: string;
  /**
  * The search query to use.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#search_query DashboardV2#search_query}
  */
  readonly searchQuery?: string;
  /**
  * compute_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#compute_query DashboardV2#compute_query}
  */
  readonly computeQuery?: DashboardV2WidgetDistributionDefinitionRequestSecurityQueryComputeQuery;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#group_by DashboardV2#group_by}
  */
  readonly groupBy?: DashboardV2WidgetDistributionDefinitionRequestSecurityQueryGroupBy[] | cdktn.IResolvable;
  /**
  * multi_compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#multi_compute DashboardV2#multi_compute}
  */
  readonly multiCompute?: DashboardV2WidgetDistributionDefinitionRequestSecurityQueryMultiCompute[] | cdktn.IResolvable;
}

export function dashboardV2WidgetDistributionDefinitionRequestSecurityQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryOutputReference | DashboardV2WidgetDistributionDefinitionRequestSecurityQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryToTerraform(struct);
}

export function dashboardV2WidgetDistributionDefinitionRequestSecurityQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryOutputReference | DashboardV2WidgetDistributionDefinitionRequestSecurityQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetDistributionDefinitionRequestStyle {
  /**
  * How to order series. Valid values are `tags`, `values`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#order_by DashboardV2#order_by}
  */
  readonly orderBy?: string;
  /**
  * A color palette to apply to the widget. The available options are available at: https://docs.datadoghq.com/dashboards/widgets/timeseries/#appearance.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#palette DashboardV2#palette}
  */
  readonly palette?: string;
}

export function dashboardV2WidgetDistributionDefinitionRequestStyleToTerraform(struct?: DashboardV2WidgetHeatmapDefinitionRequestStyleOutputReference | DashboardV2WidgetDistributionDefinitionRequestStyle): any {
  return dashboardV2WidgetHeatmapDefinitionRequestStyleToTerraform(struct);
}

export function dashboardV2WidgetDistributionDefinitionRequestStyleToHclTerraform(struct?: DashboardV2WidgetHeatmapDefinitionRequestStyleOutputReference | DashboardV2WidgetDistributionDefinitionRequestStyle): any {
  return dashboardV2WidgetHeatmapDefinitionRequestStyleToHclTerraform(struct);
}
export interface DashboardV2WidgetDistributionDefinitionRequest {
  /**
  * The metric query to use for this widget. **Deprecated.** Use queries and formulas instead.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#q DashboardV2#q}
  */
  readonly q?: string;
  /**
  * Set to 'histogram' for distribution-of-point-values requests. Valid values are `histogram`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#request_type DashboardV2#request_type}
  */
  readonly requestType?: string;
  /**
  * apm_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#apm_query DashboardV2#apm_query}
  */
  readonly apmQuery?: DashboardV2WidgetDistributionDefinitionRequestApmQuery;
  /**
  * apm_stats_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#apm_stats_query DashboardV2#apm_stats_query}
  */
  readonly apmStatsQuery?: DashboardV2WidgetDistributionDefinitionRequestApmStatsQuery;
  /**
  * formula block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#formula DashboardV2#formula}
  */
  readonly formula?: DashboardV2WidgetDistributionDefinitionRequestFormula[] | cdktn.IResolvable;
  /**
  * histogram_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#histogram_query DashboardV2#histogram_query}
  */
  readonly histogramQuery?: DashboardV2WidgetDistributionDefinitionRequestHistogramQuery;
  /**
  * log_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#log_query DashboardV2#log_query}
  */
  readonly logQuery?: DashboardV2WidgetDistributionDefinitionRequestLogQuery;
  /**
  * process_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#process_query DashboardV2#process_query}
  */
  readonly processQuery?: DashboardV2WidgetDistributionDefinitionRequestProcessQuery;
  /**
  * query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query?: DashboardV2WidgetDistributionDefinitionRequestQuery[] | cdktn.IResolvable;
  /**
  * rum_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#rum_query DashboardV2#rum_query}
  */
  readonly rumQuery?: DashboardV2WidgetDistributionDefinitionRequestRumQuery;
  /**
  * security_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#security_query DashboardV2#security_query}
  */
  readonly securityQuery?: DashboardV2WidgetDistributionDefinitionRequestSecurityQuery;
  /**
  * style block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#style DashboardV2#style}
  */
  readonly style?: DashboardV2WidgetDistributionDefinitionRequestStyle;
}

export function dashboardV2WidgetDistributionDefinitionRequestToTerraform(struct?: DashboardV2WidgetDistributionDefinitionRequest | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    q: cdktn.stringToTerraform(struct!.q),
    request_type: cdktn.stringToTerraform(struct!.requestType),
    apm_query: dashboardV2WidgetChangeDefinitionRequestApmQueryToTerraform(struct!.apmQuery),
    apm_stats_query: dashboardV2WidgetQueryTableDefinitionRequestApmStatsQueryToTerraform(struct!.apmStatsQuery),
    formula: cdktn.listMapper(dashboardV2WidgetChangeDefinitionRequestFormulaToTerraform, true)(struct!.formula),
    histogram_query: dashboardV2WidgetDistributionDefinitionRequestHistogramQueryToTerraform(struct!.histogramQuery),
    log_query: dashboardV2WidgetChangeDefinitionRequestApmQueryToTerraform(struct!.logQuery),
    process_query: dashboardV2WidgetChangeDefinitionRequestProcessQueryToTerraform(struct!.processQuery),
    query: cdktn.listMapper(dashboardV2WidgetChangeDefinitionRequestQueryToTerraform, true)(struct!.query),
    rum_query: dashboardV2WidgetChangeDefinitionRequestApmQueryToTerraform(struct!.rumQuery),
    security_query: dashboardV2WidgetChangeDefinitionRequestApmQueryToTerraform(struct!.securityQuery),
    style: dashboardV2WidgetHeatmapDefinitionRequestStyleToTerraform(struct!.style),
  }
}


export function dashboardV2WidgetDistributionDefinitionRequestToHclTerraform(struct?: DashboardV2WidgetDistributionDefinitionRequest | cdktn.IResolvable): any {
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
      value: dashboardV2WidgetChangeDefinitionRequestApmQueryToHclTerraform(struct!.apmQuery),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetChangeDefinitionRequestApmQueryList",
    },
    apm_stats_query: {
      value: dashboardV2WidgetQueryTableDefinitionRequestApmStatsQueryToHclTerraform(struct!.apmStatsQuery),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetQueryTableDefinitionRequestApmStatsQueryList",
    },
    formula: {
      value: cdktn.listMapperHcl(dashboardV2WidgetChangeDefinitionRequestFormulaToHclTerraform, true)(struct!.formula),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetChangeDefinitionRequestFormulaList",
    },
    histogram_query: {
      value: dashboardV2WidgetDistributionDefinitionRequestHistogramQueryToHclTerraform(struct!.histogramQuery),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetDistributionDefinitionRequestHistogramQueryList",
    },
    log_query: {
      value: dashboardV2WidgetChangeDefinitionRequestApmQueryToHclTerraform(struct!.logQuery),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetChangeDefinitionRequestApmQueryList",
    },
    process_query: {
      value: dashboardV2WidgetChangeDefinitionRequestProcessQueryToHclTerraform(struct!.processQuery),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetChangeDefinitionRequestProcessQueryList",
    },
    query: {
      value: cdktn.listMapperHcl(dashboardV2WidgetChangeDefinitionRequestQueryToHclTerraform, true)(struct!.query),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetChangeDefinitionRequestQueryList",
    },
    rum_query: {
      value: dashboardV2WidgetChangeDefinitionRequestApmQueryToHclTerraform(struct!.rumQuery),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetChangeDefinitionRequestApmQueryList",
    },
    security_query: {
      value: dashboardV2WidgetChangeDefinitionRequestApmQueryToHclTerraform(struct!.securityQuery),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetChangeDefinitionRequestApmQueryList",
    },
    style: {
      value: dashboardV2WidgetHeatmapDefinitionRequestStyleToHclTerraform(struct!.style),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetHeatmapDefinitionRequestStyleList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DashboardV2WidgetDistributionDefinitionRequestOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DashboardV2WidgetDistributionDefinitionRequest | cdktn.IResolvable | undefined {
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

  public set internalValue(value: DashboardV2WidgetDistributionDefinitionRequest | cdktn.IResolvable | undefined) {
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
  private _apmQuery = new DashboardV2WidgetChangeDefinitionRequestApmQueryOutputReference(this, "apm_query");
  public get apmQuery() {
    return this._apmQuery;
  }
  public putApmQuery(value: DashboardV2WidgetDistributionDefinitionRequestApmQuery) {
    this._apmQuery.internalValue = value;
  }
  public resetApmQuery() {
    this._apmQuery.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get apmQueryInput(): DashboardV2WidgetDistributionDefinitionRequestApmQuery | undefined {
    return this._apmQuery.internalValue;
  }

  // apm_stats_query - computed: false, optional: true, required: false
  private _apmStatsQuery = new DashboardV2WidgetQueryTableDefinitionRequestApmStatsQueryOutputReference(this, "apm_stats_query");
  public get apmStatsQuery() {
    return this._apmStatsQuery;
  }
  public putApmStatsQuery(value: DashboardV2WidgetDistributionDefinitionRequestApmStatsQuery) {
    this._apmStatsQuery.internalValue = value;
  }
  public resetApmStatsQuery() {
    this._apmStatsQuery.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get apmStatsQueryInput(): DashboardV2WidgetDistributionDefinitionRequestApmStatsQuery | undefined {
    return this._apmStatsQuery.internalValue;
  }

  // formula - computed: false, optional: true, required: false
  private _formula = new DashboardV2WidgetChangeDefinitionRequestFormulaList(this, "formula", false);
  public get formula() {
    return this._formula;
  }
  public putFormula(value: DashboardV2WidgetDistributionDefinitionRequestFormula[] | cdktn.IResolvable) {
    this._formula.internalValue = value;
  }
  public resetFormula() {
    this._formula.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get formulaInput(): DashboardV2WidgetDistributionDefinitionRequestFormula[] | cdktn.IResolvable | undefined {
    return this._formula.internalValue;
  }

  // histogram_query - computed: false, optional: true, required: false
  private _histogramQuery = new DashboardV2WidgetDistributionDefinitionRequestHistogramQueryOutputReference(this, "histogram_query");
  public get histogramQuery() {
    return this._histogramQuery;
  }
  public putHistogramQuery(value: DashboardV2WidgetDistributionDefinitionRequestHistogramQuery) {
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
  private _logQuery = new DashboardV2WidgetChangeDefinitionRequestApmQueryOutputReference(this, "log_query");
  public get logQuery() {
    return this._logQuery;
  }
  public putLogQuery(value: DashboardV2WidgetDistributionDefinitionRequestLogQuery) {
    this._logQuery.internalValue = value;
  }
  public resetLogQuery() {
    this._logQuery.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get logQueryInput(): DashboardV2WidgetDistributionDefinitionRequestLogQuery | undefined {
    return this._logQuery.internalValue;
  }

  // process_query - computed: false, optional: true, required: false
  private _processQuery = new DashboardV2WidgetChangeDefinitionRequestProcessQueryOutputReference(this, "process_query");
  public get processQuery() {
    return this._processQuery;
  }
  public putProcessQuery(value: DashboardV2WidgetDistributionDefinitionRequestProcessQuery) {
    this._processQuery.internalValue = value;
  }
  public resetProcessQuery() {
    this._processQuery.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get processQueryInput(): DashboardV2WidgetDistributionDefinitionRequestProcessQuery | undefined {
    return this._processQuery.internalValue;
  }

  // query - computed: false, optional: true, required: false
  private _query = new DashboardV2WidgetChangeDefinitionRequestQueryList(this, "query", false);
  public get query() {
    return this._query;
  }
  public putQuery(value: DashboardV2WidgetDistributionDefinitionRequestQuery[] | cdktn.IResolvable) {
    this._query.internalValue = value;
  }
  public resetQuery() {
    this._query.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get queryInput(): DashboardV2WidgetDistributionDefinitionRequestQuery[] | cdktn.IResolvable | undefined {
    return this._query.internalValue;
  }

  // rum_query - computed: false, optional: true, required: false
  private _rumQuery = new DashboardV2WidgetChangeDefinitionRequestApmQueryOutputReference(this, "rum_query");
  public get rumQuery() {
    return this._rumQuery;
  }
  public putRumQuery(value: DashboardV2WidgetDistributionDefinitionRequestRumQuery) {
    this._rumQuery.internalValue = value;
  }
  public resetRumQuery() {
    this._rumQuery.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get rumQueryInput(): DashboardV2WidgetDistributionDefinitionRequestRumQuery | undefined {
    return this._rumQuery.internalValue;
  }

  // security_query - computed: false, optional: true, required: false
  private _securityQuery = new DashboardV2WidgetChangeDefinitionRequestApmQueryOutputReference(this, "security_query");
  public get securityQuery() {
    return this._securityQuery;
  }
  public putSecurityQuery(value: DashboardV2WidgetDistributionDefinitionRequestSecurityQuery) {
    this._securityQuery.internalValue = value;
  }
  public resetSecurityQuery() {
    this._securityQuery.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get securityQueryInput(): DashboardV2WidgetDistributionDefinitionRequestSecurityQuery | undefined {
    return this._securityQuery.internalValue;
  }

  // style - computed: false, optional: true, required: false
  private _style = new DashboardV2WidgetHeatmapDefinitionRequestStyleOutputReference(this, "style");
  public get style() {
    return this._style;
  }
  public putStyle(value: DashboardV2WidgetDistributionDefinitionRequestStyle) {
    this._style.internalValue = value;
  }
  public resetStyle() {
    this._style.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get styleInput(): DashboardV2WidgetDistributionDefinitionRequestStyle | undefined {
    return this._style.internalValue;
  }
}

export class DashboardV2WidgetDistributionDefinitionRequestList extends cdktn.ComplexList {
  public internalValue? : DashboardV2WidgetDistributionDefinitionRequest[] | cdktn.IResolvable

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
  public get(index: number): DashboardV2WidgetDistributionDefinitionRequestOutputReference {
    return new DashboardV2WidgetDistributionDefinitionRequestOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DashboardV2WidgetDistributionDefinitionTimeFixed {
  /**
  * Start time in seconds since epoch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#from DashboardV2#from}
  */
  readonly from: number;
  /**
  * End time in seconds since epoch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#to DashboardV2#to}
  */
  readonly to: number;
}

export function dashboardV2WidgetDistributionDefinitionTimeFixedToTerraform(struct?: DashboardV2DefaultTimeframeFixedOutputReference | DashboardV2WidgetDistributionDefinitionTimeFixed): any {
  return dashboardV2DefaultTimeframeFixedToTerraform(struct);
}

export function dashboardV2WidgetDistributionDefinitionTimeFixedToHclTerraform(struct?: DashboardV2DefaultTimeframeFixedOutputReference | DashboardV2WidgetDistributionDefinitionTimeFixed): any {
  return dashboardV2DefaultTimeframeFixedToHclTerraform(struct);
}
export interface DashboardV2WidgetDistributionDefinitionTimeLive {
  /**
  * Unit of the time span. Valid values are `minute`, `hour`, `day`, `week`, `month`, `year`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#unit DashboardV2#unit}
  */
  readonly unit: string;
  /**
  * Value of the time span.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#value DashboardV2#value}
  */
  readonly value: number;
}

export function dashboardV2WidgetDistributionDefinitionTimeLiveToTerraform(struct?: DashboardV2DefaultTimeframeLiveOutputReference | DashboardV2WidgetDistributionDefinitionTimeLive): any {
  return dashboardV2DefaultTimeframeLiveToTerraform(struct);
}

export function dashboardV2WidgetDistributionDefinitionTimeLiveToHclTerraform(struct?: DashboardV2DefaultTimeframeLiveOutputReference | DashboardV2WidgetDistributionDefinitionTimeLive): any {
  return dashboardV2DefaultTimeframeLiveToHclTerraform(struct);
}
export interface DashboardV2WidgetDistributionDefinitionTime {
  /**
  * fixed block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#fixed DashboardV2#fixed}
  */
  readonly fixed?: DashboardV2WidgetDistributionDefinitionTimeFixed;
  /**
  * live block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#live DashboardV2#live}
  */
  readonly live?: DashboardV2WidgetDistributionDefinitionTimeLive;
}

export function dashboardV2WidgetDistributionDefinitionTimeToTerraform(struct?: DashboardV2DefaultTimeframeOutputReference | DashboardV2WidgetDistributionDefinitionTime): any {
  return dashboardV2DefaultTimeframeToTerraform(struct);
}

export function dashboardV2WidgetDistributionDefinitionTimeToHclTerraform(struct?: DashboardV2DefaultTimeframeOutputReference | DashboardV2WidgetDistributionDefinitionTime): any {
  return dashboardV2DefaultTimeframeToHclTerraform(struct);
}
export interface DashboardV2WidgetDistributionDefinitionXaxis {
  /**
  * True includes zero.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#include_zero DashboardV2#include_zero}
  */
  readonly includeZero?: boolean | cdktn.IResolvable;
  /**
  * Specifies maximum value to show on the x-axis. It takes a number, percentile (p90 === 90th percentile), or auto for default behavior.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#max DashboardV2#max}
  */
  readonly max?: string;
  /**
  * Specifies minimum value to show on the x-axis. It takes a number, percentile (p90 === 90th percentile), or auto for default behavior.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#min DashboardV2#min}
  */
  readonly min?: string;
  /**
  * Number of value buckets to target, also known as the resolution of the value bins.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#num_buckets DashboardV2#num_buckets}
  */
  readonly numBuckets?: number;
  /**
  * Specifies the scale type. Possible values are `linear`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#scale DashboardV2#scale}
  */
  readonly scale?: string;
}

export function dashboardV2WidgetDistributionDefinitionXaxisToTerraform(struct?: DashboardV2WidgetDistributionDefinitionXaxisOutputReference | DashboardV2WidgetDistributionDefinitionXaxis): any {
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


export function dashboardV2WidgetDistributionDefinitionXaxisToHclTerraform(struct?: DashboardV2WidgetDistributionDefinitionXaxisOutputReference | DashboardV2WidgetDistributionDefinitionXaxis): any {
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

export class DashboardV2WidgetDistributionDefinitionXaxisOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): DashboardV2WidgetDistributionDefinitionXaxis | undefined {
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

  public set internalValue(value: DashboardV2WidgetDistributionDefinitionXaxis | undefined) {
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
export interface DashboardV2WidgetDistributionDefinitionYaxis {
  /**
  * True includes zero.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#include_zero DashboardV2#include_zero}
  */
  readonly includeZero?: boolean | cdktn.IResolvable;
  /**
  * The label of the axis to display on the graph.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#label DashboardV2#label}
  */
  readonly label?: string;
  /**
  * Specifies the maximum value to show on the y-axis. It takes a number, or auto for default behavior.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#max DashboardV2#max}
  */
  readonly max?: string;
  /**
  * Specifies minimum value to show on the y-axis. It takes a number, or auto for default behavior.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#min DashboardV2#min}
  */
  readonly min?: string;
  /**
  * Specifies the scale type. Possible values are `linear` or `log`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#scale DashboardV2#scale}
  */
  readonly scale?: string;
}

export function dashboardV2WidgetDistributionDefinitionYaxisToTerraform(struct?: DashboardV2WidgetHeatmapDefinitionYaxisOutputReference | DashboardV2WidgetDistributionDefinitionYaxis): any {
  return dashboardV2WidgetHeatmapDefinitionYaxisToTerraform(struct);
}

export function dashboardV2WidgetDistributionDefinitionYaxisToHclTerraform(struct?: DashboardV2WidgetHeatmapDefinitionYaxisOutputReference | DashboardV2WidgetDistributionDefinitionYaxis): any {
  return dashboardV2WidgetHeatmapDefinitionYaxisToHclTerraform(struct);
}
export interface DashboardV2WidgetDistributionDefinition {
  /**
  * The description of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#description DashboardV2#description}
  */
  readonly description?: string;
  /**
  * Hide any portion of the widget's timeframe that is incomplete due to cost data not being available.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#hide_incomplete_cost_data DashboardV2#hide_incomplete_cost_data}
  */
  readonly hideIncompleteCostData?: boolean | cdktn.IResolvable;
  /**
  * The size of the legend displayed in the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#legend_size DashboardV2#legend_size}
  */
  readonly legendSize?: string;
  /**
  * The timeframe to use when displaying the widget. Valid values are `1m`, `5m`, `10m`, `15m`, `30m`, `1h`, `4h`, `1d`, `2d`, `1w`, `1mo`, `3mo`, `6mo`, `week_to_date`, `month_to_date`, `1y`, `alert`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#live_span DashboardV2#live_span}
  */
  readonly liveSpan?: string;
  /**
  * Whether or not to show the legend on this widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#show_legend DashboardV2#show_legend}
  */
  readonly showLegend?: boolean | cdktn.IResolvable;
  /**
  * The title of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#title DashboardV2#title}
  */
  readonly title?: string;
  /**
  * The alignment of the widget's title. Valid values are `center`, `left`, `right`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#title_align DashboardV2#title_align}
  */
  readonly titleAlign?: string;
  /**
  * The size of the widget's title (defaults to 16).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#title_size DashboardV2#title_size}
  */
  readonly titleSize?: string;
  /**
  * marker block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#marker DashboardV2#marker}
  */
  readonly marker?: DashboardV2WidgetDistributionDefinitionMarker[] | cdktn.IResolvable;
  /**
  * request block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#request DashboardV2#request}
  */
  readonly request?: DashboardV2WidgetDistributionDefinitionRequest[] | cdktn.IResolvable;
  /**
  * time block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#time DashboardV2#time}
  */
  readonly time?: DashboardV2WidgetDistributionDefinitionTime;
  /**
  * xaxis block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#xaxis DashboardV2#xaxis}
  */
  readonly xaxis?: DashboardV2WidgetDistributionDefinitionXaxis;
  /**
  * yaxis block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#yaxis DashboardV2#yaxis}
  */
  readonly yaxis?: DashboardV2WidgetDistributionDefinitionYaxis;
}

export function dashboardV2WidgetDistributionDefinitionToTerraform(struct?: DashboardV2WidgetDistributionDefinitionOutputReference | DashboardV2WidgetDistributionDefinition): any {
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
    marker: cdktn.listMapper(dashboardV2WidgetHeatmapDefinitionMarkerToTerraform, true)(struct!.marker),
    request: cdktn.listMapper(dashboardV2WidgetDistributionDefinitionRequestToTerraform, true)(struct!.request),
    time: dashboardV2DefaultTimeframeToTerraform(struct!.time),
    xaxis: dashboardV2WidgetDistributionDefinitionXaxisToTerraform(struct!.xaxis),
    yaxis: dashboardV2WidgetHeatmapDefinitionYaxisToTerraform(struct!.yaxis),
  }
}


export function dashboardV2WidgetDistributionDefinitionToHclTerraform(struct?: DashboardV2WidgetDistributionDefinitionOutputReference | DashboardV2WidgetDistributionDefinition): any {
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
      value: cdktn.listMapperHcl(dashboardV2WidgetHeatmapDefinitionMarkerToHclTerraform, true)(struct!.marker),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetHeatmapDefinitionMarkerList",
    },
    request: {
      value: cdktn.listMapperHcl(dashboardV2WidgetDistributionDefinitionRequestToHclTerraform, true)(struct!.request),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetDistributionDefinitionRequestList",
    },
    time: {
      value: dashboardV2DefaultTimeframeToHclTerraform(struct!.time),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2DefaultTimeframeList",
    },
    xaxis: {
      value: dashboardV2WidgetDistributionDefinitionXaxisToHclTerraform(struct!.xaxis),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetDistributionDefinitionXaxisList",
    },
    yaxis: {
      value: dashboardV2WidgetHeatmapDefinitionYaxisToHclTerraform(struct!.yaxis),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetHeatmapDefinitionYaxisList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DashboardV2WidgetDistributionDefinitionOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): DashboardV2WidgetDistributionDefinition | undefined {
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

  public set internalValue(value: DashboardV2WidgetDistributionDefinition | undefined) {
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
  private _marker = new DashboardV2WidgetHeatmapDefinitionMarkerList(this, "marker", false);
  public get marker() {
    return this._marker;
  }
  public putMarker(value: DashboardV2WidgetDistributionDefinitionMarker[] | cdktn.IResolvable) {
    this._marker.internalValue = value;
  }
  public resetMarker() {
    this._marker.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get markerInput(): DashboardV2WidgetDistributionDefinitionMarker[] | cdktn.IResolvable | undefined {
    return this._marker.internalValue;
  }

  // request - computed: false, optional: true, required: false
  private _request = new DashboardV2WidgetDistributionDefinitionRequestList(this, "request", false);
  public get request() {
    return this._request;
  }
  public putRequest(value: DashboardV2WidgetDistributionDefinitionRequest[] | cdktn.IResolvable) {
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
  private _time = new DashboardV2DefaultTimeframeOutputReference(this, "time");
  public get time() {
    return this._time;
  }
  public putTime(value: DashboardV2WidgetDistributionDefinitionTime) {
    this._time.internalValue = value;
  }
  public resetTime() {
    this._time.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get timeInput(): DashboardV2WidgetDistributionDefinitionTime | undefined {
    return this._time.internalValue;
  }

  // xaxis - computed: false, optional: true, required: false
  private _xaxis = new DashboardV2WidgetDistributionDefinitionXaxisOutputReference(this, "xaxis");
  public get xaxis() {
    return this._xaxis;
  }
  public putXaxis(value: DashboardV2WidgetDistributionDefinitionXaxis) {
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
  private _yaxis = new DashboardV2WidgetHeatmapDefinitionYaxisOutputReference(this, "yaxis");
  public get yaxis() {
    return this._yaxis;
  }
  public putYaxis(value: DashboardV2WidgetDistributionDefinitionYaxis) {
    this._yaxis.internalValue = value;
  }
  public resetYaxis() {
    this._yaxis.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get yaxisInput(): DashboardV2WidgetDistributionDefinitionYaxis | undefined {
    return this._yaxis.internalValue;
  }
}
export interface DashboardV2WidgetEmbeddedAppDefinitionCustomLink {
  /**
  * The flag for toggling context menu link visibility.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#is_hidden DashboardV2#is_hidden}
  */
  readonly isHidden?: boolean | cdktn.IResolvable;
  /**
  * The label for the custom link URL. Keep the label short and descriptive. Use metrics and tags as variables.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#label DashboardV2#label}
  */
  readonly label?: string;
  /**
  * The URL of the custom link. URL must include `http` or `https`. A relative URL must start with `/`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#link DashboardV2#link}
  */
  readonly link?: string;
  /**
  * The label ID that refers to a context menu link. Can be `logs`, `hosts`, `traces`, `profiles`, `processes`, `containers`, or `rum`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#override_label DashboardV2#override_label}
  */
  readonly overrideLabel?: string;
}

export function dashboardV2WidgetEmbeddedAppDefinitionCustomLinkToTerraform(struct?: DashboardV2WidgetEmbeddedAppDefinitionCustomLink | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionCustomLinkToTerraform(struct);
}

export function dashboardV2WidgetEmbeddedAppDefinitionCustomLinkToHclTerraform(struct?: DashboardV2WidgetEmbeddedAppDefinitionCustomLink | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionCustomLinkToHclTerraform(struct);
}
export interface DashboardV2WidgetEmbeddedAppDefinitionInput {
  /**
  * Name of the app input.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name: string;
  /**
  * JSON-encoded value of the app input. Use `jsonencode()` for strings, numbers, booleans, objects, and arrays.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#value DashboardV2#value}
  */
  readonly value: string;
}

export function dashboardV2WidgetEmbeddedAppDefinitionInputToTerraform(struct?: DashboardV2WidgetEmbeddedAppDefinitionInput | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    name: cdktn.stringToTerraform(struct!.name),
    value: cdktn.stringToTerraform(struct!.value),
  }
}


export function dashboardV2WidgetEmbeddedAppDefinitionInputToHclTerraform(struct?: DashboardV2WidgetEmbeddedAppDefinitionInput | cdktn.IResolvable): any {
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

export class DashboardV2WidgetEmbeddedAppDefinitionInputOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DashboardV2WidgetEmbeddedAppDefinitionInput | cdktn.IResolvable | undefined {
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

  public set internalValue(value: DashboardV2WidgetEmbeddedAppDefinitionInput | cdktn.IResolvable | undefined) {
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

export class DashboardV2WidgetEmbeddedAppDefinitionInputList extends cdktn.ComplexList {
  public internalValue? : DashboardV2WidgetEmbeddedAppDefinitionInput[] | cdktn.IResolvable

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
  public get(index: number): DashboardV2WidgetEmbeddedAppDefinitionInputOutputReference {
    return new DashboardV2WidgetEmbeddedAppDefinitionInputOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DashboardV2WidgetEmbeddedAppDefinitionTimeFixed {
  /**
  * Start time in seconds since epoch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#from DashboardV2#from}
  */
  readonly from: number;
  /**
  * End time in seconds since epoch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#to DashboardV2#to}
  */
  readonly to: number;
}

export function dashboardV2WidgetEmbeddedAppDefinitionTimeFixedToTerraform(struct?: DashboardV2DefaultTimeframeFixedOutputReference | DashboardV2WidgetEmbeddedAppDefinitionTimeFixed): any {
  return dashboardV2DefaultTimeframeFixedToTerraform(struct);
}

export function dashboardV2WidgetEmbeddedAppDefinitionTimeFixedToHclTerraform(struct?: DashboardV2DefaultTimeframeFixedOutputReference | DashboardV2WidgetEmbeddedAppDefinitionTimeFixed): any {
  return dashboardV2DefaultTimeframeFixedToHclTerraform(struct);
}
export interface DashboardV2WidgetEmbeddedAppDefinitionTimeLive {
  /**
  * Unit of the time span. Valid values are `minute`, `hour`, `day`, `week`, `month`, `year`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#unit DashboardV2#unit}
  */
  readonly unit: string;
  /**
  * Value of the time span.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#value DashboardV2#value}
  */
  readonly value: number;
}

export function dashboardV2WidgetEmbeddedAppDefinitionTimeLiveToTerraform(struct?: DashboardV2DefaultTimeframeLiveOutputReference | DashboardV2WidgetEmbeddedAppDefinitionTimeLive): any {
  return dashboardV2DefaultTimeframeLiveToTerraform(struct);
}

export function dashboardV2WidgetEmbeddedAppDefinitionTimeLiveToHclTerraform(struct?: DashboardV2DefaultTimeframeLiveOutputReference | DashboardV2WidgetEmbeddedAppDefinitionTimeLive): any {
  return dashboardV2DefaultTimeframeLiveToHclTerraform(struct);
}
export interface DashboardV2WidgetEmbeddedAppDefinitionTime {
  /**
  * fixed block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#fixed DashboardV2#fixed}
  */
  readonly fixed?: DashboardV2WidgetEmbeddedAppDefinitionTimeFixed;
  /**
  * live block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#live DashboardV2#live}
  */
  readonly live?: DashboardV2WidgetEmbeddedAppDefinitionTimeLive;
}

export function dashboardV2WidgetEmbeddedAppDefinitionTimeToTerraform(struct?: DashboardV2DefaultTimeframeOutputReference | DashboardV2WidgetEmbeddedAppDefinitionTime): any {
  return dashboardV2DefaultTimeframeToTerraform(struct);
}

export function dashboardV2WidgetEmbeddedAppDefinitionTimeToHclTerraform(struct?: DashboardV2DefaultTimeframeOutputReference | DashboardV2WidgetEmbeddedAppDefinitionTime): any {
  return dashboardV2DefaultTimeframeToHclTerraform(struct);
}
export interface DashboardV2WidgetEmbeddedAppDefinition {
  /**
  * UUID of the App Builder app to embed. Exactly one of `app_id` or `template_id` must be provided.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#app_id DashboardV2#app_id}
  */
  readonly appId?: string;
  /**
  * The description of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#description DashboardV2#description}
  */
  readonly description?: string;
  /**
  * Hide any portion of the widget's timeframe that is incomplete due to cost data not being available.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#hide_incomplete_cost_data DashboardV2#hide_incomplete_cost_data}
  */
  readonly hideIncompleteCostData?: boolean | cdktn.IResolvable;
  /**
  * The timeframe to use when displaying the widget. Valid values are `1m`, `5m`, `10m`, `15m`, `30m`, `1h`, `4h`, `1d`, `2d`, `1w`, `1mo`, `3mo`, `6mo`, `week_to_date`, `month_to_date`, `1y`, `alert`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#live_span DashboardV2#live_span}
  */
  readonly liveSpan?: string;
  /**
  * ID of the built-in app template to embed. Exactly one of `app_id` or `template_id` must be provided.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#template_id DashboardV2#template_id}
  */
  readonly templateId?: string;
  /**
  * The title of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#title DashboardV2#title}
  */
  readonly title?: string;
  /**
  * The alignment of the widget's title. Valid values are `center`, `left`, `right`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#title_align DashboardV2#title_align}
  */
  readonly titleAlign?: string;
  /**
  * The size of the widget's title (defaults to 16).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#title_size DashboardV2#title_size}
  */
  readonly titleSize?: string;
  /**
  * custom_link block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#custom_link DashboardV2#custom_link}
  */
  readonly customLink?: DashboardV2WidgetEmbeddedAppDefinitionCustomLink[] | cdktn.IResolvable;
  /**
  * input block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#input DashboardV2#input}
  */
  readonly input?: DashboardV2WidgetEmbeddedAppDefinitionInput[] | cdktn.IResolvable;
  /**
  * time block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#time DashboardV2#time}
  */
  readonly time?: DashboardV2WidgetEmbeddedAppDefinitionTime;
}

export function dashboardV2WidgetEmbeddedAppDefinitionToTerraform(struct?: DashboardV2WidgetEmbeddedAppDefinitionOutputReference | DashboardV2WidgetEmbeddedAppDefinition): any {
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
    custom_link: cdktn.listMapper(dashboardV2WidgetChangeDefinitionCustomLinkToTerraform, true)(struct!.customLink),
    input: cdktn.listMapper(dashboardV2WidgetEmbeddedAppDefinitionInputToTerraform, true)(struct!.input),
    time: dashboardV2DefaultTimeframeToTerraform(struct!.time),
  }
}


export function dashboardV2WidgetEmbeddedAppDefinitionToHclTerraform(struct?: DashboardV2WidgetEmbeddedAppDefinitionOutputReference | DashboardV2WidgetEmbeddedAppDefinition): any {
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
      value: cdktn.listMapperHcl(dashboardV2WidgetChangeDefinitionCustomLinkToHclTerraform, true)(struct!.customLink),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetChangeDefinitionCustomLinkList",
    },
    input: {
      value: cdktn.listMapperHcl(dashboardV2WidgetEmbeddedAppDefinitionInputToHclTerraform, true)(struct!.input),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetEmbeddedAppDefinitionInputList",
    },
    time: {
      value: dashboardV2DefaultTimeframeToHclTerraform(struct!.time),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2DefaultTimeframeList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DashboardV2WidgetEmbeddedAppDefinitionOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): DashboardV2WidgetEmbeddedAppDefinition | undefined {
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

  public set internalValue(value: DashboardV2WidgetEmbeddedAppDefinition | undefined) {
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
  private _customLink = new DashboardV2WidgetChangeDefinitionCustomLinkList(this, "custom_link", false);
  public get customLink() {
    return this._customLink;
  }
  public putCustomLink(value: DashboardV2WidgetEmbeddedAppDefinitionCustomLink[] | cdktn.IResolvable) {
    this._customLink.internalValue = value;
  }
  public resetCustomLink() {
    this._customLink.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get customLinkInput(): DashboardV2WidgetEmbeddedAppDefinitionCustomLink[] | cdktn.IResolvable | undefined {
    return this._customLink.internalValue;
  }

  // input - computed: false, optional: true, required: false
  private _input = new DashboardV2WidgetEmbeddedAppDefinitionInputList(this, "input", false);
  public get input() {
    return this._input;
  }
  public putInput(value: DashboardV2WidgetEmbeddedAppDefinitionInput[] | cdktn.IResolvable) {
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
  private _time = new DashboardV2DefaultTimeframeOutputReference(this, "time");
  public get time() {
    return this._time;
  }
  public putTime(value: DashboardV2WidgetEmbeddedAppDefinitionTime) {
    this._time.internalValue = value;
  }
  public resetTime() {
    this._time.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get timeInput(): DashboardV2WidgetEmbeddedAppDefinitionTime | undefined {
    return this._time.internalValue;
  }
}
export interface DashboardV2WidgetEventStreamDefinitionTimeFixed {
  /**
  * Start time in seconds since epoch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#from DashboardV2#from}
  */
  readonly from: number;
  /**
  * End time in seconds since epoch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#to DashboardV2#to}
  */
  readonly to: number;
}

export function dashboardV2WidgetEventStreamDefinitionTimeFixedToTerraform(struct?: DashboardV2DefaultTimeframeFixedOutputReference | DashboardV2WidgetEventStreamDefinitionTimeFixed): any {
  return dashboardV2DefaultTimeframeFixedToTerraform(struct);
}

export function dashboardV2WidgetEventStreamDefinitionTimeFixedToHclTerraform(struct?: DashboardV2DefaultTimeframeFixedOutputReference | DashboardV2WidgetEventStreamDefinitionTimeFixed): any {
  return dashboardV2DefaultTimeframeFixedToHclTerraform(struct);
}
export interface DashboardV2WidgetEventStreamDefinitionTimeLive {
  /**
  * Unit of the time span. Valid values are `minute`, `hour`, `day`, `week`, `month`, `year`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#unit DashboardV2#unit}
  */
  readonly unit: string;
  /**
  * Value of the time span.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#value DashboardV2#value}
  */
  readonly value: number;
}

export function dashboardV2WidgetEventStreamDefinitionTimeLiveToTerraform(struct?: DashboardV2DefaultTimeframeLiveOutputReference | DashboardV2WidgetEventStreamDefinitionTimeLive): any {
  return dashboardV2DefaultTimeframeLiveToTerraform(struct);
}

export function dashboardV2WidgetEventStreamDefinitionTimeLiveToHclTerraform(struct?: DashboardV2DefaultTimeframeLiveOutputReference | DashboardV2WidgetEventStreamDefinitionTimeLive): any {
  return dashboardV2DefaultTimeframeLiveToHclTerraform(struct);
}
export interface DashboardV2WidgetEventStreamDefinitionTime {
  /**
  * fixed block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#fixed DashboardV2#fixed}
  */
  readonly fixed?: DashboardV2WidgetEventStreamDefinitionTimeFixed;
  /**
  * live block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#live DashboardV2#live}
  */
  readonly live?: DashboardV2WidgetEventStreamDefinitionTimeLive;
}

export function dashboardV2WidgetEventStreamDefinitionTimeToTerraform(struct?: DashboardV2DefaultTimeframeOutputReference | DashboardV2WidgetEventStreamDefinitionTime): any {
  return dashboardV2DefaultTimeframeToTerraform(struct);
}

export function dashboardV2WidgetEventStreamDefinitionTimeToHclTerraform(struct?: DashboardV2DefaultTimeframeOutputReference | DashboardV2WidgetEventStreamDefinitionTime): any {
  return dashboardV2DefaultTimeframeToHclTerraform(struct);
}
export interface DashboardV2WidgetEventStreamDefinition {
  /**
  * The description of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#description DashboardV2#description}
  */
  readonly description?: string;
  /**
  * Size to use to display an event. Valid values are `s`, `l`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#event_size DashboardV2#event_size}
  */
  readonly eventSize?: string;
  /**
  * Hide any portion of the widget's timeframe that is incomplete due to cost data not being available.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#hide_incomplete_cost_data DashboardV2#hide_incomplete_cost_data}
  */
  readonly hideIncompleteCostData?: boolean | cdktn.IResolvable;
  /**
  * The timeframe to use when displaying the widget. Valid values are `1m`, `5m`, `10m`, `15m`, `30m`, `1h`, `4h`, `1d`, `2d`, `1w`, `1mo`, `3mo`, `6mo`, `week_to_date`, `month_to_date`, `1y`, `alert`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#live_span DashboardV2#live_span}
  */
  readonly liveSpan?: string;
  /**
  * Query to filter the event stream with.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query: string;
  /**
  * The execution method for multi-value filters, options: `and` or `or`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#tags_execution DashboardV2#tags_execution}
  */
  readonly tagsExecution?: string;
  /**
  * The title of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#title DashboardV2#title}
  */
  readonly title?: string;
  /**
  * The alignment of the widget's title. Valid values are `center`, `left`, `right`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#title_align DashboardV2#title_align}
  */
  readonly titleAlign?: string;
  /**
  * The size of the widget's title (defaults to 16).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#title_size DashboardV2#title_size}
  */
  readonly titleSize?: string;
  /**
  * time block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#time DashboardV2#time}
  */
  readonly time?: DashboardV2WidgetEventStreamDefinitionTime;
}

export function dashboardV2WidgetEventStreamDefinitionToTerraform(struct?: DashboardV2WidgetEventStreamDefinitionOutputReference | DashboardV2WidgetEventStreamDefinition): any {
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
    time: dashboardV2DefaultTimeframeToTerraform(struct!.time),
  }
}


export function dashboardV2WidgetEventStreamDefinitionToHclTerraform(struct?: DashboardV2WidgetEventStreamDefinitionOutputReference | DashboardV2WidgetEventStreamDefinition): any {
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
      value: dashboardV2DefaultTimeframeToHclTerraform(struct!.time),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2DefaultTimeframeList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DashboardV2WidgetEventStreamDefinitionOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): DashboardV2WidgetEventStreamDefinition | undefined {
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

  public set internalValue(value: DashboardV2WidgetEventStreamDefinition | undefined) {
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
  private _time = new DashboardV2DefaultTimeframeOutputReference(this, "time");
  public get time() {
    return this._time;
  }
  public putTime(value: DashboardV2WidgetEventStreamDefinitionTime) {
    this._time.internalValue = value;
  }
  public resetTime() {
    this._time.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get timeInput(): DashboardV2WidgetEventStreamDefinitionTime | undefined {
    return this._time.internalValue;
  }
}
export interface DashboardV2WidgetEventTimelineDefinitionTimeFixed {
  /**
  * Start time in seconds since epoch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#from DashboardV2#from}
  */
  readonly from: number;
  /**
  * End time in seconds since epoch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#to DashboardV2#to}
  */
  readonly to: number;
}

export function dashboardV2WidgetEventTimelineDefinitionTimeFixedToTerraform(struct?: DashboardV2DefaultTimeframeFixedOutputReference | DashboardV2WidgetEventTimelineDefinitionTimeFixed): any {
  return dashboardV2DefaultTimeframeFixedToTerraform(struct);
}

export function dashboardV2WidgetEventTimelineDefinitionTimeFixedToHclTerraform(struct?: DashboardV2DefaultTimeframeFixedOutputReference | DashboardV2WidgetEventTimelineDefinitionTimeFixed): any {
  return dashboardV2DefaultTimeframeFixedToHclTerraform(struct);
}
export interface DashboardV2WidgetEventTimelineDefinitionTimeLive {
  /**
  * Unit of the time span. Valid values are `minute`, `hour`, `day`, `week`, `month`, `year`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#unit DashboardV2#unit}
  */
  readonly unit: string;
  /**
  * Value of the time span.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#value DashboardV2#value}
  */
  readonly value: number;
}

export function dashboardV2WidgetEventTimelineDefinitionTimeLiveToTerraform(struct?: DashboardV2DefaultTimeframeLiveOutputReference | DashboardV2WidgetEventTimelineDefinitionTimeLive): any {
  return dashboardV2DefaultTimeframeLiveToTerraform(struct);
}

export function dashboardV2WidgetEventTimelineDefinitionTimeLiveToHclTerraform(struct?: DashboardV2DefaultTimeframeLiveOutputReference | DashboardV2WidgetEventTimelineDefinitionTimeLive): any {
  return dashboardV2DefaultTimeframeLiveToHclTerraform(struct);
}
export interface DashboardV2WidgetEventTimelineDefinitionTime {
  /**
  * fixed block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#fixed DashboardV2#fixed}
  */
  readonly fixed?: DashboardV2WidgetEventTimelineDefinitionTimeFixed;
  /**
  * live block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#live DashboardV2#live}
  */
  readonly live?: DashboardV2WidgetEventTimelineDefinitionTimeLive;
}

export function dashboardV2WidgetEventTimelineDefinitionTimeToTerraform(struct?: DashboardV2DefaultTimeframeOutputReference | DashboardV2WidgetEventTimelineDefinitionTime): any {
  return dashboardV2DefaultTimeframeToTerraform(struct);
}

export function dashboardV2WidgetEventTimelineDefinitionTimeToHclTerraform(struct?: DashboardV2DefaultTimeframeOutputReference | DashboardV2WidgetEventTimelineDefinitionTime): any {
  return dashboardV2DefaultTimeframeToHclTerraform(struct);
}
export interface DashboardV2WidgetEventTimelineDefinition {
  /**
  * The description of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#description DashboardV2#description}
  */
  readonly description?: string;
  /**
  * Hide any portion of the widget's timeframe that is incomplete due to cost data not being available.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#hide_incomplete_cost_data DashboardV2#hide_incomplete_cost_data}
  */
  readonly hideIncompleteCostData?: boolean | cdktn.IResolvable;
  /**
  * The timeframe to use when displaying the widget. Valid values are `1m`, `5m`, `10m`, `15m`, `30m`, `1h`, `4h`, `1d`, `2d`, `1w`, `1mo`, `3mo`, `6mo`, `week_to_date`, `month_to_date`, `1y`, `alert`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#live_span DashboardV2#live_span}
  */
  readonly liveSpan?: string;
  /**
  * Query to filter the event timeline with.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query: string;
  /**
  * The execution method for multi-value filters, options: `and` or `or`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#tags_execution DashboardV2#tags_execution}
  */
  readonly tagsExecution?: string;
  /**
  * The title of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#title DashboardV2#title}
  */
  readonly title?: string;
  /**
  * The alignment of the widget's title. Valid values are `center`, `left`, `right`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#title_align DashboardV2#title_align}
  */
  readonly titleAlign?: string;
  /**
  * The size of the widget's title (defaults to 16).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#title_size DashboardV2#title_size}
  */
  readonly titleSize?: string;
  /**
  * time block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#time DashboardV2#time}
  */
  readonly time?: DashboardV2WidgetEventTimelineDefinitionTime;
}

export function dashboardV2WidgetEventTimelineDefinitionToTerraform(struct?: DashboardV2WidgetEventTimelineDefinitionOutputReference | DashboardV2WidgetEventTimelineDefinition): any {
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
    time: dashboardV2DefaultTimeframeToTerraform(struct!.time),
  }
}


export function dashboardV2WidgetEventTimelineDefinitionToHclTerraform(struct?: DashboardV2WidgetEventTimelineDefinitionOutputReference | DashboardV2WidgetEventTimelineDefinition): any {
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
      value: dashboardV2DefaultTimeframeToHclTerraform(struct!.time),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2DefaultTimeframeList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DashboardV2WidgetEventTimelineDefinitionOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): DashboardV2WidgetEventTimelineDefinition | undefined {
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

  public set internalValue(value: DashboardV2WidgetEventTimelineDefinition | undefined) {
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
  private _time = new DashboardV2DefaultTimeframeOutputReference(this, "time");
  public get time() {
    return this._time;
  }
  public putTime(value: DashboardV2WidgetEventTimelineDefinitionTime) {
    this._time.internalValue = value;
  }
  public resetTime() {
    this._time.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get timeInput(): DashboardV2WidgetEventTimelineDefinitionTime | undefined {
    return this._time.internalValue;
  }
}
export interface DashboardV2WidgetFreeTextDefinitionTimeFixed {
  /**
  * Start time in seconds since epoch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#from DashboardV2#from}
  */
  readonly from: number;
  /**
  * End time in seconds since epoch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#to DashboardV2#to}
  */
  readonly to: number;
}

export function dashboardV2WidgetFreeTextDefinitionTimeFixedToTerraform(struct?: DashboardV2DefaultTimeframeFixedOutputReference | DashboardV2WidgetFreeTextDefinitionTimeFixed): any {
  return dashboardV2DefaultTimeframeFixedToTerraform(struct);
}

export function dashboardV2WidgetFreeTextDefinitionTimeFixedToHclTerraform(struct?: DashboardV2DefaultTimeframeFixedOutputReference | DashboardV2WidgetFreeTextDefinitionTimeFixed): any {
  return dashboardV2DefaultTimeframeFixedToHclTerraform(struct);
}
export interface DashboardV2WidgetFreeTextDefinitionTimeLive {
  /**
  * Unit of the time span. Valid values are `minute`, `hour`, `day`, `week`, `month`, `year`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#unit DashboardV2#unit}
  */
  readonly unit: string;
  /**
  * Value of the time span.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#value DashboardV2#value}
  */
  readonly value: number;
}

export function dashboardV2WidgetFreeTextDefinitionTimeLiveToTerraform(struct?: DashboardV2DefaultTimeframeLiveOutputReference | DashboardV2WidgetFreeTextDefinitionTimeLive): any {
  return dashboardV2DefaultTimeframeLiveToTerraform(struct);
}

export function dashboardV2WidgetFreeTextDefinitionTimeLiveToHclTerraform(struct?: DashboardV2DefaultTimeframeLiveOutputReference | DashboardV2WidgetFreeTextDefinitionTimeLive): any {
  return dashboardV2DefaultTimeframeLiveToHclTerraform(struct);
}
export interface DashboardV2WidgetFreeTextDefinitionTime {
  /**
  * fixed block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#fixed DashboardV2#fixed}
  */
  readonly fixed?: DashboardV2WidgetFreeTextDefinitionTimeFixed;
  /**
  * live block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#live DashboardV2#live}
  */
  readonly live?: DashboardV2WidgetFreeTextDefinitionTimeLive;
}

export function dashboardV2WidgetFreeTextDefinitionTimeToTerraform(struct?: DashboardV2DefaultTimeframeOutputReference | DashboardV2WidgetFreeTextDefinitionTime): any {
  return dashboardV2DefaultTimeframeToTerraform(struct);
}

export function dashboardV2WidgetFreeTextDefinitionTimeToHclTerraform(struct?: DashboardV2DefaultTimeframeOutputReference | DashboardV2WidgetFreeTextDefinitionTime): any {
  return dashboardV2DefaultTimeframeToHclTerraform(struct);
}
export interface DashboardV2WidgetFreeTextDefinition {
  /**
  * The background color of the text widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#background_color DashboardV2#background_color}
  */
  readonly backgroundColor?: string;
  /**
  * The color of the text in the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#color DashboardV2#color}
  */
  readonly color?: string;
  /**
  * The description of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#description DashboardV2#description}
  */
  readonly description?: string;
  /**
  * The size of the text in the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#font_size DashboardV2#font_size}
  */
  readonly fontSize?: string;
  /**
  * Hide any portion of the widget's timeframe that is incomplete due to cost data not being available.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#hide_incomplete_cost_data DashboardV2#hide_incomplete_cost_data}
  */
  readonly hideIncompleteCostData?: boolean | cdktn.IResolvable;
  /**
  * The timeframe to use when displaying the widget. Valid values are `1m`, `5m`, `10m`, `15m`, `30m`, `1h`, `4h`, `1d`, `2d`, `1w`, `1mo`, `3mo`, `6mo`, `week_to_date`, `month_to_date`, `1y`, `alert`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#live_span DashboardV2#live_span}
  */
  readonly liveSpan?: string;
  /**
  * The text to display in the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#text DashboardV2#text}
  */
  readonly text: string;
  /**
  * The alignment of the text in the widget. Valid values are `center`, `left`, `right`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#text_align DashboardV2#text_align}
  */
  readonly textAlign?: string;
  /**
  * The title of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#title DashboardV2#title}
  */
  readonly title?: string;
  /**
  * The alignment of the widget's title. Valid values are `center`, `left`, `right`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#title_align DashboardV2#title_align}
  */
  readonly titleAlign?: string;
  /**
  * The size of the widget's title (defaults to 16).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#title_size DashboardV2#title_size}
  */
  readonly titleSize?: string;
  /**
  * time block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#time DashboardV2#time}
  */
  readonly time?: DashboardV2WidgetFreeTextDefinitionTime;
}

export function dashboardV2WidgetFreeTextDefinitionToTerraform(struct?: DashboardV2WidgetFreeTextDefinitionOutputReference | DashboardV2WidgetFreeTextDefinition): any {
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
    time: dashboardV2DefaultTimeframeToTerraform(struct!.time),
  }
}


export function dashboardV2WidgetFreeTextDefinitionToHclTerraform(struct?: DashboardV2WidgetFreeTextDefinitionOutputReference | DashboardV2WidgetFreeTextDefinition): any {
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
      value: dashboardV2DefaultTimeframeToHclTerraform(struct!.time),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2DefaultTimeframeList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DashboardV2WidgetFreeTextDefinitionOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): DashboardV2WidgetFreeTextDefinition | undefined {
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

  public set internalValue(value: DashboardV2WidgetFreeTextDefinition | undefined) {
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
  private _time = new DashboardV2DefaultTimeframeOutputReference(this, "time");
  public get time() {
    return this._time;
  }
  public putTime(value: DashboardV2WidgetFreeTextDefinitionTime) {
    this._time.internalValue = value;
  }
  public resetTime() {
    this._time.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get timeInput(): DashboardV2WidgetFreeTextDefinitionTime | undefined {
    return this._time.internalValue;
  }
}
export interface DashboardV2WidgetFunnelDefinitionRequestQueryStep {
  /**
  * The facet of the step.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet: string;
  /**
  * The value of the step.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#value DashboardV2#value}
  */
  readonly value: string;
}

export function dashboardV2WidgetFunnelDefinitionRequestQueryStepToTerraform(struct?: DashboardV2WidgetFunnelDefinitionRequestQueryStep | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    facet: cdktn.stringToTerraform(struct!.facet),
    value: cdktn.stringToTerraform(struct!.value),
  }
}


export function dashboardV2WidgetFunnelDefinitionRequestQueryStepToHclTerraform(struct?: DashboardV2WidgetFunnelDefinitionRequestQueryStep | cdktn.IResolvable): any {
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

export class DashboardV2WidgetFunnelDefinitionRequestQueryStepOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DashboardV2WidgetFunnelDefinitionRequestQueryStep | cdktn.IResolvable | undefined {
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

  public set internalValue(value: DashboardV2WidgetFunnelDefinitionRequestQueryStep | cdktn.IResolvable | undefined) {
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

export class DashboardV2WidgetFunnelDefinitionRequestQueryStepList extends cdktn.ComplexList {
  public internalValue? : DashboardV2WidgetFunnelDefinitionRequestQueryStep[] | cdktn.IResolvable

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
  public get(index: number): DashboardV2WidgetFunnelDefinitionRequestQueryStepOutputReference {
    return new DashboardV2WidgetFunnelDefinitionRequestQueryStepOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DashboardV2WidgetFunnelDefinitionRequestQuery {
  /**
  * The data source for funnel queries. Valid values are `rum`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * The widget query.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query_string DashboardV2#query_string}
  */
  readonly queryString: string;
  /**
  * step block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#step DashboardV2#step}
  */
  readonly step?: DashboardV2WidgetFunnelDefinitionRequestQueryStep[] | cdktn.IResolvable;
}

export function dashboardV2WidgetFunnelDefinitionRequestQueryToTerraform(struct?: DashboardV2WidgetFunnelDefinitionRequestQueryOutputReference | DashboardV2WidgetFunnelDefinitionRequestQuery): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    data_source: cdktn.stringToTerraform(struct!.dataSource),
    query_string: cdktn.stringToTerraform(struct!.queryString),
    step: cdktn.listMapper(dashboardV2WidgetFunnelDefinitionRequestQueryStepToTerraform, true)(struct!.step),
  }
}


export function dashboardV2WidgetFunnelDefinitionRequestQueryToHclTerraform(struct?: DashboardV2WidgetFunnelDefinitionRequestQueryOutputReference | DashboardV2WidgetFunnelDefinitionRequestQuery): any {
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
      value: cdktn.listMapperHcl(dashboardV2WidgetFunnelDefinitionRequestQueryStepToHclTerraform, true)(struct!.step),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetFunnelDefinitionRequestQueryStepList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DashboardV2WidgetFunnelDefinitionRequestQueryOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): DashboardV2WidgetFunnelDefinitionRequestQuery | undefined {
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

  public set internalValue(value: DashboardV2WidgetFunnelDefinitionRequestQuery | undefined) {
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
  private _step = new DashboardV2WidgetFunnelDefinitionRequestQueryStepList(this, "step", false);
  public get step() {
    return this._step;
  }
  public putStep(value: DashboardV2WidgetFunnelDefinitionRequestQueryStep[] | cdktn.IResolvable) {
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
export interface DashboardV2WidgetFunnelDefinitionRequest {
  /**
  * query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query: DashboardV2WidgetFunnelDefinitionRequestQuery;
}

export function dashboardV2WidgetFunnelDefinitionRequestToTerraform(struct?: DashboardV2WidgetFunnelDefinitionRequestOutputReference | DashboardV2WidgetFunnelDefinitionRequest): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    query: dashboardV2WidgetFunnelDefinitionRequestQueryToTerraform(struct!.query),
  }
}


export function dashboardV2WidgetFunnelDefinitionRequestToHclTerraform(struct?: DashboardV2WidgetFunnelDefinitionRequestOutputReference | DashboardV2WidgetFunnelDefinitionRequest): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    query: {
      value: dashboardV2WidgetFunnelDefinitionRequestQueryToHclTerraform(struct!.query),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetFunnelDefinitionRequestQueryList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DashboardV2WidgetFunnelDefinitionRequestOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): DashboardV2WidgetFunnelDefinitionRequest | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._query?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.query = this._query?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DashboardV2WidgetFunnelDefinitionRequest | undefined) {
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
  private _query = new DashboardV2WidgetFunnelDefinitionRequestQueryOutputReference(this, "query");
  public get query() {
    return this._query;
  }
  public putQuery(value: DashboardV2WidgetFunnelDefinitionRequestQuery) {
    this._query.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get queryInput() {
    return this._query.internalValue;
  }
}
export interface DashboardV2WidgetFunnelDefinitionTimeFixed {
  /**
  * Start time in seconds since epoch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#from DashboardV2#from}
  */
  readonly from: number;
  /**
  * End time in seconds since epoch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#to DashboardV2#to}
  */
  readonly to: number;
}

export function dashboardV2WidgetFunnelDefinitionTimeFixedToTerraform(struct?: DashboardV2DefaultTimeframeFixedOutputReference | DashboardV2WidgetFunnelDefinitionTimeFixed): any {
  return dashboardV2DefaultTimeframeFixedToTerraform(struct);
}

export function dashboardV2WidgetFunnelDefinitionTimeFixedToHclTerraform(struct?: DashboardV2DefaultTimeframeFixedOutputReference | DashboardV2WidgetFunnelDefinitionTimeFixed): any {
  return dashboardV2DefaultTimeframeFixedToHclTerraform(struct);
}
export interface DashboardV2WidgetFunnelDefinitionTimeLive {
  /**
  * Unit of the time span. Valid values are `minute`, `hour`, `day`, `week`, `month`, `year`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#unit DashboardV2#unit}
  */
  readonly unit: string;
  /**
  * Value of the time span.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#value DashboardV2#value}
  */
  readonly value: number;
}

export function dashboardV2WidgetFunnelDefinitionTimeLiveToTerraform(struct?: DashboardV2DefaultTimeframeLiveOutputReference | DashboardV2WidgetFunnelDefinitionTimeLive): any {
  return dashboardV2DefaultTimeframeLiveToTerraform(struct);
}

export function dashboardV2WidgetFunnelDefinitionTimeLiveToHclTerraform(struct?: DashboardV2DefaultTimeframeLiveOutputReference | DashboardV2WidgetFunnelDefinitionTimeLive): any {
  return dashboardV2DefaultTimeframeLiveToHclTerraform(struct);
}
export interface DashboardV2WidgetFunnelDefinitionTime {
  /**
  * fixed block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#fixed DashboardV2#fixed}
  */
  readonly fixed?: DashboardV2WidgetFunnelDefinitionTimeFixed;
  /**
  * live block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#live DashboardV2#live}
  */
  readonly live?: DashboardV2WidgetFunnelDefinitionTimeLive;
}

export function dashboardV2WidgetFunnelDefinitionTimeToTerraform(struct?: DashboardV2DefaultTimeframeOutputReference | DashboardV2WidgetFunnelDefinitionTime): any {
  return dashboardV2DefaultTimeframeToTerraform(struct);
}

export function dashboardV2WidgetFunnelDefinitionTimeToHclTerraform(struct?: DashboardV2DefaultTimeframeOutputReference | DashboardV2WidgetFunnelDefinitionTime): any {
  return dashboardV2DefaultTimeframeToHclTerraform(struct);
}
export interface DashboardV2WidgetFunnelDefinition {
  /**
  * The description of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#description DashboardV2#description}
  */
  readonly description?: string;
  /**
  * Display mode for grouped funnel results. Valid values are `stacked`, `side_by_side`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#grouped_display DashboardV2#grouped_display}
  */
  readonly groupedDisplay?: string;
  /**
  * Hide any portion of the widget's timeframe that is incomplete due to cost data not being available.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#hide_incomplete_cost_data DashboardV2#hide_incomplete_cost_data}
  */
  readonly hideIncompleteCostData?: boolean | cdktn.IResolvable;
  /**
  * The timeframe to use when displaying the widget. Valid values are `1m`, `5m`, `10m`, `15m`, `30m`, `1h`, `4h`, `1d`, `2d`, `1w`, `1mo`, `3mo`, `6mo`, `week_to_date`, `month_to_date`, `1y`, `alert`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#live_span DashboardV2#live_span}
  */
  readonly liveSpan?: string;
  /**
  * The title of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#title DashboardV2#title}
  */
  readonly title?: string;
  /**
  * The alignment of the widget's title. Valid values are `center`, `left`, `right`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#title_align DashboardV2#title_align}
  */
  readonly titleAlign?: string;
  /**
  * The size of the widget's title (defaults to 16).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#title_size DashboardV2#title_size}
  */
  readonly titleSize?: string;
  /**
  * request block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#request DashboardV2#request}
  */
  readonly request?: DashboardV2WidgetFunnelDefinitionRequest;
  /**
  * time block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#time DashboardV2#time}
  */
  readonly time?: DashboardV2WidgetFunnelDefinitionTime;
}

export function dashboardV2WidgetFunnelDefinitionToTerraform(struct?: DashboardV2WidgetFunnelDefinitionOutputReference | DashboardV2WidgetFunnelDefinition): any {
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
    request: dashboardV2WidgetFunnelDefinitionRequestToTerraform(struct!.request),
    time: dashboardV2DefaultTimeframeToTerraform(struct!.time),
  }
}


export function dashboardV2WidgetFunnelDefinitionToHclTerraform(struct?: DashboardV2WidgetFunnelDefinitionOutputReference | DashboardV2WidgetFunnelDefinition): any {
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
      value: dashboardV2WidgetFunnelDefinitionRequestToHclTerraform(struct!.request),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetFunnelDefinitionRequestList",
    },
    time: {
      value: dashboardV2DefaultTimeframeToHclTerraform(struct!.time),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2DefaultTimeframeList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DashboardV2WidgetFunnelDefinitionOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): DashboardV2WidgetFunnelDefinition | undefined {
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

  public set internalValue(value: DashboardV2WidgetFunnelDefinition | undefined) {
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
  private _request = new DashboardV2WidgetFunnelDefinitionRequestOutputReference(this, "request");
  public get request() {
    return this._request;
  }
  public putRequest(value: DashboardV2WidgetFunnelDefinitionRequest) {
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
  private _time = new DashboardV2DefaultTimeframeOutputReference(this, "time");
  public get time() {
    return this._time;
  }
  public putTime(value: DashboardV2WidgetFunnelDefinitionTime) {
    this._time.internalValue = value;
  }
  public resetTime() {
    this._time.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get timeInput(): DashboardV2WidgetFunnelDefinitionTime | undefined {
    return this._time.internalValue;
  }
}
export interface DashboardV2WidgetGeomapDefinitionCustomLink {
  /**
  * The flag for toggling context menu link visibility.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#is_hidden DashboardV2#is_hidden}
  */
  readonly isHidden?: boolean | cdktn.IResolvable;
  /**
  * The label for the custom link URL. Keep the label short and descriptive. Use metrics and tags as variables.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#label DashboardV2#label}
  */
  readonly label?: string;
  /**
  * The URL of the custom link. URL must include `http` or `https`. A relative URL must start with `/`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#link DashboardV2#link}
  */
  readonly link?: string;
  /**
  * The label ID that refers to a context menu link. Can be `logs`, `hosts`, `traces`, `profiles`, `processes`, `containers`, or `rum`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#override_label DashboardV2#override_label}
  */
  readonly overrideLabel?: string;
}

export function dashboardV2WidgetGeomapDefinitionCustomLinkToTerraform(struct?: DashboardV2WidgetGeomapDefinitionCustomLink | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionCustomLinkToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionCustomLinkToHclTerraform(struct?: DashboardV2WidgetGeomapDefinitionCustomLink | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionCustomLinkToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestFormulaCellDisplayModeOptions {
  /**
  * The type of trend line to display. Valid values are `area`, `line`, and `bars`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#trend_type DashboardV2#trend_type}
  */
  readonly trendType?: string;
  /**
  * The scale of the y-axis. Valid values are `shared` and `independent`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#y_scale DashboardV2#y_scale}
  */
  readonly yScale?: string;
}

export function dashboardV2WidgetGeomapDefinitionRequestFormulaCellDisplayModeOptionsToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaCellDisplayModeOptionsOutputReference | DashboardV2WidgetGeomapDefinitionRequestFormulaCellDisplayModeOptions): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaCellDisplayModeOptionsToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestFormulaCellDisplayModeOptionsToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaCellDisplayModeOptionsOutputReference | DashboardV2WidgetGeomapDefinitionRequestFormulaCellDisplayModeOptions): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaCellDisplayModeOptionsToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestFormulaConditionalFormats {
  /**
  * The comparator to use. Valid values are `=`, `>`, `>=`, `<`, `<=`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#comparator DashboardV2#comparator}
  */
  readonly comparator: string;
  /**
  * The color palette to apply to the background, same values available as palette.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#custom_bg_color DashboardV2#custom_bg_color}
  */
  readonly customBgColor?: string;
  /**
  * The color palette to apply to the foreground, same values available as palette.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#custom_fg_color DashboardV2#custom_fg_color}
  */
  readonly customFgColor?: string;
  /**
  * Setting this to True hides values.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#hide_value DashboardV2#hide_value}
  */
  readonly hideValue?: boolean | cdktn.IResolvable;
  /**
  * Displays an image as the background.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#image_url DashboardV2#image_url}
  */
  readonly imageUrl?: string;
  /**
  * The metric from the request to correlate with this conditional format.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric?: string;
  /**
  * The color palette to apply. Valid values are `blue`, `custom_bg`, `custom_image`, `custom_text`, `gray_on_white`, `grey`, `green`, `orange`, `red`, `red_on_white`, `white_on_gray`, `white_on_green`, `green_on_white`, `white_on_red`, `white_on_yellow`, `yellow_on_white`, `black_on_light_yellow`, `black_on_light_green`, `black_on_light_red`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#palette DashboardV2#palette}
  */
  readonly palette: string;
  /**
  * Defines the displayed timeframe.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#timeframe DashboardV2#timeframe}
  */
  readonly timeframe?: string;
  /**
  * A value for the comparator.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#value DashboardV2#value}
  */
  readonly value: number;
}

export function dashboardV2WidgetGeomapDefinitionRequestFormulaConditionalFormatsToTerraform(struct?: DashboardV2WidgetGeomapDefinitionRequestFormulaConditionalFormats | cdktn.IResolvable): any {
  return dashboardV2WidgetHostmapDefinitionRequestConditionalFormatsToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestFormulaConditionalFormatsToHclTerraform(struct?: DashboardV2WidgetGeomapDefinitionRequestFormulaConditionalFormats | cdktn.IResolvable): any {
  return dashboardV2WidgetHostmapDefinitionRequestConditionalFormatsToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestFormulaLimit {
  /**
  * The number of results to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#count DashboardV2#count}
  */
  readonly count?: number;
  /**
  * The direction of the sort. Valid values are `asc`, `desc`. Defaults to `"desc"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#order DashboardV2#order}
  */
  readonly order?: string;
}

export function dashboardV2WidgetGeomapDefinitionRequestFormulaLimitToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaLimitOutputReference | DashboardV2WidgetGeomapDefinitionRequestFormulaLimit): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaLimitToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestFormulaLimitToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaLimitOutputReference | DashboardV2WidgetGeomapDefinitionRequestFormulaLimit): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaLimitToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestFormulaNumberFormatUnitCanonical {
  /**
  * per unit name. If you want to represent megabytes/s, you set 'unit_name' = 'megabyte' and 'per_unit_name = 'second'
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#per_unit_name DashboardV2#per_unit_name}
  */
  readonly perUnitName?: string;
  /**
  * Unit name. It should be in singular form ('megabyte' and not 'megabytes')
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#unit_name DashboardV2#unit_name}
  */
  readonly unitName?: string;
}

export function dashboardV2WidgetGeomapDefinitionRequestFormulaNumberFormatUnitCanonicalToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalOutputReference | DashboardV2WidgetGeomapDefinitionRequestFormulaNumberFormatUnitCanonical): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestFormulaNumberFormatUnitCanonicalToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalOutputReference | DashboardV2WidgetGeomapDefinitionRequestFormulaNumberFormatUnitCanonical): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestFormulaNumberFormatUnitCustom {
  /**
  * Unit label
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#label DashboardV2#label}
  */
  readonly label: string;
}

export function dashboardV2WidgetGeomapDefinitionRequestFormulaNumberFormatUnitCustomToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomOutputReference | DashboardV2WidgetGeomapDefinitionRequestFormulaNumberFormatUnitCustom): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestFormulaNumberFormatUnitCustomToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomOutputReference | DashboardV2WidgetGeomapDefinitionRequestFormulaNumberFormatUnitCustom): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestFormulaNumberFormatUnit {
  /**
  * canonical block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#canonical DashboardV2#canonical}
  */
  readonly canonical?: DashboardV2WidgetGeomapDefinitionRequestFormulaNumberFormatUnitCanonical;
  /**
  * custom block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#custom DashboardV2#custom}
  */
  readonly custom?: DashboardV2WidgetGeomapDefinitionRequestFormulaNumberFormatUnitCustom;
}

export function dashboardV2WidgetGeomapDefinitionRequestFormulaNumberFormatUnitToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitOutputReference | DashboardV2WidgetGeomapDefinitionRequestFormulaNumberFormatUnit): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestFormulaNumberFormatUnitToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitOutputReference | DashboardV2WidgetGeomapDefinitionRequestFormulaNumberFormatUnit): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestFormulaNumberFormatUnitScale {
  /**
  * The name of the unit.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#unit_name DashboardV2#unit_name}
  */
  readonly unitName: string;
}

export function dashboardV2WidgetGeomapDefinitionRequestFormulaNumberFormatUnitScaleToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleOutputReference | DashboardV2WidgetGeomapDefinitionRequestFormulaNumberFormatUnitScale): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestFormulaNumberFormatUnitScaleToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleOutputReference | DashboardV2WidgetGeomapDefinitionRequestFormulaNumberFormatUnitScale): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestFormulaNumberFormat {
  /**
  * unit block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#unit DashboardV2#unit}
  */
  readonly unit: DashboardV2WidgetGeomapDefinitionRequestFormulaNumberFormatUnit;
  /**
  * unit_scale block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#unit_scale DashboardV2#unit_scale}
  */
  readonly unitScale?: DashboardV2WidgetGeomapDefinitionRequestFormulaNumberFormatUnitScale;
}

export function dashboardV2WidgetGeomapDefinitionRequestFormulaNumberFormatToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatOutputReference | DashboardV2WidgetGeomapDefinitionRequestFormulaNumberFormat): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestFormulaNumberFormatToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatOutputReference | DashboardV2WidgetGeomapDefinitionRequestFormulaNumberFormat): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestFormulaStyle {
  /**
  * The color palette used to display the formula. A guide to the available color palettes can be found at https://docs.datadoghq.com/dashboards/guide/widget_colors.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#palette DashboardV2#palette}
  */
  readonly palette?: string;
  /**
  * Index specifying which color to use within the palette.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#palette_index DashboardV2#palette_index}
  */
  readonly paletteIndex?: number;
}

export function dashboardV2WidgetGeomapDefinitionRequestFormulaStyleToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaStyleOutputReference | DashboardV2WidgetGeomapDefinitionRequestFormulaStyle): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaStyleToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestFormulaStyleToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaStyleOutputReference | DashboardV2WidgetGeomapDefinitionRequestFormulaStyle): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaStyleToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestFormula {
  /**
  * An expression alias.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#alias DashboardV2#alias}
  */
  readonly alias?: string;
  /**
  * A list of display modes for each table cell. Valid values are `number`, `bar`, and `trend`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#cell_display_mode DashboardV2#cell_display_mode}
  */
  readonly cellDisplayMode?: string;
  /**
  * A string expression built from queries, formulas, and functions.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#formula_expression DashboardV2#formula_expression}
  */
  readonly formulaExpression: string;
  /**
  * cell_display_mode_options block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#cell_display_mode_options DashboardV2#cell_display_mode_options}
  */
  readonly cellDisplayModeOptions?: DashboardV2WidgetGeomapDefinitionRequestFormulaCellDisplayModeOptions;
  /**
  * conditional_formats block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#conditional_formats DashboardV2#conditional_formats}
  */
  readonly conditionalFormats?: DashboardV2WidgetGeomapDefinitionRequestFormulaConditionalFormats[] | cdktn.IResolvable;
  /**
  * limit block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#limit DashboardV2#limit}
  */
  readonly limit?: DashboardV2WidgetGeomapDefinitionRequestFormulaLimit;
  /**
  * number_format block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#number_format DashboardV2#number_format}
  */
  readonly numberFormat?: DashboardV2WidgetGeomapDefinitionRequestFormulaNumberFormat;
  /**
  * style block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#style DashboardV2#style}
  */
  readonly style?: DashboardV2WidgetGeomapDefinitionRequestFormulaStyle;
}

export function dashboardV2WidgetGeomapDefinitionRequestFormulaToTerraform(struct?: DashboardV2WidgetGeomapDefinitionRequestFormula | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestFormulaToHclTerraform(struct?: DashboardV2WidgetGeomapDefinitionRequestFormula | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestLogQueryComputeQuery {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet?: string;
  /**
  * Define the time interval in seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#interval DashboardV2#interval}
  */
  readonly interval?: number;
}

export function dashboardV2WidgetGeomapDefinitionRequestLogQueryComputeQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | DashboardV2WidgetGeomapDefinitionRequestLogQueryComputeQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestLogQueryComputeQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | DashboardV2WidgetGeomapDefinitionRequestLogQueryComputeQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestLogQueryGroupBySortQuery {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet?: string;
  /**
  * Widget sorting methods. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#order DashboardV2#order}
  */
  readonly order: string;
}

export function dashboardV2WidgetGeomapDefinitionRequestLogQueryGroupBySortQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | DashboardV2WidgetGeomapDefinitionRequestLogQueryGroupBySortQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestLogQueryGroupBySortQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | DashboardV2WidgetGeomapDefinitionRequestLogQueryGroupBySortQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestLogQueryGroupBy {
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet?: string;
  /**
  * The maximum number of items in the group.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#limit DashboardV2#limit}
  */
  readonly limit?: number;
  /**
  * sort_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#sort_query DashboardV2#sort_query}
  */
  readonly sortQuery?: DashboardV2WidgetGeomapDefinitionRequestLogQueryGroupBySortQuery;
}

export function dashboardV2WidgetGeomapDefinitionRequestLogQueryGroupByToTerraform(struct?: DashboardV2WidgetGeomapDefinitionRequestLogQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupByToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestLogQueryGroupByToHclTerraform(struct?: DashboardV2WidgetGeomapDefinitionRequestLogQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupByToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestLogQueryMultiCompute {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet?: string;
  /**
  * Define the time interval in seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#interval DashboardV2#interval}
  */
  readonly interval?: number;
}

export function dashboardV2WidgetGeomapDefinitionRequestLogQueryMultiComputeToTerraform(struct?: DashboardV2WidgetGeomapDefinitionRequestLogQueryMultiCompute | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryMultiComputeToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestLogQueryMultiComputeToHclTerraform(struct?: DashboardV2WidgetGeomapDefinitionRequestLogQueryMultiCompute | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryMultiComputeToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestLogQuery {
  /**
  * A comma separated-list of index names. Use `*` to query all indexes at once. [Multiple Indexes](https://docs.datadoghq.com/logs/indexes/#multiple-indexes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#index DashboardV2#index}
  */
  readonly index: string;
  /**
  * The search query to use.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#search_query DashboardV2#search_query}
  */
  readonly searchQuery?: string;
  /**
  * compute_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#compute_query DashboardV2#compute_query}
  */
  readonly computeQuery?: DashboardV2WidgetGeomapDefinitionRequestLogQueryComputeQuery;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#group_by DashboardV2#group_by}
  */
  readonly groupBy?: DashboardV2WidgetGeomapDefinitionRequestLogQueryGroupBy[] | cdktn.IResolvable;
  /**
  * multi_compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#multi_compute DashboardV2#multi_compute}
  */
  readonly multiCompute?: DashboardV2WidgetGeomapDefinitionRequestLogQueryMultiCompute[] | cdktn.IResolvable;
}

export function dashboardV2WidgetGeomapDefinitionRequestLogQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryOutputReference | DashboardV2WidgetGeomapDefinitionRequestLogQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestLogQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryOutputReference | DashboardV2WidgetGeomapDefinitionRequestLogQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestQueryApmDependencyStatsQuery {
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#cross_org_uuids DashboardV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for APM Dependency Stats queries. Valid values are `apm_dependency_stats`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * APM environment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#env DashboardV2#env}
  */
  readonly env: string;
  /**
  * Determines whether stats for upstream or downstream dependencies should be queried.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#is_upstream DashboardV2#is_upstream}
  */
  readonly isUpstream?: boolean | cdktn.IResolvable;
  /**
  * The name of query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name: string;
  /**
  * Name of operation on service.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#operation_name DashboardV2#operation_name}
  */
  readonly operationName: string;
  /**
  * The name of the second primary tag used within APM; required when `primary_tag_value` is specified. See https://docs.datadoghq.com/tracing/guide/setting_primary_tags_to_scope/#add-a-second-primary-tag-in-datadog.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#primary_tag_name DashboardV2#primary_tag_name}
  */
  readonly primaryTagName?: string;
  /**
  * Filter APM data by the second primary tag. `primary_tag_name` must also be specified.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#primary_tag_value DashboardV2#primary_tag_value}
  */
  readonly primaryTagValue?: string;
  /**
  * APM resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#resource_name DashboardV2#resource_name}
  */
  readonly resourceName: string;
  /**
  * APM service.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#service DashboardV2#service}
  */
  readonly service: string;
  /**
  * APM statistic. Valid values are `avg_duration`, `avg_root_duration`, `avg_spans_per_trace`, `error_rate`, `pct_exec_time`, `pct_of_traces`, `total_traces_count`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#stat DashboardV2#stat}
  */
  readonly stat: string;
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryApmDependencyStatsQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryApmDependencyStatsQueryOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryApmDependencyStatsQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryApmDependencyStatsQueryToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryApmDependencyStatsQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryApmDependencyStatsQueryOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryApmDependencyStatsQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryApmDependencyStatsQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestQueryApmMetricsQuery {
  /**
  * The data source for APM metrics queries. Valid values are `apm_metrics`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * Optional fields to group the query results by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#group_by DashboardV2#group_by}
  */
  readonly groupBy?: string[];
  /**
  * Name of this query to use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name: string;
  /**
  * Optional operation mode used to aggregate across operation names.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#operation_mode DashboardV2#operation_mode}
  */
  readonly operationMode?: string;
  /**
  * Name of the operation on the service. If omitted, the primary operation name is used.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#operation_name DashboardV2#operation_name}
  */
  readonly operationName?: string;
  /**
  * Tags to query for a specific downstream entity, such as `peer.service` or `peer.db_instance`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#peer_tags DashboardV2#peer_tags}
  */
  readonly peerTags?: string[];
  /**
  * Additional filters for the query using metrics query syntax.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query_filter DashboardV2#query_filter}
  */
  readonly queryFilter?: string;
  /**
  * The hash of a specific resource to filter by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#resource_hash DashboardV2#resource_hash}
  */
  readonly resourceHash?: string;
  /**
  * The full name of a specific resource to filter by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#resource_name DashboardV2#resource_name}
  */
  readonly resourceName?: string;
  /**
  * APM service name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#service DashboardV2#service}
  */
  readonly service?: string;
  /**
  * The relationship between the span, its parents, and its children in a trace. Valid values are `consumer`, `server`, `client`, `producer`, `internal`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#span_kind DashboardV2#span_kind}
  */
  readonly spanKind?: string;
  /**
  * APM metric stat name. Valid values are `errors`, `error_rate`, `errors_per_second`, `latency_avg`, `latency_max`, `latency_p50`, `latency_p75`, `latency_p90`, `latency_p95`, `latency_p99`, `latency_p999`, `latency_distribution`, `hits`, `hits_per_second`, `total_time`, `apdex`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#stat DashboardV2#stat}
  */
  readonly stat: string;
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryApmMetricsQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryApmMetricsQueryOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryApmMetricsQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryApmMetricsQueryToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryApmMetricsQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryApmMetricsQueryOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryApmMetricsQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryApmMetricsQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestQueryApmResourceStatsQuery {
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#cross_org_uuids DashboardV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for APM Resource Stats queries. Valid values are `apm_resource_stats`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * APM environment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#env DashboardV2#env}
  */
  readonly env: string;
  /**
  * Array of fields to group results by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#group_by DashboardV2#group_by}
  */
  readonly groupBy?: string[];
  /**
  * The name of query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name: string;
  /**
  * Name of operation on service.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#operation_name DashboardV2#operation_name}
  */
  readonly operationName?: string;
  /**
  * The name of the second primary tag used within APM; required when `primary_tag_value` is specified. See https://docs.datadoghq.com/tracing/guide/setting_primary_tags_to_scope/#add-a-second-primary-tag-in-datadog.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#primary_tag_name DashboardV2#primary_tag_name}
  */
  readonly primaryTagName?: string;
  /**
  * Filter APM data by the second primary tag. `primary_tag_name` must also be specified.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#primary_tag_value DashboardV2#primary_tag_value}
  */
  readonly primaryTagValue?: string;
  /**
  * APM resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#resource_name DashboardV2#resource_name}
  */
  readonly resourceName?: string;
  /**
  * APM service.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#service DashboardV2#service}
  */
  readonly service: string;
  /**
  * APM statistic. Valid values are `errors`, `error_rate`, `hits`, `latency_avg`, `latency_distribution`, `latency_max`, `latency_p50`, `latency_p75`, `latency_p90`, `latency_p95`, `latency_p99`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#stat DashboardV2#stat}
  */
  readonly stat: string;
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryApmResourceStatsQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryApmResourceStatsQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryApmResourceStatsQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryApmResourceStatsQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestQueryCloudCostQuery {
  /**
  * The aggregation methods available for cloud cost queries. Valid values are `avg`, `min`, `max`, `sum`, `last`, `area`, `l2norm`, `percentile`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregator DashboardV2#aggregator}
  */
  readonly aggregator?: string;
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#cross_org_uuids DashboardV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for cloud cost queries. Valid values are `cloud_cost`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * The name of the query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name: string;
  /**
  * Query for Cloud Cost data.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query: string;
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryCloudCostQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryCloudCostQueryOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryCloudCostQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryCloudCostQueryToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryCloudCostQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryCloudCostQueryOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryCloudCostQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryCloudCostQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestQueryEventQueryCompute {
  /**
  * The aggregation methods for event platform queries. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * A time interval in milliseconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#interval DashboardV2#interval}
  */
  readonly interval?: number;
  /**
  * The measurable attribute to compute.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric?: string;
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryEventQueryComputeToTerraform(struct?: DashboardV2WidgetGeomapDefinitionRequestQueryEventQueryCompute | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryComputeToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryEventQueryComputeToHclTerraform(struct?: DashboardV2WidgetGeomapDefinitionRequestQueryEventQueryCompute | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryComputeToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestQueryEventQueryGroupBySort {
  /**
  * The aggregation methods for the event platform queries. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The metric used for sorting group by results.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric?: string;
  /**
  * Direction of sort. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#order DashboardV2#order}
  */
  readonly order?: string;
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryEventQueryGroupBySortToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryEventQueryGroupBySort): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryEventQueryGroupBySortToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryEventQueryGroupBySort): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestQueryEventQueryGroupBy {
  /**
  * The event facet.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet: string;
  /**
  * The number of groups to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#limit DashboardV2#limit}
  */
  readonly limit?: number;
  /**
  * sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#sort DashboardV2#sort}
  */
  readonly sort?: DashboardV2WidgetGeomapDefinitionRequestQueryEventQueryGroupBySort;
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryEventQueryGroupByToTerraform(struct?: DashboardV2WidgetGeomapDefinitionRequestQueryEventQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupByToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryEventQueryGroupByToHclTerraform(struct?: DashboardV2WidgetGeomapDefinitionRequestQueryEventQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupByToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestQueryEventQueryGroupByFieldsSort {
  /**
  * The aggregation methods for the event platform queries. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The metric used for sorting group by results.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric?: string;
  /**
  * Direction of sort. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#order DashboardV2#order}
  */
  readonly order?: string;
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryEventQueryGroupByFieldsSortToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryEventQueryGroupByFieldsSort): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryEventQueryGroupByFieldsSortToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryEventQueryGroupByFieldsSort): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestQueryEventQueryGroupByFields {
  /**
  * List of event facets to group by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#fields DashboardV2#fields}
  */
  readonly fields: string[];
  /**
  * The number of groups to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#limit DashboardV2#limit}
  */
  readonly limit?: number;
  /**
  * sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#sort DashboardV2#sort}
  */
  readonly sort?: DashboardV2WidgetGeomapDefinitionRequestQueryEventQueryGroupByFieldsSort;
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryEventQueryGroupByFieldsToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryEventQueryGroupByFields): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryEventQueryGroupByFieldsToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryEventQueryGroupByFields): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestQueryEventQuerySearch {
  /**
  * The events search string.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query: string;
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryEventQuerySearchToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryEventQuerySearch): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryEventQuerySearchToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryEventQuerySearch): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestQueryEventQuery {
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#cross_org_uuids DashboardV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for event platform-based queries. Valid values are `logs`, `spans`, `network`, `network_device_flows`, `rum`, `security_signals`, `profiles`, `audit`, `events`, `ci_tests`, `ci_pipelines`, `incident_analytics`, `product_analytics`, `on_call_events`, `errors`, `llm_observability`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * An array of index names to query in the stream. Omit or use `[]` to query all indexes at once.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#indexes DashboardV2#indexes}
  */
  readonly indexes?: string[];
  /**
  * The name of query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name: string;
  /**
  * Option for storage location. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#storage DashboardV2#storage}
  */
  readonly storage?: string;
  /**
  * compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#compute DashboardV2#compute}
  */
  readonly compute: DashboardV2WidgetGeomapDefinitionRequestQueryEventQueryCompute[] | cdktn.IResolvable;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#group_by DashboardV2#group_by}
  */
  readonly groupBy?: DashboardV2WidgetGeomapDefinitionRequestQueryEventQueryGroupBy[] | cdktn.IResolvable;
  /**
  * group_by_fields block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#group_by_fields DashboardV2#group_by_fields}
  */
  readonly groupByFields?: DashboardV2WidgetGeomapDefinitionRequestQueryEventQueryGroupByFields;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#search DashboardV2#search}
  */
  readonly search?: DashboardV2WidgetGeomapDefinitionRequestQueryEventQuerySearch;
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryEventQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryEventQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryEventQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryEventQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestQueryMetricQuery {
  /**
  * The aggregation methods available for metrics queries. Valid values are `avg`, `min`, `max`, `sum`, `last`, `area`, `l2norm`, `percentile`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregator DashboardV2#aggregator}
  */
  readonly aggregator?: string;
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#cross_org_uuids DashboardV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for metrics queries. Defaults to `"metrics"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource?: string;
  /**
  * The name of the query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name: string;
  /**
  * The metrics query definition.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query: string;
  /**
  * Semantic mode for metrics queries. This determines how metrics from different sources are combined or displayed. Valid values are `combined`, `native`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#semantic_mode DashboardV2#semantic_mode}
  */
  readonly semanticMode?: string;
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryMetricQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryMetricQueryOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryMetricQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryMetricQueryToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryMetricQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryMetricQueryOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryMetricQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryMetricQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestQueryProcessQuery {
  /**
  * The aggregation methods available for metrics queries. Valid values are `avg`, `min`, `max`, `sum`, `last`, `area`, `l2norm`, `percentile`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregator DashboardV2#aggregator}
  */
  readonly aggregator?: string;
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#cross_org_uuids DashboardV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for process queries. Valid values are `process`, `container`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * Whether to normalize the CPU percentages.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#is_normalized_cpu DashboardV2#is_normalized_cpu}
  */
  readonly isNormalizedCpu?: boolean | cdktn.IResolvable;
  /**
  * The number of hits to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#limit DashboardV2#limit}
  */
  readonly limit?: number;
  /**
  * The process metric name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric: string;
  /**
  * The name of query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name: string;
  /**
  * The direction of the sort. Valid values are `asc`, `desc`. Defaults to `"desc"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#sort DashboardV2#sort}
  */
  readonly sort?: string;
  /**
  * An array of tags to filter by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#tag_filters DashboardV2#tag_filters}
  */
  readonly tagFilters?: string[];
  /**
  * The text to use as a filter.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#text_filter DashboardV2#text_filter}
  */
  readonly textFilter?: string;
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryProcessQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryProcessQueryOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryProcessQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryProcessQueryToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryProcessQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryProcessQueryOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryProcessQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryProcessQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersAccount {
  /**
  * The name of the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name?: string;
  /**
  * The query string for the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query?: string;
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersAccountToTerraform(struct?: DashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersAccount | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersAccountToHclTerraform(struct?: DashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersAccount | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersSegment {
  /**
  * The name of the segment subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name?: string;
  /**
  * The unique identifier of the segment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#segment_id DashboardV2#segment_id}
  */
  readonly segmentId?: string;
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersSegmentToTerraform(struct?: DashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersSegment | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersSegmentToHclTerraform(struct?: DashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersSegment | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersUser {
  /**
  * The name of the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name?: string;
  /**
  * The query string for the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query?: string;
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersUserToTerraform(struct?: DashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersUser | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersUserToHclTerraform(struct?: DashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersUser | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFilters {
  /**
  * An optional filter condition applied to the audience subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#filter_condition DashboardV2#filter_condition}
  */
  readonly filterCondition?: string;
  /**
  * account block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#account DashboardV2#account}
  */
  readonly account?: DashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersAccount[] | cdktn.IResolvable;
  /**
  * segment block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#segment DashboardV2#segment}
  */
  readonly segment?: DashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersSegment[] | cdktn.IResolvable;
  /**
  * user block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#user DashboardV2#user}
  */
  readonly user?: DashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersUser[] | cdktn.IResolvable;
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFilters): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFilters): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryComputeRollup {
  /**
  * Alignment of the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#alignment DashboardV2#alignment}
  */
  readonly alignment?: string;
  /**
  * Quantity of the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#quantity DashboardV2#quantity}
  */
  readonly quantity?: number;
  /**
  * Timezone for the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#timezone DashboardV2#timezone}
  */
  readonly timezone?: string;
  /**
  * Type of calendar interval. Valid values are `day`, `week`, `month`, `year`, `quarter`, `minute`, `hour`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#type DashboardV2#type}
  */
  readonly type: string;
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryComputeRollupToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryComputeRollup): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryComputeRollupToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryComputeRollup): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryCompute {
  /**
  * Aggregation method for the Product Analytics Extended query. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * Fixed-width time bucket interval in milliseconds. Mutually exclusive with `rollup`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#interval DashboardV2#interval}
  */
  readonly interval?: number;
  /**
  * Measurable attribute to compute.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric?: string;
  /**
  * Name of the compute for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name?: string;
  /**
  * rollup block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#rollup DashboardV2#rollup}
  */
  readonly rollup?: DashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryComputeRollup;
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryComputeToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryCompute): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryComputeToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryCompute): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBySort {
  /**
  * The aggregation methods for the event platform queries. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The metric used for sorting group by results.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric?: string;
  /**
  * Direction of sort. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#order DashboardV2#order}
  */
  readonly order?: string;
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBySortToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBySort): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBySortToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBySort): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBy {
  /**
  * Facet name to group by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet: string;
  /**
  * Maximum number of groups to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#limit DashboardV2#limit}
  */
  readonly limit?: number;
  /**
  * Whether to exclude events missing the group-by facet.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#should_exclude_missing DashboardV2#should_exclude_missing}
  */
  readonly shouldExcludeMissing?: boolean | cdktn.IResolvable;
  /**
  * sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#sort DashboardV2#sort}
  */
  readonly sort?: DashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBySort;
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryGroupByToTerraform(struct?: DashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryGroupByToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryGroupByToHclTerraform(struct?: DashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryGroupByToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryQuerySearch {
  /**
  * Product Analytics event search query used to filter views or actions.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query: string;
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryQuerySearchToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryQuerySearch): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryQuerySearchToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryQuerySearch): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryQuery {
  /**
  * Data source for the Product Analytics event query. Valid values are `product_analytics`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#search DashboardV2#search}
  */
  readonly search: DashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryQuerySearch;
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryQueryToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryQuery): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryQueryToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryQuery): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQuery {
  /**
  * Data source for Product Analytics Extended queries. Valid values are `product_analytics_extended`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * Event indexes to query. Use `*` to query all indexes.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#indexes DashboardV2#indexes}
  */
  readonly indexes?: string[];
  /**
  * Name of the query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name: string;
  /**
  * audience_filters block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#audience_filters DashboardV2#audience_filters}
  */
  readonly audienceFilters?: DashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFilters;
  /**
  * compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#compute DashboardV2#compute}
  */
  readonly compute: DashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryCompute;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#group_by DashboardV2#group_by}
  */
  readonly groupBy?: DashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBy[] | cdktn.IResolvable;
  /**
  * query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query: DashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryQuery;
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQueryCompute {
  /**
  * Aggregation for the retention query, including standard event aggregations and `pcNN` percentiles.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * Metric for the retention computation. Valid values are `__dd.retention`, `__dd.retention_rate`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric: string;
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryRetentionQueryComputeToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryComputeOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQueryCompute): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryComputeToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryRetentionQueryComputeToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryComputeOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQueryCompute): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryComputeToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQueryGroupBySort {
  /**
  * Sort order for retention group by results. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#order DashboardV2#order}
  */
  readonly order?: string;
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryRetentionQueryGroupBySortToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryGroupBySortOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQueryGroupBySort): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryGroupBySortToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryRetentionQueryGroupBySortToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryGroupBySortOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQueryGroupBySort): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryGroupBySortToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQueryGroupBy {
  /**
  * Facet to group by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet: string;
  /**
  * Maximum number of groups.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#limit DashboardV2#limit}
  */
  readonly limit?: number;
  /**
  * Whether to exclude missing values.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#should_exclude_missing DashboardV2#should_exclude_missing}
  */
  readonly shouldExcludeMissing?: boolean | cdktn.IResolvable;
  /**
  * Source field for the retention group by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#source DashboardV2#source}
  */
  readonly source?: string;
  /**
  * Target for the retention group by. Valid values are `cohort`, `return_period`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#target DashboardV2#target}
  */
  readonly target: string;
  /**
  * sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#sort DashboardV2#sort}
  */
  readonly sort?: DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQueryGroupBySort;
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryRetentionQueryGroupByToTerraform(struct?: DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryGroupByToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryRetentionQueryGroupByToHclTerraform(struct?: DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryGroupByToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuerySearch {
  /**
  * Product Analytics event search query used to filter views or actions.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query: string;
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuerySearchToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuerySearch): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuerySearchToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuerySearch): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuery {
  /**
  * Data source for the Product Analytics event query. Valid values are `product_analytics`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#search DashboardV2#search}
  */
  readonly search: DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuerySearch;
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQueryToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuery): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQueryToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuery): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeIntervalValue {
  /**
  * Alignment of the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#alignment DashboardV2#alignment}
  */
  readonly alignment?: string;
  /**
  * Quantity of the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#quantity DashboardV2#quantity}
  */
  readonly quantity?: number;
  /**
  * Timezone for the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#timezone DashboardV2#timezone}
  */
  readonly timezone?: string;
  /**
  * Type of calendar interval. Valid values are `day`, `week`, `month`, `year`, `quarter`, `minute`, `hour`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#type DashboardV2#type}
  */
  readonly type: string;
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeIntervalValueToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeIntervalValue): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeIntervalValueToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeIntervalValue): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeInterval {
  /**
  * Type of cohort time interval. Valid values are `calendar`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#type DashboardV2#type}
  */
  readonly type: string;
  /**
  * value block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#value DashboardV2#value}
  */
  readonly value: DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeIntervalValue;
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeIntervalToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeInterval): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeIntervalToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeInterval): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteria {
  /**
  * base_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#base_query DashboardV2#base_query}
  */
  readonly baseQuery: DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuery;
  /**
  * time_interval block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#time_interval DashboardV2#time_interval}
  */
  readonly timeInterval: DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeInterval;
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteria): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteriaToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteria): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersAccount {
  /**
  * The name of the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name?: string;
  /**
  * The query string for the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query?: string;
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersAccountToTerraform(struct?: DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersAccount | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersAccountToHclTerraform(struct?: DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersAccount | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersSegment {
  /**
  * The name of the segment subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name?: string;
  /**
  * The unique identifier of the segment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#segment_id DashboardV2#segment_id}
  */
  readonly segmentId?: string;
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersSegmentToTerraform(struct?: DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersSegment | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersSegmentToHclTerraform(struct?: DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersSegment | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersUser {
  /**
  * The name of the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name?: string;
  /**
  * The query string for the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query?: string;
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersUserToTerraform(struct?: DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersUser | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersUserToHclTerraform(struct?: DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersUser | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFilters {
  /**
  * An optional filter condition applied to the audience subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#filter_condition DashboardV2#filter_condition}
  */
  readonly filterCondition?: string;
  /**
  * account block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#account DashboardV2#account}
  */
  readonly account?: DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersAccount[] | cdktn.IResolvable;
  /**
  * segment block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#segment DashboardV2#segment}
  */
  readonly segment?: DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersSegment[] | cdktn.IResolvable;
  /**
  * user block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#user DashboardV2#user}
  */
  readonly user?: DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersUser[] | cdktn.IResolvable;
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFilters): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFiltersToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFilters): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchFilters {
  /**
  * String filter for the retention query.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#string_filter DashboardV2#string_filter}
  */
  readonly stringFilter?: string;
  /**
  * audience_filters block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#audience_filters DashboardV2#audience_filters}
  */
  readonly audienceFilters?: DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchFiltersAudienceFilters;
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchFiltersToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryFiltersOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchFilters): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchFiltersToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryFiltersOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchFilters): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQuerySearch {
  /**
  * Product Analytics event search query used to filter views or actions.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query: string;
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQuerySearchToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQuerySearch): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQuerySearchToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQuerySearch): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQuery {
  /**
  * Data source for the Product Analytics event query. Valid values are `product_analytics`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#search DashboardV2#search}
  */
  readonly search: DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQuerySearch;
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQueryToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQuery): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQueryToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQuery): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteriaTimeInterval {
  /**
  * Type of return interval. Valid values are `fixed`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#type DashboardV2#type}
  */
  readonly type: string;
  /**
  * Unit of the return interval. Valid values are `day`, `week`, `month`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#unit DashboardV2#unit}
  */
  readonly unit: string;
  /**
  * Value of the return interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#value DashboardV2#value}
  */
  readonly value: number;
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteriaTimeIntervalToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteriaTimeInterval): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteriaTimeIntervalToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteriaTimeInterval): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteria {
  /**
  * base_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#base_query DashboardV2#base_query}
  */
  readonly baseQuery: DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteriaBaseQuery;
  /**
  * time_interval block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#time_interval DashboardV2#time_interval}
  */
  readonly timeInterval?: DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteriaTimeInterval;
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteriaToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteria): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteriaToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteria): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearch {
  /**
  * Entity tracked for retention. Valid values are `@usr.id`, `@account.id`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#retention_entity DashboardV2#retention_entity}
  */
  readonly retentionEntity: string;
  /**
  * Condition for counting an entity as returned. Valid values are `conversion_on`, `conversion_on_or_after`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#return_condition DashboardV2#return_condition}
  */
  readonly returnCondition: string;
  /**
  * cohort_criteria block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#cohort_criteria DashboardV2#cohort_criteria}
  */
  readonly cohortCriteria: DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchCohortCriteria;
  /**
  * filters block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#filters DashboardV2#filters}
  */
  readonly filters?: DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchFilters;
  /**
  * return_criteria block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#return_criteria DashboardV2#return_criteria}
  */
  readonly returnCriteria?: DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchReturnCriteria;
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearch): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearchToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearch): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuery {
  /**
  * Data source for retention queries. Valid values are `product_analytics_retention`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * Name of the query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name: string;
  /**
  * compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#compute DashboardV2#compute}
  */
  readonly compute: DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQueryCompute;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#group_by DashboardV2#group_by}
  */
  readonly groupBy?: DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQueryGroupBy[] | cdktn.IResolvable;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#search DashboardV2#search}
  */
  readonly search: DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuerySearch;
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryRetentionQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryRetentionQueryOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryRetentionQueryToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryRetentionQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryRetentionQueryOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryRetentionQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestQuerySloQuery {
  /**
  * Additional filters applied to the SLO query.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#additional_query_filters DashboardV2#additional_query_filters}
  */
  readonly additionalQueryFilters?: string;
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#cross_org_uuids DashboardV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for SLO queries. Valid values are `slo`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * Group mode to query measures. Valid values are `overall`, `components`. Defaults to `"overall"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#group_mode DashboardV2#group_mode}
  */
  readonly groupMode?: string;
  /**
  * SLO measures queries. Valid values are `good_events`, `bad_events`, `good_minutes`, `bad_minutes`, `slo_status`, `error_budget_remaining`, `burn_rate`, `error_budget_burndown`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#measure DashboardV2#measure}
  */
  readonly measure: string;
  /**
  * The name of query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name?: string;
  /**
  * ID of an SLO to query measures.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#slo_id DashboardV2#slo_id}
  */
  readonly sloId: string;
  /**
  * type of the SLO to query. Valid values are `metric`, `monitor`, `time_slice`. Defaults to `"metric"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#slo_query_type DashboardV2#slo_query_type}
  */
  readonly sloQueryType?: string;
}

export function dashboardV2WidgetGeomapDefinitionRequestQuerySloQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQuerySloQueryOutputReference | DashboardV2WidgetGeomapDefinitionRequestQuerySloQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQuerySloQueryToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestQuerySloQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQuerySloQueryOutputReference | DashboardV2WidgetGeomapDefinitionRequestQuerySloQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQuerySloQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQueryComputeTarget {
  /**
  * End node of the target range.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#end DashboardV2#end}
  */
  readonly end?: string;
  /**
  * Start node of the target range.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#start DashboardV2#start}
  */
  readonly start?: string;
  /**
  * Target type.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#type DashboardV2#type}
  */
  readonly type: string;
  /**
  * Target node value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#value DashboardV2#value}
  */
  readonly value?: string;
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQueryComputeTargetToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQueryComputeTarget): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQueryComputeTargetToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQueryComputeTarget): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQueryCompute {
  /**
  * Aggregation method for the User Journey query. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * Time bucket interval in milliseconds for timeseries queries.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#interval DashboardV2#interval}
  */
  readonly interval?: number;
  /**
  * Metric for the User Journey computation. Valid values are `__dd.conversion`, `__dd.conversion_rate`, `__dd.time_to_convert`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric?: string;
  /**
  * target block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#target DashboardV2#target}
  */
  readonly target?: DashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQueryComputeTarget;
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQueryComputeToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQueryCompute): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQueryComputeToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQueryCompute): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQueryGroupBySort {
  /**
  * The aggregation methods for the event platform queries. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The metric used for sorting group by results.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric?: string;
  /**
  * Direction of sort. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#order DashboardV2#order}
  */
  readonly order?: string;
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQueryGroupBySortToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQueryGroupBySort): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQueryGroupBySortToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQueryGroupBySort): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQueryGroupByTarget {
  /**
  * End node of the target range.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#end DashboardV2#end}
  */
  readonly end?: string;
  /**
  * Start node of the target range.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#start DashboardV2#start}
  */
  readonly start?: string;
  /**
  * Target type.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#type DashboardV2#type}
  */
  readonly type: string;
  /**
  * Target node value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#value DashboardV2#value}
  */
  readonly value?: string;
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQueryGroupByTargetToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQueryGroupByTarget): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQueryGroupByTargetToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQueryGroupByTarget): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQueryGroupBy {
  /**
  * Facet name to group by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet: string;
  /**
  * Maximum number of groups to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#limit DashboardV2#limit}
  */
  readonly limit?: number;
  /**
  * Whether to exclude events missing the group-by facet.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#should_exclude_missing DashboardV2#should_exclude_missing}
  */
  readonly shouldExcludeMissing?: boolean | cdktn.IResolvable;
  /**
  * sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#sort DashboardV2#sort}
  */
  readonly sort?: DashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQueryGroupBySort;
  /**
  * target block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#target DashboardV2#target}
  */
  readonly target?: DashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQueryGroupByTarget;
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQueryGroupByToTerraform(struct?: DashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryGroupByToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQueryGroupByToHclTerraform(struct?: DashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryGroupByToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersAccount {
  /**
  * The name of the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name?: string;
  /**
  * The query string for the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query?: string;
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersAccountToTerraform(struct?: DashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersAccount | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersAccountToHclTerraform(struct?: DashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersAccount | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersSegment {
  /**
  * The name of the segment subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name?: string;
  /**
  * The unique identifier of the segment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#segment_id DashboardV2#segment_id}
  */
  readonly segmentId?: string;
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersSegmentToTerraform(struct?: DashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersSegment | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersSegmentToHclTerraform(struct?: DashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersSegment | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersUser {
  /**
  * The name of the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name?: string;
  /**
  * The query string for the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query?: string;
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersUserToTerraform(struct?: DashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersUser | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersUserToHclTerraform(struct?: DashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersUser | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFilters {
  /**
  * An optional filter condition applied to the audience subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#filter_condition DashboardV2#filter_condition}
  */
  readonly filterCondition?: string;
  /**
  * account block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#account DashboardV2#account}
  */
  readonly account?: DashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersAccount[] | cdktn.IResolvable;
  /**
  * segment block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#segment DashboardV2#segment}
  */
  readonly segment?: DashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersSegment[] | cdktn.IResolvable;
  /**
  * user block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#user DashboardV2#user}
  */
  readonly user?: DashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersUser[] | cdktn.IResolvable;
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFilters): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFiltersToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFilters): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterTarget {
  /**
  * End node of the target range.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#end DashboardV2#end}
  */
  readonly end?: string;
  /**
  * Start node of the target range.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#start DashboardV2#start}
  */
  readonly start?: string;
  /**
  * Target type.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#type DashboardV2#type}
  */
  readonly type: string;
  /**
  * Target node value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#value DashboardV2#value}
  */
  readonly value?: string;
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterTargetToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterTarget): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterTargetToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterTarget): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilter {
  /**
  * Graph filter name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name?: string;
  /**
  * Graph filter operator.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#operator DashboardV2#operator}
  */
  readonly operator?: string;
  /**
  * Graph filter value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#value DashboardV2#value}
  */
  readonly value?: number;
  /**
  * target block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#target DashboardV2#target}
  */
  readonly target?: DashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterTarget;
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterToTerraform(struct?: DashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilter | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterToHclTerraform(struct?: DashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilter | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFilters {
  /**
  * String filter for the user journey search.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#string_filter DashboardV2#string_filter}
  */
  readonly stringFilter?: string;
  /**
  * audience_filters block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#audience_filters DashboardV2#audience_filters}
  */
  readonly audienceFilters?: DashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersAudienceFilters;
  /**
  * graph_filter block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#graph_filter DashboardV2#graph_filter}
  */
  readonly graphFilter?: DashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilter[] | cdktn.IResolvable;
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFilters): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFiltersToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFilters): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchJoinKeys {
  /**
  * Primary join key.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#primary DashboardV2#primary}
  */
  readonly primary: string;
  /**
  * Secondary join keys.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#secondary DashboardV2#secondary}
  */
  readonly secondary?: string[];
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchJoinKeysToTerraform(struct?: DashboardV2WidgetSankeyDefinitionRequestRumRequestQueryJoinKeysOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchJoinKeys): any {
  return dashboardV2WidgetSankeyDefinitionRequestRumRequestQueryJoinKeysToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchJoinKeysToHclTerraform(struct?: DashboardV2WidgetSankeyDefinitionRequestRumRequestQueryJoinKeysOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchJoinKeys): any {
  return dashboardV2WidgetSankeyDefinitionRequestRumRequestQueryJoinKeysToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQuerySearch {
  /**
  * Expression describing the journey between nodes.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#expression DashboardV2#expression}
  */
  readonly expression: string;
  /**
  * JSON object mapping journey node names to Product Analytics base queries.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#node_objects DashboardV2#node_objects}
  */
  readonly nodeObjects: string;
  /**
  * JSON object mapping journey step names to display aliases.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#step_aliases DashboardV2#step_aliases}
  */
  readonly stepAliases?: string;
  /**
  * filters block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#filters DashboardV2#filters}
  */
  readonly filters?: DashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchFilters;
  /**
  * join_keys block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#join_keys DashboardV2#join_keys}
  */
  readonly joinKeys?: DashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchJoinKeys;
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQuerySearch): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQuerySearchToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQuerySearch): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQuery {
  /**
  * Data source for User Journey queries. Valid values are `product_analytics_journey`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * Name of the query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name: string;
  /**
  * compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#compute DashboardV2#compute}
  */
  readonly compute: DashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQueryCompute;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#group_by DashboardV2#group_by}
  */
  readonly groupBy?: DashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQueryGroupBy[] | cdktn.IResolvable;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#search DashboardV2#search}
  */
  readonly search: DashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQuerySearch;
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryOutputReference | DashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestQuery {
  /**
  * apm_dependency_stats_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#apm_dependency_stats_query DashboardV2#apm_dependency_stats_query}
  */
  readonly apmDependencyStatsQuery?: DashboardV2WidgetGeomapDefinitionRequestQueryApmDependencyStatsQuery;
  /**
  * apm_metrics_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#apm_metrics_query DashboardV2#apm_metrics_query}
  */
  readonly apmMetricsQuery?: DashboardV2WidgetGeomapDefinitionRequestQueryApmMetricsQuery;
  /**
  * apm_resource_stats_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#apm_resource_stats_query DashboardV2#apm_resource_stats_query}
  */
  readonly apmResourceStatsQuery?: DashboardV2WidgetGeomapDefinitionRequestQueryApmResourceStatsQuery;
  /**
  * cloud_cost_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#cloud_cost_query DashboardV2#cloud_cost_query}
  */
  readonly cloudCostQuery?: DashboardV2WidgetGeomapDefinitionRequestQueryCloudCostQuery;
  /**
  * event_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#event_query DashboardV2#event_query}
  */
  readonly eventQuery?: DashboardV2WidgetGeomapDefinitionRequestQueryEventQuery;
  /**
  * metric_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#metric_query DashboardV2#metric_query}
  */
  readonly metricQuery?: DashboardV2WidgetGeomapDefinitionRequestQueryMetricQuery;
  /**
  * process_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#process_query DashboardV2#process_query}
  */
  readonly processQuery?: DashboardV2WidgetGeomapDefinitionRequestQueryProcessQuery;
  /**
  * product_analytics_extended_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#product_analytics_extended_query DashboardV2#product_analytics_extended_query}
  */
  readonly productAnalyticsExtendedQuery?: DashboardV2WidgetGeomapDefinitionRequestQueryProductAnalyticsExtendedQuery;
  /**
  * retention_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#retention_query DashboardV2#retention_query}
  */
  readonly retentionQuery?: DashboardV2WidgetGeomapDefinitionRequestQueryRetentionQuery;
  /**
  * slo_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#slo_query DashboardV2#slo_query}
  */
  readonly sloQuery?: DashboardV2WidgetGeomapDefinitionRequestQuerySloQuery;
  /**
  * user_journey_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#user_journey_query DashboardV2#user_journey_query}
  */
  readonly userJourneyQuery?: DashboardV2WidgetGeomapDefinitionRequestQueryUserJourneyQuery;
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryToTerraform(struct?: DashboardV2WidgetGeomapDefinitionRequestQuery | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestQueryToHclTerraform(struct?: DashboardV2WidgetGeomapDefinitionRequestQuery | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestRumQueryComputeQuery {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet?: string;
  /**
  * Define the time interval in seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#interval DashboardV2#interval}
  */
  readonly interval?: number;
}

export function dashboardV2WidgetGeomapDefinitionRequestRumQueryComputeQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | DashboardV2WidgetGeomapDefinitionRequestRumQueryComputeQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestRumQueryComputeQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | DashboardV2WidgetGeomapDefinitionRequestRumQueryComputeQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestRumQueryGroupBySortQuery {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet?: string;
  /**
  * Widget sorting methods. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#order DashboardV2#order}
  */
  readonly order: string;
}

export function dashboardV2WidgetGeomapDefinitionRequestRumQueryGroupBySortQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | DashboardV2WidgetGeomapDefinitionRequestRumQueryGroupBySortQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestRumQueryGroupBySortQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | DashboardV2WidgetGeomapDefinitionRequestRumQueryGroupBySortQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestRumQueryGroupBy {
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet?: string;
  /**
  * The maximum number of items in the group.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#limit DashboardV2#limit}
  */
  readonly limit?: number;
  /**
  * sort_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#sort_query DashboardV2#sort_query}
  */
  readonly sortQuery?: DashboardV2WidgetGeomapDefinitionRequestRumQueryGroupBySortQuery;
}

export function dashboardV2WidgetGeomapDefinitionRequestRumQueryGroupByToTerraform(struct?: DashboardV2WidgetGeomapDefinitionRequestRumQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupByToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestRumQueryGroupByToHclTerraform(struct?: DashboardV2WidgetGeomapDefinitionRequestRumQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupByToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestRumQueryMultiCompute {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet?: string;
  /**
  * Define the time interval in seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#interval DashboardV2#interval}
  */
  readonly interval?: number;
}

export function dashboardV2WidgetGeomapDefinitionRequestRumQueryMultiComputeToTerraform(struct?: DashboardV2WidgetGeomapDefinitionRequestRumQueryMultiCompute | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryMultiComputeToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestRumQueryMultiComputeToHclTerraform(struct?: DashboardV2WidgetGeomapDefinitionRequestRumQueryMultiCompute | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryMultiComputeToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequestRumQuery {
  /**
  * A comma separated-list of index names. Use `*` to query all indexes at once. [Multiple Indexes](https://docs.datadoghq.com/logs/indexes/#multiple-indexes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#index DashboardV2#index}
  */
  readonly index: string;
  /**
  * The search query to use.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#search_query DashboardV2#search_query}
  */
  readonly searchQuery?: string;
  /**
  * compute_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#compute_query DashboardV2#compute_query}
  */
  readonly computeQuery?: DashboardV2WidgetGeomapDefinitionRequestRumQueryComputeQuery;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#group_by DashboardV2#group_by}
  */
  readonly groupBy?: DashboardV2WidgetGeomapDefinitionRequestRumQueryGroupBy[] | cdktn.IResolvable;
  /**
  * multi_compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#multi_compute DashboardV2#multi_compute}
  */
  readonly multiCompute?: DashboardV2WidgetGeomapDefinitionRequestRumQueryMultiCompute[] | cdktn.IResolvable;
}

export function dashboardV2WidgetGeomapDefinitionRequestRumQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryOutputReference | DashboardV2WidgetGeomapDefinitionRequestRumQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionRequestRumQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryOutputReference | DashboardV2WidgetGeomapDefinitionRequestRumQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionRequest {
  /**
  * The metric query to use for this widget. **Deprecated.** Use queries and formulas instead.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#q DashboardV2#q}
  */
  readonly q?: string;
  /**
  * formula block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#formula DashboardV2#formula}
  */
  readonly formula?: DashboardV2WidgetGeomapDefinitionRequestFormula[] | cdktn.IResolvable;
  /**
  * log_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#log_query DashboardV2#log_query}
  */
  readonly logQuery?: DashboardV2WidgetGeomapDefinitionRequestLogQuery;
  /**
  * query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query?: DashboardV2WidgetGeomapDefinitionRequestQuery[] | cdktn.IResolvable;
  /**
  * rum_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#rum_query DashboardV2#rum_query}
  */
  readonly rumQuery?: DashboardV2WidgetGeomapDefinitionRequestRumQuery;
}

export function dashboardV2WidgetGeomapDefinitionRequestToTerraform(struct?: DashboardV2WidgetGeomapDefinitionRequest | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    q: cdktn.stringToTerraform(struct!.q),
    formula: cdktn.listMapper(dashboardV2WidgetChangeDefinitionRequestFormulaToTerraform, true)(struct!.formula),
    log_query: dashboardV2WidgetChangeDefinitionRequestApmQueryToTerraform(struct!.logQuery),
    query: cdktn.listMapper(dashboardV2WidgetChangeDefinitionRequestQueryToTerraform, true)(struct!.query),
    rum_query: dashboardV2WidgetChangeDefinitionRequestApmQueryToTerraform(struct!.rumQuery),
  }
}


export function dashboardV2WidgetGeomapDefinitionRequestToHclTerraform(struct?: DashboardV2WidgetGeomapDefinitionRequest | cdktn.IResolvable): any {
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
      value: cdktn.listMapperHcl(dashboardV2WidgetChangeDefinitionRequestFormulaToHclTerraform, true)(struct!.formula),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetChangeDefinitionRequestFormulaList",
    },
    log_query: {
      value: dashboardV2WidgetChangeDefinitionRequestApmQueryToHclTerraform(struct!.logQuery),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetChangeDefinitionRequestApmQueryList",
    },
    query: {
      value: cdktn.listMapperHcl(dashboardV2WidgetChangeDefinitionRequestQueryToHclTerraform, true)(struct!.query),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetChangeDefinitionRequestQueryList",
    },
    rum_query: {
      value: dashboardV2WidgetChangeDefinitionRequestApmQueryToHclTerraform(struct!.rumQuery),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetChangeDefinitionRequestApmQueryList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DashboardV2WidgetGeomapDefinitionRequestOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DashboardV2WidgetGeomapDefinitionRequest | cdktn.IResolvable | undefined {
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

  public set internalValue(value: DashboardV2WidgetGeomapDefinitionRequest | cdktn.IResolvable | undefined) {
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
  private _formula = new DashboardV2WidgetChangeDefinitionRequestFormulaList(this, "formula", false);
  public get formula() {
    return this._formula;
  }
  public putFormula(value: DashboardV2WidgetGeomapDefinitionRequestFormula[] | cdktn.IResolvable) {
    this._formula.internalValue = value;
  }
  public resetFormula() {
    this._formula.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get formulaInput(): DashboardV2WidgetGeomapDefinitionRequestFormula[] | cdktn.IResolvable | undefined {
    return this._formula.internalValue;
  }

  // log_query - computed: false, optional: true, required: false
  private _logQuery = new DashboardV2WidgetChangeDefinitionRequestApmQueryOutputReference(this, "log_query");
  public get logQuery() {
    return this._logQuery;
  }
  public putLogQuery(value: DashboardV2WidgetGeomapDefinitionRequestLogQuery) {
    this._logQuery.internalValue = value;
  }
  public resetLogQuery() {
    this._logQuery.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get logQueryInput(): DashboardV2WidgetGeomapDefinitionRequestLogQuery | undefined {
    return this._logQuery.internalValue;
  }

  // query - computed: false, optional: true, required: false
  private _query = new DashboardV2WidgetChangeDefinitionRequestQueryList(this, "query", false);
  public get query() {
    return this._query;
  }
  public putQuery(value: DashboardV2WidgetGeomapDefinitionRequestQuery[] | cdktn.IResolvable) {
    this._query.internalValue = value;
  }
  public resetQuery() {
    this._query.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get queryInput(): DashboardV2WidgetGeomapDefinitionRequestQuery[] | cdktn.IResolvable | undefined {
    return this._query.internalValue;
  }

  // rum_query - computed: false, optional: true, required: false
  private _rumQuery = new DashboardV2WidgetChangeDefinitionRequestApmQueryOutputReference(this, "rum_query");
  public get rumQuery() {
    return this._rumQuery;
  }
  public putRumQuery(value: DashboardV2WidgetGeomapDefinitionRequestRumQuery) {
    this._rumQuery.internalValue = value;
  }
  public resetRumQuery() {
    this._rumQuery.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get rumQueryInput(): DashboardV2WidgetGeomapDefinitionRequestRumQuery | undefined {
    return this._rumQuery.internalValue;
  }
}

export class DashboardV2WidgetGeomapDefinitionRequestList extends cdktn.ComplexList {
  public internalValue? : DashboardV2WidgetGeomapDefinitionRequest[] | cdktn.IResolvable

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
  public get(index: number): DashboardV2WidgetGeomapDefinitionRequestOutputReference {
    return new DashboardV2WidgetGeomapDefinitionRequestOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DashboardV2WidgetGeomapDefinitionStyle {
  /**
  * The color palette to apply to the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#palette DashboardV2#palette}
  */
  readonly palette: string;
  /**
  * A Boolean indicating whether to flip the palette tones.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#palette_flip DashboardV2#palette_flip}
  */
  readonly paletteFlip: boolean | cdktn.IResolvable;
}

export function dashboardV2WidgetGeomapDefinitionStyleToTerraform(struct?: DashboardV2WidgetGeomapDefinitionStyleOutputReference | DashboardV2WidgetGeomapDefinitionStyle): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    palette: cdktn.stringToTerraform(struct!.palette),
    palette_flip: cdktn.booleanToTerraform(struct!.paletteFlip),
  }
}


export function dashboardV2WidgetGeomapDefinitionStyleToHclTerraform(struct?: DashboardV2WidgetGeomapDefinitionStyleOutputReference | DashboardV2WidgetGeomapDefinitionStyle): any {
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

export class DashboardV2WidgetGeomapDefinitionStyleOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): DashboardV2WidgetGeomapDefinitionStyle | undefined {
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

  public set internalValue(value: DashboardV2WidgetGeomapDefinitionStyle | undefined) {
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
export interface DashboardV2WidgetGeomapDefinitionTimeFixed {
  /**
  * Start time in seconds since epoch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#from DashboardV2#from}
  */
  readonly from: number;
  /**
  * End time in seconds since epoch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#to DashboardV2#to}
  */
  readonly to: number;
}

export function dashboardV2WidgetGeomapDefinitionTimeFixedToTerraform(struct?: DashboardV2DefaultTimeframeFixedOutputReference | DashboardV2WidgetGeomapDefinitionTimeFixed): any {
  return dashboardV2DefaultTimeframeFixedToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionTimeFixedToHclTerraform(struct?: DashboardV2DefaultTimeframeFixedOutputReference | DashboardV2WidgetGeomapDefinitionTimeFixed): any {
  return dashboardV2DefaultTimeframeFixedToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionTimeLive {
  /**
  * Unit of the time span. Valid values are `minute`, `hour`, `day`, `week`, `month`, `year`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#unit DashboardV2#unit}
  */
  readonly unit: string;
  /**
  * Value of the time span.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#value DashboardV2#value}
  */
  readonly value: number;
}

export function dashboardV2WidgetGeomapDefinitionTimeLiveToTerraform(struct?: DashboardV2DefaultTimeframeLiveOutputReference | DashboardV2WidgetGeomapDefinitionTimeLive): any {
  return dashboardV2DefaultTimeframeLiveToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionTimeLiveToHclTerraform(struct?: DashboardV2DefaultTimeframeLiveOutputReference | DashboardV2WidgetGeomapDefinitionTimeLive): any {
  return dashboardV2DefaultTimeframeLiveToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionTime {
  /**
  * fixed block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#fixed DashboardV2#fixed}
  */
  readonly fixed?: DashboardV2WidgetGeomapDefinitionTimeFixed;
  /**
  * live block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#live DashboardV2#live}
  */
  readonly live?: DashboardV2WidgetGeomapDefinitionTimeLive;
}

export function dashboardV2WidgetGeomapDefinitionTimeToTerraform(struct?: DashboardV2DefaultTimeframeOutputReference | DashboardV2WidgetGeomapDefinitionTime): any {
  return dashboardV2DefaultTimeframeToTerraform(struct);
}

export function dashboardV2WidgetGeomapDefinitionTimeToHclTerraform(struct?: DashboardV2DefaultTimeframeOutputReference | DashboardV2WidgetGeomapDefinitionTime): any {
  return dashboardV2DefaultTimeframeToHclTerraform(struct);
}
export interface DashboardV2WidgetGeomapDefinitionView {
  /**
  * The 2-letter ISO code of a country to focus the map on, or `WORLD` for global view, or a region (`EMEA`, `APAC`, `LATAM`), or a continent (`NORTH_AMERICA`, `SOUTH_AMERICA`, `EUROPE`, `AFRICA`, `ASIA`, `OCEANIA`).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#focus DashboardV2#focus}
  */
  readonly focus: string;
}

export function dashboardV2WidgetGeomapDefinitionViewToTerraform(struct?: DashboardV2WidgetGeomapDefinitionViewOutputReference | DashboardV2WidgetGeomapDefinitionView): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    focus: cdktn.stringToTerraform(struct!.focus),
  }
}


export function dashboardV2WidgetGeomapDefinitionViewToHclTerraform(struct?: DashboardV2WidgetGeomapDefinitionViewOutputReference | DashboardV2WidgetGeomapDefinitionView): any {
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

export class DashboardV2WidgetGeomapDefinitionViewOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): DashboardV2WidgetGeomapDefinitionView | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._focus !== undefined) {
      hasAnyValues = true;
      internalValueResult.focus = this._focus;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DashboardV2WidgetGeomapDefinitionView | undefined) {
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
export interface DashboardV2WidgetGeomapDefinition {
  /**
  * The description of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#description DashboardV2#description}
  */
  readonly description?: string;
  /**
  * Hide any portion of the widget's timeframe that is incomplete due to cost data not being available.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#hide_incomplete_cost_data DashboardV2#hide_incomplete_cost_data}
  */
  readonly hideIncompleteCostData?: boolean | cdktn.IResolvable;
  /**
  * The timeframe to use when displaying the widget. Valid values are `1m`, `5m`, `10m`, `15m`, `30m`, `1h`, `4h`, `1d`, `2d`, `1w`, `1mo`, `3mo`, `6mo`, `week_to_date`, `month_to_date`, `1y`, `alert`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#live_span DashboardV2#live_span}
  */
  readonly liveSpan?: string;
  /**
  * The title of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#title DashboardV2#title}
  */
  readonly title?: string;
  /**
  * The alignment of the widget's title. Valid values are `center`, `left`, `right`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#title_align DashboardV2#title_align}
  */
  readonly titleAlign?: string;
  /**
  * The size of the widget's title (defaults to 16).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#title_size DashboardV2#title_size}
  */
  readonly titleSize?: string;
  /**
  * custom_link block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#custom_link DashboardV2#custom_link}
  */
  readonly customLink?: DashboardV2WidgetGeomapDefinitionCustomLink[] | cdktn.IResolvable;
  /**
  * request block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#request DashboardV2#request}
  */
  readonly request?: DashboardV2WidgetGeomapDefinitionRequest[] | cdktn.IResolvable;
  /**
  * style block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#style DashboardV2#style}
  */
  readonly style?: DashboardV2WidgetGeomapDefinitionStyle;
  /**
  * time block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#time DashboardV2#time}
  */
  readonly time?: DashboardV2WidgetGeomapDefinitionTime;
  /**
  * view block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#view DashboardV2#view}
  */
  readonly view?: DashboardV2WidgetGeomapDefinitionView;
}

export function dashboardV2WidgetGeomapDefinitionToTerraform(struct?: DashboardV2WidgetGeomapDefinitionOutputReference | DashboardV2WidgetGeomapDefinition): any {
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
    custom_link: cdktn.listMapper(dashboardV2WidgetChangeDefinitionCustomLinkToTerraform, true)(struct!.customLink),
    request: cdktn.listMapper(dashboardV2WidgetGeomapDefinitionRequestToTerraform, true)(struct!.request),
    style: dashboardV2WidgetGeomapDefinitionStyleToTerraform(struct!.style),
    time: dashboardV2DefaultTimeframeToTerraform(struct!.time),
    view: dashboardV2WidgetGeomapDefinitionViewToTerraform(struct!.view),
  }
}


export function dashboardV2WidgetGeomapDefinitionToHclTerraform(struct?: DashboardV2WidgetGeomapDefinitionOutputReference | DashboardV2WidgetGeomapDefinition): any {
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
      value: cdktn.listMapperHcl(dashboardV2WidgetChangeDefinitionCustomLinkToHclTerraform, true)(struct!.customLink),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetChangeDefinitionCustomLinkList",
    },
    request: {
      value: cdktn.listMapperHcl(dashboardV2WidgetGeomapDefinitionRequestToHclTerraform, true)(struct!.request),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetGeomapDefinitionRequestList",
    },
    style: {
      value: dashboardV2WidgetGeomapDefinitionStyleToHclTerraform(struct!.style),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetGeomapDefinitionStyleList",
    },
    time: {
      value: dashboardV2DefaultTimeframeToHclTerraform(struct!.time),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2DefaultTimeframeList",
    },
    view: {
      value: dashboardV2WidgetGeomapDefinitionViewToHclTerraform(struct!.view),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetGeomapDefinitionViewList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DashboardV2WidgetGeomapDefinitionOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): DashboardV2WidgetGeomapDefinition | undefined {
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

  public set internalValue(value: DashboardV2WidgetGeomapDefinition | undefined) {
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
  private _customLink = new DashboardV2WidgetChangeDefinitionCustomLinkList(this, "custom_link", false);
  public get customLink() {
    return this._customLink;
  }
  public putCustomLink(value: DashboardV2WidgetGeomapDefinitionCustomLink[] | cdktn.IResolvable) {
    this._customLink.internalValue = value;
  }
  public resetCustomLink() {
    this._customLink.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get customLinkInput(): DashboardV2WidgetGeomapDefinitionCustomLink[] | cdktn.IResolvable | undefined {
    return this._customLink.internalValue;
  }

  // request - computed: false, optional: true, required: false
  private _request = new DashboardV2WidgetGeomapDefinitionRequestList(this, "request", false);
  public get request() {
    return this._request;
  }
  public putRequest(value: DashboardV2WidgetGeomapDefinitionRequest[] | cdktn.IResolvable) {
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
  private _style = new DashboardV2WidgetGeomapDefinitionStyleOutputReference(this, "style");
  public get style() {
    return this._style;
  }
  public putStyle(value: DashboardV2WidgetGeomapDefinitionStyle) {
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
  private _time = new DashboardV2DefaultTimeframeOutputReference(this, "time");
  public get time() {
    return this._time;
  }
  public putTime(value: DashboardV2WidgetGeomapDefinitionTime) {
    this._time.internalValue = value;
  }
  public resetTime() {
    this._time.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get timeInput(): DashboardV2WidgetGeomapDefinitionTime | undefined {
    return this._time.internalValue;
  }

  // view - computed: false, optional: true, required: false
  private _view = new DashboardV2WidgetGeomapDefinitionViewOutputReference(this, "view");
  public get view() {
    return this._view;
  }
  public putView(value: DashboardV2WidgetGeomapDefinitionView) {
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
export interface DashboardV2WidgetGroupDefinitionTimeFixed {
  /**
  * Start time in seconds since epoch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#from DashboardV2#from}
  */
  readonly from: number;
  /**
  * End time in seconds since epoch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#to DashboardV2#to}
  */
  readonly to: number;
}

export function dashboardV2WidgetGroupDefinitionTimeFixedToTerraform(struct?: DashboardV2DefaultTimeframeFixedOutputReference | DashboardV2WidgetGroupDefinitionTimeFixed): any {
  return dashboardV2DefaultTimeframeFixedToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionTimeFixedToHclTerraform(struct?: DashboardV2DefaultTimeframeFixedOutputReference | DashboardV2WidgetGroupDefinitionTimeFixed): any {
  return dashboardV2DefaultTimeframeFixedToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionTimeLive {
  /**
  * Unit of the time span. Valid values are `minute`, `hour`, `day`, `week`, `month`, `year`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#unit DashboardV2#unit}
  */
  readonly unit: string;
  /**
  * Value of the time span.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#value DashboardV2#value}
  */
  readonly value: number;
}

export function dashboardV2WidgetGroupDefinitionTimeLiveToTerraform(struct?: DashboardV2DefaultTimeframeLiveOutputReference | DashboardV2WidgetGroupDefinitionTimeLive): any {
  return dashboardV2DefaultTimeframeLiveToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionTimeLiveToHclTerraform(struct?: DashboardV2DefaultTimeframeLiveOutputReference | DashboardV2WidgetGroupDefinitionTimeLive): any {
  return dashboardV2DefaultTimeframeLiveToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionTime {
  /**
  * fixed block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#fixed DashboardV2#fixed}
  */
  readonly fixed?: DashboardV2WidgetGroupDefinitionTimeFixed;
  /**
  * live block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#live DashboardV2#live}
  */
  readonly live?: DashboardV2WidgetGroupDefinitionTimeLive;
}

export function dashboardV2WidgetGroupDefinitionTimeToTerraform(struct?: DashboardV2DefaultTimeframeOutputReference | DashboardV2WidgetGroupDefinitionTime): any {
  return dashboardV2DefaultTimeframeToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionTimeToHclTerraform(struct?: DashboardV2DefaultTimeframeOutputReference | DashboardV2WidgetGroupDefinitionTime): any {
  return dashboardV2DefaultTimeframeToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetAlertGraphDefinitionTimeFixed {
  /**
  * Start time in seconds since epoch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#from DashboardV2#from}
  */
  readonly from: number;
  /**
  * End time in seconds since epoch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#to DashboardV2#to}
  */
  readonly to: number;
}

export function dashboardV2WidgetGroupDefinitionWidgetAlertGraphDefinitionTimeFixedToTerraform(struct?: DashboardV2DefaultTimeframeFixedOutputReference | DashboardV2WidgetGroupDefinitionWidgetAlertGraphDefinitionTimeFixed): any {
  return dashboardV2DefaultTimeframeFixedToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetAlertGraphDefinitionTimeFixedToHclTerraform(struct?: DashboardV2DefaultTimeframeFixedOutputReference | DashboardV2WidgetGroupDefinitionWidgetAlertGraphDefinitionTimeFixed): any {
  return dashboardV2DefaultTimeframeFixedToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetAlertGraphDefinitionTimeLive {
  /**
  * Unit of the time span. Valid values are `minute`, `hour`, `day`, `week`, `month`, `year`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#unit DashboardV2#unit}
  */
  readonly unit: string;
  /**
  * Value of the time span.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#value DashboardV2#value}
  */
  readonly value: number;
}

export function dashboardV2WidgetGroupDefinitionWidgetAlertGraphDefinitionTimeLiveToTerraform(struct?: DashboardV2DefaultTimeframeLiveOutputReference | DashboardV2WidgetGroupDefinitionWidgetAlertGraphDefinitionTimeLive): any {
  return dashboardV2DefaultTimeframeLiveToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetAlertGraphDefinitionTimeLiveToHclTerraform(struct?: DashboardV2DefaultTimeframeLiveOutputReference | DashboardV2WidgetGroupDefinitionWidgetAlertGraphDefinitionTimeLive): any {
  return dashboardV2DefaultTimeframeLiveToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetAlertGraphDefinitionTime {
  /**
  * fixed block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#fixed DashboardV2#fixed}
  */
  readonly fixed?: DashboardV2WidgetGroupDefinitionWidgetAlertGraphDefinitionTimeFixed;
  /**
  * live block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#live DashboardV2#live}
  */
  readonly live?: DashboardV2WidgetGroupDefinitionWidgetAlertGraphDefinitionTimeLive;
}

export function dashboardV2WidgetGroupDefinitionWidgetAlertGraphDefinitionTimeToTerraform(struct?: DashboardV2DefaultTimeframeOutputReference | DashboardV2WidgetGroupDefinitionWidgetAlertGraphDefinitionTime): any {
  return dashboardV2DefaultTimeframeToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetAlertGraphDefinitionTimeToHclTerraform(struct?: DashboardV2DefaultTimeframeOutputReference | DashboardV2WidgetGroupDefinitionWidgetAlertGraphDefinitionTime): any {
  return dashboardV2DefaultTimeframeToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetAlertGraphDefinition {
  /**
  * The ID of the monitor used by the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#alert_id DashboardV2#alert_id}
  */
  readonly alertId: string;
  /**
  * The description of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#description DashboardV2#description}
  */
  readonly description?: string;
  /**
  * Hide any portion of the widget's timeframe that is incomplete due to cost data not being available.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#hide_incomplete_cost_data DashboardV2#hide_incomplete_cost_data}
  */
  readonly hideIncompleteCostData?: boolean | cdktn.IResolvable;
  /**
  * The timeframe to use when displaying the widget. Valid values are `1m`, `5m`, `10m`, `15m`, `30m`, `1h`, `4h`, `1d`, `2d`, `1w`, `1mo`, `3mo`, `6mo`, `week_to_date`, `month_to_date`, `1y`, `alert`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#live_span DashboardV2#live_span}
  */
  readonly liveSpan?: string;
  /**
  * The title of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#title DashboardV2#title}
  */
  readonly title?: string;
  /**
  * The alignment of the widget's title. Valid values are `center`, `left`, `right`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#title_align DashboardV2#title_align}
  */
  readonly titleAlign?: string;
  /**
  * The size of the widget's title (defaults to 16).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#title_size DashboardV2#title_size}
  */
  readonly titleSize?: string;
  /**
  * Whether to display the Alert Graph as a timeseries or a top list. Valid values are `timeseries`, `toplist`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#viz_type DashboardV2#viz_type}
  */
  readonly vizType: string;
  /**
  * time block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#time DashboardV2#time}
  */
  readonly time?: DashboardV2WidgetGroupDefinitionWidgetAlertGraphDefinitionTime;
}

export function dashboardV2WidgetGroupDefinitionWidgetAlertGraphDefinitionToTerraform(struct?: DashboardV2WidgetAlertGraphDefinitionOutputReference | DashboardV2WidgetGroupDefinitionWidgetAlertGraphDefinition): any {
  return dashboardV2WidgetAlertGraphDefinitionToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetAlertGraphDefinitionToHclTerraform(struct?: DashboardV2WidgetAlertGraphDefinitionOutputReference | DashboardV2WidgetGroupDefinitionWidgetAlertGraphDefinition): any {
  return dashboardV2WidgetAlertGraphDefinitionToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetAlertValueDefinitionTimeFixed {
  /**
  * Start time in seconds since epoch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#from DashboardV2#from}
  */
  readonly from: number;
  /**
  * End time in seconds since epoch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#to DashboardV2#to}
  */
  readonly to: number;
}

export function dashboardV2WidgetGroupDefinitionWidgetAlertValueDefinitionTimeFixedToTerraform(struct?: DashboardV2DefaultTimeframeFixedOutputReference | DashboardV2WidgetGroupDefinitionWidgetAlertValueDefinitionTimeFixed): any {
  return dashboardV2DefaultTimeframeFixedToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetAlertValueDefinitionTimeFixedToHclTerraform(struct?: DashboardV2DefaultTimeframeFixedOutputReference | DashboardV2WidgetGroupDefinitionWidgetAlertValueDefinitionTimeFixed): any {
  return dashboardV2DefaultTimeframeFixedToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetAlertValueDefinitionTimeLive {
  /**
  * Unit of the time span. Valid values are `minute`, `hour`, `day`, `week`, `month`, `year`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#unit DashboardV2#unit}
  */
  readonly unit: string;
  /**
  * Value of the time span.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#value DashboardV2#value}
  */
  readonly value: number;
}

export function dashboardV2WidgetGroupDefinitionWidgetAlertValueDefinitionTimeLiveToTerraform(struct?: DashboardV2DefaultTimeframeLiveOutputReference | DashboardV2WidgetGroupDefinitionWidgetAlertValueDefinitionTimeLive): any {
  return dashboardV2DefaultTimeframeLiveToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetAlertValueDefinitionTimeLiveToHclTerraform(struct?: DashboardV2DefaultTimeframeLiveOutputReference | DashboardV2WidgetGroupDefinitionWidgetAlertValueDefinitionTimeLive): any {
  return dashboardV2DefaultTimeframeLiveToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetAlertValueDefinitionTime {
  /**
  * fixed block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#fixed DashboardV2#fixed}
  */
  readonly fixed?: DashboardV2WidgetGroupDefinitionWidgetAlertValueDefinitionTimeFixed;
  /**
  * live block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#live DashboardV2#live}
  */
  readonly live?: DashboardV2WidgetGroupDefinitionWidgetAlertValueDefinitionTimeLive;
}

export function dashboardV2WidgetGroupDefinitionWidgetAlertValueDefinitionTimeToTerraform(struct?: DashboardV2DefaultTimeframeOutputReference | DashboardV2WidgetGroupDefinitionWidgetAlertValueDefinitionTime): any {
  return dashboardV2DefaultTimeframeToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetAlertValueDefinitionTimeToHclTerraform(struct?: DashboardV2DefaultTimeframeOutputReference | DashboardV2WidgetGroupDefinitionWidgetAlertValueDefinitionTime): any {
  return dashboardV2DefaultTimeframeToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetAlertValueDefinition {
  /**
  * The ID of the monitor used by the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#alert_id DashboardV2#alert_id}
  */
  readonly alertId: string;
  /**
  * The description of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#description DashboardV2#description}
  */
  readonly description?: string;
  /**
  * Hide any portion of the widget's timeframe that is incomplete due to cost data not being available.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#hide_incomplete_cost_data DashboardV2#hide_incomplete_cost_data}
  */
  readonly hideIncompleteCostData?: boolean | cdktn.IResolvable;
  /**
  * The timeframe to use when displaying the widget. Valid values are `1m`, `5m`, `10m`, `15m`, `30m`, `1h`, `4h`, `1d`, `2d`, `1w`, `1mo`, `3mo`, `6mo`, `week_to_date`, `month_to_date`, `1y`, `alert`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#live_span DashboardV2#live_span}
  */
  readonly liveSpan?: string;
  /**
  * The precision to use when displaying the value. Use `*` for maximum precision.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#precision DashboardV2#precision}
  */
  readonly precision?: number;
  /**
  * The alignment of the text in the widget. Valid values are `center`, `left`, `right`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#text_align DashboardV2#text_align}
  */
  readonly textAlign?: string;
  /**
  * The title of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#title DashboardV2#title}
  */
  readonly title?: string;
  /**
  * The alignment of the widget's title. Valid values are `center`, `left`, `right`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#title_align DashboardV2#title_align}
  */
  readonly titleAlign?: string;
  /**
  * The size of the widget's title (defaults to 16).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#title_size DashboardV2#title_size}
  */
  readonly titleSize?: string;
  /**
  * The unit for the value displayed in the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#unit DashboardV2#unit}
  */
  readonly unit?: string;
  /**
  * time block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#time DashboardV2#time}
  */
  readonly time?: DashboardV2WidgetGroupDefinitionWidgetAlertValueDefinitionTime;
}

export function dashboardV2WidgetGroupDefinitionWidgetAlertValueDefinitionToTerraform(struct?: DashboardV2WidgetAlertValueDefinitionOutputReference | DashboardV2WidgetGroupDefinitionWidgetAlertValueDefinition): any {
  return dashboardV2WidgetAlertValueDefinitionToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetAlertValueDefinitionToHclTerraform(struct?: DashboardV2WidgetAlertValueDefinitionOutputReference | DashboardV2WidgetGroupDefinitionWidgetAlertValueDefinition): any {
  return dashboardV2WidgetAlertValueDefinitionToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionCustomLink {
  /**
  * The flag for toggling context menu link visibility.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#is_hidden DashboardV2#is_hidden}
  */
  readonly isHidden?: boolean | cdktn.IResolvable;
  /**
  * The label for the custom link URL. Keep the label short and descriptive. Use metrics and tags as variables.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#label DashboardV2#label}
  */
  readonly label?: string;
  /**
  * The URL of the custom link. URL must include `http` or `https`. A relative URL must start with `/`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#link DashboardV2#link}
  */
  readonly link?: string;
  /**
  * The label ID that refers to a context menu link. Can be `logs`, `hosts`, `traces`, `profiles`, `processes`, `containers`, or `rum`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#override_label DashboardV2#override_label}
  */
  readonly overrideLabel?: string;
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionCustomLinkToTerraform(struct?: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionCustomLink | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionCustomLinkToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionCustomLinkToHclTerraform(struct?: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionCustomLink | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionCustomLinkToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestApmQueryComputeQuery {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet?: string;
  /**
  * Define the time interval in seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#interval DashboardV2#interval}
  */
  readonly interval?: number;
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestApmQueryComputeQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestApmQueryComputeQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestApmQueryComputeQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestApmQueryComputeQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestApmQueryGroupBySortQuery {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet?: string;
  /**
  * Widget sorting methods. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#order DashboardV2#order}
  */
  readonly order: string;
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestApmQueryGroupBySortQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestApmQueryGroupBySortQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestApmQueryGroupBySortQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestApmQueryGroupBySortQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestApmQueryGroupBy {
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet?: string;
  /**
  * The maximum number of items in the group.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#limit DashboardV2#limit}
  */
  readonly limit?: number;
  /**
  * sort_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#sort_query DashboardV2#sort_query}
  */
  readonly sortQuery?: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestApmQueryGroupBySortQuery;
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestApmQueryGroupByToTerraform(struct?: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestApmQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupByToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestApmQueryGroupByToHclTerraform(struct?: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestApmQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupByToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestApmQueryMultiCompute {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet?: string;
  /**
  * Define the time interval in seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#interval DashboardV2#interval}
  */
  readonly interval?: number;
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestApmQueryMultiComputeToTerraform(struct?: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestApmQueryMultiCompute | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryMultiComputeToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestApmQueryMultiComputeToHclTerraform(struct?: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestApmQueryMultiCompute | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryMultiComputeToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestApmQuery {
  /**
  * A comma separated-list of index names. Use `*` to query all indexes at once. [Multiple Indexes](https://docs.datadoghq.com/logs/indexes/#multiple-indexes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#index DashboardV2#index}
  */
  readonly index: string;
  /**
  * The search query to use.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#search_query DashboardV2#search_query}
  */
  readonly searchQuery?: string;
  /**
  * compute_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#compute_query DashboardV2#compute_query}
  */
  readonly computeQuery?: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestApmQueryComputeQuery;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#group_by DashboardV2#group_by}
  */
  readonly groupBy?: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestApmQueryGroupBy[] | cdktn.IResolvable;
  /**
  * multi_compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#multi_compute DashboardV2#multi_compute}
  */
  readonly multiCompute?: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestApmQueryMultiCompute[] | cdktn.IResolvable;
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestApmQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestApmQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestApmQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestApmQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestConditionalFormats {
  /**
  * The comparator to use. Valid values are `=`, `>`, `>=`, `<`, `<=`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#comparator DashboardV2#comparator}
  */
  readonly comparator: string;
  /**
  * The color palette to apply to the background, same values available as palette.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#custom_bg_color DashboardV2#custom_bg_color}
  */
  readonly customBgColor?: string;
  /**
  * The color palette to apply to the foreground, same values available as palette.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#custom_fg_color DashboardV2#custom_fg_color}
  */
  readonly customFgColor?: string;
  /**
  * Setting this to True hides values.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#hide_value DashboardV2#hide_value}
  */
  readonly hideValue?: boolean | cdktn.IResolvable;
  /**
  * Displays an image as the background.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#image_url DashboardV2#image_url}
  */
  readonly imageUrl?: string;
  /**
  * The metric from the request to correlate with this conditional format.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric?: string;
  /**
  * The color palette to apply. Valid values are `blue`, `custom_bg`, `custom_image`, `custom_text`, `gray_on_white`, `grey`, `green`, `orange`, `red`, `red_on_white`, `white_on_gray`, `white_on_green`, `green_on_white`, `white_on_red`, `white_on_yellow`, `yellow_on_white`, `black_on_light_yellow`, `black_on_light_green`, `black_on_light_red`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#palette DashboardV2#palette}
  */
  readonly palette: string;
  /**
  * Defines the displayed timeframe.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#timeframe DashboardV2#timeframe}
  */
  readonly timeframe?: string;
  /**
  * A value for the comparator.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#value DashboardV2#value}
  */
  readonly value: number;
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestConditionalFormatsToTerraform(struct?: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestConditionalFormats | cdktn.IResolvable): any {
  return dashboardV2WidgetHostmapDefinitionRequestConditionalFormatsToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestConditionalFormatsToHclTerraform(struct?: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestConditionalFormats | cdktn.IResolvable): any {
  return dashboardV2WidgetHostmapDefinitionRequestConditionalFormatsToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaCellDisplayModeOptions {
  /**
  * The type of trend line to display. Valid values are `area`, `line`, and `bars`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#trend_type DashboardV2#trend_type}
  */
  readonly trendType?: string;
  /**
  * The scale of the y-axis. Valid values are `shared` and `independent`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#y_scale DashboardV2#y_scale}
  */
  readonly yScale?: string;
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaCellDisplayModeOptionsToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaCellDisplayModeOptionsOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaCellDisplayModeOptions): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaCellDisplayModeOptionsToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaCellDisplayModeOptionsToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaCellDisplayModeOptionsOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaCellDisplayModeOptions): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaCellDisplayModeOptionsToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaConditionalFormats {
  /**
  * The comparator to use. Valid values are `=`, `>`, `>=`, `<`, `<=`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#comparator DashboardV2#comparator}
  */
  readonly comparator: string;
  /**
  * The color palette to apply to the background, same values available as palette.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#custom_bg_color DashboardV2#custom_bg_color}
  */
  readonly customBgColor?: string;
  /**
  * The color palette to apply to the foreground, same values available as palette.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#custom_fg_color DashboardV2#custom_fg_color}
  */
  readonly customFgColor?: string;
  /**
  * Setting this to True hides values.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#hide_value DashboardV2#hide_value}
  */
  readonly hideValue?: boolean | cdktn.IResolvable;
  /**
  * Displays an image as the background.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#image_url DashboardV2#image_url}
  */
  readonly imageUrl?: string;
  /**
  * The metric from the request to correlate with this conditional format.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric?: string;
  /**
  * The color palette to apply. Valid values are `blue`, `custom_bg`, `custom_image`, `custom_text`, `gray_on_white`, `grey`, `green`, `orange`, `red`, `red_on_white`, `white_on_gray`, `white_on_green`, `green_on_white`, `white_on_red`, `white_on_yellow`, `yellow_on_white`, `black_on_light_yellow`, `black_on_light_green`, `black_on_light_red`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#palette DashboardV2#palette}
  */
  readonly palette: string;
  /**
  * Defines the displayed timeframe.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#timeframe DashboardV2#timeframe}
  */
  readonly timeframe?: string;
  /**
  * A value for the comparator.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#value DashboardV2#value}
  */
  readonly value: number;
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaConditionalFormatsToTerraform(struct?: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaConditionalFormats | cdktn.IResolvable): any {
  return dashboardV2WidgetHostmapDefinitionRequestConditionalFormatsToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaConditionalFormatsToHclTerraform(struct?: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaConditionalFormats | cdktn.IResolvable): any {
  return dashboardV2WidgetHostmapDefinitionRequestConditionalFormatsToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaLimit {
  /**
  * The number of results to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#count DashboardV2#count}
  */
  readonly count?: number;
  /**
  * The direction of the sort. Valid values are `asc`, `desc`. Defaults to `"desc"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#order DashboardV2#order}
  */
  readonly order?: string;
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaLimitToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaLimitOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaLimit): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaLimitToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaLimitToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaLimitOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaLimit): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaLimitToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaNumberFormatUnitCanonical {
  /**
  * per unit name. If you want to represent megabytes/s, you set 'unit_name' = 'megabyte' and 'per_unit_name = 'second'
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#per_unit_name DashboardV2#per_unit_name}
  */
  readonly perUnitName?: string;
  /**
  * Unit name. It should be in singular form ('megabyte' and not 'megabytes')
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#unit_name DashboardV2#unit_name}
  */
  readonly unitName?: string;
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaNumberFormatUnitCanonicalToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaNumberFormatUnitCanonical): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaNumberFormatUnitCanonicalToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaNumberFormatUnitCanonical): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaNumberFormatUnitCustom {
  /**
  * Unit label
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#label DashboardV2#label}
  */
  readonly label: string;
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaNumberFormatUnitCustomToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaNumberFormatUnitCustom): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaNumberFormatUnitCustomToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaNumberFormatUnitCustom): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaNumberFormatUnit {
  /**
  * canonical block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#canonical DashboardV2#canonical}
  */
  readonly canonical?: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaNumberFormatUnitCanonical;
  /**
  * custom block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#custom DashboardV2#custom}
  */
  readonly custom?: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaNumberFormatUnitCustom;
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaNumberFormatUnitToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaNumberFormatUnit): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaNumberFormatUnitToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaNumberFormatUnit): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaNumberFormatUnitScale {
  /**
  * The name of the unit.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#unit_name DashboardV2#unit_name}
  */
  readonly unitName: string;
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaNumberFormatUnitScaleToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaNumberFormatUnitScale): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaNumberFormatUnitScaleToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaNumberFormatUnitScale): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaNumberFormat {
  /**
  * unit block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#unit DashboardV2#unit}
  */
  readonly unit: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaNumberFormatUnit;
  /**
  * unit_scale block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#unit_scale DashboardV2#unit_scale}
  */
  readonly unitScale?: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaNumberFormatUnitScale;
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaNumberFormatToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaNumberFormat): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaNumberFormatToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaNumberFormat): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaStyle {
  /**
  * The color palette used to display the formula. A guide to the available color palettes can be found at https://docs.datadoghq.com/dashboards/guide/widget_colors.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#palette DashboardV2#palette}
  */
  readonly palette?: string;
  /**
  * Index specifying which color to use within the palette.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#palette_index DashboardV2#palette_index}
  */
  readonly paletteIndex?: number;
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaStyleToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaStyleOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaStyle): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaStyleToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaStyleToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaStyleOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaStyle): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaStyleToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestFormula {
  /**
  * An expression alias.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#alias DashboardV2#alias}
  */
  readonly alias?: string;
  /**
  * A list of display modes for each table cell. Valid values are `number`, `bar`, and `trend`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#cell_display_mode DashboardV2#cell_display_mode}
  */
  readonly cellDisplayMode?: string;
  /**
  * A string expression built from queries, formulas, and functions.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#formula_expression DashboardV2#formula_expression}
  */
  readonly formulaExpression: string;
  /**
  * cell_display_mode_options block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#cell_display_mode_options DashboardV2#cell_display_mode_options}
  */
  readonly cellDisplayModeOptions?: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaCellDisplayModeOptions;
  /**
  * conditional_formats block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#conditional_formats DashboardV2#conditional_formats}
  */
  readonly conditionalFormats?: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaConditionalFormats[] | cdktn.IResolvable;
  /**
  * limit block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#limit DashboardV2#limit}
  */
  readonly limit?: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaLimit;
  /**
  * number_format block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#number_format DashboardV2#number_format}
  */
  readonly numberFormat?: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaNumberFormat;
  /**
  * style block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#style DashboardV2#style}
  */
  readonly style?: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaStyle;
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaToTerraform(struct?: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestFormula | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestFormulaToHclTerraform(struct?: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestFormula | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestLogQueryComputeQuery {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet?: string;
  /**
  * Define the time interval in seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#interval DashboardV2#interval}
  */
  readonly interval?: number;
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestLogQueryComputeQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestLogQueryComputeQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestLogQueryComputeQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestLogQueryComputeQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestLogQueryGroupBySortQuery {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet?: string;
  /**
  * Widget sorting methods. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#order DashboardV2#order}
  */
  readonly order: string;
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestLogQueryGroupBySortQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestLogQueryGroupBySortQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestLogQueryGroupBySortQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestLogQueryGroupBySortQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestLogQueryGroupBy {
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet?: string;
  /**
  * The maximum number of items in the group.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#limit DashboardV2#limit}
  */
  readonly limit?: number;
  /**
  * sort_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#sort_query DashboardV2#sort_query}
  */
  readonly sortQuery?: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestLogQueryGroupBySortQuery;
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestLogQueryGroupByToTerraform(struct?: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestLogQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupByToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestLogQueryGroupByToHclTerraform(struct?: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestLogQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupByToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestLogQueryMultiCompute {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet?: string;
  /**
  * Define the time interval in seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#interval DashboardV2#interval}
  */
  readonly interval?: number;
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestLogQueryMultiComputeToTerraform(struct?: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestLogQueryMultiCompute | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryMultiComputeToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestLogQueryMultiComputeToHclTerraform(struct?: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestLogQueryMultiCompute | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryMultiComputeToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestLogQuery {
  /**
  * A comma separated-list of index names. Use `*` to query all indexes at once. [Multiple Indexes](https://docs.datadoghq.com/logs/indexes/#multiple-indexes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#index DashboardV2#index}
  */
  readonly index: string;
  /**
  * The search query to use.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#search_query DashboardV2#search_query}
  */
  readonly searchQuery?: string;
  /**
  * compute_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#compute_query DashboardV2#compute_query}
  */
  readonly computeQuery?: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestLogQueryComputeQuery;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#group_by DashboardV2#group_by}
  */
  readonly groupBy?: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestLogQueryGroupBy[] | cdktn.IResolvable;
  /**
  * multi_compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#multi_compute DashboardV2#multi_compute}
  */
  readonly multiCompute?: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestLogQueryMultiCompute[] | cdktn.IResolvable;
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestLogQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestLogQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestLogQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestLogQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestProcessQuery {
  /**
  * A list of processes.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#filter_by DashboardV2#filter_by}
  */
  readonly filterBy?: string[];
  /**
  * The max number of items in the filter list.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#limit DashboardV2#limit}
  */
  readonly limit?: number;
  /**
  * Your chosen metric.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric: string;
  /**
  * Your chosen search term.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#search_by DashboardV2#search_by}
  */
  readonly searchBy?: string;
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestProcessQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestProcessQueryOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestProcessQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestProcessQueryToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestProcessQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestProcessQueryOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestProcessQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestProcessQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryApmDependencyStatsQuery {
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#cross_org_uuids DashboardV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for APM Dependency Stats queries. Valid values are `apm_dependency_stats`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * APM environment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#env DashboardV2#env}
  */
  readonly env: string;
  /**
  * Determines whether stats for upstream or downstream dependencies should be queried.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#is_upstream DashboardV2#is_upstream}
  */
  readonly isUpstream?: boolean | cdktn.IResolvable;
  /**
  * The name of query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name: string;
  /**
  * Name of operation on service.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#operation_name DashboardV2#operation_name}
  */
  readonly operationName: string;
  /**
  * The name of the second primary tag used within APM; required when `primary_tag_value` is specified. See https://docs.datadoghq.com/tracing/guide/setting_primary_tags_to_scope/#add-a-second-primary-tag-in-datadog.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#primary_tag_name DashboardV2#primary_tag_name}
  */
  readonly primaryTagName?: string;
  /**
  * Filter APM data by the second primary tag. `primary_tag_name` must also be specified.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#primary_tag_value DashboardV2#primary_tag_value}
  */
  readonly primaryTagValue?: string;
  /**
  * APM resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#resource_name DashboardV2#resource_name}
  */
  readonly resourceName: string;
  /**
  * APM service.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#service DashboardV2#service}
  */
  readonly service: string;
  /**
  * APM statistic. Valid values are `avg_duration`, `avg_root_duration`, `avg_spans_per_trace`, `error_rate`, `pct_exec_time`, `pct_of_traces`, `total_traces_count`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#stat DashboardV2#stat}
  */
  readonly stat: string;
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryApmDependencyStatsQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryApmDependencyStatsQueryOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryApmDependencyStatsQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryApmDependencyStatsQueryToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryApmDependencyStatsQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryApmDependencyStatsQueryOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryApmDependencyStatsQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryApmDependencyStatsQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryApmMetricsQuery {
  /**
  * The data source for APM metrics queries. Valid values are `apm_metrics`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * Optional fields to group the query results by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#group_by DashboardV2#group_by}
  */
  readonly groupBy?: string[];
  /**
  * Name of this query to use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name: string;
  /**
  * Optional operation mode used to aggregate across operation names.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#operation_mode DashboardV2#operation_mode}
  */
  readonly operationMode?: string;
  /**
  * Name of the operation on the service. If omitted, the primary operation name is used.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#operation_name DashboardV2#operation_name}
  */
  readonly operationName?: string;
  /**
  * Tags to query for a specific downstream entity, such as `peer.service` or `peer.db_instance`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#peer_tags DashboardV2#peer_tags}
  */
  readonly peerTags?: string[];
  /**
  * Additional filters for the query using metrics query syntax.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query_filter DashboardV2#query_filter}
  */
  readonly queryFilter?: string;
  /**
  * The hash of a specific resource to filter by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#resource_hash DashboardV2#resource_hash}
  */
  readonly resourceHash?: string;
  /**
  * The full name of a specific resource to filter by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#resource_name DashboardV2#resource_name}
  */
  readonly resourceName?: string;
  /**
  * APM service name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#service DashboardV2#service}
  */
  readonly service?: string;
  /**
  * The relationship between the span, its parents, and its children in a trace. Valid values are `consumer`, `server`, `client`, `producer`, `internal`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#span_kind DashboardV2#span_kind}
  */
  readonly spanKind?: string;
  /**
  * APM metric stat name. Valid values are `errors`, `error_rate`, `errors_per_second`, `latency_avg`, `latency_max`, `latency_p50`, `latency_p75`, `latency_p90`, `latency_p95`, `latency_p99`, `latency_p999`, `latency_distribution`, `hits`, `hits_per_second`, `total_time`, `apdex`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#stat DashboardV2#stat}
  */
  readonly stat: string;
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryApmMetricsQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryApmMetricsQueryOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryApmMetricsQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryApmMetricsQueryToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryApmMetricsQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryApmMetricsQueryOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryApmMetricsQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryApmMetricsQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryApmResourceStatsQuery {
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#cross_org_uuids DashboardV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for APM Resource Stats queries. Valid values are `apm_resource_stats`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * APM environment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#env DashboardV2#env}
  */
  readonly env: string;
  /**
  * Array of fields to group results by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#group_by DashboardV2#group_by}
  */
  readonly groupBy?: string[];
  /**
  * The name of query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name: string;
  /**
  * Name of operation on service.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#operation_name DashboardV2#operation_name}
  */
  readonly operationName?: string;
  /**
  * The name of the second primary tag used within APM; required when `primary_tag_value` is specified. See https://docs.datadoghq.com/tracing/guide/setting_primary_tags_to_scope/#add-a-second-primary-tag-in-datadog.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#primary_tag_name DashboardV2#primary_tag_name}
  */
  readonly primaryTagName?: string;
  /**
  * Filter APM data by the second primary tag. `primary_tag_name` must also be specified.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#primary_tag_value DashboardV2#primary_tag_value}
  */
  readonly primaryTagValue?: string;
  /**
  * APM resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#resource_name DashboardV2#resource_name}
  */
  readonly resourceName?: string;
  /**
  * APM service.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#service DashboardV2#service}
  */
  readonly service: string;
  /**
  * APM statistic. Valid values are `errors`, `error_rate`, `hits`, `latency_avg`, `latency_distribution`, `latency_max`, `latency_p50`, `latency_p75`, `latency_p90`, `latency_p95`, `latency_p99`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#stat DashboardV2#stat}
  */
  readonly stat: string;
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryApmResourceStatsQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryApmResourceStatsQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryApmResourceStatsQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryApmResourceStatsQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryCloudCostQuery {
  /**
  * The aggregation methods available for cloud cost queries. Valid values are `avg`, `min`, `max`, `sum`, `last`, `area`, `l2norm`, `percentile`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregator DashboardV2#aggregator}
  */
  readonly aggregator?: string;
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#cross_org_uuids DashboardV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for cloud cost queries. Valid values are `cloud_cost`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * The name of the query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name: string;
  /**
  * Query for Cloud Cost data.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query: string;
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryCloudCostQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryCloudCostQueryOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryCloudCostQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryCloudCostQueryToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryCloudCostQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryCloudCostQueryOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryCloudCostQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryCloudCostQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryCompute {
  /**
  * The aggregation methods for event platform queries. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * A time interval in milliseconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#interval DashboardV2#interval}
  */
  readonly interval?: number;
  /**
  * The measurable attribute to compute.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric?: string;
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryComputeToTerraform(struct?: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryCompute | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryComputeToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryComputeToHclTerraform(struct?: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryCompute | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryComputeToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryGroupBySort {
  /**
  * The aggregation methods for the event platform queries. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The metric used for sorting group by results.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric?: string;
  /**
  * Direction of sort. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#order DashboardV2#order}
  */
  readonly order?: string;
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryGroupBySortToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryGroupBySort): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryGroupBySortToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryGroupBySort): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryGroupBy {
  /**
  * The event facet.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet: string;
  /**
  * The number of groups to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#limit DashboardV2#limit}
  */
  readonly limit?: number;
  /**
  * sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#sort DashboardV2#sort}
  */
  readonly sort?: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryGroupBySort;
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryGroupByToTerraform(struct?: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupByToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryGroupByToHclTerraform(struct?: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupByToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryGroupByFieldsSort {
  /**
  * The aggregation methods for the event platform queries. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The metric used for sorting group by results.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric?: string;
  /**
  * Direction of sort. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#order DashboardV2#order}
  */
  readonly order?: string;
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryGroupByFieldsSortToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryGroupByFieldsSort): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryGroupByFieldsSortToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryGroupByFieldsSort): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryGroupByFields {
  /**
  * List of event facets to group by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#fields DashboardV2#fields}
  */
  readonly fields: string[];
  /**
  * The number of groups to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#limit DashboardV2#limit}
  */
  readonly limit?: number;
  /**
  * sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#sort DashboardV2#sort}
  */
  readonly sort?: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryGroupByFieldsSort;
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryGroupByFieldsToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryGroupByFields): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryGroupByFieldsToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryGroupByFields): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQuerySearch {
  /**
  * The events search string.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query: string;
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQuerySearchToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQuerySearch): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQuerySearchToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQuerySearch): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQuery {
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#cross_org_uuids DashboardV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for event platform-based queries. Valid values are `logs`, `spans`, `network`, `network_device_flows`, `rum`, `security_signals`, `profiles`, `audit`, `events`, `ci_tests`, `ci_pipelines`, `incident_analytics`, `product_analytics`, `on_call_events`, `errors`, `llm_observability`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * An array of index names to query in the stream. Omit or use `[]` to query all indexes at once.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#indexes DashboardV2#indexes}
  */
  readonly indexes?: string[];
  /**
  * The name of query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name: string;
  /**
  * Option for storage location. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#storage DashboardV2#storage}
  */
  readonly storage?: string;
  /**
  * compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#compute DashboardV2#compute}
  */
  readonly compute: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryCompute[] | cdktn.IResolvable;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#group_by DashboardV2#group_by}
  */
  readonly groupBy?: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryGroupBy[] | cdktn.IResolvable;
  /**
  * group_by_fields block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#group_by_fields DashboardV2#group_by_fields}
  */
  readonly groupByFields?: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryGroupByFields;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#search DashboardV2#search}
  */
  readonly search?: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQuerySearch;
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryEventQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryMetricQuery {
  /**
  * The aggregation methods available for metrics queries. Valid values are `avg`, `min`, `max`, `sum`, `last`, `area`, `l2norm`, `percentile`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregator DashboardV2#aggregator}
  */
  readonly aggregator?: string;
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#cross_org_uuids DashboardV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for metrics queries. Defaults to `"metrics"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource?: string;
  /**
  * The name of the query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name: string;
  /**
  * The metrics query definition.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query: string;
  /**
  * Semantic mode for metrics queries. This determines how metrics from different sources are combined or displayed. Valid values are `combined`, `native`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#semantic_mode DashboardV2#semantic_mode}
  */
  readonly semanticMode?: string;
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryMetricQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryMetricQueryOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryMetricQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryMetricQueryToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryMetricQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryMetricQueryOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryMetricQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryMetricQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProcessQuery {
  /**
  * The aggregation methods available for metrics queries. Valid values are `avg`, `min`, `max`, `sum`, `last`, `area`, `l2norm`, `percentile`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregator DashboardV2#aggregator}
  */
  readonly aggregator?: string;
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#cross_org_uuids DashboardV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for process queries. Valid values are `process`, `container`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * Whether to normalize the CPU percentages.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#is_normalized_cpu DashboardV2#is_normalized_cpu}
  */
  readonly isNormalizedCpu?: boolean | cdktn.IResolvable;
  /**
  * The number of hits to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#limit DashboardV2#limit}
  */
  readonly limit?: number;
  /**
  * The process metric name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric: string;
  /**
  * The name of query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name: string;
  /**
  * The direction of the sort. Valid values are `asc`, `desc`. Defaults to `"desc"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#sort DashboardV2#sort}
  */
  readonly sort?: string;
  /**
  * An array of tags to filter by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#tag_filters DashboardV2#tag_filters}
  */
  readonly tagFilters?: string[];
  /**
  * The text to use as a filter.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#text_filter DashboardV2#text_filter}
  */
  readonly textFilter?: string;
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProcessQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryProcessQueryOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProcessQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryProcessQueryToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProcessQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryProcessQueryOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProcessQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryProcessQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersAccount {
  /**
  * The name of the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name?: string;
  /**
  * The query string for the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query?: string;
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersAccountToTerraform(struct?: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersAccount | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersAccountToHclTerraform(struct?: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersAccount | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersSegment {
  /**
  * The name of the segment subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name?: string;
  /**
  * The unique identifier of the segment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#segment_id DashboardV2#segment_id}
  */
  readonly segmentId?: string;
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersSegmentToTerraform(struct?: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersSegment | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersSegmentToHclTerraform(struct?: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersSegment | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersUser {
  /**
  * The name of the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name?: string;
  /**
  * The query string for the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query?: string;
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersUserToTerraform(struct?: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersUser | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersUserToHclTerraform(struct?: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersUser | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFilters {
  /**
  * An optional filter condition applied to the audience subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#filter_condition DashboardV2#filter_condition}
  */
  readonly filterCondition?: string;
  /**
  * account block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#account DashboardV2#account}
  */
  readonly account?: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersAccount[] | cdktn.IResolvable;
  /**
  * segment block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#segment DashboardV2#segment}
  */
  readonly segment?: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersSegment[] | cdktn.IResolvable;
  /**
  * user block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#user DashboardV2#user}
  */
  readonly user?: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersUser[] | cdktn.IResolvable;
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFilters): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFiltersToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFilters): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryComputeRollup {
  /**
  * Alignment of the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#alignment DashboardV2#alignment}
  */
  readonly alignment?: string;
  /**
  * Quantity of the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#quantity DashboardV2#quantity}
  */
  readonly quantity?: number;
  /**
  * Timezone for the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#timezone DashboardV2#timezone}
  */
  readonly timezone?: string;
  /**
  * Type of calendar interval. Valid values are `day`, `week`, `month`, `year`, `quarter`, `minute`, `hour`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#type DashboardV2#type}
  */
  readonly type: string;
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryComputeRollupToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryComputeRollup): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryComputeRollupToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryComputeRollup): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryCompute {
  /**
  * Aggregation method for the Product Analytics Extended query. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * Fixed-width time bucket interval in milliseconds. Mutually exclusive with `rollup`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#interval DashboardV2#interval}
  */
  readonly interval?: number;
  /**
  * Measurable attribute to compute.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric?: string;
  /**
  * Name of the compute for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name?: string;
  /**
  * rollup block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#rollup DashboardV2#rollup}
  */
  readonly rollup?: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryComputeRollup;
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryComputeToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryCompute): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryComputeToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryCompute): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBySort {
  /**
  * The aggregation methods for the event platform queries. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The metric used for sorting group by results.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric?: string;
  /**
  * Direction of sort. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#order DashboardV2#order}
  */
  readonly order?: string;
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBySortToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBySort): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBySortToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBySort): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBy {
  /**
  * Facet name to group by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet: string;
  /**
  * Maximum number of groups to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#limit DashboardV2#limit}
  */
  readonly limit?: number;
  /**
  * Whether to exclude events missing the group-by facet.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#should_exclude_missing DashboardV2#should_exclude_missing}
  */
  readonly shouldExcludeMissing?: boolean | cdktn.IResolvable;
  /**
  * sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#sort DashboardV2#sort}
  */
  readonly sort?: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBySort;
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryGroupByToTerraform(struct?: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryGroupByToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryGroupByToHclTerraform(struct?: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryGroupByToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryQuerySearch {
  /**
  * Product Analytics event search query used to filter views or actions.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query: string;
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryQuerySearchToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryQuerySearch): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryQuerySearchToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryQuerySearch): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryQuery {
  /**
  * Data source for the Product Analytics event query. Valid values are `product_analytics`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#search DashboardV2#search}
  */
  readonly search: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryQuerySearch;
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryQueryToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryQuery): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryQueryToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryQuery): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQuery {
  /**
  * Data source for Product Analytics Extended queries. Valid values are `product_analytics_extended`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * Event indexes to query. Use `*` to query all indexes.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#indexes DashboardV2#indexes}
  */
  readonly indexes?: string[];
  /**
  * Name of the query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name: string;
  /**
  * audience_filters block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#audience_filters DashboardV2#audience_filters}
  */
  readonly audienceFilters?: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryAudienceFilters;
  /**
  * compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#compute DashboardV2#compute}
  */
  readonly compute: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryCompute;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#group_by DashboardV2#group_by}
  */
  readonly groupBy?: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryGroupBy[] | cdktn.IResolvable;
  /**
  * query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryQuery;
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryProductAnalyticsExtendedQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQueryCompute {
  /**
  * Aggregation for the retention query, including standard event aggregations and `pcNN` percentiles.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * Metric for the retention computation. Valid values are `__dd.retention`, `__dd.retention_rate`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric: string;
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQueryComputeToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryComputeOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQueryCompute): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryComputeToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQueryComputeToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryComputeOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQueryCompute): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryComputeToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQueryGroupBySort {
  /**
  * Sort order for retention group by results. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#order DashboardV2#order}
  */
  readonly order?: string;
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQueryGroupBySortToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryGroupBySortOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQueryGroupBySort): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryGroupBySortToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQueryGroupBySortToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryGroupBySortOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQueryGroupBySort): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryGroupBySortToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQueryGroupBy {
  /**
  * Facet to group by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet: string;
  /**
  * Maximum number of groups.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#limit DashboardV2#limit}
  */
  readonly limit?: number;
  /**
  * Whether to exclude missing values.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#should_exclude_missing DashboardV2#should_exclude_missing}
  */
  readonly shouldExcludeMissing?: boolean | cdktn.IResolvable;
  /**
  * Source field for the retention group by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#source DashboardV2#source}
  */
  readonly source?: string;
  /**
  * Target for the retention group by. Valid values are `cohort`, `return_period`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#target DashboardV2#target}
  */
  readonly target: string;
  /**
  * sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#sort DashboardV2#sort}
  */
  readonly sort?: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQueryGroupBySort;
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQueryGroupByToTerraform(struct?: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryGroupByToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQueryGroupByToHclTerraform(struct?: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryGroupByToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuerySearch {
  /**
  * Product Analytics event search query used to filter views or actions.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query: string;
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuerySearchToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuerySearch): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuerySearchToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuerySearch): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuery {
  /**
  * Data source for the Product Analytics event query. Valid values are `product_analytics`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#search DashboardV2#search}
  */
  readonly search: DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuerySearch;
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQueryToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuery): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQueryToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQuerySearchCohortCriteriaBaseQuery): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeIntervalValue {
  /**
  * Alignment of the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#alignment DashboardV2#alignment}
  */
  readonly alignment?: string;
  /**
  * Quantity of the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#quantity DashboardV2#quantity}
  */
  readonly quantity?: number;
  /**
  * Timezone for the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#timezone DashboardV2#timezone}
  */
  readonly timezone?: string;
  /**
  * Type of calendar interval. Valid values are `day`, `week`, `month`, `year`, `quarter`, `minute`, `hour`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/dashboard_v2#type DashboardV2#type}
  */
  readonly type: string;
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeIntervalValueToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeIntervalValue): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueToTerraform(struct);
}

export function dashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeIntervalValueToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueOutputReference | DashboardV2WidgetGroupDefinitionWidgetBarChartDefinitionRequestQueryRetentionQuerySearchCohortCriteriaTimeIntervalValue): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueToHclTerraform(struct);
}
