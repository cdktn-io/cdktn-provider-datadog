/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

import * as cdktn from 'cdktn';
import { dashboardV2WidgetChangeDefinitionRequestApmQueryToTerraform,
dashboardV2WidgetChangeDefinitionRequestApmQueryToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestApmQueryOutputReference,
dashboardV2WidgetChangeDefinitionRequestProcessQueryToTerraform,
dashboardV2WidgetChangeDefinitionRequestProcessQueryToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestProcessQueryOutputReference,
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
dashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryToTerraform,
dashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference,
dashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToTerraform,
dashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference,
dashboardV2WidgetChangeDefinitionRequestApmQueryGroupByToTerraform,
dashboardV2WidgetChangeDefinitionRequestApmQueryGroupByToHclTerraform,
dashboardV2WidgetChangeDefinitionRequestApmQueryMultiComputeToTerraform,
dashboardV2WidgetChangeDefinitionRequestApmQueryMultiComputeToHclTerraform,
dashboardV2WidgetChangeDefinitionRequestFormulaToTerraform,
dashboardV2WidgetChangeDefinitionRequestFormulaToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestFormulaList,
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
dashboardV2WidgetChangeDefinitionRequestFormulaCellDisplayModeOptionsToTerraform,
dashboardV2WidgetChangeDefinitionRequestFormulaCellDisplayModeOptionsToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestFormulaCellDisplayModeOptionsOutputReference,
dashboardV2WidgetChangeDefinitionRequestFormulaLimitToTerraform,
dashboardV2WidgetChangeDefinitionRequestFormulaLimitToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestFormulaLimitOutputReference,
dashboardV2WidgetChangeDefinitionRequestFormulaStyleToTerraform,
dashboardV2WidgetChangeDefinitionRequestFormulaStyleToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestFormulaStyleOutputReference,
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
DashboardV2WidgetChangeDefinitionCustomLinkList } from './structs0';
import { DashboardV2WidgetHostmapDefinitionRequestFillLogQueryComputeQuery,
DashboardV2WidgetHostmapDefinitionRequestFillLogQueryGroupBy,
DashboardV2WidgetHostmapDefinitionRequestFillLogQueryMultiCompute,
DashboardV2WidgetHostmapDefinitionRequestFillApmQuery,
DashboardV2WidgetHostmapDefinitionRequestFillFormula,
dashboardV2WidgetHostmapDefinitionRequestConditionalFormatsToTerraform,
dashboardV2WidgetHostmapDefinitionRequestConditionalFormatsToHclTerraform,
DashboardV2WidgetHostmapDefinitionRequestChild,
dashboardV2WidgetHostmapDefinitionRequestChildToTerraform,
dashboardV2WidgetHostmapDefinitionRequestChildToHclTerraform,
DashboardV2WidgetHostmapDefinitionRequestChildOutputReference,
DashboardV2WidgetHostmapDefinitionRequestConditionalFormats,
DashboardV2WidgetHostmapDefinitionRequestConditionalFormatsList,
DashboardV2WidgetHostmapDefinitionRequestEnrichment,
dashboardV2WidgetHostmapDefinitionRequestEnrichmentToTerraform,
dashboardV2WidgetHostmapDefinitionRequestEnrichmentToHclTerraform,
DashboardV2WidgetHostmapDefinitionRequestEnrichmentList,
DashboardV2WidgetHostmapDefinitionCustomLink } from './structs5600';
import { dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform,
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
DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryOutputReference,
dashboardV2WidgetChangeDefinitionRequestQueryToTerraform,
dashboardV2WidgetChangeDefinitionRequestQueryToHclTerraform,
DashboardV2WidgetChangeDefinitionRequestQueryList } from './structs400';
import { dashboardV2WidgetSankeyDefinitionRequestRumRequestQueryJoinKeysToTerraform,
dashboardV2WidgetSankeyDefinitionRequestRumRequestQueryJoinKeysToHclTerraform,
DashboardV2WidgetSankeyDefinitionRequestRumRequestQueryJoinKeysOutputReference } from './structs6800';
export interface DashboardV2WidgetHostmapDefinitionRequestFillLogQuery {
  /**
  * A comma separated-list of index names. Use `*` to query all indexes at once. [Multiple Indexes](https://docs.datadoghq.com/logs/indexes/#multiple-indexes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#index DashboardV2#index}
  */
  readonly index: string;
  /**
  * The search query to use.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#search_query DashboardV2#search_query}
  */
  readonly searchQuery?: string;
  /**
  * compute_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#compute_query DashboardV2#compute_query}
  */
  readonly computeQuery?: DashboardV2WidgetHostmapDefinitionRequestFillLogQueryComputeQuery;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#group_by DashboardV2#group_by}
  */
  readonly groupBy?: DashboardV2WidgetHostmapDefinitionRequestFillLogQueryGroupBy[] | cdktn.IResolvable;
  /**
  * multi_compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#multi_compute DashboardV2#multi_compute}
  */
  readonly multiCompute?: DashboardV2WidgetHostmapDefinitionRequestFillLogQueryMultiCompute[] | cdktn.IResolvable;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillLogQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillLogQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillLogQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillLogQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillProcessQuery {
  /**
  * A list of processes.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#filter_by DashboardV2#filter_by}
  */
  readonly filterBy?: string[];
  /**
  * The max number of items in the filter list.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#limit DashboardV2#limit}
  */
  readonly limit?: number;
  /**
  * Your chosen metric.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric: string;
  /**
  * Your chosen search term.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#search_by DashboardV2#search_by}
  */
  readonly searchBy?: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillProcessQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestProcessQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillProcessQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestProcessQueryToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillProcessQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestProcessQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillProcessQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestProcessQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillQueryApmDependencyStatsQuery {
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#cross_org_uuids DashboardV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for APM Dependency Stats queries. Valid values are `apm_dependency_stats`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * APM environment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#env DashboardV2#env}
  */
  readonly env: string;
  /**
  * Determines whether stats for upstream or downstream dependencies should be queried.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#is_upstream DashboardV2#is_upstream}
  */
  readonly isUpstream?: boolean | cdktn.IResolvable;
  /**
  * The name of query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name: string;
  /**
  * Name of operation on service.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#operation_name DashboardV2#operation_name}
  */
  readonly operationName: string;
  /**
  * The name of the second primary tag used within APM; required when `primary_tag_value` is specified. See https://docs.datadoghq.com/tracing/guide/setting_primary_tags_to_scope/#add-a-second-primary-tag-in-datadog.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#primary_tag_name DashboardV2#primary_tag_name}
  */
  readonly primaryTagName?: string;
  /**
  * Filter APM data by the second primary tag. `primary_tag_name` must also be specified.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#primary_tag_value DashboardV2#primary_tag_value}
  */
  readonly primaryTagValue?: string;
  /**
  * APM resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#resource_name DashboardV2#resource_name}
  */
  readonly resourceName: string;
  /**
  * APM service.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#service DashboardV2#service}
  */
  readonly service: string;
  /**
  * APM statistic. Valid values are `avg_duration`, `avg_root_duration`, `avg_spans_per_trace`, `error_rate`, `pct_exec_time`, `pct_of_traces`, `total_traces_count`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#stat DashboardV2#stat}
  */
  readonly stat: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryApmDependencyStatsQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryApmDependencyStatsQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryApmDependencyStatsQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryApmDependencyStatsQueryToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryApmDependencyStatsQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryApmDependencyStatsQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryApmDependencyStatsQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryApmDependencyStatsQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillQueryApmMetricsQuery {
  /**
  * The data source for APM metrics queries. Valid values are `apm_metrics`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * Optional fields to group the query results by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#group_by DashboardV2#group_by}
  */
  readonly groupBy?: string[];
  /**
  * Name of this query to use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name: string;
  /**
  * Optional operation mode used to aggregate across operation names.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#operation_mode DashboardV2#operation_mode}
  */
  readonly operationMode?: string;
  /**
  * Name of the operation on the service. If omitted, the primary operation name is used.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#operation_name DashboardV2#operation_name}
  */
  readonly operationName?: string;
  /**
  * Tags to query for a specific downstream entity, such as `peer.service` or `peer.db_instance`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#peer_tags DashboardV2#peer_tags}
  */
  readonly peerTags?: string[];
  /**
  * Additional filters for the query using metrics query syntax.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#query_filter DashboardV2#query_filter}
  */
  readonly queryFilter?: string;
  /**
  * The hash of a specific resource to filter by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#resource_hash DashboardV2#resource_hash}
  */
  readonly resourceHash?: string;
  /**
  * The full name of a specific resource to filter by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#resource_name DashboardV2#resource_name}
  */
  readonly resourceName?: string;
  /**
  * APM service name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#service DashboardV2#service}
  */
  readonly service?: string;
  /**
  * The relationship between the span, its parents, and its children in a trace. Valid values are `consumer`, `server`, `client`, `producer`, `internal`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#span_kind DashboardV2#span_kind}
  */
  readonly spanKind?: string;
  /**
  * APM metric stat name. Valid values are `errors`, `error_rate`, `errors_per_second`, `latency_avg`, `latency_max`, `latency_p50`, `latency_p75`, `latency_p90`, `latency_p95`, `latency_p99`, `latency_p999`, `latency_distribution`, `hits`, `hits_per_second`, `total_time`, `apdex`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#stat DashboardV2#stat}
  */
  readonly stat: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryApmMetricsQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryApmMetricsQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryApmMetricsQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryApmMetricsQueryToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryApmMetricsQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryApmMetricsQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryApmMetricsQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryApmMetricsQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillQueryApmResourceStatsQuery {
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#cross_org_uuids DashboardV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for APM Resource Stats queries. Valid values are `apm_resource_stats`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * APM environment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#env DashboardV2#env}
  */
  readonly env: string;
  /**
  * Array of fields to group results by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#group_by DashboardV2#group_by}
  */
  readonly groupBy?: string[];
  /**
  * The name of query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name: string;
  /**
  * Name of operation on service.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#operation_name DashboardV2#operation_name}
  */
  readonly operationName?: string;
  /**
  * The name of the second primary tag used within APM; required when `primary_tag_value` is specified. See https://docs.datadoghq.com/tracing/guide/setting_primary_tags_to_scope/#add-a-second-primary-tag-in-datadog.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#primary_tag_name DashboardV2#primary_tag_name}
  */
  readonly primaryTagName?: string;
  /**
  * Filter APM data by the second primary tag. `primary_tag_name` must also be specified.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#primary_tag_value DashboardV2#primary_tag_value}
  */
  readonly primaryTagValue?: string;
  /**
  * APM resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#resource_name DashboardV2#resource_name}
  */
  readonly resourceName?: string;
  /**
  * APM service.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#service DashboardV2#service}
  */
  readonly service: string;
  /**
  * APM statistic. Valid values are `errors`, `error_rate`, `hits`, `latency_avg`, `latency_distribution`, `latency_max`, `latency_p50`, `latency_p75`, `latency_p90`, `latency_p95`, `latency_p99`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#stat DashboardV2#stat}
  */
  readonly stat: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryApmResourceStatsQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryApmResourceStatsQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryApmResourceStatsQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryApmResourceStatsQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillQueryCloudCostQuery {
  /**
  * The aggregation methods available for cloud cost queries. Valid values are `avg`, `min`, `max`, `sum`, `last`, `area`, `l2norm`, `percentile`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#aggregator DashboardV2#aggregator}
  */
  readonly aggregator?: string;
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#cross_org_uuids DashboardV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for cloud cost queries. Valid values are `cloud_cost`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * The name of the query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name: string;
  /**
  * Query for Cloud Cost data.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryCloudCostQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryCloudCostQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryCloudCostQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryCloudCostQueryToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryCloudCostQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryCloudCostQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryCloudCostQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryCloudCostQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillQueryEventQueryCompute {
  /**
  * The aggregation methods for event platform queries. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * A time interval in milliseconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#interval DashboardV2#interval}
  */
  readonly interval?: number;
  /**
  * The measurable attribute to compute.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric?: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryEventQueryComputeToTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestFillQueryEventQueryCompute | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryComputeToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryEventQueryComputeToHclTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestFillQueryEventQueryCompute | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryComputeToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillQueryEventQueryGroupBySort {
  /**
  * The aggregation methods for the event platform queries. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The metric used for sorting group by results.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric?: string;
  /**
  * Direction of sort. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#order DashboardV2#order}
  */
  readonly order?: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryEventQueryGroupBySortToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryEventQueryGroupBySort): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryEventQueryGroupBySortToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryEventQueryGroupBySort): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillQueryEventQueryGroupBy {
  /**
  * The event facet.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet: string;
  /**
  * The number of groups to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#limit DashboardV2#limit}
  */
  readonly limit?: number;
  /**
  * sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#sort DashboardV2#sort}
  */
  readonly sort?: DashboardV2WidgetHostmapDefinitionRequestFillQueryEventQueryGroupBySort;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryEventQueryGroupByToTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestFillQueryEventQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupByToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryEventQueryGroupByToHclTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestFillQueryEventQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupByToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillQueryEventQueryGroupByFieldsSort {
  /**
  * The aggregation methods for the event platform queries. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The metric used for sorting group by results.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric?: string;
  /**
  * Direction of sort. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#order DashboardV2#order}
  */
  readonly order?: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryEventQueryGroupByFieldsSortToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryEventQueryGroupByFieldsSort): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryEventQueryGroupByFieldsSortToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryEventQueryGroupByFieldsSort): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillQueryEventQueryGroupByFields {
  /**
  * List of event facets to group by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#fields DashboardV2#fields}
  */
  readonly fields: string[];
  /**
  * The number of groups to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#limit DashboardV2#limit}
  */
  readonly limit?: number;
  /**
  * sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#sort DashboardV2#sort}
  */
  readonly sort?: DashboardV2WidgetHostmapDefinitionRequestFillQueryEventQueryGroupByFieldsSort;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryEventQueryGroupByFieldsToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryEventQueryGroupByFields): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryEventQueryGroupByFieldsToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryEventQueryGroupByFields): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillQueryEventQuerySearch {
  /**
  * The events search string.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryEventQuerySearchToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryEventQuerySearch): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryEventQuerySearchToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryEventQuerySearch): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillQueryEventQuery {
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#cross_org_uuids DashboardV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for event platform-based queries. Valid values are `logs`, `spans`, `network`, `network_device_flows`, `rum`, `security_signals`, `profiles`, `audit`, `events`, `ci_tests`, `ci_pipelines`, `incident_analytics`, `product_analytics`, `on_call_events`, `errors`, `llm_observability`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * An array of index names to query in the stream. Omit or use `[]` to query all indexes at once.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#indexes DashboardV2#indexes}
  */
  readonly indexes?: string[];
  /**
  * The name of query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name: string;
  /**
  * Option for storage location. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#storage DashboardV2#storage}
  */
  readonly storage?: string;
  /**
  * compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#compute DashboardV2#compute}
  */
  readonly compute: DashboardV2WidgetHostmapDefinitionRequestFillQueryEventQueryCompute[] | cdktn.IResolvable;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#group_by DashboardV2#group_by}
  */
  readonly groupBy?: DashboardV2WidgetHostmapDefinitionRequestFillQueryEventQueryGroupBy[] | cdktn.IResolvable;
  /**
  * group_by_fields block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#group_by_fields DashboardV2#group_by_fields}
  */
  readonly groupByFields?: DashboardV2WidgetHostmapDefinitionRequestFillQueryEventQueryGroupByFields;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#search DashboardV2#search}
  */
  readonly search?: DashboardV2WidgetHostmapDefinitionRequestFillQueryEventQuerySearch;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryEventQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryEventQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryEventQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryEventQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillQueryMetricQuery {
  /**
  * The aggregation methods available for metrics queries. Valid values are `avg`, `min`, `max`, `sum`, `last`, `area`, `l2norm`, `percentile`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#aggregator DashboardV2#aggregator}
  */
  readonly aggregator?: string;
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#cross_org_uuids DashboardV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for metrics queries. Defaults to `"metrics"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource?: string;
  /**
  * The name of the query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name: string;
  /**
  * The metrics query definition.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query: string;
  /**
  * Semantic mode for metrics queries. This determines how metrics from different sources are combined or displayed. Valid values are `combined`, `native`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#semantic_mode DashboardV2#semantic_mode}
  */
  readonly semanticMode?: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryMetricQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryMetricQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryMetricQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryMetricQueryToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryMetricQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryMetricQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryMetricQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryMetricQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillQueryProcessQuery {
  /**
  * The aggregation methods available for metrics queries. Valid values are `avg`, `min`, `max`, `sum`, `last`, `area`, `l2norm`, `percentile`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#aggregator DashboardV2#aggregator}
  */
  readonly aggregator?: string;
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#cross_org_uuids DashboardV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for process queries. Valid values are `process`, `container`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * Whether to normalize the CPU percentages.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#is_normalized_cpu DashboardV2#is_normalized_cpu}
  */
  readonly isNormalizedCpu?: boolean | cdktn.IResolvable;
  /**
  * The number of hits to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#limit DashboardV2#limit}
  */
  readonly limit?: number;
  /**
  * The process metric name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric: string;
  /**
  * The name of query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name: string;
  /**
  * The direction of the sort. Valid values are `asc`, `desc`. Defaults to `"desc"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#sort DashboardV2#sort}
  */
  readonly sort?: string;
  /**
  * An array of tags to filter by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#tag_filters DashboardV2#tag_filters}
  */
  readonly tagFilters?: string[];
  /**
  * The text to use as a filter.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#text_filter DashboardV2#text_filter}
  */
  readonly textFilter?: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryProcessQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryProcessQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryProcessQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryProcessQueryToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryProcessQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryProcessQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryProcessQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryProcessQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryAudienceFiltersAccount {
  /**
  * The name of the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name?: string;
  /**
  * The query string for the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query?: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryAudienceFiltersAccountToTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryAudienceFiltersAccount | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryAudienceFiltersAccountToHclTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryAudienceFiltersAccount | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryAudienceFiltersSegment {
  /**
  * The name of the segment subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name?: string;
  /**
  * The unique identifier of the segment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#segment_id DashboardV2#segment_id}
  */
  readonly segmentId?: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryAudienceFiltersSegmentToTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryAudienceFiltersSegment | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryAudienceFiltersSegmentToHclTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryAudienceFiltersSegment | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryAudienceFiltersUser {
  /**
  * The name of the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name?: string;
  /**
  * The query string for the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query?: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryAudienceFiltersUserToTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryAudienceFiltersUser | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryAudienceFiltersUserToHclTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryAudienceFiltersUser | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryAudienceFilters {
  /**
  * An optional filter condition applied to the audience subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#filter_condition DashboardV2#filter_condition}
  */
  readonly filterCondition?: string;
  /**
  * account block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#account DashboardV2#account}
  */
  readonly account?: DashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryAudienceFiltersAccount[] | cdktn.IResolvable;
  /**
  * segment block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#segment DashboardV2#segment}
  */
  readonly segment?: DashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryAudienceFiltersSegment[] | cdktn.IResolvable;
  /**
  * user block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#user DashboardV2#user}
  */
  readonly user?: DashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryAudienceFiltersUser[] | cdktn.IResolvable;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryAudienceFiltersToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryAudienceFilters): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryAudienceFiltersToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryAudienceFilters): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryComputeRollup {
  /**
  * Alignment of the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#alignment DashboardV2#alignment}
  */
  readonly alignment?: string;
  /**
  * Quantity of the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#quantity DashboardV2#quantity}
  */
  readonly quantity?: number;
  /**
  * Timezone for the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#timezone DashboardV2#timezone}
  */
  readonly timezone?: string;
  /**
  * Type of calendar interval. Valid values are `day`, `week`, `month`, `year`, `quarter`, `minute`, `hour`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#type DashboardV2#type}
  */
  readonly type: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryComputeRollupToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryComputeRollup): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryComputeRollupToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryComputeRollup): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryCompute {
  /**
  * Aggregation method for the Product Analytics Extended query. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * Fixed-width time bucket interval in milliseconds. Mutually exclusive with `rollup`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#interval DashboardV2#interval}
  */
  readonly interval?: number;
  /**
  * Measurable attribute to compute.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric?: string;
  /**
  * Name of the compute for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name?: string;
  /**
  * rollup block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#rollup DashboardV2#rollup}
  */
  readonly rollup?: DashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryComputeRollup;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryComputeToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryCompute): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryComputeToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryCompute): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryGroupBySort {
  /**
  * The aggregation methods for the event platform queries. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The metric used for sorting group by results.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric?: string;
  /**
  * Direction of sort. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#order DashboardV2#order}
  */
  readonly order?: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryGroupBySortToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryGroupBySort): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryGroupBySortToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryGroupBySort): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryGroupBy {
  /**
  * Facet name to group by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet: string;
  /**
  * Maximum number of groups to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#limit DashboardV2#limit}
  */
  readonly limit?: number;
  /**
  * Whether to exclude events missing the group-by facet.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#should_exclude_missing DashboardV2#should_exclude_missing}
  */
  readonly shouldExcludeMissing?: boolean | cdktn.IResolvable;
  /**
  * sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#sort DashboardV2#sort}
  */
  readonly sort?: DashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryGroupBySort;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryGroupByToTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryGroupByToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryGroupByToHclTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryGroupByToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryQuerySearch {
  /**
  * Product Analytics event search query used to filter views or actions.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryQuerySearchToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryQuerySearch): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryQuerySearchToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryQuerySearch): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryQuery {
  /**
  * Data source for the Product Analytics event query. Valid values are `product_analytics`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#search DashboardV2#search}
  */
  readonly search: DashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryQuerySearch;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryQueryToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryQuery): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryQueryToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryQuery): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQuery {
  /**
  * Data source for Product Analytics Extended queries. Valid values are `product_analytics_extended`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * Event indexes to query. Use `*` to query all indexes.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#indexes DashboardV2#indexes}
  */
  readonly indexes?: string[];
  /**
  * Name of the query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name: string;
  /**
  * audience_filters block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#audience_filters DashboardV2#audience_filters}
  */
  readonly audienceFilters?: DashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryAudienceFilters;
  /**
  * compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#compute DashboardV2#compute}
  */
  readonly compute: DashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryCompute;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#group_by DashboardV2#group_by}
  */
  readonly groupBy?: DashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryGroupBy[] | cdktn.IResolvable;
  /**
  * query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query: DashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryQuery;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQueryCompute {
  /**
  * Aggregation for the retention query, including standard event aggregations and `pcNN` percentiles.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * Metric for the retention computation. Valid values are `__dd.retention`, `__dd.retention_rate`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQueryComputeToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryComputeOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQueryCompute): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryComputeToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQueryComputeToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryComputeOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQueryCompute): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryComputeToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQueryGroupBySort {
  /**
  * Sort order for retention group by results. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#order DashboardV2#order}
  */
  readonly order?: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQueryGroupBySortToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryGroupBySortOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQueryGroupBySort): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryGroupBySortToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQueryGroupBySortToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryGroupBySortOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQueryGroupBySort): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryGroupBySortToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQueryGroupBy {
  /**
  * Facet to group by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet: string;
  /**
  * Maximum number of groups.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#limit DashboardV2#limit}
  */
  readonly limit?: number;
  /**
  * Whether to exclude missing values.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#should_exclude_missing DashboardV2#should_exclude_missing}
  */
  readonly shouldExcludeMissing?: boolean | cdktn.IResolvable;
  /**
  * Source field for the retention group by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#source DashboardV2#source}
  */
  readonly source?: string;
  /**
  * Target for the retention group by. Valid values are `cohort`, `return_period`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#target DashboardV2#target}
  */
  readonly target: string;
  /**
  * sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#sort DashboardV2#sort}
  */
  readonly sort?: DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQueryGroupBySort;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQueryGroupByToTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryGroupByToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQueryGroupByToHclTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryGroupByToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchCohortCriteriaBaseQuerySearch {
  /**
  * Product Analytics event search query used to filter views or actions.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchCohortCriteriaBaseQuerySearchToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchCohortCriteriaBaseQuerySearch): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchCohortCriteriaBaseQuerySearchToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchCohortCriteriaBaseQuerySearch): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchCohortCriteriaBaseQuery {
  /**
  * Data source for the Product Analytics event query. Valid values are `product_analytics`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#search DashboardV2#search}
  */
  readonly search: DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchCohortCriteriaBaseQuerySearch;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchCohortCriteriaBaseQueryToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchCohortCriteriaBaseQuery): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchCohortCriteriaBaseQueryToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchCohortCriteriaBaseQuery): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchCohortCriteriaTimeIntervalValue {
  /**
  * Alignment of the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#alignment DashboardV2#alignment}
  */
  readonly alignment?: string;
  /**
  * Quantity of the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#quantity DashboardV2#quantity}
  */
  readonly quantity?: number;
  /**
  * Timezone for the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#timezone DashboardV2#timezone}
  */
  readonly timezone?: string;
  /**
  * Type of calendar interval. Valid values are `day`, `week`, `month`, `year`, `quarter`, `minute`, `hour`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#type DashboardV2#type}
  */
  readonly type: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchCohortCriteriaTimeIntervalValueToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchCohortCriteriaTimeIntervalValue): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchCohortCriteriaTimeIntervalValueToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchCohortCriteriaTimeIntervalValue): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchCohortCriteriaTimeInterval {
  /**
  * Type of cohort time interval. Valid values are `calendar`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#type DashboardV2#type}
  */
  readonly type: string;
  /**
  * value block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#value DashboardV2#value}
  */
  readonly value: DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchCohortCriteriaTimeIntervalValue;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchCohortCriteriaTimeIntervalToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchCohortCriteriaTimeInterval): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchCohortCriteriaTimeIntervalToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchCohortCriteriaTimeInterval): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchCohortCriteria {
  /**
  * base_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#base_query DashboardV2#base_query}
  */
  readonly baseQuery: DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchCohortCriteriaBaseQuery;
  /**
  * time_interval block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#time_interval DashboardV2#time_interval}
  */
  readonly timeInterval: DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchCohortCriteriaTimeInterval;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchCohortCriteriaToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchCohortCriteria): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchCohortCriteriaToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchCohortCriteria): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchFiltersAudienceFiltersAccount {
  /**
  * The name of the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name?: string;
  /**
  * The query string for the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query?: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchFiltersAudienceFiltersAccountToTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchFiltersAudienceFiltersAccount | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchFiltersAudienceFiltersAccountToHclTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchFiltersAudienceFiltersAccount | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchFiltersAudienceFiltersSegment {
  /**
  * The name of the segment subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name?: string;
  /**
  * The unique identifier of the segment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#segment_id DashboardV2#segment_id}
  */
  readonly segmentId?: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchFiltersAudienceFiltersSegmentToTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchFiltersAudienceFiltersSegment | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchFiltersAudienceFiltersSegmentToHclTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchFiltersAudienceFiltersSegment | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchFiltersAudienceFiltersUser {
  /**
  * The name of the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name?: string;
  /**
  * The query string for the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query?: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchFiltersAudienceFiltersUserToTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchFiltersAudienceFiltersUser | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchFiltersAudienceFiltersUserToHclTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchFiltersAudienceFiltersUser | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchFiltersAudienceFilters {
  /**
  * An optional filter condition applied to the audience subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#filter_condition DashboardV2#filter_condition}
  */
  readonly filterCondition?: string;
  /**
  * account block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#account DashboardV2#account}
  */
  readonly account?: DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchFiltersAudienceFiltersAccount[] | cdktn.IResolvable;
  /**
  * segment block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#segment DashboardV2#segment}
  */
  readonly segment?: DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchFiltersAudienceFiltersSegment[] | cdktn.IResolvable;
  /**
  * user block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#user DashboardV2#user}
  */
  readonly user?: DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchFiltersAudienceFiltersUser[] | cdktn.IResolvable;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchFiltersAudienceFiltersToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchFiltersAudienceFilters): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchFiltersAudienceFiltersToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchFiltersAudienceFilters): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchFilters {
  /**
  * String filter for the retention query.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#string_filter DashboardV2#string_filter}
  */
  readonly stringFilter?: string;
  /**
  * audience_filters block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#audience_filters DashboardV2#audience_filters}
  */
  readonly audienceFilters?: DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchFiltersAudienceFilters;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchFiltersToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryFiltersOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchFilters): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchFiltersToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryFiltersOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchFilters): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchReturnCriteriaBaseQuerySearch {
  /**
  * Product Analytics event search query used to filter views or actions.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchReturnCriteriaBaseQuerySearchToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchReturnCriteriaBaseQuerySearch): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchReturnCriteriaBaseQuerySearchToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchReturnCriteriaBaseQuerySearch): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchReturnCriteriaBaseQuery {
  /**
  * Data source for the Product Analytics event query. Valid values are `product_analytics`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#search DashboardV2#search}
  */
  readonly search: DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchReturnCriteriaBaseQuerySearch;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchReturnCriteriaBaseQueryToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchReturnCriteriaBaseQuery): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchReturnCriteriaBaseQueryToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchReturnCriteriaBaseQuery): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchReturnCriteriaTimeInterval {
  /**
  * Type of return interval. Valid values are `fixed`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#type DashboardV2#type}
  */
  readonly type: string;
  /**
  * Unit of the return interval. Valid values are `day`, `week`, `month`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#unit DashboardV2#unit}
  */
  readonly unit: string;
  /**
  * Value of the return interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#value DashboardV2#value}
  */
  readonly value: number;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchReturnCriteriaTimeIntervalToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchReturnCriteriaTimeInterval): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchReturnCriteriaTimeIntervalToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchReturnCriteriaTimeInterval): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchReturnCriteria {
  /**
  * base_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#base_query DashboardV2#base_query}
  */
  readonly baseQuery: DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchReturnCriteriaBaseQuery;
  /**
  * time_interval block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#time_interval DashboardV2#time_interval}
  */
  readonly timeInterval?: DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchReturnCriteriaTimeInterval;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchReturnCriteriaToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchReturnCriteria): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchReturnCriteriaToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchReturnCriteria): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearch {
  /**
  * Entity tracked for retention. Valid values are `@usr.id`, `@account.id`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#retention_entity DashboardV2#retention_entity}
  */
  readonly retentionEntity: string;
  /**
  * Condition for counting an entity as returned. Valid values are `conversion_on`, `conversion_on_or_after`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#return_condition DashboardV2#return_condition}
  */
  readonly returnCondition: string;
  /**
  * cohort_criteria block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#cohort_criteria DashboardV2#cohort_criteria}
  */
  readonly cohortCriteria: DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchCohortCriteria;
  /**
  * filters block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#filters DashboardV2#filters}
  */
  readonly filters?: DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchFilters;
  /**
  * return_criteria block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#return_criteria DashboardV2#return_criteria}
  */
  readonly returnCriteria?: DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchReturnCriteria;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearch): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearchToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearch): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuery {
  /**
  * Data source for retention queries. Valid values are `product_analytics_retention`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * Name of the query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name: string;
  /**
  * compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#compute DashboardV2#compute}
  */
  readonly compute: DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQueryCompute;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#group_by DashboardV2#group_by}
  */
  readonly groupBy?: DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQueryGroupBy[] | cdktn.IResolvable;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#search DashboardV2#search}
  */
  readonly search: DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuerySearch;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryRetentionQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryRetentionQueryToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryRetentionQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryRetentionQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillQuerySloQuery {
  /**
  * Additional filters applied to the SLO query.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#additional_query_filters DashboardV2#additional_query_filters}
  */
  readonly additionalQueryFilters?: string;
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#cross_org_uuids DashboardV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for SLO queries. Valid values are `slo`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * Group mode to query measures. Valid values are `overall`, `components`. Defaults to `"overall"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#group_mode DashboardV2#group_mode}
  */
  readonly groupMode?: string;
  /**
  * SLO measures queries. Valid values are `good_events`, `bad_events`, `good_minutes`, `bad_minutes`, `slo_status`, `error_budget_remaining`, `burn_rate`, `error_budget_burndown`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#measure DashboardV2#measure}
  */
  readonly measure: string;
  /**
  * The name of query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name?: string;
  /**
  * ID of an SLO to query measures.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#slo_id DashboardV2#slo_id}
  */
  readonly sloId: string;
  /**
  * type of the SLO to query. Valid values are `metric`, `monitor`, `time_slice`. Defaults to `"metric"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#slo_query_type DashboardV2#slo_query_type}
  */
  readonly sloQueryType?: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQuerySloQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQuerySloQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQuerySloQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQuerySloQueryToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQuerySloQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQuerySloQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQuerySloQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQuerySloQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQueryComputeTarget {
  /**
  * End node of the target range.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#end DashboardV2#end}
  */
  readonly end?: string;
  /**
  * Start node of the target range.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#start DashboardV2#start}
  */
  readonly start?: string;
  /**
  * Target type.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#type DashboardV2#type}
  */
  readonly type: string;
  /**
  * Target node value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#value DashboardV2#value}
  */
  readonly value?: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQueryComputeTargetToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQueryComputeTarget): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQueryComputeTargetToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQueryComputeTarget): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQueryCompute {
  /**
  * Aggregation method for the User Journey query. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * Time bucket interval in milliseconds for timeseries queries.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#interval DashboardV2#interval}
  */
  readonly interval?: number;
  /**
  * Metric for the User Journey computation. Valid values are `__dd.conversion`, `__dd.conversion_rate`, `__dd.time_to_convert`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric?: string;
  /**
  * target block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#target DashboardV2#target}
  */
  readonly target?: DashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQueryComputeTarget;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQueryComputeToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQueryCompute): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQueryComputeToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQueryCompute): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQueryGroupBySort {
  /**
  * The aggregation methods for the event platform queries. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The metric used for sorting group by results.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric?: string;
  /**
  * Direction of sort. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#order DashboardV2#order}
  */
  readonly order?: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQueryGroupBySortToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQueryGroupBySort): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQueryGroupBySortToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQueryGroupBySort): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQueryGroupByTarget {
  /**
  * End node of the target range.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#end DashboardV2#end}
  */
  readonly end?: string;
  /**
  * Start node of the target range.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#start DashboardV2#start}
  */
  readonly start?: string;
  /**
  * Target type.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#type DashboardV2#type}
  */
  readonly type: string;
  /**
  * Target node value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#value DashboardV2#value}
  */
  readonly value?: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQueryGroupByTargetToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQueryGroupByTarget): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQueryGroupByTargetToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQueryGroupByTarget): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQueryGroupBy {
  /**
  * Facet name to group by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet: string;
  /**
  * Maximum number of groups to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#limit DashboardV2#limit}
  */
  readonly limit?: number;
  /**
  * Whether to exclude events missing the group-by facet.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#should_exclude_missing DashboardV2#should_exclude_missing}
  */
  readonly shouldExcludeMissing?: boolean | cdktn.IResolvable;
  /**
  * sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#sort DashboardV2#sort}
  */
  readonly sort?: DashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQueryGroupBySort;
  /**
  * target block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#target DashboardV2#target}
  */
  readonly target?: DashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQueryGroupByTarget;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQueryGroupByToTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryGroupByToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQueryGroupByToHclTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryGroupByToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQuerySearchFiltersAudienceFiltersAccount {
  /**
  * The name of the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name?: string;
  /**
  * The query string for the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query?: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQuerySearchFiltersAudienceFiltersAccountToTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQuerySearchFiltersAudienceFiltersAccount | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQuerySearchFiltersAudienceFiltersAccountToHclTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQuerySearchFiltersAudienceFiltersAccount | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQuerySearchFiltersAudienceFiltersSegment {
  /**
  * The name of the segment subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name?: string;
  /**
  * The unique identifier of the segment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#segment_id DashboardV2#segment_id}
  */
  readonly segmentId?: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQuerySearchFiltersAudienceFiltersSegmentToTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQuerySearchFiltersAudienceFiltersSegment | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQuerySearchFiltersAudienceFiltersSegmentToHclTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQuerySearchFiltersAudienceFiltersSegment | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQuerySearchFiltersAudienceFiltersUser {
  /**
  * The name of the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name?: string;
  /**
  * The query string for the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query?: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQuerySearchFiltersAudienceFiltersUserToTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQuerySearchFiltersAudienceFiltersUser | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQuerySearchFiltersAudienceFiltersUserToHclTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQuerySearchFiltersAudienceFiltersUser | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQuerySearchFiltersAudienceFilters {
  /**
  * An optional filter condition applied to the audience subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#filter_condition DashboardV2#filter_condition}
  */
  readonly filterCondition?: string;
  /**
  * account block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#account DashboardV2#account}
  */
  readonly account?: DashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQuerySearchFiltersAudienceFiltersAccount[] | cdktn.IResolvable;
  /**
  * segment block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#segment DashboardV2#segment}
  */
  readonly segment?: DashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQuerySearchFiltersAudienceFiltersSegment[] | cdktn.IResolvable;
  /**
  * user block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#user DashboardV2#user}
  */
  readonly user?: DashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQuerySearchFiltersAudienceFiltersUser[] | cdktn.IResolvable;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQuerySearchFiltersAudienceFiltersToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQuerySearchFiltersAudienceFilters): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQuerySearchFiltersAudienceFiltersToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQuerySearchFiltersAudienceFilters): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQuerySearchFiltersGraphFilterTarget {
  /**
  * End node of the target range.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#end DashboardV2#end}
  */
  readonly end?: string;
  /**
  * Start node of the target range.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#start DashboardV2#start}
  */
  readonly start?: string;
  /**
  * Target type.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#type DashboardV2#type}
  */
  readonly type: string;
  /**
  * Target node value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#value DashboardV2#value}
  */
  readonly value?: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQuerySearchFiltersGraphFilterTargetToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQuerySearchFiltersGraphFilterTarget): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQuerySearchFiltersGraphFilterTargetToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQuerySearchFiltersGraphFilterTarget): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQuerySearchFiltersGraphFilter {
  /**
  * Graph filter name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name?: string;
  /**
  * Graph filter operator.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#operator DashboardV2#operator}
  */
  readonly operator?: string;
  /**
  * Graph filter value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#value DashboardV2#value}
  */
  readonly value?: number;
  /**
  * target block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#target DashboardV2#target}
  */
  readonly target?: DashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQuerySearchFiltersGraphFilterTarget;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQuerySearchFiltersGraphFilterToTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQuerySearchFiltersGraphFilter | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQuerySearchFiltersGraphFilterToHclTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQuerySearchFiltersGraphFilter | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQuerySearchFilters {
  /**
  * String filter for the user journey search.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#string_filter DashboardV2#string_filter}
  */
  readonly stringFilter?: string;
  /**
  * audience_filters block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#audience_filters DashboardV2#audience_filters}
  */
  readonly audienceFilters?: DashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQuerySearchFiltersAudienceFilters;
  /**
  * graph_filter block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#graph_filter DashboardV2#graph_filter}
  */
  readonly graphFilter?: DashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQuerySearchFiltersGraphFilter[] | cdktn.IResolvable;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQuerySearchFiltersToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQuerySearchFilters): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQuerySearchFiltersToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQuerySearchFilters): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQuerySearchJoinKeys {
  /**
  * Primary join key.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#primary DashboardV2#primary}
  */
  readonly primary: string;
  /**
  * Secondary join keys.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#secondary DashboardV2#secondary}
  */
  readonly secondary?: string[];
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQuerySearchJoinKeysToTerraform(struct?: DashboardV2WidgetSankeyDefinitionRequestRumRequestQueryJoinKeysOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQuerySearchJoinKeys): any {
  return dashboardV2WidgetSankeyDefinitionRequestRumRequestQueryJoinKeysToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQuerySearchJoinKeysToHclTerraform(struct?: DashboardV2WidgetSankeyDefinitionRequestRumRequestQueryJoinKeysOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQuerySearchJoinKeys): any {
  return dashboardV2WidgetSankeyDefinitionRequestRumRequestQueryJoinKeysToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQuerySearch {
  /**
  * Expression describing the journey between nodes.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#expression DashboardV2#expression}
  */
  readonly expression: string;
  /**
  * JSON object mapping journey node names to Product Analytics base queries.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#node_objects DashboardV2#node_objects}
  */
  readonly nodeObjects: string;
  /**
  * JSON object mapping journey step names to display aliases.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#step_aliases DashboardV2#step_aliases}
  */
  readonly stepAliases?: string;
  /**
  * filters block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#filters DashboardV2#filters}
  */
  readonly filters?: DashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQuerySearchFilters;
  /**
  * join_keys block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#join_keys DashboardV2#join_keys}
  */
  readonly joinKeys?: DashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQuerySearchJoinKeys;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQuerySearchToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQuerySearch): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQuerySearchToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQuerySearch): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQuery {
  /**
  * Data source for User Journey queries. Valid values are `product_analytics_journey`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * Name of the query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name: string;
  /**
  * compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#compute DashboardV2#compute}
  */
  readonly compute: DashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQueryCompute;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#group_by DashboardV2#group_by}
  */
  readonly groupBy?: DashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQueryGroupBy[] | cdktn.IResolvable;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#search DashboardV2#search}
  */
  readonly search: DashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQuerySearch;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillQuery {
  /**
  * apm_dependency_stats_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#apm_dependency_stats_query DashboardV2#apm_dependency_stats_query}
  */
  readonly apmDependencyStatsQuery?: DashboardV2WidgetHostmapDefinitionRequestFillQueryApmDependencyStatsQuery;
  /**
  * apm_metrics_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#apm_metrics_query DashboardV2#apm_metrics_query}
  */
  readonly apmMetricsQuery?: DashboardV2WidgetHostmapDefinitionRequestFillQueryApmMetricsQuery;
  /**
  * apm_resource_stats_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#apm_resource_stats_query DashboardV2#apm_resource_stats_query}
  */
  readonly apmResourceStatsQuery?: DashboardV2WidgetHostmapDefinitionRequestFillQueryApmResourceStatsQuery;
  /**
  * cloud_cost_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#cloud_cost_query DashboardV2#cloud_cost_query}
  */
  readonly cloudCostQuery?: DashboardV2WidgetHostmapDefinitionRequestFillQueryCloudCostQuery;
  /**
  * event_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#event_query DashboardV2#event_query}
  */
  readonly eventQuery?: DashboardV2WidgetHostmapDefinitionRequestFillQueryEventQuery;
  /**
  * metric_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#metric_query DashboardV2#metric_query}
  */
  readonly metricQuery?: DashboardV2WidgetHostmapDefinitionRequestFillQueryMetricQuery;
  /**
  * process_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#process_query DashboardV2#process_query}
  */
  readonly processQuery?: DashboardV2WidgetHostmapDefinitionRequestFillQueryProcessQuery;
  /**
  * product_analytics_extended_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#product_analytics_extended_query DashboardV2#product_analytics_extended_query}
  */
  readonly productAnalyticsExtendedQuery?: DashboardV2WidgetHostmapDefinitionRequestFillQueryProductAnalyticsExtendedQuery;
  /**
  * retention_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#retention_query DashboardV2#retention_query}
  */
  readonly retentionQuery?: DashboardV2WidgetHostmapDefinitionRequestFillQueryRetentionQuery;
  /**
  * slo_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#slo_query DashboardV2#slo_query}
  */
  readonly sloQuery?: DashboardV2WidgetHostmapDefinitionRequestFillQuerySloQuery;
  /**
  * user_journey_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#user_journey_query DashboardV2#user_journey_query}
  */
  readonly userJourneyQuery?: DashboardV2WidgetHostmapDefinitionRequestFillQueryUserJourneyQuery;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryToTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestFillQuery | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillQueryToHclTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestFillQuery | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillRumQueryComputeQuery {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet?: string;
  /**
  * Define the time interval in seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#interval DashboardV2#interval}
  */
  readonly interval?: number;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillRumQueryComputeQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillRumQueryComputeQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillRumQueryComputeQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillRumQueryComputeQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillRumQueryGroupBySortQuery {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet?: string;
  /**
  * Widget sorting methods. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#order DashboardV2#order}
  */
  readonly order: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillRumQueryGroupBySortQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillRumQueryGroupBySortQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillRumQueryGroupBySortQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillRumQueryGroupBySortQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillRumQueryGroupBy {
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet?: string;
  /**
  * The maximum number of items in the group.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#limit DashboardV2#limit}
  */
  readonly limit?: number;
  /**
  * sort_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#sort_query DashboardV2#sort_query}
  */
  readonly sortQuery?: DashboardV2WidgetHostmapDefinitionRequestFillRumQueryGroupBySortQuery;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillRumQueryGroupByToTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestFillRumQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupByToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillRumQueryGroupByToHclTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestFillRumQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupByToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillRumQueryMultiCompute {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet?: string;
  /**
  * Define the time interval in seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#interval DashboardV2#interval}
  */
  readonly interval?: number;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillRumQueryMultiComputeToTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestFillRumQueryMultiCompute | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryMultiComputeToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillRumQueryMultiComputeToHclTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestFillRumQueryMultiCompute | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryMultiComputeToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillRumQuery {
  /**
  * A comma separated-list of index names. Use `*` to query all indexes at once. [Multiple Indexes](https://docs.datadoghq.com/logs/indexes/#multiple-indexes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#index DashboardV2#index}
  */
  readonly index: string;
  /**
  * The search query to use.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#search_query DashboardV2#search_query}
  */
  readonly searchQuery?: string;
  /**
  * compute_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#compute_query DashboardV2#compute_query}
  */
  readonly computeQuery?: DashboardV2WidgetHostmapDefinitionRequestFillRumQueryComputeQuery;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#group_by DashboardV2#group_by}
  */
  readonly groupBy?: DashboardV2WidgetHostmapDefinitionRequestFillRumQueryGroupBy[] | cdktn.IResolvable;
  /**
  * multi_compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#multi_compute DashboardV2#multi_compute}
  */
  readonly multiCompute?: DashboardV2WidgetHostmapDefinitionRequestFillRumQueryMultiCompute[] | cdktn.IResolvable;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillRumQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillRumQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillRumQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillRumQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillSecurityQueryComputeQuery {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet?: string;
  /**
  * Define the time interval in seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#interval DashboardV2#interval}
  */
  readonly interval?: number;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillSecurityQueryComputeQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillSecurityQueryComputeQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillSecurityQueryComputeQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillSecurityQueryComputeQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillSecurityQueryGroupBySortQuery {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet?: string;
  /**
  * Widget sorting methods. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#order DashboardV2#order}
  */
  readonly order: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillSecurityQueryGroupBySortQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillSecurityQueryGroupBySortQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillSecurityQueryGroupBySortQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillSecurityQueryGroupBySortQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillSecurityQueryGroupBy {
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet?: string;
  /**
  * The maximum number of items in the group.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#limit DashboardV2#limit}
  */
  readonly limit?: number;
  /**
  * sort_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#sort_query DashboardV2#sort_query}
  */
  readonly sortQuery?: DashboardV2WidgetHostmapDefinitionRequestFillSecurityQueryGroupBySortQuery;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillSecurityQueryGroupByToTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestFillSecurityQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupByToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillSecurityQueryGroupByToHclTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestFillSecurityQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupByToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillSecurityQueryMultiCompute {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet?: string;
  /**
  * Define the time interval in seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#interval DashboardV2#interval}
  */
  readonly interval?: number;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillSecurityQueryMultiComputeToTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestFillSecurityQueryMultiCompute | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryMultiComputeToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillSecurityQueryMultiComputeToHclTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestFillSecurityQueryMultiCompute | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryMultiComputeToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFillSecurityQuery {
  /**
  * A comma separated-list of index names. Use `*` to query all indexes at once. [Multiple Indexes](https://docs.datadoghq.com/logs/indexes/#multiple-indexes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#index DashboardV2#index}
  */
  readonly index: string;
  /**
  * The search query to use.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#search_query DashboardV2#search_query}
  */
  readonly searchQuery?: string;
  /**
  * compute_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#compute_query DashboardV2#compute_query}
  */
  readonly computeQuery?: DashboardV2WidgetHostmapDefinitionRequestFillSecurityQueryComputeQuery;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#group_by DashboardV2#group_by}
  */
  readonly groupBy?: DashboardV2WidgetHostmapDefinitionRequestFillSecurityQueryGroupBy[] | cdktn.IResolvable;
  /**
  * multi_compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#multi_compute DashboardV2#multi_compute}
  */
  readonly multiCompute?: DashboardV2WidgetHostmapDefinitionRequestFillSecurityQueryMultiCompute[] | cdktn.IResolvable;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillSecurityQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillSecurityQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestFillSecurityQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestFillSecurityQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestFill {
  /**
  * The metric query to use for this widget. **Deprecated.** Use queries and formulas instead.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#q DashboardV2#q}
  */
  readonly q?: string;
  /**
  * apm_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#apm_query DashboardV2#apm_query}
  */
  readonly apmQuery?: DashboardV2WidgetHostmapDefinitionRequestFillApmQuery;
  /**
  * formula block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#formula DashboardV2#formula}
  */
  readonly formula?: DashboardV2WidgetHostmapDefinitionRequestFillFormula[] | cdktn.IResolvable;
  /**
  * log_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#log_query DashboardV2#log_query}
  */
  readonly logQuery?: DashboardV2WidgetHostmapDefinitionRequestFillLogQuery;
  /**
  * process_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#process_query DashboardV2#process_query}
  */
  readonly processQuery?: DashboardV2WidgetHostmapDefinitionRequestFillProcessQuery;
  /**
  * query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query?: DashboardV2WidgetHostmapDefinitionRequestFillQuery[] | cdktn.IResolvable;
  /**
  * rum_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#rum_query DashboardV2#rum_query}
  */
  readonly rumQuery?: DashboardV2WidgetHostmapDefinitionRequestFillRumQuery;
  /**
  * security_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#security_query DashboardV2#security_query}
  */
  readonly securityQuery?: DashboardV2WidgetHostmapDefinitionRequestFillSecurityQuery;
}

export function dashboardV2WidgetHostmapDefinitionRequestFillToTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestFillOutputReference | DashboardV2WidgetHostmapDefinitionRequestFill): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    q: cdktn.stringToTerraform(struct!.q),
    apm_query: dashboardV2WidgetChangeDefinitionRequestApmQueryToTerraform(struct!.apmQuery),
    formula: cdktn.listMapper(dashboardV2WidgetChangeDefinitionRequestFormulaToTerraform, true)(struct!.formula),
    log_query: dashboardV2WidgetChangeDefinitionRequestApmQueryToTerraform(struct!.logQuery),
    process_query: dashboardV2WidgetChangeDefinitionRequestProcessQueryToTerraform(struct!.processQuery),
    query: cdktn.listMapper(dashboardV2WidgetChangeDefinitionRequestQueryToTerraform, true)(struct!.query),
    rum_query: dashboardV2WidgetChangeDefinitionRequestApmQueryToTerraform(struct!.rumQuery),
    security_query: dashboardV2WidgetChangeDefinitionRequestApmQueryToTerraform(struct!.securityQuery),
  }
}


export function dashboardV2WidgetHostmapDefinitionRequestFillToHclTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestFillOutputReference | DashboardV2WidgetHostmapDefinitionRequestFill): any {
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
    apm_query: {
      value: dashboardV2WidgetChangeDefinitionRequestApmQueryToHclTerraform(struct!.apmQuery),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetChangeDefinitionRequestApmQueryList",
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
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DashboardV2WidgetHostmapDefinitionRequestFillOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): DashboardV2WidgetHostmapDefinitionRequestFill | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._q !== undefined) {
      hasAnyValues = true;
      internalValueResult.q = this._q;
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

  public set internalValue(value: DashboardV2WidgetHostmapDefinitionRequestFill | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._q = undefined;
      this._apmQuery.internalValue = undefined;
      this._formula.internalValue = undefined;
      this._logQuery.internalValue = undefined;
      this._processQuery.internalValue = undefined;
      this._query.internalValue = undefined;
      this._rumQuery.internalValue = undefined;
      this._securityQuery.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._q = value.q;
      this._apmQuery.internalValue = value.apmQuery;
      this._formula.internalValue = value.formula;
      this._logQuery.internalValue = value.logQuery;
      this._processQuery.internalValue = value.processQuery;
      this._query.internalValue = value.query;
      this._rumQuery.internalValue = value.rumQuery;
      this._securityQuery.internalValue = value.securityQuery;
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

  // apm_query - computed: false, optional: true, required: false
  private _apmQuery = new DashboardV2WidgetChangeDefinitionRequestApmQueryOutputReference(this, "apm_query");
  public get apmQuery() {
    return this._apmQuery;
  }
  public putApmQuery(value: DashboardV2WidgetHostmapDefinitionRequestFillApmQuery) {
    this._apmQuery.internalValue = value;
  }
  public resetApmQuery() {
    this._apmQuery.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get apmQueryInput(): DashboardV2WidgetHostmapDefinitionRequestFillApmQuery | undefined {
    return this._apmQuery.internalValue;
  }

  // formula - computed: false, optional: true, required: false
  private _formula = new DashboardV2WidgetChangeDefinitionRequestFormulaList(this, "formula", false);
  public get formula() {
    return this._formula;
  }
  public putFormula(value: DashboardV2WidgetHostmapDefinitionRequestFillFormula[] | cdktn.IResolvable) {
    this._formula.internalValue = value;
  }
  public resetFormula() {
    this._formula.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get formulaInput(): DashboardV2WidgetHostmapDefinitionRequestFillFormula[] | cdktn.IResolvable | undefined {
    return this._formula.internalValue;
  }

  // log_query - computed: false, optional: true, required: false
  private _logQuery = new DashboardV2WidgetChangeDefinitionRequestApmQueryOutputReference(this, "log_query");
  public get logQuery() {
    return this._logQuery;
  }
  public putLogQuery(value: DashboardV2WidgetHostmapDefinitionRequestFillLogQuery) {
    this._logQuery.internalValue = value;
  }
  public resetLogQuery() {
    this._logQuery.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get logQueryInput(): DashboardV2WidgetHostmapDefinitionRequestFillLogQuery | undefined {
    return this._logQuery.internalValue;
  }

  // process_query - computed: false, optional: true, required: false
  private _processQuery = new DashboardV2WidgetChangeDefinitionRequestProcessQueryOutputReference(this, "process_query");
  public get processQuery() {
    return this._processQuery;
  }
  public putProcessQuery(value: DashboardV2WidgetHostmapDefinitionRequestFillProcessQuery) {
    this._processQuery.internalValue = value;
  }
  public resetProcessQuery() {
    this._processQuery.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get processQueryInput(): DashboardV2WidgetHostmapDefinitionRequestFillProcessQuery | undefined {
    return this._processQuery.internalValue;
  }

  // query - computed: false, optional: true, required: false
  private _query = new DashboardV2WidgetChangeDefinitionRequestQueryList(this, "query", false);
  public get query() {
    return this._query;
  }
  public putQuery(value: DashboardV2WidgetHostmapDefinitionRequestFillQuery[] | cdktn.IResolvable) {
    this._query.internalValue = value;
  }
  public resetQuery() {
    this._query.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get queryInput(): DashboardV2WidgetHostmapDefinitionRequestFillQuery[] | cdktn.IResolvable | undefined {
    return this._query.internalValue;
  }

  // rum_query - computed: false, optional: true, required: false
  private _rumQuery = new DashboardV2WidgetChangeDefinitionRequestApmQueryOutputReference(this, "rum_query");
  public get rumQuery() {
    return this._rumQuery;
  }
  public putRumQuery(value: DashboardV2WidgetHostmapDefinitionRequestFillRumQuery) {
    this._rumQuery.internalValue = value;
  }
  public resetRumQuery() {
    this._rumQuery.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get rumQueryInput(): DashboardV2WidgetHostmapDefinitionRequestFillRumQuery | undefined {
    return this._rumQuery.internalValue;
  }

  // security_query - computed: false, optional: true, required: false
  private _securityQuery = new DashboardV2WidgetChangeDefinitionRequestApmQueryOutputReference(this, "security_query");
  public get securityQuery() {
    return this._securityQuery;
  }
  public putSecurityQuery(value: DashboardV2WidgetHostmapDefinitionRequestFillSecurityQuery) {
    this._securityQuery.internalValue = value;
  }
  public resetSecurityQuery() {
    this._securityQuery.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get securityQueryInput(): DashboardV2WidgetHostmapDefinitionRequestFillSecurityQuery | undefined {
    return this._securityQuery.internalValue;
  }
}
export interface DashboardV2WidgetHostmapDefinitionRequestGroupBy {
  /**
  * Column name from the entity table, such as `cloud_provider`, `tags`, or `labels`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#column DashboardV2#column}
  */
  readonly column: string;
  /**
  * Key within the column for nested attribute types, such as `service` within `tags`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#key DashboardV2#key}
  */
  readonly key?: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestGroupByToTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestGroupBy | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    column: cdktn.stringToTerraform(struct!.column),
    key: cdktn.stringToTerraform(struct!.key),
  }
}


export function dashboardV2WidgetHostmapDefinitionRequestGroupByToHclTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestGroupBy | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    column: {
      value: cdktn.stringToHclTerraform(struct!.column),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    key: {
      value: cdktn.stringToHclTerraform(struct!.key),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DashboardV2WidgetHostmapDefinitionRequestGroupByOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DashboardV2WidgetHostmapDefinitionRequestGroupBy | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._column !== undefined) {
      hasAnyValues = true;
      internalValueResult.column = this._column;
    }
    if (this._key !== undefined) {
      hasAnyValues = true;
      internalValueResult.key = this._key;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DashboardV2WidgetHostmapDefinitionRequestGroupBy | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._column = undefined;
      this._key = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._column = value.column;
      this._key = value.key;
    }
  }

  // column - computed: false, optional: false, required: true
  private _column?: string; 
  public get column() {
    return this.getStringAttribute('column');
  }
  public set column(value: string) {
    this._column = value;
  }
  // Temporarily expose input value. Use with caution.
  public get columnInput() {
    return this._column;
  }

  // key - computed: false, optional: true, required: false
  private _key?: string; 
  public get key() {
    return this.getStringAttribute('key');
  }
  public set key(value: string) {
    this._key = value;
  }
  public resetKey() {
    this._key = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get keyInput() {
    return this._key;
  }
}

export class DashboardV2WidgetHostmapDefinitionRequestGroupByList extends cdktn.ComplexList {
  public internalValue? : DashboardV2WidgetHostmapDefinitionRequestGroupBy[] | cdktn.IResolvable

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
  public get(index: number): DashboardV2WidgetHostmapDefinitionRequestGroupByOutputReference {
    return new DashboardV2WidgetHostmapDefinitionRequestGroupByOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DashboardV2WidgetHostmapDefinitionRequestProjectionDimensionNumberFormatUnitCanonical {
  /**
  * per unit name. If you want to represent megabytes/s, you set 'unit_name' = 'megabyte' and 'per_unit_name = 'second'
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#per_unit_name DashboardV2#per_unit_name}
  */
  readonly perUnitName?: string;
  /**
  * Unit name. It should be in singular form ('megabyte' and not 'megabytes')
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#unit_name DashboardV2#unit_name}
  */
  readonly unitName?: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestProjectionDimensionNumberFormatUnitCanonicalToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalOutputReference | DashboardV2WidgetHostmapDefinitionRequestProjectionDimensionNumberFormatUnitCanonical): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestProjectionDimensionNumberFormatUnitCanonicalToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalOutputReference | DashboardV2WidgetHostmapDefinitionRequestProjectionDimensionNumberFormatUnitCanonical): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestProjectionDimensionNumberFormatUnitCustom {
  /**
  * Unit label
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#label DashboardV2#label}
  */
  readonly label: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestProjectionDimensionNumberFormatUnitCustomToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomOutputReference | DashboardV2WidgetHostmapDefinitionRequestProjectionDimensionNumberFormatUnitCustom): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestProjectionDimensionNumberFormatUnitCustomToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomOutputReference | DashboardV2WidgetHostmapDefinitionRequestProjectionDimensionNumberFormatUnitCustom): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestProjectionDimensionNumberFormatUnit {
  /**
  * canonical block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#canonical DashboardV2#canonical}
  */
  readonly canonical?: DashboardV2WidgetHostmapDefinitionRequestProjectionDimensionNumberFormatUnitCanonical;
  /**
  * custom block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#custom DashboardV2#custom}
  */
  readonly custom?: DashboardV2WidgetHostmapDefinitionRequestProjectionDimensionNumberFormatUnitCustom;
}

export function dashboardV2WidgetHostmapDefinitionRequestProjectionDimensionNumberFormatUnitToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitOutputReference | DashboardV2WidgetHostmapDefinitionRequestProjectionDimensionNumberFormatUnit): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestProjectionDimensionNumberFormatUnitToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitOutputReference | DashboardV2WidgetHostmapDefinitionRequestProjectionDimensionNumberFormatUnit): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestProjectionDimensionNumberFormatUnitScale {
  /**
  * The name of the unit.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#unit_name DashboardV2#unit_name}
  */
  readonly unitName: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestProjectionDimensionNumberFormatUnitScaleToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleOutputReference | DashboardV2WidgetHostmapDefinitionRequestProjectionDimensionNumberFormatUnitScale): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestProjectionDimensionNumberFormatUnitScaleToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleOutputReference | DashboardV2WidgetHostmapDefinitionRequestProjectionDimensionNumberFormatUnitScale): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestProjectionDimensionNumberFormat {
  /**
  * unit block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#unit DashboardV2#unit}
  */
  readonly unit: DashboardV2WidgetHostmapDefinitionRequestProjectionDimensionNumberFormatUnit;
  /**
  * unit_scale block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#unit_scale DashboardV2#unit_scale}
  */
  readonly unitScale?: DashboardV2WidgetHostmapDefinitionRequestProjectionDimensionNumberFormatUnitScale;
}

export function dashboardV2WidgetHostmapDefinitionRequestProjectionDimensionNumberFormatToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatOutputReference | DashboardV2WidgetHostmapDefinitionRequestProjectionDimensionNumberFormat): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestProjectionDimensionNumberFormatToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatOutputReference | DashboardV2WidgetHostmapDefinitionRequestProjectionDimensionNumberFormat): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestProjectionDimension {
  /**
  * Alias used to label the column instead of its name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#alias DashboardV2#alias}
  */
  readonly alias?: string;
  /**
  * Source column name from the dataset.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#column DashboardV2#column}
  */
  readonly column: string;
  /**
  * Visual dimension driven by the dataset column. Valid values are `node`, `fill`, `size`, `group`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#dimension DashboardV2#dimension}
  */
  readonly dimension: string;
  /**
  * number_format block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#number_format DashboardV2#number_format}
  */
  readonly numberFormat?: DashboardV2WidgetHostmapDefinitionRequestProjectionDimensionNumberFormat;
}

export function dashboardV2WidgetHostmapDefinitionRequestProjectionDimensionToTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestProjectionDimension | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    alias: cdktn.stringToTerraform(struct!.alias),
    column: cdktn.stringToTerraform(struct!.column),
    dimension: cdktn.stringToTerraform(struct!.dimension),
    number_format: dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatToTerraform(struct!.numberFormat),
  }
}


export function dashboardV2WidgetHostmapDefinitionRequestProjectionDimensionToHclTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestProjectionDimension | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    alias: {
      value: cdktn.stringToHclTerraform(struct!.alias),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    column: {
      value: cdktn.stringToHclTerraform(struct!.column),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    dimension: {
      value: cdktn.stringToHclTerraform(struct!.dimension),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    number_format: {
      value: dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatToHclTerraform(struct!.numberFormat),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DashboardV2WidgetHostmapDefinitionRequestProjectionDimensionOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DashboardV2WidgetHostmapDefinitionRequestProjectionDimension | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._alias !== undefined) {
      hasAnyValues = true;
      internalValueResult.alias = this._alias;
    }
    if (this._column !== undefined) {
      hasAnyValues = true;
      internalValueResult.column = this._column;
    }
    if (this._dimension !== undefined) {
      hasAnyValues = true;
      internalValueResult.dimension = this._dimension;
    }
    if (this._numberFormat?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.numberFormat = this._numberFormat?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DashboardV2WidgetHostmapDefinitionRequestProjectionDimension | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._alias = undefined;
      this._column = undefined;
      this._dimension = undefined;
      this._numberFormat.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._alias = value.alias;
      this._column = value.column;
      this._dimension = value.dimension;
      this._numberFormat.internalValue = value.numberFormat;
    }
  }

  // alias - computed: false, optional: true, required: false
  private _alias?: string; 
  public get alias() {
    return this.getStringAttribute('alias');
  }
  public set alias(value: string) {
    this._alias = value;
  }
  public resetAlias() {
    this._alias = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get aliasInput() {
    return this._alias;
  }

  // column - computed: false, optional: false, required: true
  private _column?: string; 
  public get column() {
    return this.getStringAttribute('column');
  }
  public set column(value: string) {
    this._column = value;
  }
  // Temporarily expose input value. Use with caution.
  public get columnInput() {
    return this._column;
  }

  // dimension - computed: false, optional: false, required: true
  private _dimension?: string; 
  public get dimension() {
    return this.getStringAttribute('dimension');
  }
  public set dimension(value: string) {
    this._dimension = value;
  }
  // Temporarily expose input value. Use with caution.
  public get dimensionInput() {
    return this._dimension;
  }

  // number_format - computed: false, optional: true, required: false
  private _numberFormat = new DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatOutputReference(this, "number_format");
  public get numberFormat() {
    return this._numberFormat;
  }
  public putNumberFormat(value: DashboardV2WidgetHostmapDefinitionRequestProjectionDimensionNumberFormat) {
    this._numberFormat.internalValue = value;
  }
  public resetNumberFormat() {
    this._numberFormat.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get numberFormatInput(): DashboardV2WidgetHostmapDefinitionRequestProjectionDimensionNumberFormat | undefined {
    return this._numberFormat.internalValue;
  }
}

export class DashboardV2WidgetHostmapDefinitionRequestProjectionDimensionList extends cdktn.ComplexList {
  public internalValue? : DashboardV2WidgetHostmapDefinitionRequestProjectionDimension[] | cdktn.IResolvable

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
  public get(index: number): DashboardV2WidgetHostmapDefinitionRequestProjectionDimensionOutputReference {
    return new DashboardV2WidgetHostmapDefinitionRequestProjectionDimensionOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DashboardV2WidgetHostmapDefinitionRequestProjection {
  /**
  * Type of the host map projection. Valid values are `hostmap`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#type DashboardV2#type}
  */
  readonly type: string;
  /**
  * dimension block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#dimension DashboardV2#dimension}
  */
  readonly dimension: DashboardV2WidgetHostmapDefinitionRequestProjectionDimension[] | cdktn.IResolvable;
}

export function dashboardV2WidgetHostmapDefinitionRequestProjectionToTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestProjectionOutputReference | DashboardV2WidgetHostmapDefinitionRequestProjection): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    type: cdktn.stringToTerraform(struct!.type),
    dimension: cdktn.listMapper(dashboardV2WidgetHostmapDefinitionRequestProjectionDimensionToTerraform, true)(struct!.dimension),
  }
}


export function dashboardV2WidgetHostmapDefinitionRequestProjectionToHclTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestProjectionOutputReference | DashboardV2WidgetHostmapDefinitionRequestProjection): any {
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
    dimension: {
      value: cdktn.listMapperHcl(dashboardV2WidgetHostmapDefinitionRequestProjectionDimensionToHclTerraform, true)(struct!.dimension),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetHostmapDefinitionRequestProjectionDimensionList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DashboardV2WidgetHostmapDefinitionRequestProjectionOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): DashboardV2WidgetHostmapDefinitionRequestProjection | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._type !== undefined) {
      hasAnyValues = true;
      internalValueResult.type = this._type;
    }
    if (this._dimension?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.dimension = this._dimension?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DashboardV2WidgetHostmapDefinitionRequestProjection | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._type = undefined;
      this._dimension.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._type = value.type;
      this._dimension.internalValue = value.dimension;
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

  // dimension - computed: false, optional: false, required: true
  private _dimension = new DashboardV2WidgetHostmapDefinitionRequestProjectionDimensionList(this, "dimension", false);
  public get dimension() {
    return this._dimension;
  }
  public putDimension(value: DashboardV2WidgetHostmapDefinitionRequestProjectionDimension[] | cdktn.IResolvable) {
    this._dimension.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get dimensionInput() {
    return this._dimension.internalValue;
  }
}
export interface DashboardV2WidgetHostmapDefinitionRequestQuerySortField {
  /**
  * Name of the field to sort on.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name: string;
  /**
  * Sort direction for the field. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#order DashboardV2#order}
  */
  readonly order: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestQuerySortFieldToTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestQuerySortField | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    name: cdktn.stringToTerraform(struct!.name),
    order: cdktn.stringToTerraform(struct!.order),
  }
}


export function dashboardV2WidgetHostmapDefinitionRequestQuerySortFieldToHclTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestQuerySortField | cdktn.IResolvable): any {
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

export class DashboardV2WidgetHostmapDefinitionRequestQuerySortFieldOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DashboardV2WidgetHostmapDefinitionRequestQuerySortField | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._name !== undefined) {
      hasAnyValues = true;
      internalValueResult.name = this._name;
    }
    if (this._order !== undefined) {
      hasAnyValues = true;
      internalValueResult.order = this._order;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DashboardV2WidgetHostmapDefinitionRequestQuerySortField | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._name = undefined;
      this._order = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._name = value.name;
      this._order = value.order;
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

  // order - computed: false, optional: false, required: true
  private _order?: string; 
  public get order() {
    return this.getStringAttribute('order');
  }
  public set order(value: string) {
    this._order = value;
  }
  // Temporarily expose input value. Use with caution.
  public get orderInput() {
    return this._order;
  }
}

export class DashboardV2WidgetHostmapDefinitionRequestQuerySortFieldList extends cdktn.ComplexList {
  public internalValue? : DashboardV2WidgetHostmapDefinitionRequestQuerySortField[] | cdktn.IResolvable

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
  public get(index: number): DashboardV2WidgetHostmapDefinitionRequestQuerySortFieldOutputReference {
    return new DashboardV2WidgetHostmapDefinitionRequestQuerySortFieldOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DashboardV2WidgetHostmapDefinitionRequestQuerySort {
  /**
  * field block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#field DashboardV2#field}
  */
  readonly field: DashboardV2WidgetHostmapDefinitionRequestQuerySortField[] | cdktn.IResolvable;
}

export function dashboardV2WidgetHostmapDefinitionRequestQuerySortToTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestQuerySortOutputReference | DashboardV2WidgetHostmapDefinitionRequestQuerySort): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    field: cdktn.listMapper(dashboardV2WidgetHostmapDefinitionRequestQuerySortFieldToTerraform, true)(struct!.field),
  }
}


export function dashboardV2WidgetHostmapDefinitionRequestQuerySortToHclTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestQuerySortOutputReference | DashboardV2WidgetHostmapDefinitionRequestQuerySort): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    field: {
      value: cdktn.listMapperHcl(dashboardV2WidgetHostmapDefinitionRequestQuerySortFieldToHclTerraform, true)(struct!.field),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetHostmapDefinitionRequestQuerySortFieldList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DashboardV2WidgetHostmapDefinitionRequestQuerySortOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): DashboardV2WidgetHostmapDefinitionRequestQuerySort | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._field?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.field = this._field?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DashboardV2WidgetHostmapDefinitionRequestQuerySort | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._field.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._field.internalValue = value.field;
    }
  }

  // field - computed: false, optional: false, required: true
  private _field = new DashboardV2WidgetHostmapDefinitionRequestQuerySortFieldList(this, "field", false);
  public get field() {
    return this._field;
  }
  public putField(value: DashboardV2WidgetHostmapDefinitionRequestQuerySortField[] | cdktn.IResolvable) {
    this._field.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get fieldInput() {
    return this._field.internalValue;
  }
}
export interface DashboardV2WidgetHostmapDefinitionRequestQuery {
  /**
  * Identifies this as a published-dataset list query. Valid values are `dataset`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * ID of the published dataset to query.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#dataset_id DashboardV2#dataset_id}
  */
  readonly datasetId: string;
  /**
  * Product page that published the dataset. Valid values are `ddsql_query`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#dataset_provider DashboardV2#dataset_provider}
  */
  readonly datasetProvider: string;
  /**
  * Filter applied to the dataset rows using events-style search syntax.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#filter DashboardV2#filter}
  */
  readonly filter?: string;
  /**
  * Maximum number of rows to return from the dataset query.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#limit DashboardV2#limit}
  */
  readonly limit?: number;
  /**
  * sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#sort DashboardV2#sort}
  */
  readonly sort?: DashboardV2WidgetHostmapDefinitionRequestQuerySort;
}

export function dashboardV2WidgetHostmapDefinitionRequestQueryToTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestQuery): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    data_source: cdktn.stringToTerraform(struct!.dataSource),
    dataset_id: cdktn.stringToTerraform(struct!.datasetId),
    dataset_provider: cdktn.stringToTerraform(struct!.datasetProvider),
    filter: cdktn.stringToTerraform(struct!.filter),
    limit: cdktn.numberToTerraform(struct!.limit),
    sort: dashboardV2WidgetHostmapDefinitionRequestQuerySortToTerraform(struct!.sort),
  }
}


export function dashboardV2WidgetHostmapDefinitionRequestQueryToHclTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestQuery): any {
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
    dataset_id: {
      value: cdktn.stringToHclTerraform(struct!.datasetId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    dataset_provider: {
      value: cdktn.stringToHclTerraform(struct!.datasetProvider),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    filter: {
      value: cdktn.stringToHclTerraform(struct!.filter),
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
    sort: {
      value: dashboardV2WidgetHostmapDefinitionRequestQuerySortToHclTerraform(struct!.sort),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetHostmapDefinitionRequestQuerySortList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DashboardV2WidgetHostmapDefinitionRequestQueryOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): DashboardV2WidgetHostmapDefinitionRequestQuery | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._dataSource !== undefined) {
      hasAnyValues = true;
      internalValueResult.dataSource = this._dataSource;
    }
    if (this._datasetId !== undefined) {
      hasAnyValues = true;
      internalValueResult.datasetId = this._datasetId;
    }
    if (this._datasetProvider !== undefined) {
      hasAnyValues = true;
      internalValueResult.datasetProvider = this._datasetProvider;
    }
    if (this._filter !== undefined) {
      hasAnyValues = true;
      internalValueResult.filter = this._filter;
    }
    if (this._limit !== undefined) {
      hasAnyValues = true;
      internalValueResult.limit = this._limit;
    }
    if (this._sort?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.sort = this._sort?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DashboardV2WidgetHostmapDefinitionRequestQuery | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._dataSource = undefined;
      this._datasetId = undefined;
      this._datasetProvider = undefined;
      this._filter = undefined;
      this._limit = undefined;
      this._sort.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._dataSource = value.dataSource;
      this._datasetId = value.datasetId;
      this._datasetProvider = value.datasetProvider;
      this._filter = value.filter;
      this._limit = value.limit;
      this._sort.internalValue = value.sort;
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

  // dataset_id - computed: false, optional: false, required: true
  private _datasetId?: string; 
  public get datasetId() {
    return this.getStringAttribute('dataset_id');
  }
  public set datasetId(value: string) {
    this._datasetId = value;
  }
  // Temporarily expose input value. Use with caution.
  public get datasetIdInput() {
    return this._datasetId;
  }

  // dataset_provider - computed: false, optional: false, required: true
  private _datasetProvider?: string; 
  public get datasetProvider() {
    return this.getStringAttribute('dataset_provider');
  }
  public set datasetProvider(value: string) {
    this._datasetProvider = value;
  }
  // Temporarily expose input value. Use with caution.
  public get datasetProviderInput() {
    return this._datasetProvider;
  }

  // filter - computed: false, optional: true, required: false
  private _filter?: string; 
  public get filter() {
    return this.getStringAttribute('filter');
  }
  public set filter(value: string) {
    this._filter = value;
  }
  public resetFilter() {
    this._filter = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get filterInput() {
    return this._filter;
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

  // sort - computed: false, optional: true, required: false
  private _sort = new DashboardV2WidgetHostmapDefinitionRequestQuerySortOutputReference(this, "sort");
  public get sort() {
    return this._sort;
  }
  public putSort(value: DashboardV2WidgetHostmapDefinitionRequestQuerySort) {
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
export interface DashboardV2WidgetHostmapDefinitionRequestSizeApmQueryComputeQuery {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet?: string;
  /**
  * Define the time interval in seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#interval DashboardV2#interval}
  */
  readonly interval?: number;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeApmQueryComputeQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeApmQueryComputeQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeApmQueryComputeQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeApmQueryComputeQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeApmQueryGroupBySortQuery {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet?: string;
  /**
  * Widget sorting methods. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#order DashboardV2#order}
  */
  readonly order: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeApmQueryGroupBySortQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeApmQueryGroupBySortQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeApmQueryGroupBySortQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeApmQueryGroupBySortQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeApmQueryGroupBy {
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet?: string;
  /**
  * The maximum number of items in the group.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#limit DashboardV2#limit}
  */
  readonly limit?: number;
  /**
  * sort_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#sort_query DashboardV2#sort_query}
  */
  readonly sortQuery?: DashboardV2WidgetHostmapDefinitionRequestSizeApmQueryGroupBySortQuery;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeApmQueryGroupByToTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestSizeApmQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupByToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeApmQueryGroupByToHclTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestSizeApmQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupByToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeApmQueryMultiCompute {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet?: string;
  /**
  * Define the time interval in seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#interval DashboardV2#interval}
  */
  readonly interval?: number;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeApmQueryMultiComputeToTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestSizeApmQueryMultiCompute | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryMultiComputeToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeApmQueryMultiComputeToHclTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestSizeApmQueryMultiCompute | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryMultiComputeToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeApmQuery {
  /**
  * A comma separated-list of index names. Use `*` to query all indexes at once. [Multiple Indexes](https://docs.datadoghq.com/logs/indexes/#multiple-indexes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#index DashboardV2#index}
  */
  readonly index: string;
  /**
  * The search query to use.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#search_query DashboardV2#search_query}
  */
  readonly searchQuery?: string;
  /**
  * compute_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#compute_query DashboardV2#compute_query}
  */
  readonly computeQuery?: DashboardV2WidgetHostmapDefinitionRequestSizeApmQueryComputeQuery;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#group_by DashboardV2#group_by}
  */
  readonly groupBy?: DashboardV2WidgetHostmapDefinitionRequestSizeApmQueryGroupBy[] | cdktn.IResolvable;
  /**
  * multi_compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#multi_compute DashboardV2#multi_compute}
  */
  readonly multiCompute?: DashboardV2WidgetHostmapDefinitionRequestSizeApmQueryMultiCompute[] | cdktn.IResolvable;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeApmQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeApmQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeApmQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeApmQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeFormulaCellDisplayModeOptions {
  /**
  * The type of trend line to display. Valid values are `area`, `line`, and `bars`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#trend_type DashboardV2#trend_type}
  */
  readonly trendType?: string;
  /**
  * The scale of the y-axis. Valid values are `shared` and `independent`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#y_scale DashboardV2#y_scale}
  */
  readonly yScale?: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeFormulaCellDisplayModeOptionsToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaCellDisplayModeOptionsOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeFormulaCellDisplayModeOptions): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaCellDisplayModeOptionsToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeFormulaCellDisplayModeOptionsToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaCellDisplayModeOptionsOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeFormulaCellDisplayModeOptions): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaCellDisplayModeOptionsToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeFormulaConditionalFormats {
  /**
  * The comparator to use. Valid values are `=`, `>`, `>=`, `<`, `<=`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#comparator DashboardV2#comparator}
  */
  readonly comparator: string;
  /**
  * The color palette to apply to the background, same values available as palette.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#custom_bg_color DashboardV2#custom_bg_color}
  */
  readonly customBgColor?: string;
  /**
  * The color palette to apply to the foreground, same values available as palette.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#custom_fg_color DashboardV2#custom_fg_color}
  */
  readonly customFgColor?: string;
  /**
  * Setting this to True hides values.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#hide_value DashboardV2#hide_value}
  */
  readonly hideValue?: boolean | cdktn.IResolvable;
  /**
  * Displays an image as the background.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#image_url DashboardV2#image_url}
  */
  readonly imageUrl?: string;
  /**
  * The metric from the request to correlate with this conditional format.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric?: string;
  /**
  * The color palette to apply. Valid values are `blue`, `custom_bg`, `custom_image`, `custom_text`, `gray_on_white`, `grey`, `green`, `orange`, `red`, `red_on_white`, `white_on_gray`, `white_on_green`, `green_on_white`, `white_on_red`, `white_on_yellow`, `yellow_on_white`, `black_on_light_yellow`, `black_on_light_green`, `black_on_light_red`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#palette DashboardV2#palette}
  */
  readonly palette: string;
  /**
  * Defines the displayed timeframe.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#timeframe DashboardV2#timeframe}
  */
  readonly timeframe?: string;
  /**
  * A value for the comparator.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#value DashboardV2#value}
  */
  readonly value: number;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeFormulaConditionalFormatsToTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestSizeFormulaConditionalFormats | cdktn.IResolvable): any {
  return dashboardV2WidgetHostmapDefinitionRequestConditionalFormatsToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeFormulaConditionalFormatsToHclTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestSizeFormulaConditionalFormats | cdktn.IResolvable): any {
  return dashboardV2WidgetHostmapDefinitionRequestConditionalFormatsToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeFormulaLimit {
  /**
  * The number of results to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#count DashboardV2#count}
  */
  readonly count?: number;
  /**
  * The direction of the sort. Valid values are `asc`, `desc`. Defaults to `"desc"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#order DashboardV2#order}
  */
  readonly order?: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeFormulaLimitToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaLimitOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeFormulaLimit): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaLimitToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeFormulaLimitToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaLimitOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeFormulaLimit): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaLimitToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeFormulaNumberFormatUnitCanonical {
  /**
  * per unit name. If you want to represent megabytes/s, you set 'unit_name' = 'megabyte' and 'per_unit_name = 'second'
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#per_unit_name DashboardV2#per_unit_name}
  */
  readonly perUnitName?: string;
  /**
  * Unit name. It should be in singular form ('megabyte' and not 'megabytes')
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#unit_name DashboardV2#unit_name}
  */
  readonly unitName?: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeFormulaNumberFormatUnitCanonicalToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeFormulaNumberFormatUnitCanonical): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeFormulaNumberFormatUnitCanonicalToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeFormulaNumberFormatUnitCanonical): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCanonicalToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeFormulaNumberFormatUnitCustom {
  /**
  * Unit label
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#label DashboardV2#label}
  */
  readonly label: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeFormulaNumberFormatUnitCustomToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeFormulaNumberFormatUnitCustom): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeFormulaNumberFormatUnitCustomToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeFormulaNumberFormatUnitCustom): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitCustomToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeFormulaNumberFormatUnit {
  /**
  * canonical block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#canonical DashboardV2#canonical}
  */
  readonly canonical?: DashboardV2WidgetHostmapDefinitionRequestSizeFormulaNumberFormatUnitCanonical;
  /**
  * custom block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#custom DashboardV2#custom}
  */
  readonly custom?: DashboardV2WidgetHostmapDefinitionRequestSizeFormulaNumberFormatUnitCustom;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeFormulaNumberFormatUnitToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeFormulaNumberFormatUnit): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeFormulaNumberFormatUnitToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeFormulaNumberFormatUnit): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeFormulaNumberFormatUnitScale {
  /**
  * The name of the unit.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#unit_name DashboardV2#unit_name}
  */
  readonly unitName: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeFormulaNumberFormatUnitScaleToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeFormulaNumberFormatUnitScale): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeFormulaNumberFormatUnitScaleToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeFormulaNumberFormatUnitScale): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatUnitScaleToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeFormulaNumberFormat {
  /**
  * unit block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#unit DashboardV2#unit}
  */
  readonly unit: DashboardV2WidgetHostmapDefinitionRequestSizeFormulaNumberFormatUnit;
  /**
  * unit_scale block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#unit_scale DashboardV2#unit_scale}
  */
  readonly unitScale?: DashboardV2WidgetHostmapDefinitionRequestSizeFormulaNumberFormatUnitScale;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeFormulaNumberFormatToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeFormulaNumberFormat): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeFormulaNumberFormatToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeFormulaNumberFormat): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaNumberFormatToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeFormulaStyle {
  /**
  * The color palette used to display the formula. A guide to the available color palettes can be found at https://docs.datadoghq.com/dashboards/guide/widget_colors.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#palette DashboardV2#palette}
  */
  readonly palette?: string;
  /**
  * Index specifying which color to use within the palette.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#palette_index DashboardV2#palette_index}
  */
  readonly paletteIndex?: number;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeFormulaStyleToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaStyleOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeFormulaStyle): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaStyleToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeFormulaStyleToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestFormulaStyleOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeFormulaStyle): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaStyleToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeFormula {
  /**
  * An expression alias.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#alias DashboardV2#alias}
  */
  readonly alias?: string;
  /**
  * A list of display modes for each table cell. Valid values are `number`, `bar`, and `trend`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#cell_display_mode DashboardV2#cell_display_mode}
  */
  readonly cellDisplayMode?: string;
  /**
  * A string expression built from queries, formulas, and functions.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#formula_expression DashboardV2#formula_expression}
  */
  readonly formulaExpression: string;
  /**
  * cell_display_mode_options block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#cell_display_mode_options DashboardV2#cell_display_mode_options}
  */
  readonly cellDisplayModeOptions?: DashboardV2WidgetHostmapDefinitionRequestSizeFormulaCellDisplayModeOptions;
  /**
  * conditional_formats block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#conditional_formats DashboardV2#conditional_formats}
  */
  readonly conditionalFormats?: DashboardV2WidgetHostmapDefinitionRequestSizeFormulaConditionalFormats[] | cdktn.IResolvable;
  /**
  * limit block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#limit DashboardV2#limit}
  */
  readonly limit?: DashboardV2WidgetHostmapDefinitionRequestSizeFormulaLimit;
  /**
  * number_format block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#number_format DashboardV2#number_format}
  */
  readonly numberFormat?: DashboardV2WidgetHostmapDefinitionRequestSizeFormulaNumberFormat;
  /**
  * style block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#style DashboardV2#style}
  */
  readonly style?: DashboardV2WidgetHostmapDefinitionRequestSizeFormulaStyle;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeFormulaToTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestSizeFormula | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeFormulaToHclTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestSizeFormula | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestFormulaToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeLogQueryComputeQuery {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet?: string;
  /**
  * Define the time interval in seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#interval DashboardV2#interval}
  */
  readonly interval?: number;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeLogQueryComputeQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeLogQueryComputeQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeLogQueryComputeQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeLogQueryComputeQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeLogQueryGroupBySortQuery {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet?: string;
  /**
  * Widget sorting methods. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#order DashboardV2#order}
  */
  readonly order: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeLogQueryGroupBySortQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeLogQueryGroupBySortQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeLogQueryGroupBySortQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeLogQueryGroupBySortQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeLogQueryGroupBy {
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet?: string;
  /**
  * The maximum number of items in the group.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#limit DashboardV2#limit}
  */
  readonly limit?: number;
  /**
  * sort_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#sort_query DashboardV2#sort_query}
  */
  readonly sortQuery?: DashboardV2WidgetHostmapDefinitionRequestSizeLogQueryGroupBySortQuery;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeLogQueryGroupByToTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestSizeLogQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupByToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeLogQueryGroupByToHclTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestSizeLogQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupByToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeLogQueryMultiCompute {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet?: string;
  /**
  * Define the time interval in seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#interval DashboardV2#interval}
  */
  readonly interval?: number;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeLogQueryMultiComputeToTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestSizeLogQueryMultiCompute | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryMultiComputeToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeLogQueryMultiComputeToHclTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestSizeLogQueryMultiCompute | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryMultiComputeToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeLogQuery {
  /**
  * A comma separated-list of index names. Use `*` to query all indexes at once. [Multiple Indexes](https://docs.datadoghq.com/logs/indexes/#multiple-indexes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#index DashboardV2#index}
  */
  readonly index: string;
  /**
  * The search query to use.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#search_query DashboardV2#search_query}
  */
  readonly searchQuery?: string;
  /**
  * compute_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#compute_query DashboardV2#compute_query}
  */
  readonly computeQuery?: DashboardV2WidgetHostmapDefinitionRequestSizeLogQueryComputeQuery;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#group_by DashboardV2#group_by}
  */
  readonly groupBy?: DashboardV2WidgetHostmapDefinitionRequestSizeLogQueryGroupBy[] | cdktn.IResolvable;
  /**
  * multi_compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#multi_compute DashboardV2#multi_compute}
  */
  readonly multiCompute?: DashboardV2WidgetHostmapDefinitionRequestSizeLogQueryMultiCompute[] | cdktn.IResolvable;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeLogQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeLogQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeLogQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeLogQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeProcessQuery {
  /**
  * A list of processes.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#filter_by DashboardV2#filter_by}
  */
  readonly filterBy?: string[];
  /**
  * The max number of items in the filter list.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#limit DashboardV2#limit}
  */
  readonly limit?: number;
  /**
  * Your chosen metric.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric: string;
  /**
  * Your chosen search term.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#search_by DashboardV2#search_by}
  */
  readonly searchBy?: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeProcessQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestProcessQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeProcessQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestProcessQueryToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeProcessQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestProcessQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeProcessQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestProcessQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeQueryApmDependencyStatsQuery {
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#cross_org_uuids DashboardV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for APM Dependency Stats queries. Valid values are `apm_dependency_stats`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * APM environment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#env DashboardV2#env}
  */
  readonly env: string;
  /**
  * Determines whether stats for upstream or downstream dependencies should be queried.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#is_upstream DashboardV2#is_upstream}
  */
  readonly isUpstream?: boolean | cdktn.IResolvable;
  /**
  * The name of query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name: string;
  /**
  * Name of operation on service.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#operation_name DashboardV2#operation_name}
  */
  readonly operationName: string;
  /**
  * The name of the second primary tag used within APM; required when `primary_tag_value` is specified. See https://docs.datadoghq.com/tracing/guide/setting_primary_tags_to_scope/#add-a-second-primary-tag-in-datadog.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#primary_tag_name DashboardV2#primary_tag_name}
  */
  readonly primaryTagName?: string;
  /**
  * Filter APM data by the second primary tag. `primary_tag_name` must also be specified.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#primary_tag_value DashboardV2#primary_tag_value}
  */
  readonly primaryTagValue?: string;
  /**
  * APM resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#resource_name DashboardV2#resource_name}
  */
  readonly resourceName: string;
  /**
  * APM service.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#service DashboardV2#service}
  */
  readonly service: string;
  /**
  * APM statistic. Valid values are `avg_duration`, `avg_root_duration`, `avg_spans_per_trace`, `error_rate`, `pct_exec_time`, `pct_of_traces`, `total_traces_count`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#stat DashboardV2#stat}
  */
  readonly stat: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryApmDependencyStatsQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryApmDependencyStatsQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryApmDependencyStatsQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryApmDependencyStatsQueryToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryApmDependencyStatsQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryApmDependencyStatsQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryApmDependencyStatsQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryApmDependencyStatsQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeQueryApmMetricsQuery {
  /**
  * The data source for APM metrics queries. Valid values are `apm_metrics`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * Optional fields to group the query results by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#group_by DashboardV2#group_by}
  */
  readonly groupBy?: string[];
  /**
  * Name of this query to use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name: string;
  /**
  * Optional operation mode used to aggregate across operation names.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#operation_mode DashboardV2#operation_mode}
  */
  readonly operationMode?: string;
  /**
  * Name of the operation on the service. If omitted, the primary operation name is used.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#operation_name DashboardV2#operation_name}
  */
  readonly operationName?: string;
  /**
  * Tags to query for a specific downstream entity, such as `peer.service` or `peer.db_instance`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#peer_tags DashboardV2#peer_tags}
  */
  readonly peerTags?: string[];
  /**
  * Additional filters for the query using metrics query syntax.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#query_filter DashboardV2#query_filter}
  */
  readonly queryFilter?: string;
  /**
  * The hash of a specific resource to filter by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#resource_hash DashboardV2#resource_hash}
  */
  readonly resourceHash?: string;
  /**
  * The full name of a specific resource to filter by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#resource_name DashboardV2#resource_name}
  */
  readonly resourceName?: string;
  /**
  * APM service name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#service DashboardV2#service}
  */
  readonly service?: string;
  /**
  * The relationship between the span, its parents, and its children in a trace. Valid values are `consumer`, `server`, `client`, `producer`, `internal`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#span_kind DashboardV2#span_kind}
  */
  readonly spanKind?: string;
  /**
  * APM metric stat name. Valid values are `errors`, `error_rate`, `errors_per_second`, `latency_avg`, `latency_max`, `latency_p50`, `latency_p75`, `latency_p90`, `latency_p95`, `latency_p99`, `latency_p999`, `latency_distribution`, `hits`, `hits_per_second`, `total_time`, `apdex`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#stat DashboardV2#stat}
  */
  readonly stat: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryApmMetricsQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryApmMetricsQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryApmMetricsQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryApmMetricsQueryToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryApmMetricsQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryApmMetricsQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryApmMetricsQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryApmMetricsQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeQueryApmResourceStatsQuery {
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#cross_org_uuids DashboardV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for APM Resource Stats queries. Valid values are `apm_resource_stats`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * APM environment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#env DashboardV2#env}
  */
  readonly env: string;
  /**
  * Array of fields to group results by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#group_by DashboardV2#group_by}
  */
  readonly groupBy?: string[];
  /**
  * The name of query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name: string;
  /**
  * Name of operation on service.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#operation_name DashboardV2#operation_name}
  */
  readonly operationName?: string;
  /**
  * The name of the second primary tag used within APM; required when `primary_tag_value` is specified. See https://docs.datadoghq.com/tracing/guide/setting_primary_tags_to_scope/#add-a-second-primary-tag-in-datadog.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#primary_tag_name DashboardV2#primary_tag_name}
  */
  readonly primaryTagName?: string;
  /**
  * Filter APM data by the second primary tag. `primary_tag_name` must also be specified.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#primary_tag_value DashboardV2#primary_tag_value}
  */
  readonly primaryTagValue?: string;
  /**
  * APM resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#resource_name DashboardV2#resource_name}
  */
  readonly resourceName?: string;
  /**
  * APM service.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#service DashboardV2#service}
  */
  readonly service: string;
  /**
  * APM statistic. Valid values are `errors`, `error_rate`, `hits`, `latency_avg`, `latency_distribution`, `latency_max`, `latency_p50`, `latency_p75`, `latency_p90`, `latency_p95`, `latency_p99`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#stat DashboardV2#stat}
  */
  readonly stat: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryApmResourceStatsQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryApmResourceStatsQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryApmResourceStatsQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryApmResourceStatsQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryApmResourceStatsQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeQueryCloudCostQuery {
  /**
  * The aggregation methods available for cloud cost queries. Valid values are `avg`, `min`, `max`, `sum`, `last`, `area`, `l2norm`, `percentile`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#aggregator DashboardV2#aggregator}
  */
  readonly aggregator?: string;
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#cross_org_uuids DashboardV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for cloud cost queries. Valid values are `cloud_cost`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * The name of the query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name: string;
  /**
  * Query for Cloud Cost data.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryCloudCostQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryCloudCostQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryCloudCostQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryCloudCostQueryToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryCloudCostQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryCloudCostQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryCloudCostQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryCloudCostQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeQueryEventQueryCompute {
  /**
  * The aggregation methods for event platform queries. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * A time interval in milliseconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#interval DashboardV2#interval}
  */
  readonly interval?: number;
  /**
  * The measurable attribute to compute.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric?: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryEventQueryComputeToTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryEventQueryCompute | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryComputeToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryEventQueryComputeToHclTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryEventQueryCompute | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryComputeToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeQueryEventQueryGroupBySort {
  /**
  * The aggregation methods for the event platform queries. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The metric used for sorting group by results.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric?: string;
  /**
  * Direction of sort. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#order DashboardV2#order}
  */
  readonly order?: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryEventQueryGroupBySortToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryEventQueryGroupBySort): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryEventQueryGroupBySortToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryEventQueryGroupBySort): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeQueryEventQueryGroupBy {
  /**
  * The event facet.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet: string;
  /**
  * The number of groups to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#limit DashboardV2#limit}
  */
  readonly limit?: number;
  /**
  * sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#sort DashboardV2#sort}
  */
  readonly sort?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryEventQueryGroupBySort;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryEventQueryGroupByToTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryEventQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupByToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryEventQueryGroupByToHclTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryEventQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupByToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeQueryEventQueryGroupByFieldsSort {
  /**
  * The aggregation methods for the event platform queries. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The metric used for sorting group by results.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric?: string;
  /**
  * Direction of sort. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#order DashboardV2#order}
  */
  readonly order?: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryEventQueryGroupByFieldsSortToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryEventQueryGroupByFieldsSort): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryEventQueryGroupByFieldsSortToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryEventQueryGroupByFieldsSort): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeQueryEventQueryGroupByFields {
  /**
  * List of event facets to group by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#fields DashboardV2#fields}
  */
  readonly fields: string[];
  /**
  * The number of groups to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#limit DashboardV2#limit}
  */
  readonly limit?: number;
  /**
  * sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#sort DashboardV2#sort}
  */
  readonly sort?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryEventQueryGroupByFieldsSort;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryEventQueryGroupByFieldsToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryEventQueryGroupByFields): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryEventQueryGroupByFieldsToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryEventQueryGroupByFields): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupByFieldsToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeQueryEventQuerySearch {
  /**
  * The events search string.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryEventQuerySearchToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryEventQuerySearch): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryEventQuerySearchToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryEventQuerySearch): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeQueryEventQuery {
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#cross_org_uuids DashboardV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for event platform-based queries. Valid values are `logs`, `spans`, `network`, `network_device_flows`, `rum`, `security_signals`, `profiles`, `audit`, `events`, `ci_tests`, `ci_pipelines`, `incident_analytics`, `product_analytics`, `on_call_events`, `errors`, `llm_observability`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * An array of index names to query in the stream. Omit or use `[]` to query all indexes at once.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#indexes DashboardV2#indexes}
  */
  readonly indexes?: string[];
  /**
  * The name of query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name: string;
  /**
  * Option for storage location. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#storage DashboardV2#storage}
  */
  readonly storage?: string;
  /**
  * compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#compute DashboardV2#compute}
  */
  readonly compute: DashboardV2WidgetHostmapDefinitionRequestSizeQueryEventQueryCompute[] | cdktn.IResolvable;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#group_by DashboardV2#group_by}
  */
  readonly groupBy?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryEventQueryGroupBy[] | cdktn.IResolvable;
  /**
  * group_by_fields block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#group_by_fields DashboardV2#group_by_fields}
  */
  readonly groupByFields?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryEventQueryGroupByFields;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#search DashboardV2#search}
  */
  readonly search?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryEventQuerySearch;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryEventQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryEventQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryEventQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryEventQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeQueryMetricQuery {
  /**
  * The aggregation methods available for metrics queries. Valid values are `avg`, `min`, `max`, `sum`, `last`, `area`, `l2norm`, `percentile`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#aggregator DashboardV2#aggregator}
  */
  readonly aggregator?: string;
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#cross_org_uuids DashboardV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for metrics queries. Defaults to `"metrics"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource?: string;
  /**
  * The name of the query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name: string;
  /**
  * The metrics query definition.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query: string;
  /**
  * Semantic mode for metrics queries. This determines how metrics from different sources are combined or displayed. Valid values are `combined`, `native`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#semantic_mode DashboardV2#semantic_mode}
  */
  readonly semanticMode?: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryMetricQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryMetricQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryMetricQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryMetricQueryToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryMetricQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryMetricQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryMetricQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryMetricQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeQueryProcessQuery {
  /**
  * The aggregation methods available for metrics queries. Valid values are `avg`, `min`, `max`, `sum`, `last`, `area`, `l2norm`, `percentile`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#aggregator DashboardV2#aggregator}
  */
  readonly aggregator?: string;
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#cross_org_uuids DashboardV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for process queries. Valid values are `process`, `container`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * Whether to normalize the CPU percentages.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#is_normalized_cpu DashboardV2#is_normalized_cpu}
  */
  readonly isNormalizedCpu?: boolean | cdktn.IResolvable;
  /**
  * The number of hits to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#limit DashboardV2#limit}
  */
  readonly limit?: number;
  /**
  * The process metric name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric: string;
  /**
  * The name of query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name: string;
  /**
  * The direction of the sort. Valid values are `asc`, `desc`. Defaults to `"desc"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#sort DashboardV2#sort}
  */
  readonly sort?: string;
  /**
  * An array of tags to filter by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#tag_filters DashboardV2#tag_filters}
  */
  readonly tagFilters?: string[];
  /**
  * The text to use as a filter.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#text_filter DashboardV2#text_filter}
  */
  readonly textFilter?: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryProcessQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryProcessQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryProcessQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryProcessQueryToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryProcessQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryProcessQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryProcessQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryProcessQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryAudienceFiltersAccount {
  /**
  * The name of the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name?: string;
  /**
  * The query string for the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query?: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryAudienceFiltersAccountToTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryAudienceFiltersAccount | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryAudienceFiltersAccountToHclTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryAudienceFiltersAccount | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryAudienceFiltersSegment {
  /**
  * The name of the segment subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name?: string;
  /**
  * The unique identifier of the segment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#segment_id DashboardV2#segment_id}
  */
  readonly segmentId?: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryAudienceFiltersSegmentToTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryAudienceFiltersSegment | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryAudienceFiltersSegmentToHclTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryAudienceFiltersSegment | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryAudienceFiltersUser {
  /**
  * The name of the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name?: string;
  /**
  * The query string for the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query?: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryAudienceFiltersUserToTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryAudienceFiltersUser | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryAudienceFiltersUserToHclTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryAudienceFiltersUser | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryAudienceFilters {
  /**
  * An optional filter condition applied to the audience subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#filter_condition DashboardV2#filter_condition}
  */
  readonly filterCondition?: string;
  /**
  * account block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#account DashboardV2#account}
  */
  readonly account?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryAudienceFiltersAccount[] | cdktn.IResolvable;
  /**
  * segment block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#segment DashboardV2#segment}
  */
  readonly segment?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryAudienceFiltersSegment[] | cdktn.IResolvable;
  /**
  * user block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#user DashboardV2#user}
  */
  readonly user?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryAudienceFiltersUser[] | cdktn.IResolvable;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryAudienceFiltersToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryAudienceFilters): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryAudienceFiltersToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryAudienceFilters): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryComputeRollup {
  /**
  * Alignment of the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#alignment DashboardV2#alignment}
  */
  readonly alignment?: string;
  /**
  * Quantity of the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#quantity DashboardV2#quantity}
  */
  readonly quantity?: number;
  /**
  * Timezone for the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#timezone DashboardV2#timezone}
  */
  readonly timezone?: string;
  /**
  * Type of calendar interval. Valid values are `day`, `week`, `month`, `year`, `quarter`, `minute`, `hour`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#type DashboardV2#type}
  */
  readonly type: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryComputeRollupToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryComputeRollup): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryComputeRollupToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryComputeRollup): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryCompute {
  /**
  * Aggregation method for the Product Analytics Extended query. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * Fixed-width time bucket interval in milliseconds. Mutually exclusive with `rollup`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#interval DashboardV2#interval}
  */
  readonly interval?: number;
  /**
  * Measurable attribute to compute.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric?: string;
  /**
  * Name of the compute for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name?: string;
  /**
  * rollup block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#rollup DashboardV2#rollup}
  */
  readonly rollup?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryComputeRollup;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryComputeToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryCompute): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryComputeToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryCompute): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryComputeToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryGroupBySort {
  /**
  * The aggregation methods for the event platform queries. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The metric used for sorting group by results.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric?: string;
  /**
  * Direction of sort. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#order DashboardV2#order}
  */
  readonly order?: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryGroupBySortToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryGroupBySort): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryGroupBySortToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryGroupBySort): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryGroupBy {
  /**
  * Facet name to group by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet: string;
  /**
  * Maximum number of groups to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#limit DashboardV2#limit}
  */
  readonly limit?: number;
  /**
  * Whether to exclude events missing the group-by facet.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#should_exclude_missing DashboardV2#should_exclude_missing}
  */
  readonly shouldExcludeMissing?: boolean | cdktn.IResolvable;
  /**
  * sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#sort DashboardV2#sort}
  */
  readonly sort?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryGroupBySort;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryGroupByToTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryGroupByToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryGroupByToHclTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryGroupByToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryQuerySearch {
  /**
  * Product Analytics event search query used to filter views or actions.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryQuerySearchToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryQuerySearch): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryQuerySearchToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryQuerySearch): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryQuery {
  /**
  * Data source for the Product Analytics event query. Valid values are `product_analytics`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#search DashboardV2#search}
  */
  readonly search: DashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryQuerySearch;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryQueryToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryQuery): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryQueryToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryQuery): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQuery {
  /**
  * Data source for Product Analytics Extended queries. Valid values are `product_analytics_extended`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * Event indexes to query. Use `*` to query all indexes.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#indexes DashboardV2#indexes}
  */
  readonly indexes?: string[];
  /**
  * Name of the query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name: string;
  /**
  * audience_filters block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#audience_filters DashboardV2#audience_filters}
  */
  readonly audienceFilters?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryAudienceFilters;
  /**
  * compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#compute DashboardV2#compute}
  */
  readonly compute: DashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryCompute;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#group_by DashboardV2#group_by}
  */
  readonly groupBy?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryGroupBy[] | cdktn.IResolvable;
  /**
  * query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query: DashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryQuery;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryProductAnalyticsExtendedQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQueryCompute {
  /**
  * Aggregation for the retention query, including standard event aggregations and `pcNN` percentiles.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * Metric for the retention computation. Valid values are `__dd.retention`, `__dd.retention_rate`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQueryComputeToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryComputeOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQueryCompute): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryComputeToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQueryComputeToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryComputeOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQueryCompute): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryComputeToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQueryGroupBySort {
  /**
  * Sort order for retention group by results. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#order DashboardV2#order}
  */
  readonly order?: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQueryGroupBySortToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryGroupBySortOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQueryGroupBySort): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryGroupBySortToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQueryGroupBySortToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryGroupBySortOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQueryGroupBySort): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryGroupBySortToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQueryGroupBy {
  /**
  * Facet to group by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet: string;
  /**
  * Maximum number of groups.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#limit DashboardV2#limit}
  */
  readonly limit?: number;
  /**
  * Whether to exclude missing values.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#should_exclude_missing DashboardV2#should_exclude_missing}
  */
  readonly shouldExcludeMissing?: boolean | cdktn.IResolvable;
  /**
  * Source field for the retention group by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#source DashboardV2#source}
  */
  readonly source?: string;
  /**
  * Target for the retention group by. Valid values are `cohort`, `return_period`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#target DashboardV2#target}
  */
  readonly target: string;
  /**
  * sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#sort DashboardV2#sort}
  */
  readonly sort?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQueryGroupBySort;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQueryGroupByToTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryGroupByToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQueryGroupByToHclTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryGroupByToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchCohortCriteriaBaseQuerySearch {
  /**
  * Product Analytics event search query used to filter views or actions.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchCohortCriteriaBaseQuerySearchToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchCohortCriteriaBaseQuerySearch): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchCohortCriteriaBaseQuerySearchToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchCohortCriteriaBaseQuerySearch): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchCohortCriteriaBaseQuery {
  /**
  * Data source for the Product Analytics event query. Valid values are `product_analytics`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#search DashboardV2#search}
  */
  readonly search: DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchCohortCriteriaBaseQuerySearch;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchCohortCriteriaBaseQueryToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchCohortCriteriaBaseQuery): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchCohortCriteriaBaseQueryToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchCohortCriteriaBaseQuery): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchCohortCriteriaTimeIntervalValue {
  /**
  * Alignment of the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#alignment DashboardV2#alignment}
  */
  readonly alignment?: string;
  /**
  * Quantity of the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#quantity DashboardV2#quantity}
  */
  readonly quantity?: number;
  /**
  * Timezone for the calendar interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#timezone DashboardV2#timezone}
  */
  readonly timezone?: string;
  /**
  * Type of calendar interval. Valid values are `day`, `week`, `month`, `year`, `quarter`, `minute`, `hour`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#type DashboardV2#type}
  */
  readonly type: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchCohortCriteriaTimeIntervalValueToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchCohortCriteriaTimeIntervalValue): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchCohortCriteriaTimeIntervalValueToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchCohortCriteriaTimeIntervalValue): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalValueToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchCohortCriteriaTimeInterval {
  /**
  * Type of cohort time interval. Valid values are `calendar`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#type DashboardV2#type}
  */
  readonly type: string;
  /**
  * value block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#value DashboardV2#value}
  */
  readonly value: DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchCohortCriteriaTimeIntervalValue;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchCohortCriteriaTimeIntervalToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchCohortCriteriaTimeInterval): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchCohortCriteriaTimeIntervalToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchCohortCriteriaTimeInterval): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaTimeIntervalToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchCohortCriteria {
  /**
  * base_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#base_query DashboardV2#base_query}
  */
  readonly baseQuery: DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchCohortCriteriaBaseQuery;
  /**
  * time_interval block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#time_interval DashboardV2#time_interval}
  */
  readonly timeInterval: DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchCohortCriteriaTimeInterval;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchCohortCriteriaToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchCohortCriteria): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchCohortCriteriaToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchCohortCriteria): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchFiltersAudienceFiltersAccount {
  /**
  * The name of the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name?: string;
  /**
  * The query string for the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query?: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchFiltersAudienceFiltersAccountToTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchFiltersAudienceFiltersAccount | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchFiltersAudienceFiltersAccountToHclTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchFiltersAudienceFiltersAccount | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchFiltersAudienceFiltersSegment {
  /**
  * The name of the segment subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name?: string;
  /**
  * The unique identifier of the segment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#segment_id DashboardV2#segment_id}
  */
  readonly segmentId?: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchFiltersAudienceFiltersSegmentToTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchFiltersAudienceFiltersSegment | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchFiltersAudienceFiltersSegmentToHclTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchFiltersAudienceFiltersSegment | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchFiltersAudienceFiltersUser {
  /**
  * The name of the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name?: string;
  /**
  * The query string for the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query?: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchFiltersAudienceFiltersUserToTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchFiltersAudienceFiltersUser | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchFiltersAudienceFiltersUserToHclTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchFiltersAudienceFiltersUser | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchFiltersAudienceFilters {
  /**
  * An optional filter condition applied to the audience subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#filter_condition DashboardV2#filter_condition}
  */
  readonly filterCondition?: string;
  /**
  * account block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#account DashboardV2#account}
  */
  readonly account?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchFiltersAudienceFiltersAccount[] | cdktn.IResolvable;
  /**
  * segment block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#segment DashboardV2#segment}
  */
  readonly segment?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchFiltersAudienceFiltersSegment[] | cdktn.IResolvable;
  /**
  * user block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#user DashboardV2#user}
  */
  readonly user?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchFiltersAudienceFiltersUser[] | cdktn.IResolvable;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchFiltersAudienceFiltersToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchFiltersAudienceFilters): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchFiltersAudienceFiltersToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchFiltersAudienceFilters): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchFilters {
  /**
  * String filter for the retention query.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#string_filter DashboardV2#string_filter}
  */
  readonly stringFilter?: string;
  /**
  * audience_filters block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#audience_filters DashboardV2#audience_filters}
  */
  readonly audienceFilters?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchFiltersAudienceFilters;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchFiltersToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryFiltersOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchFilters): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchFiltersToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryFiltersOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchFilters): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchReturnCriteriaBaseQuerySearch {
  /**
  * Product Analytics event search query used to filter views or actions.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchReturnCriteriaBaseQuerySearchToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchReturnCriteriaBaseQuerySearch): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchReturnCriteriaBaseQuerySearchToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchReturnCriteriaBaseQuerySearch): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQuerySearchToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchReturnCriteriaBaseQuery {
  /**
  * Data source for the Product Analytics event query. Valid values are `product_analytics`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#search DashboardV2#search}
  */
  readonly search: DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchReturnCriteriaBaseQuerySearch;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchReturnCriteriaBaseQueryToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchReturnCriteriaBaseQuery): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchReturnCriteriaBaseQueryToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchReturnCriteriaBaseQuery): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchCohortCriteriaBaseQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchReturnCriteriaTimeInterval {
  /**
  * Type of return interval. Valid values are `fixed`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#type DashboardV2#type}
  */
  readonly type: string;
  /**
  * Unit of the return interval. Valid values are `day`, `week`, `month`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#unit DashboardV2#unit}
  */
  readonly unit: string;
  /**
  * Value of the return interval.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#value DashboardV2#value}
  */
  readonly value: number;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchReturnCriteriaTimeIntervalToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchReturnCriteriaTimeInterval): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchReturnCriteriaTimeIntervalToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchReturnCriteriaTimeInterval): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaTimeIntervalToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchReturnCriteria {
  /**
  * base_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#base_query DashboardV2#base_query}
  */
  readonly baseQuery: DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchReturnCriteriaBaseQuery;
  /**
  * time_interval block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#time_interval DashboardV2#time_interval}
  */
  readonly timeInterval?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchReturnCriteriaTimeInterval;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchReturnCriteriaToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchReturnCriteria): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchReturnCriteriaToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchReturnCriteria): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchReturnCriteriaToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearch {
  /**
  * Entity tracked for retention. Valid values are `@usr.id`, `@account.id`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#retention_entity DashboardV2#retention_entity}
  */
  readonly retentionEntity: string;
  /**
  * Condition for counting an entity as returned. Valid values are `conversion_on`, `conversion_on_or_after`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#return_condition DashboardV2#return_condition}
  */
  readonly returnCondition: string;
  /**
  * cohort_criteria block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#cohort_criteria DashboardV2#cohort_criteria}
  */
  readonly cohortCriteria: DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchCohortCriteria;
  /**
  * filters block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#filters DashboardV2#filters}
  */
  readonly filters?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchFilters;
  /**
  * return_criteria block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#return_criteria DashboardV2#return_criteria}
  */
  readonly returnCriteria?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchReturnCriteria;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearch): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearchToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQuerySearchOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearch): any {
  return dashboardV2WidgetCohortDefinitionRequestQuerySearchToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuery {
  /**
  * Data source for retention queries. Valid values are `product_analytics_retention`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * Name of the query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name: string;
  /**
  * compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#compute DashboardV2#compute}
  */
  readonly compute: DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQueryCompute;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#group_by DashboardV2#group_by}
  */
  readonly groupBy?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQueryGroupBy[] | cdktn.IResolvable;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#search DashboardV2#search}
  */
  readonly search: DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuerySearch;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryRetentionQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryRetentionQueryToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryRetentionQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryRetentionQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeQuerySloQuery {
  /**
  * Additional filters applied to the SLO query.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#additional_query_filters DashboardV2#additional_query_filters}
  */
  readonly additionalQueryFilters?: string;
  /**
  * The source organization UUID for cross organization queries. Feature in Private Beta.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#cross_org_uuids DashboardV2#cross_org_uuids}
  */
  readonly crossOrgUuids?: string[];
  /**
  * The data source for SLO queries. Valid values are `slo`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * Group mode to query measures. Valid values are `overall`, `components`. Defaults to `"overall"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#group_mode DashboardV2#group_mode}
  */
  readonly groupMode?: string;
  /**
  * SLO measures queries. Valid values are `good_events`, `bad_events`, `good_minutes`, `bad_minutes`, `slo_status`, `error_budget_remaining`, `burn_rate`, `error_budget_burndown`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#measure DashboardV2#measure}
  */
  readonly measure: string;
  /**
  * The name of query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name?: string;
  /**
  * ID of an SLO to query measures.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#slo_id DashboardV2#slo_id}
  */
  readonly sloId: string;
  /**
  * type of the SLO to query. Valid values are `metric`, `monitor`, `time_slice`. Defaults to `"metric"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#slo_query_type DashboardV2#slo_query_type}
  */
  readonly sloQueryType?: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQuerySloQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQuerySloQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQuerySloQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQuerySloQueryToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQuerySloQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQuerySloQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQuerySloQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQuerySloQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQueryComputeTarget {
  /**
  * End node of the target range.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#end DashboardV2#end}
  */
  readonly end?: string;
  /**
  * Start node of the target range.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#start DashboardV2#start}
  */
  readonly start?: string;
  /**
  * Target type.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#type DashboardV2#type}
  */
  readonly type: string;
  /**
  * Target node value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#value DashboardV2#value}
  */
  readonly value?: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQueryComputeTargetToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQueryComputeTarget): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQueryComputeTargetToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQueryComputeTarget): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQueryCompute {
  /**
  * Aggregation method for the User Journey query. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * Time bucket interval in milliseconds for timeseries queries.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#interval DashboardV2#interval}
  */
  readonly interval?: number;
  /**
  * Metric for the User Journey computation. Valid values are `__dd.conversion`, `__dd.conversion_rate`, `__dd.time_to_convert`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric?: string;
  /**
  * target block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#target DashboardV2#target}
  */
  readonly target?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQueryComputeTarget;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQueryComputeToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQueryCompute): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQueryComputeToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQueryCompute): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQueryGroupBySort {
  /**
  * The aggregation methods for the event platform queries. Valid values are `count`, `cardinality`, `median`, `pc75`, `pc90`, `pc95`, `pc98`, `pc99`, `sum`, `min`, `max`, `avg`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The metric used for sorting group by results.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#metric DashboardV2#metric}
  */
  readonly metric?: string;
  /**
  * Direction of sort. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#order DashboardV2#order}
  */
  readonly order?: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQueryGroupBySortToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQueryGroupBySort): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQueryGroupBySortToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQueryGroupBySort): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryEventQueryGroupBySortToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQueryGroupByTarget {
  /**
  * End node of the target range.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#end DashboardV2#end}
  */
  readonly end?: string;
  /**
  * Start node of the target range.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#start DashboardV2#start}
  */
  readonly start?: string;
  /**
  * Target type.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#type DashboardV2#type}
  */
  readonly type: string;
  /**
  * Target node value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#value DashboardV2#value}
  */
  readonly value?: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQueryGroupByTargetToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQueryGroupByTarget): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQueryGroupByTargetToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQueryGroupByTarget): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQueryGroupBy {
  /**
  * Facet name to group by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet: string;
  /**
  * Maximum number of groups to return.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#limit DashboardV2#limit}
  */
  readonly limit?: number;
  /**
  * Whether to exclude events missing the group-by facet.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#should_exclude_missing DashboardV2#should_exclude_missing}
  */
  readonly shouldExcludeMissing?: boolean | cdktn.IResolvable;
  /**
  * sort block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#sort DashboardV2#sort}
  */
  readonly sort?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQueryGroupBySort;
  /**
  * target block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#target DashboardV2#target}
  */
  readonly target?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQueryGroupByTarget;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQueryGroupByToTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryGroupByToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQueryGroupByToHclTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryGroupByToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQuerySearchFiltersAudienceFiltersAccount {
  /**
  * The name of the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name?: string;
  /**
  * The query string for the account subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query?: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQuerySearchFiltersAudienceFiltersAccountToTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQuerySearchFiltersAudienceFiltersAccount | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQuerySearchFiltersAudienceFiltersAccountToHclTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQuerySearchFiltersAudienceFiltersAccount | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQuerySearchFiltersAudienceFiltersSegment {
  /**
  * The name of the segment subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name?: string;
  /**
  * The unique identifier of the segment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#segment_id DashboardV2#segment_id}
  */
  readonly segmentId?: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQuerySearchFiltersAudienceFiltersSegmentToTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQuerySearchFiltersAudienceFiltersSegment | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQuerySearchFiltersAudienceFiltersSegmentToHclTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQuerySearchFiltersAudienceFiltersSegment | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersSegmentToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQuerySearchFiltersAudienceFiltersUser {
  /**
  * The name of the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name?: string;
  /**
  * The query string for the user subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query?: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQuerySearchFiltersAudienceFiltersUserToTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQuerySearchFiltersAudienceFiltersUser | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQuerySearchFiltersAudienceFiltersUserToHclTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQuerySearchFiltersAudienceFiltersUser | cdktn.IResolvable): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersUserToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQuerySearchFiltersAudienceFilters {
  /**
  * An optional filter condition applied to the audience subquery.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#filter_condition DashboardV2#filter_condition}
  */
  readonly filterCondition?: string;
  /**
  * account block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#account DashboardV2#account}
  */
  readonly account?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQuerySearchFiltersAudienceFiltersAccount[] | cdktn.IResolvable;
  /**
  * segment block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#segment DashboardV2#segment}
  */
  readonly segment?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQuerySearchFiltersAudienceFiltersSegment[] | cdktn.IResolvable;
  /**
  * user block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#user DashboardV2#user}
  */
  readonly user?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQuerySearchFiltersAudienceFiltersUser[] | cdktn.IResolvable;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQuerySearchFiltersAudienceFiltersToTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQuerySearchFiltersAudienceFilters): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQuerySearchFiltersAudienceFiltersToHclTerraform(struct?: DashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQuerySearchFiltersAudienceFilters): any {
  return dashboardV2WidgetCohortDefinitionRequestQueryFiltersAudienceFiltersToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQuerySearchFiltersGraphFilterTarget {
  /**
  * End node of the target range.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#end DashboardV2#end}
  */
  readonly end?: string;
  /**
  * Start node of the target range.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#start DashboardV2#start}
  */
  readonly start?: string;
  /**
  * Target type.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#type DashboardV2#type}
  */
  readonly type: string;
  /**
  * Target node value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#value DashboardV2#value}
  */
  readonly value?: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQuerySearchFiltersGraphFilterTargetToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQuerySearchFiltersGraphFilterTarget): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQuerySearchFiltersGraphFilterTargetToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQuerySearchFiltersGraphFilterTarget): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryComputeTargetToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQuerySearchFiltersGraphFilter {
  /**
  * Graph filter name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name?: string;
  /**
  * Graph filter operator.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#operator DashboardV2#operator}
  */
  readonly operator?: string;
  /**
  * Graph filter value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#value DashboardV2#value}
  */
  readonly value?: number;
  /**
  * target block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#target DashboardV2#target}
  */
  readonly target?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQuerySearchFiltersGraphFilterTarget;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQuerySearchFiltersGraphFilterToTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQuerySearchFiltersGraphFilter | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQuerySearchFiltersGraphFilterToHclTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQuerySearchFiltersGraphFilter | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersGraphFilterToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQuerySearchFilters {
  /**
  * String filter for the user journey search.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#string_filter DashboardV2#string_filter}
  */
  readonly stringFilter?: string;
  /**
  * audience_filters block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#audience_filters DashboardV2#audience_filters}
  */
  readonly audienceFilters?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQuerySearchFiltersAudienceFilters;
  /**
  * graph_filter block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#graph_filter DashboardV2#graph_filter}
  */
  readonly graphFilter?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQuerySearchFiltersGraphFilter[] | cdktn.IResolvable;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQuerySearchFiltersToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQuerySearchFilters): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQuerySearchFiltersToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQuerySearchFilters): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchFiltersToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQuerySearchJoinKeys {
  /**
  * Primary join key.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#primary DashboardV2#primary}
  */
  readonly primary: string;
  /**
  * Secondary join keys.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#secondary DashboardV2#secondary}
  */
  readonly secondary?: string[];
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQuerySearchJoinKeysToTerraform(struct?: DashboardV2WidgetSankeyDefinitionRequestRumRequestQueryJoinKeysOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQuerySearchJoinKeys): any {
  return dashboardV2WidgetSankeyDefinitionRequestRumRequestQueryJoinKeysToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQuerySearchJoinKeysToHclTerraform(struct?: DashboardV2WidgetSankeyDefinitionRequestRumRequestQueryJoinKeysOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQuerySearchJoinKeys): any {
  return dashboardV2WidgetSankeyDefinitionRequestRumRequestQueryJoinKeysToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQuerySearch {
  /**
  * Expression describing the journey between nodes.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#expression DashboardV2#expression}
  */
  readonly expression: string;
  /**
  * JSON object mapping journey node names to Product Analytics base queries.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#node_objects DashboardV2#node_objects}
  */
  readonly nodeObjects: string;
  /**
  * JSON object mapping journey step names to display aliases.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#step_aliases DashboardV2#step_aliases}
  */
  readonly stepAliases?: string;
  /**
  * filters block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#filters DashboardV2#filters}
  */
  readonly filters?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQuerySearchFilters;
  /**
  * join_keys block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#join_keys DashboardV2#join_keys}
  */
  readonly joinKeys?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQuerySearchJoinKeys;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQuerySearchToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQuerySearch): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQuerySearchToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQuerySearch): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQuerySearchToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQuery {
  /**
  * Data source for User Journey queries. Valid values are `product_analytics_journey`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#data_source DashboardV2#data_source}
  */
  readonly dataSource: string;
  /**
  * Name of the query for use in formulas.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#name DashboardV2#name}
  */
  readonly name: string;
  /**
  * compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#compute DashboardV2#compute}
  */
  readonly compute: DashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQueryCompute;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#group_by DashboardV2#group_by}
  */
  readonly groupBy?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQueryGroupBy[] | cdktn.IResolvable;
  /**
  * search block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#search DashboardV2#search}
  */
  readonly search: DashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQuerySearch;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryUserJourneyQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeQuery {
  /**
  * apm_dependency_stats_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#apm_dependency_stats_query DashboardV2#apm_dependency_stats_query}
  */
  readonly apmDependencyStatsQuery?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryApmDependencyStatsQuery;
  /**
  * apm_metrics_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#apm_metrics_query DashboardV2#apm_metrics_query}
  */
  readonly apmMetricsQuery?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryApmMetricsQuery;
  /**
  * apm_resource_stats_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#apm_resource_stats_query DashboardV2#apm_resource_stats_query}
  */
  readonly apmResourceStatsQuery?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryApmResourceStatsQuery;
  /**
  * cloud_cost_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#cloud_cost_query DashboardV2#cloud_cost_query}
  */
  readonly cloudCostQuery?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryCloudCostQuery;
  /**
  * event_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#event_query DashboardV2#event_query}
  */
  readonly eventQuery?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryEventQuery;
  /**
  * metric_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#metric_query DashboardV2#metric_query}
  */
  readonly metricQuery?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryMetricQuery;
  /**
  * process_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#process_query DashboardV2#process_query}
  */
  readonly processQuery?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryProcessQuery;
  /**
  * product_analytics_extended_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#product_analytics_extended_query DashboardV2#product_analytics_extended_query}
  */
  readonly productAnalyticsExtendedQuery?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryProductAnalyticsExtendedQuery;
  /**
  * retention_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#retention_query DashboardV2#retention_query}
  */
  readonly retentionQuery?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryRetentionQuery;
  /**
  * slo_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#slo_query DashboardV2#slo_query}
  */
  readonly sloQuery?: DashboardV2WidgetHostmapDefinitionRequestSizeQuerySloQuery;
  /**
  * user_journey_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#user_journey_query DashboardV2#user_journey_query}
  */
  readonly userJourneyQuery?: DashboardV2WidgetHostmapDefinitionRequestSizeQueryUserJourneyQuery;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryToTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestSizeQuery | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeQueryToHclTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestSizeQuery | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeRumQueryComputeQuery {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet?: string;
  /**
  * Define the time interval in seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#interval DashboardV2#interval}
  */
  readonly interval?: number;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeRumQueryComputeQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeRumQueryComputeQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeRumQueryComputeQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeRumQueryComputeQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeRumQueryGroupBySortQuery {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet?: string;
  /**
  * Widget sorting methods. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#order DashboardV2#order}
  */
  readonly order: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeRumQueryGroupBySortQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeRumQueryGroupBySortQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeRumQueryGroupBySortQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeRumQueryGroupBySortQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeRumQueryGroupBy {
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet?: string;
  /**
  * The maximum number of items in the group.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#limit DashboardV2#limit}
  */
  readonly limit?: number;
  /**
  * sort_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#sort_query DashboardV2#sort_query}
  */
  readonly sortQuery?: DashboardV2WidgetHostmapDefinitionRequestSizeRumQueryGroupBySortQuery;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeRumQueryGroupByToTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestSizeRumQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupByToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeRumQueryGroupByToHclTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestSizeRumQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupByToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeRumQueryMultiCompute {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet?: string;
  /**
  * Define the time interval in seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#interval DashboardV2#interval}
  */
  readonly interval?: number;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeRumQueryMultiComputeToTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestSizeRumQueryMultiCompute | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryMultiComputeToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeRumQueryMultiComputeToHclTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestSizeRumQueryMultiCompute | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryMultiComputeToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeRumQuery {
  /**
  * A comma separated-list of index names. Use `*` to query all indexes at once. [Multiple Indexes](https://docs.datadoghq.com/logs/indexes/#multiple-indexes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#index DashboardV2#index}
  */
  readonly index: string;
  /**
  * The search query to use.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#search_query DashboardV2#search_query}
  */
  readonly searchQuery?: string;
  /**
  * compute_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#compute_query DashboardV2#compute_query}
  */
  readonly computeQuery?: DashboardV2WidgetHostmapDefinitionRequestSizeRumQueryComputeQuery;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#group_by DashboardV2#group_by}
  */
  readonly groupBy?: DashboardV2WidgetHostmapDefinitionRequestSizeRumQueryGroupBy[] | cdktn.IResolvable;
  /**
  * multi_compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#multi_compute DashboardV2#multi_compute}
  */
  readonly multiCompute?: DashboardV2WidgetHostmapDefinitionRequestSizeRumQueryMultiCompute[] | cdktn.IResolvable;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeRumQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeRumQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeRumQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeRumQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeSecurityQueryComputeQuery {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet?: string;
  /**
  * Define the time interval in seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#interval DashboardV2#interval}
  */
  readonly interval?: number;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeSecurityQueryComputeQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeSecurityQueryComputeQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeSecurityQueryComputeQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeSecurityQueryComputeQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryComputeQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeSecurityQueryGroupBySortQuery {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet?: string;
  /**
  * Widget sorting methods. Valid values are `asc`, `desc`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#order DashboardV2#order}
  */
  readonly order: string;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeSecurityQueryGroupBySortQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeSecurityQueryGroupBySortQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeSecurityQueryGroupBySortQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeSecurityQueryGroupBySortQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupBySortQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeSecurityQueryGroupBy {
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet?: string;
  /**
  * The maximum number of items in the group.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#limit DashboardV2#limit}
  */
  readonly limit?: number;
  /**
  * sort_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#sort_query DashboardV2#sort_query}
  */
  readonly sortQuery?: DashboardV2WidgetHostmapDefinitionRequestSizeSecurityQueryGroupBySortQuery;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeSecurityQueryGroupByToTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestSizeSecurityQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupByToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeSecurityQueryGroupByToHclTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestSizeSecurityQueryGroupBy | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryGroupByToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeSecurityQueryMultiCompute {
  /**
  * The aggregation method.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#aggregation DashboardV2#aggregation}
  */
  readonly aggregation: string;
  /**
  * The facet name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#facet DashboardV2#facet}
  */
  readonly facet?: string;
  /**
  * Define the time interval in seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#interval DashboardV2#interval}
  */
  readonly interval?: number;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeSecurityQueryMultiComputeToTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestSizeSecurityQueryMultiCompute | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryMultiComputeToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeSecurityQueryMultiComputeToHclTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestSizeSecurityQueryMultiCompute | cdktn.IResolvable): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryMultiComputeToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSizeSecurityQuery {
  /**
  * A comma separated-list of index names. Use `*` to query all indexes at once. [Multiple Indexes](https://docs.datadoghq.com/logs/indexes/#multiple-indexes).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#index DashboardV2#index}
  */
  readonly index: string;
  /**
  * The search query to use.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#search_query DashboardV2#search_query}
  */
  readonly searchQuery?: string;
  /**
  * compute_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#compute_query DashboardV2#compute_query}
  */
  readonly computeQuery?: DashboardV2WidgetHostmapDefinitionRequestSizeSecurityQueryComputeQuery;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#group_by DashboardV2#group_by}
  */
  readonly groupBy?: DashboardV2WidgetHostmapDefinitionRequestSizeSecurityQueryGroupBy[] | cdktn.IResolvable;
  /**
  * multi_compute block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#multi_compute DashboardV2#multi_compute}
  */
  readonly multiCompute?: DashboardV2WidgetHostmapDefinitionRequestSizeSecurityQueryMultiCompute[] | cdktn.IResolvable;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeSecurityQueryToTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeSecurityQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeSecurityQueryToHclTerraform(struct?: DashboardV2WidgetChangeDefinitionRequestApmQueryOutputReference | DashboardV2WidgetHostmapDefinitionRequestSizeSecurityQuery): any {
  return dashboardV2WidgetChangeDefinitionRequestApmQueryToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestSize {
  /**
  * The metric query to use for this widget. **Deprecated.** Use queries and formulas instead.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#q DashboardV2#q}
  */
  readonly q?: string;
  /**
  * apm_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#apm_query DashboardV2#apm_query}
  */
  readonly apmQuery?: DashboardV2WidgetHostmapDefinitionRequestSizeApmQuery;
  /**
  * formula block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#formula DashboardV2#formula}
  */
  readonly formula?: DashboardV2WidgetHostmapDefinitionRequestSizeFormula[] | cdktn.IResolvable;
  /**
  * log_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#log_query DashboardV2#log_query}
  */
  readonly logQuery?: DashboardV2WidgetHostmapDefinitionRequestSizeLogQuery;
  /**
  * process_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#process_query DashboardV2#process_query}
  */
  readonly processQuery?: DashboardV2WidgetHostmapDefinitionRequestSizeProcessQuery;
  /**
  * query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query?: DashboardV2WidgetHostmapDefinitionRequestSizeQuery[] | cdktn.IResolvable;
  /**
  * rum_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#rum_query DashboardV2#rum_query}
  */
  readonly rumQuery?: DashboardV2WidgetHostmapDefinitionRequestSizeRumQuery;
  /**
  * security_query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#security_query DashboardV2#security_query}
  */
  readonly securityQuery?: DashboardV2WidgetHostmapDefinitionRequestSizeSecurityQuery;
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeToTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestFillOutputReference | DashboardV2WidgetHostmapDefinitionRequestSize): any {
  return dashboardV2WidgetHostmapDefinitionRequestFillToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionRequestSizeToHclTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestFillOutputReference | DashboardV2WidgetHostmapDefinitionRequestSize): any {
  return dashboardV2WidgetHostmapDefinitionRequestFillToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionRequestStyle {
  /**
  * Maximum value for the fill color scale. Omit to use automatic scaling.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#fill_max DashboardV2#fill_max}
  */
  readonly fillMax?: number;
  /**
  * Minimum value for the fill color scale. Omit to use automatic scaling.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#fill_min DashboardV2#fill_min}
  */
  readonly fillMin?: number;
  /**
  * Color palette name or alias.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#palette DashboardV2#palette}
  */
  readonly palette?: string;
  /**
  * Whether to invert the color palette.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#palette_flip DashboardV2#palette_flip}
  */
  readonly paletteFlip?: boolean | cdktn.IResolvable;
}

export function dashboardV2WidgetHostmapDefinitionRequestStyleToTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestStyleOutputReference | DashboardV2WidgetHostmapDefinitionRequestStyle): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    fill_max: cdktn.numberToTerraform(struct!.fillMax),
    fill_min: cdktn.numberToTerraform(struct!.fillMin),
    palette: cdktn.stringToTerraform(struct!.palette),
    palette_flip: cdktn.booleanToTerraform(struct!.paletteFlip),
  }
}


export function dashboardV2WidgetHostmapDefinitionRequestStyleToHclTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestStyleOutputReference | DashboardV2WidgetHostmapDefinitionRequestStyle): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    fill_max: {
      value: cdktn.numberToHclTerraform(struct!.fillMax),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    fill_min: {
      value: cdktn.numberToHclTerraform(struct!.fillMin),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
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

export class DashboardV2WidgetHostmapDefinitionRequestStyleOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): DashboardV2WidgetHostmapDefinitionRequestStyle | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._fillMax !== undefined) {
      hasAnyValues = true;
      internalValueResult.fillMax = this._fillMax;
    }
    if (this._fillMin !== undefined) {
      hasAnyValues = true;
      internalValueResult.fillMin = this._fillMin;
    }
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

  public set internalValue(value: DashboardV2WidgetHostmapDefinitionRequestStyle | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._fillMax = undefined;
      this._fillMin = undefined;
      this._palette = undefined;
      this._paletteFlip = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._fillMax = value.fillMax;
      this._fillMin = value.fillMin;
      this._palette = value.palette;
      this._paletteFlip = value.paletteFlip;
    }
  }

  // fill_max - computed: false, optional: true, required: false
  private _fillMax?: number; 
  public get fillMax() {
    return this.getNumberAttribute('fill_max');
  }
  public set fillMax(value: number) {
    this._fillMax = value;
  }
  public resetFillMax() {
    this._fillMax = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get fillMaxInput() {
    return this._fillMax;
  }

  // fill_min - computed: false, optional: true, required: false
  private _fillMin?: number; 
  public get fillMin() {
    return this.getNumberAttribute('fill_min');
  }
  public set fillMin(value: number) {
    this._fillMin = value;
  }
  public resetFillMin() {
    this._fillMin = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get fillMinInput() {
    return this._fillMin;
  }

  // palette - computed: false, optional: true, required: false
  private _palette?: string; 
  public get palette() {
    return this.getStringAttribute('palette');
  }
  public set palette(value: string) {
    this._palette = value;
  }
  public resetPalette() {
    this._palette = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get paletteInput() {
    return this._palette;
  }

  // palette_flip - computed: false, optional: true, required: false
  private _paletteFlip?: boolean | cdktn.IResolvable; 
  public get paletteFlip() {
    return this.getBooleanAttribute('palette_flip');
  }
  public set paletteFlip(value: boolean | cdktn.IResolvable) {
    this._paletteFlip = value;
  }
  public resetPaletteFlip() {
    this._paletteFlip = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get paletteFlipInput() {
    return this._paletteFlip;
  }
}
export interface DashboardV2WidgetHostmapDefinitionRequest {
  /**
  * Filter string for the entity set in tag format, such as `env:prod`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#filter DashboardV2#filter}
  */
  readonly filter?: string;
  /**
  * Maximum number of rows to return from the DDSQL data-projection request.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#limit DashboardV2#limit}
  */
  readonly limit?: number;
  /**
  * Whether to hide entities that have no group assignment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#no_group_hosts DashboardV2#no_group_hosts}
  */
  readonly noGroupHosts?: boolean | cdktn.IResolvable;
  /**
  * Whether to hide entities that have no enrichment data.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#no_metric_hosts DashboardV2#no_metric_hosts}
  */
  readonly noMetricHosts?: boolean | cdktn.IResolvable;
  /**
  * Infrastructure entity type to visualize. Valid values are `host`, `container`, `pod`, `cluster`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#node_type DashboardV2#node_type}
  */
  readonly nodeType?: string;
  /**
  * Identifies an infrastructure-backed or DDSQL data-projection host map request. Valid values are `infrastructure_hostmap`, `data_projection`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#request_type DashboardV2#request_type}
  */
  readonly requestType?: string;
  /**
  * child block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#child DashboardV2#child}
  */
  readonly child?: DashboardV2WidgetHostmapDefinitionRequestChild;
  /**
  * conditional_formats block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#conditional_formats DashboardV2#conditional_formats}
  */
  readonly conditionalFormats?: DashboardV2WidgetHostmapDefinitionRequestConditionalFormats[] | cdktn.IResolvable;
  /**
  * enrichment block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#enrichment DashboardV2#enrichment}
  */
  readonly enrichment?: DashboardV2WidgetHostmapDefinitionRequestEnrichment[] | cdktn.IResolvable;
  /**
  * fill block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#fill DashboardV2#fill}
  */
  readonly fill?: DashboardV2WidgetHostmapDefinitionRequestFill;
  /**
  * group_by block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#group_by DashboardV2#group_by}
  */
  readonly groupBy?: DashboardV2WidgetHostmapDefinitionRequestGroupBy[] | cdktn.IResolvable;
  /**
  * projection block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#projection DashboardV2#projection}
  */
  readonly projection?: DashboardV2WidgetHostmapDefinitionRequestProjection;
  /**
  * query block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#query DashboardV2#query}
  */
  readonly query?: DashboardV2WidgetHostmapDefinitionRequestQuery;
  /**
  * size block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#size DashboardV2#size}
  */
  readonly size?: DashboardV2WidgetHostmapDefinitionRequestSize;
  /**
  * style block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#style DashboardV2#style}
  */
  readonly style?: DashboardV2WidgetHostmapDefinitionRequestStyle;
}

export function dashboardV2WidgetHostmapDefinitionRequestToTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestOutputReference | DashboardV2WidgetHostmapDefinitionRequest): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    filter: cdktn.stringToTerraform(struct!.filter),
    limit: cdktn.numberToTerraform(struct!.limit),
    no_group_hosts: cdktn.booleanToTerraform(struct!.noGroupHosts),
    no_metric_hosts: cdktn.booleanToTerraform(struct!.noMetricHosts),
    node_type: cdktn.stringToTerraform(struct!.nodeType),
    request_type: cdktn.stringToTerraform(struct!.requestType),
    child: dashboardV2WidgetHostmapDefinitionRequestChildToTerraform(struct!.child),
    conditional_formats: cdktn.listMapper(dashboardV2WidgetHostmapDefinitionRequestConditionalFormatsToTerraform, true)(struct!.conditionalFormats),
    enrichment: cdktn.listMapper(dashboardV2WidgetHostmapDefinitionRequestEnrichmentToTerraform, true)(struct!.enrichment),
    fill: dashboardV2WidgetHostmapDefinitionRequestFillToTerraform(struct!.fill),
    group_by: cdktn.listMapper(dashboardV2WidgetHostmapDefinitionRequestGroupByToTerraform, true)(struct!.groupBy),
    projection: dashboardV2WidgetHostmapDefinitionRequestProjectionToTerraform(struct!.projection),
    query: dashboardV2WidgetHostmapDefinitionRequestQueryToTerraform(struct!.query),
    size: dashboardV2WidgetHostmapDefinitionRequestFillToTerraform(struct!.size),
    style: dashboardV2WidgetHostmapDefinitionRequestStyleToTerraform(struct!.style),
  }
}


export function dashboardV2WidgetHostmapDefinitionRequestToHclTerraform(struct?: DashboardV2WidgetHostmapDefinitionRequestOutputReference | DashboardV2WidgetHostmapDefinitionRequest): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    filter: {
      value: cdktn.stringToHclTerraform(struct!.filter),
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
    no_group_hosts: {
      value: cdktn.booleanToHclTerraform(struct!.noGroupHosts),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    no_metric_hosts: {
      value: cdktn.booleanToHclTerraform(struct!.noMetricHosts),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    node_type: {
      value: cdktn.stringToHclTerraform(struct!.nodeType),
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
    child: {
      value: dashboardV2WidgetHostmapDefinitionRequestChildToHclTerraform(struct!.child),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetHostmapDefinitionRequestChildList",
    },
    conditional_formats: {
      value: cdktn.listMapperHcl(dashboardV2WidgetHostmapDefinitionRequestConditionalFormatsToHclTerraform, true)(struct!.conditionalFormats),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetHostmapDefinitionRequestConditionalFormatsList",
    },
    enrichment: {
      value: cdktn.listMapperHcl(dashboardV2WidgetHostmapDefinitionRequestEnrichmentToHclTerraform, true)(struct!.enrichment),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetHostmapDefinitionRequestEnrichmentList",
    },
    fill: {
      value: dashboardV2WidgetHostmapDefinitionRequestFillToHclTerraform(struct!.fill),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetHostmapDefinitionRequestFillList",
    },
    group_by: {
      value: cdktn.listMapperHcl(dashboardV2WidgetHostmapDefinitionRequestGroupByToHclTerraform, true)(struct!.groupBy),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetHostmapDefinitionRequestGroupByList",
    },
    projection: {
      value: dashboardV2WidgetHostmapDefinitionRequestProjectionToHclTerraform(struct!.projection),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetHostmapDefinitionRequestProjectionList",
    },
    query: {
      value: dashboardV2WidgetHostmapDefinitionRequestQueryToHclTerraform(struct!.query),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetHostmapDefinitionRequestQueryList",
    },
    size: {
      value: dashboardV2WidgetHostmapDefinitionRequestFillToHclTerraform(struct!.size),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetHostmapDefinitionRequestFillList",
    },
    style: {
      value: dashboardV2WidgetHostmapDefinitionRequestStyleToHclTerraform(struct!.style),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetHostmapDefinitionRequestStyleList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DashboardV2WidgetHostmapDefinitionRequestOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): DashboardV2WidgetHostmapDefinitionRequest | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._filter !== undefined) {
      hasAnyValues = true;
      internalValueResult.filter = this._filter;
    }
    if (this._limit !== undefined) {
      hasAnyValues = true;
      internalValueResult.limit = this._limit;
    }
    if (this._noGroupHosts !== undefined) {
      hasAnyValues = true;
      internalValueResult.noGroupHosts = this._noGroupHosts;
    }
    if (this._noMetricHosts !== undefined) {
      hasAnyValues = true;
      internalValueResult.noMetricHosts = this._noMetricHosts;
    }
    if (this._nodeType !== undefined) {
      hasAnyValues = true;
      internalValueResult.nodeType = this._nodeType;
    }
    if (this._requestType !== undefined) {
      hasAnyValues = true;
      internalValueResult.requestType = this._requestType;
    }
    if (this._child?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.child = this._child?.internalValue;
    }
    if (this._conditionalFormats?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.conditionalFormats = this._conditionalFormats?.internalValue;
    }
    if (this._enrichment?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.enrichment = this._enrichment?.internalValue;
    }
    if (this._fill?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.fill = this._fill?.internalValue;
    }
    if (this._groupBy?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.groupBy = this._groupBy?.internalValue;
    }
    if (this._projection?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.projection = this._projection?.internalValue;
    }
    if (this._query?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.query = this._query?.internalValue;
    }
    if (this._size?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.size = this._size?.internalValue;
    }
    if (this._style?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.style = this._style?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DashboardV2WidgetHostmapDefinitionRequest | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._filter = undefined;
      this._limit = undefined;
      this._noGroupHosts = undefined;
      this._noMetricHosts = undefined;
      this._nodeType = undefined;
      this._requestType = undefined;
      this._child.internalValue = undefined;
      this._conditionalFormats.internalValue = undefined;
      this._enrichment.internalValue = undefined;
      this._fill.internalValue = undefined;
      this._groupBy.internalValue = undefined;
      this._projection.internalValue = undefined;
      this._query.internalValue = undefined;
      this._size.internalValue = undefined;
      this._style.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._filter = value.filter;
      this._limit = value.limit;
      this._noGroupHosts = value.noGroupHosts;
      this._noMetricHosts = value.noMetricHosts;
      this._nodeType = value.nodeType;
      this._requestType = value.requestType;
      this._child.internalValue = value.child;
      this._conditionalFormats.internalValue = value.conditionalFormats;
      this._enrichment.internalValue = value.enrichment;
      this._fill.internalValue = value.fill;
      this._groupBy.internalValue = value.groupBy;
      this._projection.internalValue = value.projection;
      this._query.internalValue = value.query;
      this._size.internalValue = value.size;
      this._style.internalValue = value.style;
    }
  }

  // filter - computed: false, optional: true, required: false
  private _filter?: string; 
  public get filter() {
    return this.getStringAttribute('filter');
  }
  public set filter(value: string) {
    this._filter = value;
  }
  public resetFilter() {
    this._filter = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get filterInput() {
    return this._filter;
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

  // no_group_hosts - computed: false, optional: true, required: false
  private _noGroupHosts?: boolean | cdktn.IResolvable; 
  public get noGroupHosts() {
    return this.getBooleanAttribute('no_group_hosts');
  }
  public set noGroupHosts(value: boolean | cdktn.IResolvable) {
    this._noGroupHosts = value;
  }
  public resetNoGroupHosts() {
    this._noGroupHosts = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get noGroupHostsInput() {
    return this._noGroupHosts;
  }

  // no_metric_hosts - computed: false, optional: true, required: false
  private _noMetricHosts?: boolean | cdktn.IResolvable; 
  public get noMetricHosts() {
    return this.getBooleanAttribute('no_metric_hosts');
  }
  public set noMetricHosts(value: boolean | cdktn.IResolvable) {
    this._noMetricHosts = value;
  }
  public resetNoMetricHosts() {
    this._noMetricHosts = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get noMetricHostsInput() {
    return this._noMetricHosts;
  }

  // node_type - computed: false, optional: true, required: false
  private _nodeType?: string; 
  public get nodeType() {
    return this.getStringAttribute('node_type');
  }
  public set nodeType(value: string) {
    this._nodeType = value;
  }
  public resetNodeType() {
    this._nodeType = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get nodeTypeInput() {
    return this._nodeType;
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

  // child - computed: false, optional: true, required: false
  private _child = new DashboardV2WidgetHostmapDefinitionRequestChildOutputReference(this, "child");
  public get child() {
    return this._child;
  }
  public putChild(value: DashboardV2WidgetHostmapDefinitionRequestChild) {
    this._child.internalValue = value;
  }
  public resetChild() {
    this._child.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get childInput() {
    return this._child.internalValue;
  }

  // conditional_formats - computed: false, optional: true, required: false
  private _conditionalFormats = new DashboardV2WidgetHostmapDefinitionRequestConditionalFormatsList(this, "conditional_formats", false);
  public get conditionalFormats() {
    return this._conditionalFormats;
  }
  public putConditionalFormats(value: DashboardV2WidgetHostmapDefinitionRequestConditionalFormats[] | cdktn.IResolvable) {
    this._conditionalFormats.internalValue = value;
  }
  public resetConditionalFormats() {
    this._conditionalFormats.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get conditionalFormatsInput() {
    return this._conditionalFormats.internalValue;
  }

  // enrichment - computed: false, optional: true, required: false
  private _enrichment = new DashboardV2WidgetHostmapDefinitionRequestEnrichmentList(this, "enrichment", false);
  public get enrichment() {
    return this._enrichment;
  }
  public putEnrichment(value: DashboardV2WidgetHostmapDefinitionRequestEnrichment[] | cdktn.IResolvable) {
    this._enrichment.internalValue = value;
  }
  public resetEnrichment() {
    this._enrichment.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get enrichmentInput() {
    return this._enrichment.internalValue;
  }

  // fill - computed: false, optional: true, required: false
  private _fill = new DashboardV2WidgetHostmapDefinitionRequestFillOutputReference(this, "fill");
  public get fill() {
    return this._fill;
  }
  public putFill(value: DashboardV2WidgetHostmapDefinitionRequestFill) {
    this._fill.internalValue = value;
  }
  public resetFill() {
    this._fill.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get fillInput() {
    return this._fill.internalValue;
  }

  // group_by - computed: false, optional: true, required: false
  private _groupBy = new DashboardV2WidgetHostmapDefinitionRequestGroupByList(this, "group_by", false);
  public get groupBy() {
    return this._groupBy;
  }
  public putGroupBy(value: DashboardV2WidgetHostmapDefinitionRequestGroupBy[] | cdktn.IResolvable) {
    this._groupBy.internalValue = value;
  }
  public resetGroupBy() {
    this._groupBy.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get groupByInput() {
    return this._groupBy.internalValue;
  }

  // projection - computed: false, optional: true, required: false
  private _projection = new DashboardV2WidgetHostmapDefinitionRequestProjectionOutputReference(this, "projection");
  public get projection() {
    return this._projection;
  }
  public putProjection(value: DashboardV2WidgetHostmapDefinitionRequestProjection) {
    this._projection.internalValue = value;
  }
  public resetProjection() {
    this._projection.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get projectionInput() {
    return this._projection.internalValue;
  }

  // query - computed: false, optional: true, required: false
  private _query = new DashboardV2WidgetHostmapDefinitionRequestQueryOutputReference(this, "query");
  public get query() {
    return this._query;
  }
  public putQuery(value: DashboardV2WidgetHostmapDefinitionRequestQuery) {
    this._query.internalValue = value;
  }
  public resetQuery() {
    this._query.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get queryInput() {
    return this._query.internalValue;
  }

  // size - computed: false, optional: true, required: false
  private _size = new DashboardV2WidgetHostmapDefinitionRequestFillOutputReference(this, "size");
  public get size() {
    return this._size;
  }
  public putSize(value: DashboardV2WidgetHostmapDefinitionRequestSize) {
    this._size.internalValue = value;
  }
  public resetSize() {
    this._size.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get sizeInput(): DashboardV2WidgetHostmapDefinitionRequestSize | undefined {
    return this._size.internalValue;
  }

  // style - computed: false, optional: true, required: false
  private _style = new DashboardV2WidgetHostmapDefinitionRequestStyleOutputReference(this, "style");
  public get style() {
    return this._style;
  }
  public putStyle(value: DashboardV2WidgetHostmapDefinitionRequestStyle) {
    this._style.internalValue = value;
  }
  public resetStyle() {
    this._style.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get styleInput() {
    return this._style.internalValue;
  }
}
export interface DashboardV2WidgetHostmapDefinitionStyle {
  /**
  * The max value to use to color the map.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#fill_max DashboardV2#fill_max}
  */
  readonly fillMax?: string;
  /**
  * The min value to use to color the map.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#fill_min DashboardV2#fill_min}
  */
  readonly fillMin?: string;
  /**
  * A color palette to apply to the widget. The available options are available at: https://docs.datadoghq.com/dashboards/widgets/timeseries/#appearance.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#palette DashboardV2#palette}
  */
  readonly palette?: string;
  /**
  * A Boolean indicating whether to flip the palette tones.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#palette_flip DashboardV2#palette_flip}
  */
  readonly paletteFlip?: boolean | cdktn.IResolvable;
}

export function dashboardV2WidgetHostmapDefinitionStyleToTerraform(struct?: DashboardV2WidgetHostmapDefinitionStyleOutputReference | DashboardV2WidgetHostmapDefinitionStyle): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    fill_max: cdktn.stringToTerraform(struct!.fillMax),
    fill_min: cdktn.stringToTerraform(struct!.fillMin),
    palette: cdktn.stringToTerraform(struct!.palette),
    palette_flip: cdktn.booleanToTerraform(struct!.paletteFlip),
  }
}


export function dashboardV2WidgetHostmapDefinitionStyleToHclTerraform(struct?: DashboardV2WidgetHostmapDefinitionStyleOutputReference | DashboardV2WidgetHostmapDefinitionStyle): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    fill_max: {
      value: cdktn.stringToHclTerraform(struct!.fillMax),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    fill_min: {
      value: cdktn.stringToHclTerraform(struct!.fillMin),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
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

export class DashboardV2WidgetHostmapDefinitionStyleOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): DashboardV2WidgetHostmapDefinitionStyle | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._fillMax !== undefined) {
      hasAnyValues = true;
      internalValueResult.fillMax = this._fillMax;
    }
    if (this._fillMin !== undefined) {
      hasAnyValues = true;
      internalValueResult.fillMin = this._fillMin;
    }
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

  public set internalValue(value: DashboardV2WidgetHostmapDefinitionStyle | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._fillMax = undefined;
      this._fillMin = undefined;
      this._palette = undefined;
      this._paletteFlip = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._fillMax = value.fillMax;
      this._fillMin = value.fillMin;
      this._palette = value.palette;
      this._paletteFlip = value.paletteFlip;
    }
  }

  // fill_max - computed: false, optional: true, required: false
  private _fillMax?: string; 
  public get fillMax() {
    return this.getStringAttribute('fill_max');
  }
  public set fillMax(value: string) {
    this._fillMax = value;
  }
  public resetFillMax() {
    this._fillMax = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get fillMaxInput() {
    return this._fillMax;
  }

  // fill_min - computed: false, optional: true, required: false
  private _fillMin?: string; 
  public get fillMin() {
    return this.getStringAttribute('fill_min');
  }
  public set fillMin(value: string) {
    this._fillMin = value;
  }
  public resetFillMin() {
    this._fillMin = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get fillMinInput() {
    return this._fillMin;
  }

  // palette - computed: false, optional: true, required: false
  private _palette?: string; 
  public get palette() {
    return this.getStringAttribute('palette');
  }
  public set palette(value: string) {
    this._palette = value;
  }
  public resetPalette() {
    this._palette = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get paletteInput() {
    return this._palette;
  }

  // palette_flip - computed: false, optional: true, required: false
  private _paletteFlip?: boolean | cdktn.IResolvable; 
  public get paletteFlip() {
    return this.getBooleanAttribute('palette_flip');
  }
  public set paletteFlip(value: boolean | cdktn.IResolvable) {
    this._paletteFlip = value;
  }
  public resetPaletteFlip() {
    this._paletteFlip = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get paletteFlipInput() {
    return this._paletteFlip;
  }
}
export interface DashboardV2WidgetHostmapDefinitionTimeFixed {
  /**
  * Start time in seconds since epoch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#from DashboardV2#from}
  */
  readonly from: number;
  /**
  * End time in seconds since epoch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#to DashboardV2#to}
  */
  readonly to: number;
}

export function dashboardV2WidgetHostmapDefinitionTimeFixedToTerraform(struct?: DashboardV2DefaultTimeframeFixedOutputReference | DashboardV2WidgetHostmapDefinitionTimeFixed): any {
  return dashboardV2DefaultTimeframeFixedToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionTimeFixedToHclTerraform(struct?: DashboardV2DefaultTimeframeFixedOutputReference | DashboardV2WidgetHostmapDefinitionTimeFixed): any {
  return dashboardV2DefaultTimeframeFixedToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionTimeLive {
  /**
  * Unit of the time span. Valid values are `minute`, `hour`, `day`, `week`, `month`, `year`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#unit DashboardV2#unit}
  */
  readonly unit: string;
  /**
  * Value of the time span.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#value DashboardV2#value}
  */
  readonly value: number;
}

export function dashboardV2WidgetHostmapDefinitionTimeLiveToTerraform(struct?: DashboardV2DefaultTimeframeLiveOutputReference | DashboardV2WidgetHostmapDefinitionTimeLive): any {
  return dashboardV2DefaultTimeframeLiveToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionTimeLiveToHclTerraform(struct?: DashboardV2DefaultTimeframeLiveOutputReference | DashboardV2WidgetHostmapDefinitionTimeLive): any {
  return dashboardV2DefaultTimeframeLiveToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinitionTime {
  /**
  * fixed block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#fixed DashboardV2#fixed}
  */
  readonly fixed?: DashboardV2WidgetHostmapDefinitionTimeFixed;
  /**
  * live block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#live DashboardV2#live}
  */
  readonly live?: DashboardV2WidgetHostmapDefinitionTimeLive;
}

export function dashboardV2WidgetHostmapDefinitionTimeToTerraform(struct?: DashboardV2DefaultTimeframeOutputReference | DashboardV2WidgetHostmapDefinitionTime): any {
  return dashboardV2DefaultTimeframeToTerraform(struct);
}

export function dashboardV2WidgetHostmapDefinitionTimeToHclTerraform(struct?: DashboardV2DefaultTimeframeOutputReference | DashboardV2WidgetHostmapDefinitionTime): any {
  return dashboardV2DefaultTimeframeToHclTerraform(struct);
}
export interface DashboardV2WidgetHostmapDefinition {
  /**
  * The description of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#description DashboardV2#description}
  */
  readonly description?: string;
  /**
  * The list of tag prefixes to group by.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#group DashboardV2#group}
  */
  readonly group?: string[];
  /**
  * Hide any portion of the widget's timeframe that is incomplete due to cost data not being available.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#hide_incomplete_cost_data DashboardV2#hide_incomplete_cost_data}
  */
  readonly hideIncompleteCostData?: boolean | cdktn.IResolvable;
  /**
  * The timeframe to use when displaying the widget. Valid values are `1m`, `5m`, `10m`, `15m`, `30m`, `1h`, `4h`, `1d`, `2d`, `1w`, `1mo`, `3mo`, `6mo`, `week_to_date`, `month_to_date`, `1y`, `alert`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#live_span DashboardV2#live_span}
  */
  readonly liveSpan?: string;
  /**
  * A Boolean indicating whether to show the hosts that don't fit in a group.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#no_group_hosts DashboardV2#no_group_hosts}
  */
  readonly noGroupHosts?: boolean | cdktn.IResolvable;
  /**
  * A Boolean indicating whether to show nodes with no metrics.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#no_metric_hosts DashboardV2#no_metric_hosts}
  */
  readonly noMetricHosts?: boolean | cdktn.IResolvable;
  /**
  * The type of node used. Valid values are `host`, `container`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#node_type DashboardV2#node_type}
  */
  readonly nodeType?: string;
  /**
  * Notes/description text for the host map widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#notes DashboardV2#notes}
  */
  readonly notes?: string;
  /**
  * The list of tags used to filter the map.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#scope DashboardV2#scope}
  */
  readonly scope?: string[];
  /**
  * The title of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#title DashboardV2#title}
  */
  readonly title?: string;
  /**
  * The alignment of the widget's title. Valid values are `center`, `left`, `right`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#title_align DashboardV2#title_align}
  */
  readonly titleAlign?: string;
  /**
  * The size of the widget's title (defaults to 16).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#title_size DashboardV2#title_size}
  */
  readonly titleSize?: string;
  /**
  * custom_link block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#custom_link DashboardV2#custom_link}
  */
  readonly customLink?: DashboardV2WidgetHostmapDefinitionCustomLink[] | cdktn.IResolvable;
  /**
  * request block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#request DashboardV2#request}
  */
  readonly request?: DashboardV2WidgetHostmapDefinitionRequest;
  /**
  * style block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#style DashboardV2#style}
  */
  readonly style?: DashboardV2WidgetHostmapDefinitionStyle;
  /**
  * time block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#time DashboardV2#time}
  */
  readonly time?: DashboardV2WidgetHostmapDefinitionTime;
}

export function dashboardV2WidgetHostmapDefinitionToTerraform(struct?: DashboardV2WidgetHostmapDefinitionOutputReference | DashboardV2WidgetHostmapDefinition): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    description: cdktn.stringToTerraform(struct!.description),
    group: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.group),
    hide_incomplete_cost_data: cdktn.booleanToTerraform(struct!.hideIncompleteCostData),
    live_span: cdktn.stringToTerraform(struct!.liveSpan),
    no_group_hosts: cdktn.booleanToTerraform(struct!.noGroupHosts),
    no_metric_hosts: cdktn.booleanToTerraform(struct!.noMetricHosts),
    node_type: cdktn.stringToTerraform(struct!.nodeType),
    notes: cdktn.stringToTerraform(struct!.notes),
    scope: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.scope),
    title: cdktn.stringToTerraform(struct!.title),
    title_align: cdktn.stringToTerraform(struct!.titleAlign),
    title_size: cdktn.stringToTerraform(struct!.titleSize),
    custom_link: cdktn.listMapper(dashboardV2WidgetChangeDefinitionCustomLinkToTerraform, true)(struct!.customLink),
    request: dashboardV2WidgetHostmapDefinitionRequestToTerraform(struct!.request),
    style: dashboardV2WidgetHostmapDefinitionStyleToTerraform(struct!.style),
    time: dashboardV2DefaultTimeframeToTerraform(struct!.time),
  }
}


export function dashboardV2WidgetHostmapDefinitionToHclTerraform(struct?: DashboardV2WidgetHostmapDefinitionOutputReference | DashboardV2WidgetHostmapDefinition): any {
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
    group: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.group),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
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
    no_group_hosts: {
      value: cdktn.booleanToHclTerraform(struct!.noGroupHosts),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    no_metric_hosts: {
      value: cdktn.booleanToHclTerraform(struct!.noMetricHosts),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    node_type: {
      value: cdktn.stringToHclTerraform(struct!.nodeType),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    notes: {
      value: cdktn.stringToHclTerraform(struct!.notes),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    scope: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.scope),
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
    custom_link: {
      value: cdktn.listMapperHcl(dashboardV2WidgetChangeDefinitionCustomLinkToHclTerraform, true)(struct!.customLink),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetChangeDefinitionCustomLinkList",
    },
    request: {
      value: dashboardV2WidgetHostmapDefinitionRequestToHclTerraform(struct!.request),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetHostmapDefinitionRequestList",
    },
    style: {
      value: dashboardV2WidgetHostmapDefinitionStyleToHclTerraform(struct!.style),
      isBlock: true,
      type: "list",
      storageClassType: "DashboardV2WidgetHostmapDefinitionStyleList",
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

export class DashboardV2WidgetHostmapDefinitionOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): DashboardV2WidgetHostmapDefinition | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._description !== undefined) {
      hasAnyValues = true;
      internalValueResult.description = this._description;
    }
    if (this._group !== undefined) {
      hasAnyValues = true;
      internalValueResult.group = this._group;
    }
    if (this._hideIncompleteCostData !== undefined) {
      hasAnyValues = true;
      internalValueResult.hideIncompleteCostData = this._hideIncompleteCostData;
    }
    if (this._liveSpan !== undefined) {
      hasAnyValues = true;
      internalValueResult.liveSpan = this._liveSpan;
    }
    if (this._noGroupHosts !== undefined) {
      hasAnyValues = true;
      internalValueResult.noGroupHosts = this._noGroupHosts;
    }
    if (this._noMetricHosts !== undefined) {
      hasAnyValues = true;
      internalValueResult.noMetricHosts = this._noMetricHosts;
    }
    if (this._nodeType !== undefined) {
      hasAnyValues = true;
      internalValueResult.nodeType = this._nodeType;
    }
    if (this._notes !== undefined) {
      hasAnyValues = true;
      internalValueResult.notes = this._notes;
    }
    if (this._scope !== undefined) {
      hasAnyValues = true;
      internalValueResult.scope = this._scope;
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
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DashboardV2WidgetHostmapDefinition | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._description = undefined;
      this._group = undefined;
      this._hideIncompleteCostData = undefined;
      this._liveSpan = undefined;
      this._noGroupHosts = undefined;
      this._noMetricHosts = undefined;
      this._nodeType = undefined;
      this._notes = undefined;
      this._scope = undefined;
      this._title = undefined;
      this._titleAlign = undefined;
      this._titleSize = undefined;
      this._customLink.internalValue = undefined;
      this._request.internalValue = undefined;
      this._style.internalValue = undefined;
      this._time.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._description = value.description;
      this._group = value.group;
      this._hideIncompleteCostData = value.hideIncompleteCostData;
      this._liveSpan = value.liveSpan;
      this._noGroupHosts = value.noGroupHosts;
      this._noMetricHosts = value.noMetricHosts;
      this._nodeType = value.nodeType;
      this._notes = value.notes;
      this._scope = value.scope;
      this._title = value.title;
      this._titleAlign = value.titleAlign;
      this._titleSize = value.titleSize;
      this._customLink.internalValue = value.customLink;
      this._request.internalValue = value.request;
      this._style.internalValue = value.style;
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

  // group - computed: false, optional: true, required: false
  private _group?: string[]; 
  public get group() {
    return this.getListAttribute('group');
  }
  public set group(value: string[]) {
    this._group = value;
  }
  public resetGroup() {
    this._group = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get groupInput() {
    return this._group;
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

  // no_group_hosts - computed: false, optional: true, required: false
  private _noGroupHosts?: boolean | cdktn.IResolvable; 
  public get noGroupHosts() {
    return this.getBooleanAttribute('no_group_hosts');
  }
  public set noGroupHosts(value: boolean | cdktn.IResolvable) {
    this._noGroupHosts = value;
  }
  public resetNoGroupHosts() {
    this._noGroupHosts = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get noGroupHostsInput() {
    return this._noGroupHosts;
  }

  // no_metric_hosts - computed: false, optional: true, required: false
  private _noMetricHosts?: boolean | cdktn.IResolvable; 
  public get noMetricHosts() {
    return this.getBooleanAttribute('no_metric_hosts');
  }
  public set noMetricHosts(value: boolean | cdktn.IResolvable) {
    this._noMetricHosts = value;
  }
  public resetNoMetricHosts() {
    this._noMetricHosts = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get noMetricHostsInput() {
    return this._noMetricHosts;
  }

  // node_type - computed: false, optional: true, required: false
  private _nodeType?: string; 
  public get nodeType() {
    return this.getStringAttribute('node_type');
  }
  public set nodeType(value: string) {
    this._nodeType = value;
  }
  public resetNodeType() {
    this._nodeType = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get nodeTypeInput() {
    return this._nodeType;
  }

  // notes - computed: false, optional: true, required: false
  private _notes?: string; 
  public get notes() {
    return this.getStringAttribute('notes');
  }
  public set notes(value: string) {
    this._notes = value;
  }
  public resetNotes() {
    this._notes = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get notesInput() {
    return this._notes;
  }

  // scope - computed: false, optional: true, required: false
  private _scope?: string[]; 
  public get scope() {
    return this.getListAttribute('scope');
  }
  public set scope(value: string[]) {
    this._scope = value;
  }
  public resetScope() {
    this._scope = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get scopeInput() {
    return this._scope;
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
  public putCustomLink(value: DashboardV2WidgetHostmapDefinitionCustomLink[] | cdktn.IResolvable) {
    this._customLink.internalValue = value;
  }
  public resetCustomLink() {
    this._customLink.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get customLinkInput(): DashboardV2WidgetHostmapDefinitionCustomLink[] | cdktn.IResolvable | undefined {
    return this._customLink.internalValue;
  }

  // request - computed: false, optional: true, required: false
  private _request = new DashboardV2WidgetHostmapDefinitionRequestOutputReference(this, "request");
  public get request() {
    return this._request;
  }
  public putRequest(value: DashboardV2WidgetHostmapDefinitionRequest) {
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
  private _style = new DashboardV2WidgetHostmapDefinitionStyleOutputReference(this, "style");
  public get style() {
    return this._style;
  }
  public putStyle(value: DashboardV2WidgetHostmapDefinitionStyle) {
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
  public putTime(value: DashboardV2WidgetHostmapDefinitionTime) {
    this._time.internalValue = value;
  }
  public resetTime() {
    this._time.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get timeInput(): DashboardV2WidgetHostmapDefinitionTime | undefined {
    return this._time.internalValue;
  }
}
export interface DashboardV2WidgetIframeDefinitionTimeFixed {
  /**
  * Start time in seconds since epoch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#from DashboardV2#from}
  */
  readonly from: number;
  /**
  * End time in seconds since epoch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#to DashboardV2#to}
  */
  readonly to: number;
}

export function dashboardV2WidgetIframeDefinitionTimeFixedToTerraform(struct?: DashboardV2DefaultTimeframeFixedOutputReference | DashboardV2WidgetIframeDefinitionTimeFixed): any {
  return dashboardV2DefaultTimeframeFixedToTerraform(struct);
}

export function dashboardV2WidgetIframeDefinitionTimeFixedToHclTerraform(struct?: DashboardV2DefaultTimeframeFixedOutputReference | DashboardV2WidgetIframeDefinitionTimeFixed): any {
  return dashboardV2DefaultTimeframeFixedToHclTerraform(struct);
}
export interface DashboardV2WidgetIframeDefinitionTimeLive {
  /**
  * Unit of the time span. Valid values are `minute`, `hour`, `day`, `week`, `month`, `year`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#unit DashboardV2#unit}
  */
  readonly unit: string;
  /**
  * Value of the time span.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#value DashboardV2#value}
  */
  readonly value: number;
}

export function dashboardV2WidgetIframeDefinitionTimeLiveToTerraform(struct?: DashboardV2DefaultTimeframeLiveOutputReference | DashboardV2WidgetIframeDefinitionTimeLive): any {
  return dashboardV2DefaultTimeframeLiveToTerraform(struct);
}

export function dashboardV2WidgetIframeDefinitionTimeLiveToHclTerraform(struct?: DashboardV2DefaultTimeframeLiveOutputReference | DashboardV2WidgetIframeDefinitionTimeLive): any {
  return dashboardV2DefaultTimeframeLiveToHclTerraform(struct);
}
export interface DashboardV2WidgetIframeDefinitionTime {
  /**
  * fixed block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#fixed DashboardV2#fixed}
  */
  readonly fixed?: DashboardV2WidgetIframeDefinitionTimeFixed;
  /**
  * live block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#live DashboardV2#live}
  */
  readonly live?: DashboardV2WidgetIframeDefinitionTimeLive;
}

export function dashboardV2WidgetIframeDefinitionTimeToTerraform(struct?: DashboardV2DefaultTimeframeOutputReference | DashboardV2WidgetIframeDefinitionTime): any {
  return dashboardV2DefaultTimeframeToTerraform(struct);
}

export function dashboardV2WidgetIframeDefinitionTimeToHclTerraform(struct?: DashboardV2DefaultTimeframeOutputReference | DashboardV2WidgetIframeDefinitionTime): any {
  return dashboardV2DefaultTimeframeToHclTerraform(struct);
}
export interface DashboardV2WidgetIframeDefinition {
  /**
  * The description of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#description DashboardV2#description}
  */
  readonly description?: string;
  /**
  * Hide any portion of the widget's timeframe that is incomplete due to cost data not being available.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#hide_incomplete_cost_data DashboardV2#hide_incomplete_cost_data}
  */
  readonly hideIncompleteCostData?: boolean | cdktn.IResolvable;
  /**
  * The timeframe to use when displaying the widget. Valid values are `1m`, `5m`, `10m`, `15m`, `30m`, `1h`, `4h`, `1d`, `2d`, `1w`, `1mo`, `3mo`, `6mo`, `week_to_date`, `month_to_date`, `1y`, `alert`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#live_span DashboardV2#live_span}
  */
  readonly liveSpan?: string;
  /**
  * The title of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#title DashboardV2#title}
  */
  readonly title?: string;
  /**
  * The alignment of the widget's title. Valid values are `center`, `left`, `right`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#title_align DashboardV2#title_align}
  */
  readonly titleAlign?: string;
  /**
  * The size of the widget's title (defaults to 16).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#title_size DashboardV2#title_size}
  */
  readonly titleSize?: string;
  /**
  * The URL to use as a data source for the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#url DashboardV2#url}
  */
  readonly url: string;
  /**
  * time block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#time DashboardV2#time}
  */
  readonly time?: DashboardV2WidgetIframeDefinitionTime;
}

export function dashboardV2WidgetIframeDefinitionToTerraform(struct?: DashboardV2WidgetIframeDefinitionOutputReference | DashboardV2WidgetIframeDefinition): any {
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
    url: cdktn.stringToTerraform(struct!.url),
    time: dashboardV2DefaultTimeframeToTerraform(struct!.time),
  }
}


export function dashboardV2WidgetIframeDefinitionToHclTerraform(struct?: DashboardV2WidgetIframeDefinitionOutputReference | DashboardV2WidgetIframeDefinition): any {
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
    url: {
      value: cdktn.stringToHclTerraform(struct!.url),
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

export class DashboardV2WidgetIframeDefinitionOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): DashboardV2WidgetIframeDefinition | undefined {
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
    if (this._url !== undefined) {
      hasAnyValues = true;
      internalValueResult.url = this._url;
    }
    if (this._time?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.time = this._time?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DashboardV2WidgetIframeDefinition | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._description = undefined;
      this._hideIncompleteCostData = undefined;
      this._liveSpan = undefined;
      this._title = undefined;
      this._titleAlign = undefined;
      this._titleSize = undefined;
      this._url = undefined;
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
      this._url = value.url;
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

  // url - computed: false, optional: false, required: true
  private _url?: string; 
  public get url() {
    return this.getStringAttribute('url');
  }
  public set url(value: string) {
    this._url = value;
  }
  // Temporarily expose input value. Use with caution.
  public get urlInput() {
    return this._url;
  }

  // time - computed: false, optional: true, required: false
  private _time = new DashboardV2DefaultTimeframeOutputReference(this, "time");
  public get time() {
    return this._time;
  }
  public putTime(value: DashboardV2WidgetIframeDefinitionTime) {
    this._time.internalValue = value;
  }
  public resetTime() {
    this._time.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get timeInput(): DashboardV2WidgetIframeDefinitionTime | undefined {
    return this._time.internalValue;
  }
}
export interface DashboardV2WidgetImageDefinitionTimeFixed {
  /**
  * Start time in seconds since epoch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#from DashboardV2#from}
  */
  readonly from: number;
  /**
  * End time in seconds since epoch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#to DashboardV2#to}
  */
  readonly to: number;
}

export function dashboardV2WidgetImageDefinitionTimeFixedToTerraform(struct?: DashboardV2DefaultTimeframeFixedOutputReference | DashboardV2WidgetImageDefinitionTimeFixed): any {
  return dashboardV2DefaultTimeframeFixedToTerraform(struct);
}

export function dashboardV2WidgetImageDefinitionTimeFixedToHclTerraform(struct?: DashboardV2DefaultTimeframeFixedOutputReference | DashboardV2WidgetImageDefinitionTimeFixed): any {
  return dashboardV2DefaultTimeframeFixedToHclTerraform(struct);
}
export interface DashboardV2WidgetImageDefinitionTimeLive {
  /**
  * Unit of the time span. Valid values are `minute`, `hour`, `day`, `week`, `month`, `year`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#unit DashboardV2#unit}
  */
  readonly unit: string;
  /**
  * Value of the time span.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#value DashboardV2#value}
  */
  readonly value: number;
}

export function dashboardV2WidgetImageDefinitionTimeLiveToTerraform(struct?: DashboardV2DefaultTimeframeLiveOutputReference | DashboardV2WidgetImageDefinitionTimeLive): any {
  return dashboardV2DefaultTimeframeLiveToTerraform(struct);
}

export function dashboardV2WidgetImageDefinitionTimeLiveToHclTerraform(struct?: DashboardV2DefaultTimeframeLiveOutputReference | DashboardV2WidgetImageDefinitionTimeLive): any {
  return dashboardV2DefaultTimeframeLiveToHclTerraform(struct);
}
export interface DashboardV2WidgetImageDefinitionTime {
  /**
  * fixed block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#fixed DashboardV2#fixed}
  */
  readonly fixed?: DashboardV2WidgetImageDefinitionTimeFixed;
  /**
  * live block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#live DashboardV2#live}
  */
  readonly live?: DashboardV2WidgetImageDefinitionTimeLive;
}

export function dashboardV2WidgetImageDefinitionTimeToTerraform(struct?: DashboardV2DefaultTimeframeOutputReference | DashboardV2WidgetImageDefinitionTime): any {
  return dashboardV2DefaultTimeframeToTerraform(struct);
}

export function dashboardV2WidgetImageDefinitionTimeToHclTerraform(struct?: DashboardV2DefaultTimeframeOutputReference | DashboardV2WidgetImageDefinitionTime): any {
  return dashboardV2DefaultTimeframeToHclTerraform(struct);
}
export interface DashboardV2WidgetImageDefinition {
  /**
  * The description of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#description DashboardV2#description}
  */
  readonly description?: string;
  /**
  * Whether to display a background or not. Defaults to `true`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#has_background DashboardV2#has_background}
  */
  readonly hasBackground?: boolean | cdktn.IResolvable;
  /**
  * Whether to display a border or not. Defaults to `true`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#has_border DashboardV2#has_border}
  */
  readonly hasBorder?: boolean | cdktn.IResolvable;
  /**
  * Hide any portion of the widget's timeframe that is incomplete due to cost data not being available.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#hide_incomplete_cost_data DashboardV2#hide_incomplete_cost_data}
  */
  readonly hideIncompleteCostData?: boolean | cdktn.IResolvable;
  /**
  * The horizontal alignment for the widget. Valid values are `center`, `left`, `right`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#horizontal_align DashboardV2#horizontal_align}
  */
  readonly horizontalAlign?: string;
  /**
  * The timeframe to use when displaying the widget. Valid values are `1m`, `5m`, `10m`, `15m`, `30m`, `1h`, `4h`, `1d`, `2d`, `1w`, `1mo`, `3mo`, `6mo`, `week_to_date`, `month_to_date`, `1y`, `alert`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#live_span DashboardV2#live_span}
  */
  readonly liveSpan?: string;
  /**
  * The margins to use around the image. Note: `small` and `large` values are deprecated. Valid values are `sm`, `md`, `lg`, `small`, `large`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#margin DashboardV2#margin}
  */
  readonly margin?: string;
  /**
  * The preferred method to adapt the dimensions of the image. The values are based on the image `object-fit` CSS properties. Note: `zoom`, `fit` and `center` values are deprecated. Valid values are `fill`, `contain`, `cover`, `none`, `scale-down`, `zoom`, `fit`, `center`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#sizing DashboardV2#sizing}
  */
  readonly sizing?: string;
  /**
  * The title of the widget.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#title DashboardV2#title}
  */
  readonly title?: string;
  /**
  * The alignment of the widget's title. Valid values are `center`, `left`, `right`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#title_align DashboardV2#title_align}
  */
  readonly titleAlign?: string;
  /**
  * The size of the widget's title (defaults to 16).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#title_size DashboardV2#title_size}
  */
  readonly titleSize?: string;
  /**
  * URL of the image.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#url DashboardV2#url}
  */
  readonly url: string;
  /**
  * URL of the image in dark mode.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#url_dark_theme DashboardV2#url_dark_theme}
  */
  readonly urlDarkTheme?: string;
  /**
  * The vertical alignment for the widget. Valid values are `center`, `top`, `bottom`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#vertical_align DashboardV2#vertical_align}
  */
  readonly verticalAlign?: string;
  /**
  * time block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/dashboard_v2#time DashboardV2#time}
  */
  readonly time?: DashboardV2WidgetImageDefinitionTime;
}

export function dashboardV2WidgetImageDefinitionToTerraform(struct?: DashboardV2WidgetImageDefinitionOutputReference | DashboardV2WidgetImageDefinition): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    description: cdktn.stringToTerraform(struct!.description),
    has_background: cdktn.booleanToTerraform(struct!.hasBackground),
    has_border: cdktn.booleanToTerraform(struct!.hasBorder),
    hide_incomplete_cost_data: cdktn.booleanToTerraform(struct!.hideIncompleteCostData),
    horizontal_align: cdktn.stringToTerraform(struct!.horizontalAlign),
    live_span: cdktn.stringToTerraform(struct!.liveSpan),
    margin: cdktn.stringToTerraform(struct!.margin),
    sizing: cdktn.stringToTerraform(struct!.sizing),
    title: cdktn.stringToTerraform(struct!.title),
    title_align: cdktn.stringToTerraform(struct!.titleAlign),
    title_size: cdktn.stringToTerraform(struct!.titleSize),
    url: cdktn.stringToTerraform(struct!.url),
    url_dark_theme: cdktn.stringToTerraform(struct!.urlDarkTheme),
    vertical_align: cdktn.stringToTerraform(struct!.verticalAlign),
    time: dashboardV2DefaultTimeframeToTerraform(struct!.time),
  }
}


export function dashboardV2WidgetImageDefinitionToHclTerraform(struct?: DashboardV2WidgetImageDefinitionOutputReference | DashboardV2WidgetImageDefinition): any {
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
    has_background: {
      value: cdktn.booleanToHclTerraform(struct!.hasBackground),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    has_border: {
      value: cdktn.booleanToHclTerraform(struct!.hasBorder),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    hide_incomplete_cost_data: {
      value: cdktn.booleanToHclTerraform(struct!.hideIncompleteCostData),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    horizontal_align: {
      value: cdktn.stringToHclTerraform(struct!.horizontalAlign),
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
    margin: {
      value: cdktn.stringToHclTerraform(struct!.margin),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    sizing: {
      value: cdktn.stringToHclTerraform(struct!.sizing),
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
    url: {
      value: cdktn.stringToHclTerraform(struct!.url),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    url_dark_theme: {
      value: cdktn.stringToHclTerraform(struct!.urlDarkTheme),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    vertical_align: {
      value: cdktn.stringToHclTerraform(struct!.verticalAlign),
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

export class DashboardV2WidgetImageDefinitionOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): DashboardV2WidgetImageDefinition | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._description !== undefined) {
      hasAnyValues = true;
      internalValueResult.description = this._description;
    }
    if (this._hasBackground !== undefined) {
      hasAnyValues = true;
      internalValueResult.hasBackground = this._hasBackground;
    }
    if (this._hasBorder !== undefined) {
      hasAnyValues = true;
      internalValueResult.hasBorder = this._hasBorder;
    }
    if (this._hideIncompleteCostData !== undefined) {
      hasAnyValues = true;
      internalValueResult.hideIncompleteCostData = this._hideIncompleteCostData;
    }
    if (this._horizontalAlign !== undefined) {
      hasAnyValues = true;
      internalValueResult.horizontalAlign = this._horizontalAlign;
    }
    if (this._liveSpan !== undefined) {
      hasAnyValues = true;
      internalValueResult.liveSpan = this._liveSpan;
    }
    if (this._margin !== undefined) {
      hasAnyValues = true;
      internalValueResult.margin = this._margin;
    }
    if (this._sizing !== undefined) {
      hasAnyValues = true;
      internalValueResult.sizing = this._sizing;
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
    if (this._url !== undefined) {
      hasAnyValues = true;
      internalValueResult.url = this._url;
    }
    if (this._urlDarkTheme !== undefined) {
      hasAnyValues = true;
      internalValueResult.urlDarkTheme = this._urlDarkTheme;
    }
    if (this._verticalAlign !== undefined) {
      hasAnyValues = true;
      internalValueResult.verticalAlign = this._verticalAlign;
    }
    if (this._time?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.time = this._time?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DashboardV2WidgetImageDefinition | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._description = undefined;
      this._hasBackground = undefined;
      this._hasBorder = undefined;
      this._hideIncompleteCostData = undefined;
      this._horizontalAlign = undefined;
      this._liveSpan = undefined;
      this._margin = undefined;
      this._sizing = undefined;
      this._title = undefined;
      this._titleAlign = undefined;
      this._titleSize = undefined;
      this._url = undefined;
      this._urlDarkTheme = undefined;
      this._verticalAlign = undefined;
      this._time.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._description = value.description;
      this._hasBackground = value.hasBackground;
      this._hasBorder = value.hasBorder;
      this._hideIncompleteCostData = value.hideIncompleteCostData;
      this._horizontalAlign = value.horizontalAlign;
      this._liveSpan = value.liveSpan;
      this._margin = value.margin;
      this._sizing = value.sizing;
      this._title = value.title;
      this._titleAlign = value.titleAlign;
      this._titleSize = value.titleSize;
      this._url = value.url;
      this._urlDarkTheme = value.urlDarkTheme;
      this._verticalAlign = value.verticalAlign;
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

  // has_background - computed: false, optional: true, required: false
  private _hasBackground?: boolean | cdktn.IResolvable; 
  public get hasBackground() {
    return this.getBooleanAttribute('has_background');
  }
  public set hasBackground(value: boolean | cdktn.IResolvable) {
    this._hasBackground = value;
  }
  public resetHasBackground() {
    this._hasBackground = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get hasBackgroundInput() {
    return this._hasBackground;
  }

  // has_border - computed: false, optional: true, required: false
  private _hasBorder?: boolean | cdktn.IResolvable; 
  public get hasBorder() {
    return this.getBooleanAttribute('has_border');
  }
  public set hasBorder(value: boolean | cdktn.IResolvable) {
    this._hasBorder = value;
  }
  public resetHasBorder() {
    this._hasBorder = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get hasBorderInput() {
    return this._hasBorder;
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

  // horizontal_align - computed: false, optional: true, required: false
  private _horizontalAlign?: string; 
  public get horizontalAlign() {
    return this.getStringAttribute('horizontal_align');
  }
  public set horizontalAlign(value: string) {
    this._horizontalAlign = value;
  }
  public resetHorizontalAlign() {
    this._horizontalAlign = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get horizontalAlignInput() {
    return this._horizontalAlign;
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

  // margin - computed: false, optional: true, required: false
  private _margin?: string; 
  public get margin() {
    return this.getStringAttribute('margin');
  }
  public set margin(value: string) {
    this._margin = value;
  }
  public resetMargin() {
    this._margin = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get marginInput() {
    return this._margin;
  }

  // sizing - computed: false, optional: true, required: false
  private _sizing?: string; 
  public get sizing() {
    return this.getStringAttribute('sizing');
  }
  public set sizing(value: string) {
    this._sizing = value;
  }
  public resetSizing() {
    this._sizing = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get sizingInput() {
    return this._sizing;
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

  // url - computed: false, optional: false, required: true
  private _url?: string; 
  public get url() {
    return this.getStringAttribute('url');
  }
  public set url(value: string) {
    this._url = value;
  }
  // Temporarily expose input value. Use with caution.
  public get urlInput() {
    return this._url;
  }

  // url_dark_theme - computed: false, optional: true, required: false
  private _urlDarkTheme?: string; 
  public get urlDarkTheme() {
    return this.getStringAttribute('url_dark_theme');
  }
  public set urlDarkTheme(value: string) {
    this._urlDarkTheme = value;
  }
  public resetUrlDarkTheme() {
    this._urlDarkTheme = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get urlDarkThemeInput() {
    return this._urlDarkTheme;
  }

  // vertical_align - computed: false, optional: true, required: false
  private _verticalAlign?: string; 
  public get verticalAlign() {
    return this.getStringAttribute('vertical_align');
  }
  public set verticalAlign(value: string) {
    this._verticalAlign = value;
  }
  public resetVerticalAlign() {
    this._verticalAlign = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get verticalAlignInput() {
    return this._verticalAlign;
  }

  // time - computed: false, optional: true, required: false
  private _time = new DashboardV2DefaultTimeframeOutputReference(this, "time");
  public get time() {
    return this._time;
  }
  public putTime(value: DashboardV2WidgetImageDefinitionTime) {
    this._time.internalValue = value;
  }
  public resetTime() {
    this._time.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get timeInput(): DashboardV2WidgetImageDefinitionTime | undefined {
    return this._time.internalValue;
  }
}
