import Seo from "@src/components/seo/seo";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Brain,
  Calendar,
  ChevronDown,
  Check,
  Clock,
  Coins,
  GraduationCap,
  Leaf,
  ListTodo,
  MapPin,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  Trophy,
  Zap,
} from "lucide-react";
import { usePublicIndexController } from "./index.controller";
import { publicIndexTokens as t } from "./index.tokens";

type PublicIndexViewProps = ReturnType<typeof usePublicIndexController>;

function useReveal(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.unobserve(el);
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

const kurumiFeatures = [
  { icon: ListTodo, label: "Tarefas inteligentes", desc: "Organize o dia com tarefas simples e seja recompensado por cada conclusão." },
  { icon: Coins, label: "Controle financeiro", desc: "Receitas, despesas e tendências em gráficos claros e objetivos." },
  { icon: Target, label: "Metas com progresso", desc: "Defina objetivos financeiros ou de lazer e acompanhe em tempo real." },
  { icon: Calendar, label: "Calendário integrado", desc: "Eventos e compromissos em um calendário unificado com sua rotina." },
  { icon: Trophy, label: "Sistema de recompensas", desc: "Acumule saldo em recompensas e troque por o que quiser." },
  { icon: TrendingUp, label: "Análises e insights", desc: "Alertas personalizados com base nos seus hábitos e padrões." },
] as const;

const concursosFeatures = [
  { icon: MapPin, label: "Jornada por edital", desc: "Organize cada concurso com matérias, tópicos e progresso detalhado." },
  { icon: Brain, label: "Plano de estudos", desc: "Cronograma estruturado para seguir até o dia da prova." },
  { icon: Zap, label: "Simulados práticos", desc: "Questões que replicam as provas reais com estatísticas de desempenho." },
  { icon: Clock, label: "Cápsulas motivacionais", desc: "Mensagens e vídeos seus, entregues no momento certo da jornada." },
  { icon: BookOpen, label: "Matérias organizadas", desc: "Hierarquia completa de áreas, tópicos e subtópicos por edital." },
  { icon: Star, label: "Evolução acompanhada", desc: "Métricas de progresso para saber exatamente onde você está." },
] as const;

const heroBadges = [
  { label: "Finanças", green: true },
  { label: "Tarefas", green: true },
  { label: "Metas", green: true },
  { label: "Recompensas", green: true },
  { label: "Concursos", green: false },
  { label: "Simulados", green: false },
  { label: "Jornadas", green: false },
  { label: "Cápsulas", green: false },
] as const;

const darkStats = [
  { value: "6+", label: "Módulos integrados no Kurumí", card: t.darkStatCardGreen, val: t.darkStatValueGreen },
  { value: "100%", label: "Foco na sua evolução", card: t.darkStatCardWhite, val: t.darkStatValueWhite },
  { value: "2", label: "Plataformas especializadas", card: t.darkStatCardPurple, val: t.darkStatValuePurple },
  { value: "∞", label: "Possibilidades de crescimento", card: t.darkStatCardWhite, val: t.darkStatValueWhite },
] as const;

const darkChecks = [
  "Interface pensada para o dia a dia, sem curva de aprendizado",
  "Dados em tempo real para decisões melhores e mais rápidas",
  "Gamificação que mantém você engajado e motivado",
  "Dois produtos que se complementam em qualquer fase da sua vida",
] as const;

function fadeUp(visible: boolean, delay = 0): React.CSSProperties {
  return {
    opacity: visible ? 1 : 0,
    transform: visible ? "translateY(0)" : "translateY(36px)",
    transition: `opacity 0.75s ease-out ${delay}ms, transform 0.75s ease-out ${delay}ms`,
  };
}

export default function PublicIndexView({ onGoToKurumi, concursosLoginUrl }: PublicIndexViewProps) {
  const [heroVisible, setHeroVisible] = useState(false);
  const productsReveal = useReveal();
  const darkReveal = useReveal();
  const ctaReveal = useReveal();

  useEffect(() => {
    const timer = setTimeout(() => setHeroVisible(true), 80);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Seo
        title="Kurumí | Escolha sua jornada"
        description="Kurumí reúne finanças, produtividade, metas e preparação para concursos em um ecossistema desenhado para transformar planos em progresso real."
        name="Kurumí"
        type="website"
      />

      <style>{`
        @keyframes floatA { 0%,100% { transform: translateY(0) scale(1); } 50% { transform: translateY(-28px) scale(1.04); } }
        @keyframes floatB { 0%,100% { transform: translateY(0) scale(1); } 50% { transform: translateY(22px) scale(0.97); } }
        @keyframes floatC { 0%,100% { transform: translateX(0); } 50% { transform: translateX(18px); } }
        @keyframes bobble { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
        .blob-a { animation: floatA 8s ease-in-out infinite; }
        .blob-b { animation: floatB 11s ease-in-out infinite; }
        .blob-c { animation: floatC 13s ease-in-out infinite; }
        .bobble  { animation: bobble 2.2s ease-in-out infinite; }
        .gradient-green {
          background: linear-gradient(135deg, #1d2c16 0%, #3f6b22 45%, #8bd400 100%);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
        }
        .gradient-purple {
          background: linear-gradient(135deg, #3d2c69 0%, #7742c9 50%, #a78bfa 100%);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
        }
        .card-lift { transition: transform 0.38s cubic-bezier(0.175,0.885,0.32,1.2), box-shadow 0.38s ease; }
        .card-lift:hover { transform: translateY(-10px); }
        .feature-row { transition: transform 0.25s ease; }
        .feature-row:hover { transform: translateX(5px); }
        .cta-btn { transition: transform 0.3s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.3s ease; }
        .cta-btn:hover { transform: translateY(-3px) scale(1.02); }
      `}</style>

      <div className={t.page}>

        {/* ━━━━━━━━━━━━━━━━  HERO  ━━━━━━━━━━━━━━━━ */}
        <section className={t.heroSection}>
          <div className={t.heroBlobGreen} />
          <div className={t.heroBlobPurple} />
          <div className={t.heroBlobGreenSoft} />
          <div className={t.heroBlobWhite} />

          <div className={t.heroInner}>
            {/* Brand mark */}
            <div
              className={t.heroBrand}
              style={{
                opacity: heroVisible ? 1 : 0,
                transform: heroVisible ? "scale(1)" : "scale(0.65)",
                transition: "all 0.65s cubic-bezier(0.34,1.56,0.64,1) 0ms",
              }}
            >
              <Sparkles className={t.heroBrandIcon} />
            </div>

            {/* Eyebrow */}
            <p className={t.heroEyebrow} style={fadeUp(heroVisible, 120)}>
              Um ecossistema · Duas jornadas
            </p>

            {/* Heading */}
            <h1 className={t.heroHeading} style={fadeUp(heroVisible, 220)}>
              Onde você{" "}
              <span className={t.heroHeadingAccent}>quer chegar</span>{" "}
              hoje?
            </h1>

            {/* Subtitle */}
            <p className={t.heroSubtitle} style={fadeUp(heroVisible, 340)}>
              Kurumí reúne finanças, produtividade, metas e preparação para concursos em um só
              ecossistema — simples, integrado e desenhado para quem quer{" "}
              <strong className={t.heroSubtitleStrong}>resultado real</strong>.
            </p>

            {/* CTA Buttons */}
            <div className={t.heroCtas} style={fadeUp(heroVisible, 460)}>
              <button type="button" onClick={onGoToKurumi} className={t.heroCtaGreen}>
                <Leaf className={t.heroCtaIconGreen} />
                Entrar no Kurumí
                <ArrowRight className={t.heroCtaArrow} />
              </button>
              <a href={concursosLoginUrl} className={t.heroCtaPurple}>
                <GraduationCap className={t.heroCtaIconPurple} />
                Entrar em Concursos
                <ArrowRight className={t.heroCtaArrow} />
              </a>
            </div>

            {/* Badges */}
            <div className={t.heroBadges} style={{ opacity: heroVisible ? 1 : 0, transition: "opacity 0.8s ease-out 620ms" }}>
              {heroBadges.map(({ label, green }) => (
                <span key={label} className={green ? t.heroBadgeGreen : t.heroBadgePurple}>
                  {label}
                </span>
              ))}
            </div>
          </div>

          {/* Scroll cue */}
          <div className={t.heroScrollCue}>
            <span className={t.heroScrollLabel}>Conheça</span>
            <ChevronDown className={t.heroScrollIcon} />
          </div>
        </section>

        {/* ━━━━━━━━━━━━━━━━  PRODUCTS  ━━━━━━━━━━━━━━━━ */}
        <section ref={productsReveal.ref} className={t.productsSection}>
          <div className={t.productsInner}>

            {/* Header */}
            <div className={t.productsHeader} style={fadeUp(productsReveal.visible, 0)}>
              <p className={t.productsEyebrow}>Dois produtos · Um objetivo</p>
              <h2 className={t.productsHeading}>
                Escolha o que combina{" "}
                <br className={t.productsHeadingBreak} />
                com o seu momento
              </h2>
              <p className={t.productsSubtitle}>
                Cada plataforma foi construída para uma necessidade específica — mas as duas
                compartilham a mesma filosofia:{" "}
                <strong className={t.productsSubtitleStrong}>simplicidade que gera resultado</strong>.
              </p>
            </div>

            <div className={t.productsGrid}>

              {/* ── Kurumí card ── */}
              <div style={fadeUp(productsReveal.visible, 80)}>
                <button type="button" onClick={onGoToKurumi} className={t.kurumiCard}>
                  <div className={t.cardHeaderRow}>
                    <div className={t.kurumiIconBox}><Leaf className={t.kurumiCardIcon} /></div>
                    <span className={t.kurumiEyebrow}>Organização pessoal</span>
                  </div>

                  <h3 className={t.kurumiTitle}>Kurumí</h3>
                  <p className={t.kurumiDescription}>
                    Sua central de controle pessoal. Organize tarefas, monitore finanças,
                    defina metas e seja recompensado por cada evolução — tudo integrado e intuitivo.
                  </p>

                  <div className={t.cardFeatureGrid}>
                    {kurumiFeatures.map(({ icon: Icon, label, desc }) => (
                      <div key={label} className={t.cardFeatureRow}>
                        <div className={t.kurumiFeatureIcon}><Icon className={t.cardFeatureIcon} /></div>
                        <div>
                          <p className={t.kurumiFeatureLabel}>{label}</p>
                          <p className={t.cardFeatureDesc}>{desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className={t.kurumiIdealBox}>
                    <p className={t.kurumiIdealEyebrow}>Ideal para</p>
                    <p className={t.kurumiIdealText}>
                      Quem quer organizar a vida financeira, criar hábitos saudáveis e
                      transformar objetivos em ações reais do dia a dia.
                    </p>
                  </div>

                  <div className={t.kurumiCtaBar}>
                    <span className={t.kurumiCtaLabel}>Começar no Kurumí</span>
                    <ArrowRight className={t.cardCtaArrow} />
                  </div>
                </button>
              </div>

              {/* ── Concursos card ── */}
              <div style={fadeUp(productsReveal.visible, 200)}>
                <a href={concursosLoginUrl} className={t.concursosCard}>
                  <div className={t.cardHeaderRow}>
                    <div className={t.concursosIconBox}><GraduationCap className={t.concursosCardIcon} /></div>
                    <span className={t.concursosEyebrow}>Preparação para concursos</span>
                  </div>

                  <h3 className={t.concursosTitle}>Kurumí Concursos</h3>
                  <p className={t.concursosDescription}>
                    Sua plataforma completa para a aprovação. Monte jornadas por edital,
                    planeje estudos, faça simulados e receba cápsulas motivacionais no momento certo.
                  </p>

                  <div className={t.cardFeatureGrid}>
                    {concursosFeatures.map(({ icon: Icon, label, desc }) => (
                      <div key={label} className={t.cardFeatureRow}>
                        <div className={t.concursosFeatureIcon}><Icon className={t.cardFeatureIcon} /></div>
                        <div>
                          <p className={t.concursosFeatureLabel}>{label}</p>
                          <p className={t.cardFeatureDesc}>{desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className={t.concursosIdealBox}>
                    <p className={t.concursosIdealEyebrow}>Ideal para</p>
                    <p className={t.concursosIdealText}>
                      Candidatos a concursos públicos que precisam de organização, método e
                      motivação para chegar à aprovação com consistência.
                    </p>
                  </div>

                  <div className={t.concursosCtaBar}>
                    <span className={t.concursosCtaLabel}>Começar em Concursos</span>
                    <ArrowRight className={t.cardCtaArrow} />
                  </div>
                </a>
              </div>

            </div>
          </div>
        </section>

        {/* ━━━━━━━━━━━━━━━━  DARK SECTION  ━━━━━━━━━━━━━━━━ */}
        <section ref={darkReveal.ref} className={t.darkSection}>
          <div className={t.darkInner}>
            <div
              className={t.darkPanel}
              style={{
                opacity: darkReveal.visible ? 1 : 0,
                transform: darkReveal.visible ? "scale(1) translateY(0)" : "scale(0.96) translateY(32px)",
                transition: "all 0.85s cubic-bezier(0.34,1.1,0.64,1)",
              }}
            >
              <div className={t.darkGrid}>

                {/* Copy */}
                <div>
                  <p className={t.darkEyebrow}>Por que Kurumí?</p>
                  <h2 className={t.darkHeading}>
                    Ferramentas que geram{" "}
                    <span className={t.darkHeadingAccent}>resultado real</span>
                  </h2>
                  <p className={t.darkSubtitle}>
                    Construído sobre um princípio simples: você evolui quando tem clareza.
                    Cada funcionalidade existe para eliminar complexidade e te mostrar o próximo passo.
                  </p>

                  <ul className={t.darkList}>
                    {darkChecks.map((item) => (
                      <li key={item} className={t.darkListItem}>
                        <span className={t.darkListCheck}>
                          <Check className={t.darkListCheckIcon} strokeWidth={3} />
                        </span>
                        <span className={t.darkListText}>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Stats */}
                <div className={t.darkStatsGrid}>
                  {darkStats.map(({ value, label, card, val }) => (
                    <div key={label} className={`${t.darkStatCard} ${card}`}>
                      <p className={`${t.darkStatValue} ${val}`}>{value}</p>
                      <p className={t.darkStatLabel}>{label}</p>
                    </div>
                  ))}
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* ━━━━━━━━━━━━━━━━  FINAL CTA  ━━━━━━━━━━━━━━━━ */}
        <section ref={ctaReveal.ref} className={t.ctaSection}>
          <div className={t.ctaInner}>
            <div style={fadeUp(ctaReveal.visible, 0)}>

              <div className={t.ctaBrand}>
                <Sparkles className={t.ctaBrandIcon} />
              </div>

              <h2 className={t.ctaHeading}>
                Pronto para o{" "}
                <span className={t.ctaHeadingAccent}>próximo passo?</span>
              </h2>

              <p className={t.ctaSubtitle}>
                Você pode alternar entre as plataformas quando quiser. Comece pelo que faz
                mais sentido para o seu momento agora.
              </p>

              <div className={t.ctaButtons}>
                <button type="button" onClick={onGoToKurumi} className={t.ctaButtonGreen}>
                  <Leaf className={t.ctaButtonGreenIcon} />
                  Acessar Kurumí
                  <ArrowRight className={t.ctaButtonArrow} />
                </button>
                <a href={concursosLoginUrl} className={t.ctaButtonPurple}>
                  <GraduationCap className={t.ctaButtonPurpleIcon} />
                  Acessar Concursos
                  <ArrowRight className={t.ctaButtonArrow} />
                </a>
              </div>

            </div>
          </div>
        </section>

        {/* ━━━━━━━━━━━━━━━━  FOOTER  ━━━━━━━━━━━━━━━━ */}
        <footer className={t.footer}>
          <p className={t.footerText}>Kurumí · Ferramentas para transformar planos em progresso</p>
        </footer>

      </div>
    </>
  );
}
