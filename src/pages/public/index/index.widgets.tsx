import { ArrowRight, Check, Star } from "lucide-react";
import { publicIndexTokens as t } from "./index.tokens";

// ─── Kurumí Dashboard Mockup ─────────────────────────────────────────────────

const kurumiCategories = [
  { label: "Moradia", value: "R$ 1.200", pct: 72 },
  { label: "Alimentação", value: "R$ 850", pct: 51 },
  { label: "Transporte", value: "R$ 420", pct: 25 },
] as const;

const kurumiTasks = [
  { label: "Comprar ingredientes", reward: "R$ 3,00", done: true },
  { label: "Pagar conta de luz", reward: "R$ 5,00", done: false },
  { label: "Estudar inglês", reward: "R$ 8,00", done: false },
] as const;

export function KurumiMockup() {
  return (
    <div className={t.kurumiMockupOuter}>
      <div className={t.mockupTopBar}>
        <div>
          <p className={t.mockupGreeting}>Bom dia, Ana</p>
          <p className={t.mockupBalance}>R$ 3.315,00</p>
          <p className={t.mockupBalanceLabel}>saldo disponível</p>
        </div>
        <div className={t.mockupDot}>
          <div className={t.mockupDotInner} />
        </div>
      </div>

      <div className={t.mockupGrid2}>
        <div className={t.mockupChipGreen}>
          <p className={t.mockupChipGreenLabel}>Dinheiro hoje</p>
          <p className={t.mockupChipValue}>R$ 12,50</p>
        </div>
        <div className={t.mockupChipNeutral}>
          <p className={t.mockupChipLabel}>Tarefas</p>
          <p className={t.mockupChipValue}>4 / 5</p>
          <div className={t.mockupProgressTrack}>
            <div className={t.mockupProgressBarGreen} style={{ width: "80%" }} />
          </div>
        </div>
      </div>

      <div className={t.mockupInnerCard}>
        <p className={t.mockupInnerLabel}>Gastos por categoria</p>
        {kurumiCategories.map(({ label, value, pct }) => (
          <div key={label} className={t.mockupCatRow}>
            <div className={t.mockupCatHeader}>
              <span className={t.mockupCatName}>{label}</span>
              <span className={t.mockupCatValue}>{value}</span>
            </div>
            <div className={t.mockupCatTrack}>
              <div className={t.mockupCatBar} style={{ width: `${pct}%` }} />
            </div>
          </div>
        ))}
      </div>

      <div className={t.mockupTaskSpace}>
        {kurumiTasks.map(({ label, reward, done }) => (
          <div key={label} className={`${t.mockupTaskRow} ${done ? t.mockupTaskRowDone : t.mockupTaskRowPending}`}>
            <div className="flex items-center gap-2">
              <div className={`${t.mockupTaskCheck} ${done ? t.mockupTaskCheckDone : t.mockupTaskCheckPending}`}>
                {done && <Check className={t.mockupTaskCheckIcon} strokeWidth={3} />}
              </div>
              <span className={`${t.mockupTaskLabel} ${done ? t.mockupTaskLabelDone : t.mockupTaskLabelPending}`}>
                {label}
              </span>
            </div>
            <span className={`${t.mockupTaskReward} ${done ? t.mockupTaskRewardDone : t.mockupTaskRewardPending}`}>
              {reward}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Concursos Journey Mockup ─────────────────────────────────────────────────

const concursosSubjects = [
  { label: "Língua Portuguesa", pct: 70 },
  { label: "Matemática", pct: 35 },
  { label: "Informática", pct: 85 },
  { label: "Atualidades", pct: 20 },
] as const;

export function ConcursosMockup() {
  return (
    <div className={t.concursosMockupOuter}>
      <div className={t.mockupTopBar}>
        <div>
          <div className={t.mockupJourneyBadge}>
            <div className={t.mockupJourneyIcon}>
              <div className={t.mockupJourneyIconInner} />
            </div>
            <span className={t.mockupJourneyOrg}>Banco do Brasil</span>
          </div>
          <p className={t.mockupJourneyTitle}>Analista de TI</p>
          <p className={t.mockupJourneyMeta}>Edital 2024 · Prova em 47 dias</p>
        </div>
      </div>

      <div className={t.mockupInnerCardPurple}>
        <p className={t.mockupInnerLabel}>Progresso por matéria</p>
        {concursosSubjects.map(({ label, pct }) => (
          <div key={label} className={t.mockupCatRow}>
            <div className={t.mockupCatHeader}>
              <span className={t.mockupCatName}>{label}</span>
              <span className={t.mockupCatValuePurple}>{pct}%</span>
            </div>
            <div className={t.mockupCatTrackPurple}>
              <div className={t.mockupCatBarPurple} style={{ width: `${pct}%` }} />
            </div>
          </div>
        ))}
      </div>

      <div className={t.mockupCapsuleCard}>
        <div className={t.mockupCapsuleIcon}>📦</div>
        <div>
          <p className={t.mockupCapsuleTitle}>Cápsula motivacional</p>
          <p className={t.mockupCapsuleSub}>Desbloqueada após 1.000 questões</p>
        </div>
      </div>

      <div className={t.mockupNextCard}>
        <div>
          <p className={t.mockupNextTitle}>Próximo simulado</p>
          <p className={t.mockupNextSub}>45 questões · em 3 dias</p>
        </div>
        <div className={t.mockupNextArrow}>
          <ArrowRight className={t.mockupNextArrowIcon} />
        </div>
      </div>
    </div>
  );
}

// ─── Step Card ────────────────────────────────────────────────────────────────

interface StepCardProps {
  number: string;
  title: string;
  desc: string;
  variant: "green" | "purple";
}

export function StepCard({ number, title, desc, variant }: StepCardProps) {
  const cardClass = variant === "green" ? t.stepCardGreen : t.stepCardPurple;
  const numClass = variant === "green" ? t.stepNumberGreen : t.stepNumberPurple;
  return (
    <div className={`${t.stepCard} ${cardClass}`}>
      <p className={`${t.stepNumber} ${numClass}`}>{number}</p>
      <p className={t.stepTitle}>{title}</p>
      <p className={t.stepDesc}>{desc}</p>
    </div>
  );
}

// ─── Testimonial Card ─────────────────────────────────────────────────────────

interface TestimonialCardProps {
  quote: string;
  name: string;
  meta: string;
  initials: string;
  avatarVariant: "green" | "purple" | "neutral";
}

export function TestimonialCard({ quote, name, meta, initials, avatarVariant }: TestimonialCardProps) {
  const avatarClass =
    avatarVariant === "green"
      ? t.testimonialAvatarGreen
      : avatarVariant === "purple"
        ? t.testimonialAvatarPurple
        : t.testimonialAvatarNeutral;

  return (
    <div className={t.testimonialCard}>
      <div className={t.testimonialStars}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className={t.testimonialStar} />
        ))}
      </div>
      <p className={t.testimonialQuote}>"{quote}"</p>
      <div className={t.testimonialFooter}>
        <div className={`${t.testimonialAvatar} ${avatarClass}`}>{initials}</div>
        <div>
          <p className={t.testimonialName}>{name}</p>
          <p className={t.testimonialMeta}>{meta}</p>
        </div>
      </div>
    </div>
  );
}
