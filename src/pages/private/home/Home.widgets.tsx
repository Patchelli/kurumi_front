import { ReactNode } from "react";
import { homeTokens } from "./Home.tokens";

export type PeriodOption = "today" | "week" | "month";

export type HeroStatCardProps = {
    title: string;
    value: string;
    hint?: string;
    emphasis?: boolean;
    progress?: number;
    icon?: ReactNode;
};

export const HeroStatCard = ({
    title,
    value,
    hint,
    emphasis = false,
    progress,
    icon,
}: HeroStatCardProps) => {
    return (
        <div className={emphasis ? `${homeTokens.cardAccent} px-4 py-5` : `${homeTokens.card} px-4 py-5`}>
            <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                    <div className={emphasis ? homeTokens.cardTitleOnAccent : homeTokens.cardTitle}>
                        {title}
                    </div>

                    <div className={emphasis ? `mt-2 ${homeTokens.cardValueOnAccent}` : `mt-2 ${homeTokens.cardValue}`}>
                        {value}
                    </div>
                </div>

                <div className={`mt-0.5 shrink-0 text-[16px] ${homeTokens.icon}`}>{icon}</div>
            </div>

            {typeof progress === "number" ? (
                <div className="mt-3">
                    <div className={homeTokens.progressTrack}>
                        <div
                            className={homeTokens.progressBar}
                            style={{ width: `${Math.max(0, Math.min(100, progress))}%` }}
                        />
                    </div>
                </div>
            ) : null}

            {hint ? <div className={`mt-3 ${homeTokens.bodySmall}`}>{hint}</div> : null}
        </div>
    );
};

export type InsightMiniCardProps = {
    title: string;
    description: string;
    icon?: ReactNode;
    accent?: boolean;
};

export const InsightMiniCard = ({
    title,
    description,
    icon,
    accent = false,
}: InsightMiniCardProps) => {
    return (
        <div
            className={
                accent
                    ? "rounded-[16px] border border-[color-mix(in_srgb,var(--md-sys-color-primary)_20%,var(--md-sys-color-outline-variant))] bg-[color-mix(in_srgb,var(--md-sys-color-primary)_10%,var(--md-sys-color-surface-bright))] p-4"
                    : `${homeTokens.cardInner} p-4`
            }
        >
            <div className="flex items-start gap-3">
                <div className={`mt-0.5 text-[13px] ${homeTokens.iconPrimary}`}>{icon}</div>

                <div className="min-w-0">
                    <div className="text-[12px] font-semibold text-[var(--md-sys-color-on-surface)]">{title}</div>
                    <div className={`mt-1 ${homeTokens.bodySmall}`}>{description}</div>
                </div>
            </div>
        </div>
    );
};

export type HomeListItem = {
    id: string | number;
    title: string;
    subtitle?: string;
    whenHuman: string;
};

export type RewardListCardProps = {
    title: string;
    items: HomeListItem[];
    viewAllLabel?: string;
};

