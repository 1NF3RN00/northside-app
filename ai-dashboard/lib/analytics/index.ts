/**
 * Analytics — Operational intelligence utilities
 *
 * Related: docs/UI/Implementation/ANALYTICS-ARCHITECTURE.md
 */

export type {
  TrendDirection,
  TrendData,
  TimeSeriesPoint,
  DistributionSegment,
  OperationalKPI,
  ChartSeries,
} from "./types";

export {
  computeTrend,
  trendFromDelta,
  filterByDateRange,
  countInPeriod,
} from "./trends";

export {
  bucketByDay,
  toSparklineValues,
  normalizeSparkline,
  sumValues,
} from "./timeSeries";

export {
  computeReviewAnalytics,
  type ReviewReport,
  type ReviewAnalyticsData,
} from "./reviewAnalytics";

export {
  computeLeadAnalytics,
  computeChatbotAnalytics,
  type LeadRecord,
  type LeadAnalyticsData,
} from "./leadAnalytics";
