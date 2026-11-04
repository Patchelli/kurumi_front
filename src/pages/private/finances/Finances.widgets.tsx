import { ReactNode } from "react";
import { financesTokens } from "./Finances.tokens";

export type TRangeOption = "monthly" | "quarterly" | "yearly";
export type THeaderRangeOption = "today" | "week" | "month";

export const HeaderRangeSegmented = ({
  value,
  onChange,
}: {
  value: THeaderRangeOption;
  onChange: (value: THeaderRangeOption) => void;
}) => {
  const itemClass = (active: boolean) =>
    [
      financesTokens.segmentedItem,
      active
        ? financesTokens.segmentedItemActive
        : financesTokens.segmentedItemInactive,
    ].join(" ");

  return (
    <div className={financesTokens.segmentedRoot}>
      <button
        type="button"
        className={itemClass(value === "today")}
        onClick={() => onChange("today")}
      >
        Hoje
      </button>
      <button
        type="button"
        className={itemClass(value === "week")}
        onClick={() => onChange("week")}
      >
        Semana
      </button>
      <button
        type="button"
        className={itemClass(value === "month")}
        onClick={() => onChange("month")}
      >
        Mês
      </button>
    </div>
  );
};

export const RangeSegmented = ({
  value,
  onChange,
}: {
  value: TRangeOption;
  onChange: (value: TRangeOption) => void;
}) => {
  const itemClass = (active: boolean) =>
    [
      financesTokens.segmentedItem,
      active
        ? financesTokens.segmentedItemActive
        : financesTokens.segmentedItemInactive,
    ].join(" ");

  return (
    <div className={financesTokens.segmentedRoot}>
      <button
        type="button"
        className={itemClass(value === "monthly")}
        onClick={() => onChange("monthly")}
      >
        Mensal
      </button>
      <button
        type="button"
        className={itemClass(value === "quarterly")}
        onClick={() => onChange("quarterly")}
      >
        Trimestral
      </button>
      <button
        type="button"
        className={itemClass(value === "yearly")}
        onClick={() => onChange("yearly")}
      >
        Anual
      </button>
    </div>
  );
};

export const FinanceStatCard = ({
  title,
  value,
  icon,
  accent = false,
  tone = "default",
}: {
  title: string;
  value: string;
  icon?: ReactNode;
  accent?: boolean;
  tone?: "default" | "positive" | "negative";
}) => {
  const toneClass =
    tone === "positive"
      ? financesTokens.positive
      : tone === "negative"
      ? financesTokens.negative
      : "text-[var(--md-sys-color-on-surface)]";

  return (
    <div
      className={
        accent
          ? `${financesTokens.cardAccent} px-5 py-4`
          : `${financesTokens.card} px-5 py-4`
      }
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className={financesTokens.label}>{title}</div>
          <div className={`mt-2 ${financesTokens.value} ${toneClass}`}>
            {value}
          </div>
        </div>

        <div className="pt-0.5 text-[15px] text-[var(--md-sys-color-on-surface-variant)]">{icon}</div>
      </div>
    </div>
  );
};

export const FinanceSectionCard = ({
  title,
  actionLabel,
  children,
}: {
  title: string;
  actionLabel?: string;
  children: ReactNode;
}) => {
  return (
    <div className={`${financesTokens.card} px-4 py-4`}>
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className={financesTokens.sectionTitle}>{title}</div>
        {actionLabel ? (
          <button className={financesTokens.linkButton}>{actionLabel}</button>
        ) : null}
      </div>

      {children}
    </div>
  );
};

export const IncomeExpenseBars = ({
  data,
}: {
  data: { label: string; value: number }[];
}) => {
  const max = Math.max(...data.map((x) => x.value), 1);

  return (
    <div className="flex h-[160px] items-end justify-between px-5 pb-4 pt-2">
      {data.map((item) => {
        const height = Math.max(18, (item.value / max) * 102);

        return (
          <div
            key={item.label}
            className="flex min-w-[28px] flex-col items-center gap-2"
          >
            <div
              className={`w-[22px] rounded-t-[4px] ${financesTokens.barOrange}`}
              style={{ height }}
            />
            <div className={financesTokens.muted}>{item.label}</div>
          </div>
        );
      })}
    </div>
  );
};

export const ExpenseTrendLine = ({
  data,
}: {
  data: { label: string; value: number }[];
}) => {
  const width = 400;
  const height = 160;
  const paddingX = 20;
  const paddingTop = 18;
  const paddingBottom = 28;

  const max = Math.max(...data.map((x) => x.value), 1);
  const min = Math.min(...data.map((x) => x.value), 0);
  const usableWidth = width - paddingX * 2;
  const usableHeight = height - paddingTop - paddingBottom;

  const xStep = data.length > 1 ? usableWidth / (data.length - 1) : 0;

  const y = (value: number) => {
    const range = Math.max(max - min, 1);
    const ratio = (value - min) / range;
    return paddingTop + usableHeight - ratio * usableHeight;
  };

  const points = data.map((item, index) => {
    const x = paddingX + index * xStep;
    return { x, y: y(item.value), label: item.label };
  });

  const d = points
    .map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`)
    .join(" ");

  return (
    <div className="px-2 pb-2 pt-1">
      <svg viewBox={`0 0 ${width} ${height}`} className="h-[164px] w-full">
        <path
          d={d}
          fill="none"
          stroke="var(--md-sys-color-primary)"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {points.map((point) => (
          <circle key={point.label} cx={point.x} cy={point.y} r="4" fill="var(--md-sys-color-primary)" />
        ))}
        {points.map((point) => (
          <text
            key={`label-${point.label}`}
            x={point.x}
            y={height - 6}
            textAnchor="middle"
            fontSize="11"
            fill="var(--md-sys-color-on-surface-variant)"
          >
            {point.label}
          </text>
        ))}
      </svg>
    </div>
  );
};

export const CategoryGrid = ({
  items,
}: {
  items: {
    id: string;
    name: string;
    amountFormatted: string;
    percentLabel: string;
    color: string;
    kind: "income" | "expense";
  }[];
}) => {
  return (
    <div className="overflow-hidden rounded-[12px] bg-[var(--md-sys-color-surface-container)] divide-y divide-[var(--md-sys-color-outline-variant)]">
      {items.map((item) => (
        <div key={item.id} className="flex min-h-10 items-center justify-between gap-3 px-3 py-2">
            <div className="flex min-w-0 items-center gap-2.5">
              <span
                className="inline-block h-2 w-2 shrink-0 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              <div className="truncate text-[12px] font-semibold text-[var(--md-sys-color-on-surface)]">{item.name}</div>
              <span className={item.kind === "income"
                ? "rounded-full bg-[var(--app-success-bg)] px-1.5 py-0.5 text-[8px] font-medium text-[var(--app-success-fg)]"
                : "rounded-full bg-[var(--app-warning-bg)] px-1.5 py-0.5 text-[8px] font-medium text-[var(--app-warning-fg)]"}>
                {item.kind === "income" ? "Receita" : "Despesa"}
              </span>
            </div>
            <div className="flex shrink-0 items-center gap-3">
              <span className="text-[10px] text-[var(--md-sys-color-on-surface-variant)]">{item.percentLabel}</span>
              <div className="text-[12px] font-medium text-[var(--md-sys-color-on-surface)]">
              {item.amountFormatted}
              </div>
            </div>
        </div>
      ))}
    </div>
  );
};