export const RewardListCard = ({
    title,
    items,
    viewAllLabel = "Ver todas →",
}: RewardListCardProps) => {
    return (
        <div className={`${homeTokens.card} px-4 py-5`}>
            <div className="mb-4 flex items-center justify-between">
                <div className={homeTokens.sectionTitle}>{title}</div>
                <button type="button" className={homeTokens.subtleButton}>
                    {viewAllLabel}
                </button>
            </div>

            <div className="flex flex-col gap-3">
                {items.map((item, index) => (
                    <div key={item.id} className={homeTokens.listRow}>
                        <div className="flex min-w-0 items-center gap-3">
                            <div
                                className={[
                                    "h-2.5 w-2.5 shrink-0 rounded-full",
                                    index % 4 === 0
                                        ? homeTokens.badgeGreen
                                        : index % 4 === 1
                                            ? homeTokens.badgeSecondary
                                            : index % 4 === 2
                                                ? homeTokens.badgeTertiary
                                                : homeTokens.badgeGreen,
                                ].join(" ")}
                            />
                            <div className="truncate text-[13px] text-[var(--md-sys-color-on-surface)]">{item.title}</div>
                        </div>

                        <div className="flex shrink-0 items-center gap-3">
                            {item.subtitle ? <div className={homeTokens.rewardPill}>{item.subtitle}</div> : null}
                            <div className="text-[11px] text-[var(--md-sys-color-on-surface-variant)]">{item.whenHuman}</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export type HomeChartPoint = {
    label: string;
    value: number;
};

export type WeekBarChartCardProps = {
    title: string;
    data: HomeChartPoint[];
};

export const WeekBarChartCard = ({
    title,
    data,
}: WeekBarChartCardProps) => {
    const max = Math.max(...data.map((x) => x.value), 1);

    return (
        <div className={`${homeTokens.card} p-4`}>
            <div className={`mb-4 ${homeTokens.sectionTitle}`}>{title}</div>

            <div className="overflow-x-auto pb-1">
                <div className="relative h-[150px] min-w-[240px]">
                    <div className="absolute bottom-6 left-0 right-0 h-px bg-[var(--md-sys-color-outline)]" />

                    <div className="flex h-full items-end justify-between gap-2 px-1 sm:gap-3 sm:px-3">
                        {data.map((item) => {
                            const height = item.value <= 0 ? 2 : Math.max(4, (item.value / max) * 46);

                            return (
                                <div key={item.label} className="flex min-w-0 flex-1 flex-col items-center gap-2">
                                    <div style={{ height }} className={homeTokens.chartBar} />
                                    <div className={homeTokens.chartLabel}>{item.label}</div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
};

export type AlertHeroCardProps = {
    title: string;
    description?: string;
};

export const AlertHeroCard = ({
    title,
    description,
}: AlertHeroCardProps) => {
    return (
        <div className={`${homeTokens.card} px-4 py-5`}>
            <div className="mb-5 flex items-center justify-center gap-8">
                <div className="h-[28px] w-[124px] rounded-full bg-[var(--md-sys-color-surface-container-highest)]" />
                <div className="h-[28px] w-[124px] rounded-full bg-[var(--md-sys-color-surface-container-highest)]" />
            </div>

            <div className={homeTokens.heroCircle} />

            <div className="mt-5 text-center text-[15px] font-semibold text-[var(--md-sys-color-on-surface)]">
                {title}
            </div>

            {description ? (
                <div className="mx-auto mt-3 max-w-[255px] text-center text-[12px] leading-6 text-[var(--md-sys-color-on-surface-variant)]">
                    {description}
                </div>
            ) : null}

            <div className="mt-6 flex flex-col gap-3 px-4">
                <div className={homeTokens.heroLine} />
                <div className={homeTokens.heroLine} />
            </div>
        </div>
    );
};
export type DonutSegment = {
    label: string;
    value: number;
    color: string;
    formatted: string;
};

export type DonutCardProps = {
    title: string;
    segments: DonutSegment[];
};

export const DonutCard = ({
    title,
    segments,
}: DonutCardProps) => {
    const total = segments.reduce((sum, item) => sum + item.value, 0);
    let accumulated = 0;

    const gradientParts = segments.map((segment) => {
        const start = (accumulated / total) * 100;
        accumulated += segment.value;
        const end = (accumulated / total) * 100;
        return `${segment.color} ${start}% ${end}%`;
    });

    const background = `conic-gradient(${gradientParts.join(", ")})`;

    return (
        <div className={`${homeTokens.card} p-4`}>
            <div className={`mb-4 ${homeTokens.sectionTitle}`}>{title}</div>

            <div className="flex flex-col items-center">
                <div
                    className="relative h-[104px] w-[104px] rounded-full"
                    style={{ background }}
                >
                    <div className="absolute left-1/2 top-1/2 h-[62px] w-[62px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--md-sys-color-surface)]" />
                </div>

                <div className="mt-4 w-full space-y-2">
                    {segments.map((segment) => (
                        <div key={segment.label} className="flex items-center justify-between gap-3 text-[11px]">
                            <div className="flex items-center gap-2 text-[var(--md-sys-color-on-surface-variant)]">
                                <span
                                    className="inline-block h-2.5 w-2.5 rounded-full"
                                    style={{ backgroundColor: segment.color }}
                                />
                                <span>{segment.label}</span>
                            </div>
                            <span className="text-[var(--md-sys-color-on-surface)]">{segment.formatted}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export type PeriodSegmentedProps = {
    value: PeriodOption;
    onChange: (value: PeriodOption) => void;
    todayLabel?: string;
    weekLabel?: string;
    monthLabel?: string;
};

export const PeriodSegmented = ({
    value,
    onChange,
    todayLabel = "Hoje",
    weekLabel = "Semana",
    monthLabel = "Mês",
}: PeriodSegmentedProps) => {
    const itemClass = (active: boolean) =>
        [
            homeTokens.segmentedItem,
            active ? homeTokens.segmentedItemActive : homeTokens.segmentedItemInactive,
        ].join(" ");

    return (
        <div className={homeTokens.segmentedRoot}>
            <button type="button" className={itemClass(value === "today")} onClick={() => onChange("today")}>
                {todayLabel}
            </button>
            <button type="button" className={itemClass(value === "week")} onClick={() => onChange("week")}>
                {weekLabel}
            </button>
            <button type="button" className={itemClass(value === "month")} onClick={() => onChange("month")}>
                {monthLabel}
            </button>
        </div>
    );
};

export type SectionCardProps = {
    title: string;
    children: ReactNode;
    icon?: ReactNode;
};

export const SectionCard = ({
    title,
    children,
    icon,
}: SectionCardProps) => {
    return (
        <div className={`${homeTokens.card} p-4`}>
            <div className="mb-4 flex items-center gap-2">
                <span className={`${homeTokens.iconPrimary} text-[15px]`}>{icon ?? "✦"}</span>
                <div className={homeTokens.sectionTitle}>{title}</div>
            </div>

            {children}
        </div>
    );
};




