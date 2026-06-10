/**
 * Card System — Unified ecosystem barrel export
 *
 * Related: docs/UI/Implementation/CARD-ARCHITECTURE.md
 */

export {
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
  CardIcon,
  CardMetric,
  CardGrid,
  cardGridVariants,
  type CardHeaderProps,
  type CardTitleProps,
  type CardContentProps,
  type CardFooterProps,
  type CardIconProps,
  type CardMetricProps,
  type CardGridProps,
} from "./CardComposition";

export { AlertPanel, type AlertPanelProps, type AlertSeverity } from "./AlertPanel";
export { AIPanel, AIInset, type AIPanelProps } from "./AIPanel";
export { OperationalCard, type OperationalCardProps } from "./OperationalCard";
export { AnalyticsCard, type AnalyticsCardProps } from "./AnalyticsCard";
export {
  ExecutiveCard,
  GlassCard,
  StructuredCard,
  type ExecutiveCardProps,
} from "./ExecutiveCard";

/* Re-export core Card primitive with variants */
export { Card, cardVariants, type CardProps } from "@/components/ui/Card";
