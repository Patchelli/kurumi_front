import Seo from "@src/components/seo/seo";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  BookMarked,
  Brain,
  Calendar,
  ChevronDown,
  Check,
  Clock,
  Coins,
  GraduationCap,
  Layers,
  Leaf,
  ListTodo,
  MapPin,
  PawPrint,
  RotateCcw,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  Trophy,
  Zap,
} from "lucide-react";
import { usePublicIndexController } from "./index.controller";
import { publicIndexTokens as t } from "./index.tokens";
import { ConcursosMockup, KurumiMockup, StepCard } from "./index.widgets";

type PublicIndexViewProps = ReturnType<typeof usePublicIndexController>;

function useReveal(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { setVisible(true); obs.unobserve(el); }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

function fadeUp(visible: boolean, delay = 0): React.CSSProperties {
  return {
    opacity: visible ? 1 : 0,
    transform: visible ? "translateY(0)" : "translateY(36px)",
    transition: `opacity 0.75s ease-out ${delay}ms, transform 0.75s ease-out ${delay}ms`,
  };
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const heroBadges = [
  { label: "Finanças", green: true }, { label: "Tarefas", green: true },
  { label: "Metas", green: true }, { label: "Recompensas", green: true },
  { label: "Concursos", green: false }, { label: "Flashcards", green: false },
  { label: "Jornadas", green: false }, { label: "Revisão", green: false },
] as const;

const stats = [
  { value: "6+", label: "módulos integrados", accent: "green" },
  { value: "2", label: "plataformas especializadas", accent: "purple" },
  { value: "3", label: "idiomas disponíveis", accent: "green" },
  { value: "100%", label: "focado na sua evolução", accent: null },
  { value: "∞", label: "possibilidades de crescimento", accent: null },
] as const;

const kurumiFeatures = [
  { icon: ListTodo, label: "Tarefas com recompensa real", desc: "Cada tarefa concluída gera recompensa em dinheiro ou tempo de lazer — você define o que faz mais sentido para o seu dia." },
  { icon: Coins, label: "Controle financeiro completo", desc: "Registre receitas, despesas e categorize gastos automaticamente. Dashboards em tempo real para decisões mais inteligentes." },
  { icon: Target, label: "Metas em dinheiro e em tempo", desc: "Crie metas financeiras ou de lazer — em reais ou em minutos. Acumule tempo livre como recompensa e use quando quiser." },
  { icon: Calendar, label: "Calendário integrado", desc: "Todos os seus compromissos e eventos em um calendário unificado com sua rotina de tarefas e metas." },
  { icon: PawPrint, label: "Resgate da fauna brasileira", desc: "Sua evolução salva animais reais. A gamificação do Kurumí conecta seu progresso ao resgate de espécies da fauna brasileira — algumas em risco de extinção." },
  { icon: TrendingUp, label: "Insights personalizados", desc: "A plataforma analisa seus padrões e entrega alertas e sugestões no momento certo, não de forma genérica." },
] as const;

const kurumiSteps = [
  { number: "01", title: "Configure em minutos", desc: "Crie tarefas, registre finanças e defina metas em dinheiro ou tempo de lazer. Zero complexidade desde o primeiro acesso." },
  { number: "02", title: "Acompanhe em tempo real", desc: "Dashboards atualizados instantaneamente mostram seu saldo, progresso e quais animais sua jornada já ajudou a resgatar." },
  { number: "03", title: "Colha recompensas reais", desc: "Complete tarefas e acumule dinheiro ou tempo livre — e veja sua evolução proteger espécies da fauna brasileira em extinção." },
] as const;

const concursosFeatures = [
  { icon: MapPin, label: "Jornadas por edital", desc: "Cada concurso vira uma jornada estruturada — cargo, banca e todas as matérias hierarquizadas para você saber exatamente o que estudar." },
  { icon: Brain, label: "Plano de estudos estruturado", desc: "Monte um cronograma baseado no edital e no seu tempo disponível. Estude com método e cadência, não no improviso de última hora." },
  { icon: Layers, label: "Flashcards integrados", desc: "Crie e revise flashcards diretamente dentro da jornada, por matéria e tópico. Fixação ativa sem sair da plataforma." },
  { icon: RotateCcw, label: "Revisão espaçada", desc: "Sistema de revisão que garante que você não esqueça o que aprendeu — os conteúdos certos voltam na frequência ideal para fixar." },
  { icon: BookOpen, label: "Conteúdo organizado por área", desc: "Estrutura completa de áreas → tópicos → subtópicos. Navegue pelo edital inteiro e marque o que já domina." },
  { icon: Zap, label: "Interface simples, resultado real", desc: "Feita para quem precisa de foco, não de distração. Tudo o que você precisa está a um clique — sem menus escondidos, sem complexidade." },
] as const;

const concursosSteps = [
  { number: "01", title: "Crie sua jornada", desc: "Informe o cargo e a banca. A plataforma organiza todas as matérias do edital por área, tópico e subtópico em segundos." },
  { number: "02", title: "Estude com método", desc: "Siga o plano, crie flashcards por matéria, revise com espaçamento inteligente e veja seu progresso subir por área." },
  { number: "03", title: "Entre na prova preparado", desc: "Métricas reais de prontidão mostram onde você está forte e onde ainda precisa de atenção — sem chute, sem achismo." },
] as const;

const darkChecks = [
  "Interface que não exige manual — intuitiva por design, eficiente desde o primeiro acesso",
  "Recompensas em dinheiro e tempo de lazer que valem de verdade, não pontos fictícios",
  "Gamificação com propósito: sua evolução contribui para o resgate da fauna brasileira",
  "Dois produtos que se complementam em qualquer fase da sua vida",
  "Flashcards, revisão e organização de estudos integrados — sem apps paralelos",
] as const;

const darkStats = [
  { value: "6+", label: "Módulos integrados no Kurumí", card: t.darkStatCardGreen, val: t.darkStatValueGreen },
  { value: "100%", label: "Foco na sua evolução", card: t.darkStatCardWhite, val: t.darkStatValueWhite },
  { value: "2", label: "Plataformas especializadas", card: t.darkStatCardPurple, val: t.darkStatValuePurple },
  { value: "∞", label: "Possibilidades de crescimento", card: t.darkStatCardWhite, val: t.darkStatValueWhite },
] as const;

// ─── View ─────────────────────────────────────────────────────────────────────

export default function PublicIndexView({ onGoToKurumi, concursosLoginUrl }: PublicIndexViewProps) {
  const [heroVisible, setHeroVisible] = useState(false);
  const statsReveal      = useReveal();
  const kurumiReveal     = useReveal();
  const concursosReveal  = useReveal();
  const spotlightReveal  = useReveal();
  const forYouReveal = useReveal();
  const darkReveal       = useReveal();
  const ctaReveal        = useReveal();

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
        @keyframes floatA { 0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-28px) scale(1.04)} }
        @keyframes floatB { 0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(22px) scale(0.97)} }
        @keyframes floatC { 0%,100%{transform:translateX(0)}50%{transform:translateX(18px)} }
        @keyframes bobble { 0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)} }
        .blob-a{animation:floatA 8s ease-in-out infinite}
        .blob-b{animation:floatB 11s ease-in-out infinite}
        .blob-c{animation:floatC 13s ease-in-out infinite}
        .bobble{animation:bobble 2.2s ease-in-out infinite}
        .gradient-green{background:linear-gradient(135deg,#1d2c16 0%,#3f6b22 45%,#8bd400 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
        .gradient-purple{background:linear-gradient(135deg,#3d2c69 0%,#7742c9 50%,#a78bfa 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
        .card-lift{transition:transform 0.38s cubic-bezier(0.175,0.885,0.32,1.2),box-shadow 0.38s ease}
        .card-lift:hover{transform:translateY(-10px)}
        .feature-row{transition:transform 0.25s ease}
        .feature-row:hover{transform:translateX(5px)}
        .cta-btn{transition:transform 0.3s cubic-bezier(0.34,1.56,0.64,1),box-shadow 0.3s ease}
        .cta-btn:hover{transform:translateY(-3px) scale(1.02)}
        @media(max-width:639px){
          .card-lift:hover{transform:none}
          .feature-row:hover{transform:none}
          .cta-btn:hover{transform:none}
        }
      `}</style>

      <div className={t.page}>

        {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━  HERO  ━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
        <section className={t.heroSection}>
          <div className={t.heroBlobGreen} />
          <div className={t.heroBlobPurple} />
          <div className={t.heroBlobGreenSoft} />
          <div className={t.heroBlobWhite} />

          <div className={t.heroInner}>
            <div
              className={t.heroBrand}
              style={{ opacity: heroVisible ? 1 : 0, transform: heroVisible ? "scale(1)" : "scale(0.65)", transition: "all 0.65s cubic-bezier(0.34,1.56,0.64,1)" }}
            >
              <Sparkles className={t.heroBrandIcon} />
            </div>

            <p className={t.heroEyebrow} style={fadeUp(heroVisible, 120)}>
              Um ecossistema · Duas jornadas
            </p>

            <h1 className={t.heroHeading} style={fadeUp(heroVisible, 220)}>
              Organize sua vida.{" "}
              <span className={t.heroHeadingAccent}>Garanta sua aprovação.</span>
            </h1>

            <p className={t.heroSubtitle} style={fadeUp(heroVisible, 340)}>
              Kurumí é o ecossistema que centraliza finanças, tarefas, metas e preparação para concursos
              — com{" "}
              <strong className={t.heroSubtitleStrong}>design que simplifica</strong> e{" "}
              <strong className={t.heroSubtitleStrong}>tecnologia que entrega resultado</strong>.
            </p>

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

            <div className={t.heroBadges} style={{ opacity: heroVisible ? 1 : 0, transition: "opacity 0.8s ease-out 620ms" }}>
              {heroBadges.map(({ label, green }) => (
                <span key={label} className={green ? t.heroBadgeGreen : t.heroBadgePurple}>{label}</span>
              ))}
            </div>
          </div>

          <div className={t.heroScrollCue}>
            <span className={t.heroScrollLabel}>Conheça</span>
            <ChevronDown className={t.heroScrollIcon} />
          </div>
        </section>

        {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━  STATS  ━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
        <div ref={statsReveal.ref} className={t.statsSection}>
          <div className={t.statsInner}>
            {stats.map(({ value, label, accent }, i) => (
              <>
                <div key={value} className={t.statItem} style={fadeUp(statsReveal.visible, i * 60)}>
                  <p className={`${t.statValue} ${accent === "green" ? t.statValueGreen : accent === "purple" ? t.statValuePurple : ""}`}>
                    {value}
                  </p>
                  <p className={t.statLabel}>{label}</p>
                </div>
                {i < stats.length - 1 && <div key={`div-${i}`} className={t.statDivider} />}
              </>
            ))}
          </div>
        </div>

        {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━  KURUMÍ SECTION  ━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
        <section ref={kurumiReveal.ref} className={t.sectionOuter}>
          <div className={t.sectionInner}>
            <div className={t.kurumiSectionBg}>

              {/* Header */}
              <div style={fadeUp(kurumiReveal.visible, 0)}>
                <div className={t.sectionEyebrowRow}>
                  <div className={`${t.sectionEyebrowIcon} ${t.sectionEyebrowIconGreen}`}>
                    <Leaf className="h-4 w-4" />
                  </div>
                  <span className={`${t.sectionEyebrowText} ${t.sectionEyebrowGreen}`}>
                    Kurumí · Organização pessoal
                  </span>
                </div>
                <h2 className={t.sectionHeading}>
                  Organize. Controle.{" "}
                  <span className="gradient-green">Evolua.</span>
                </h2>
                <p className={t.sectionSubtitle}>
                  Uma plataforma completa que conecta tarefas, finanças e metas em um ciclo virtuoso de
                  produtividade — onde cada ação gera consequências reais no seu desenvolvimento.
                </p>
              </div>

              {/* Layout: features + mockup */}
              <div className={t.kurumiLayout}>
                <div style={fadeUp(kurumiReveal.visible, 100)}>
                  <div className={t.kurumiFeatureList}>
                    {kurumiFeatures.map(({ icon: Icon, label, desc }) => (
                      <div key={label} className={t.kurumiFeatureItem}>
                        <div className={t.kurumiFeatureIconBox}>
                          <Icon className={t.kurumiFeatureIcon} />
                        </div>
                        <div>
                          <p className={t.kurumiFeatureLabel}>{label}</p>
                          <p className={t.kurumiFeatureDesc}>{desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button type="button" onClick={onGoToKurumi} className={t.kurumiCtaLink}>
                    <Leaf className={t.kurumiCtaLinkIcon} />
                    Começar no Kurumí
                    <ArrowRight className={t.kurumiCtaLinkArrow} />
                  </button>
                </div>

                <div style={fadeUp(kurumiReveal.visible, 200)}>
                  <KurumiMockup />
                </div>
              </div>

              {/* Steps */}
              <div style={fadeUp(kurumiReveal.visible, 300)}>
                <p className="mt-12 text-[11px] font-black uppercase tracking-[0.25em] text-[#4a6a2a]">
                  Como funciona
                </p>
                <div className={t.stepsWrapper}>
                  {kurumiSteps.map(({ number, title, desc }) => (
                    <StepCard key={number} number={number} title={title} desc={desc} variant="green" />
                  ))}
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━  CONCURSOS SECTION  ━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
        <section ref={concursosReveal.ref} className={t.sectionOuter}>
          <div className={t.sectionInner}>
            <div className={t.concursosSectionBg}>

              {/* Header */}
              <div style={fadeUp(concursosReveal.visible, 0)}>
                <div className={t.sectionEyebrowRow}>
                  <div className={`${t.sectionEyebrowIcon} ${t.sectionEyebrowIconPurple}`}>
                    <GraduationCap className="h-4 w-4" />
                  </div>
                  <span className={`${t.sectionEyebrowText} ${t.sectionEyebrowPurple}`}>
                    Kurumí Concursos · Preparação para provas
                  </span>
                </div>
                <h2 className={t.sectionHeading}>
                  Planeje. Estude.{" "}
                  <span className="gradient-purple">Seja aprovado.</span>
                </h2>
                <p className={t.sectionSubtitle}>
                  A plataforma que transforma a preparação para concursos públicos em uma jornada
                  estruturada — com método, acompanhamento real e motivação no momento certo.
                </p>
              </div>

              {/* Layout: mockup + features (invertido) */}
              <div className={t.concursosLayout}>
                <div style={fadeUp(concursosReveal.visible, 100)} className="order-2 lg:order-1">
                  <ConcursosMockup />
                </div>

                <div style={fadeUp(concursosReveal.visible, 200)} className="order-1 lg:order-2">
                  <div className={t.concursosFeatureList}>
                    {concursosFeatures.map(({ icon: Icon, label, desc }) => (
                      <div key={label} className={t.concursosFeatureItem}>
                        <div className={t.concursosFeatureIconBox}>
                          <Icon className={t.concursosFeatureIcon} />
                        </div>
                        <div>
                          <p className={t.concursosFeatureLabel}>{label}</p>
                          <p className={t.concursosFeatureDesc}>{desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <a href={concursosLoginUrl} className={t.concursosCtaLink}>
                    <GraduationCap className={t.concursosCtaLinkIcon} />
                    Começar em Concursos
                    <ArrowRight className={t.concursosCtaLinkArrow} />
                  </a>
                </div>
              </div>

              {/* Steps */}
              <div style={fadeUp(concursosReveal.visible, 300)}>
                <p className="mt-12 text-[11px] font-black uppercase tracking-[0.25em] text-[#4a3080]">
                  Como funciona
                </p>
                <div className={t.stepsWrapper}>
                  {concursosSteps.map(({ number, title, desc }) => (
                    <StepCard key={number} number={number} title={title} desc={desc} variant="purple" />
                  ))}
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━  SPOTLIGHT  ━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
        <section ref={spotlightReveal.ref} className={t.spotlightSection}>
          <div className={t.spotlightInner}>
            <div className={t.spotlightHeader} style={fadeUp(spotlightReveal.visible, 0)}>
              <p className={t.spotlightEyebrow}>Por que Kurumí</p>
              <h2 className={t.spotlightHeading}>
                Não é mais um app.<br className="hidden sm:block" /> É um ecossistema.
              </h2>
            </div>

            <div className={t.spotlightGrid}>

              {/* Kurumí posicionamento */}
              <div style={fadeUp(spotlightReveal.visible, 100)}>
                <div className={t.spotlightCardGreen}>
                  <div className={t.spotlightCardIconGreen}>
                    <Leaf className={t.spotlightCardIcon} />
                  </div>
                  <span className={`${t.spotlightCardTag} ${t.spotlightCardTagGreen}`}>
                    Kurumí
                  </span>
                  <h3 className={`${t.spotlightCardTitle} ${t.spotlightCardTitleGreen}`}>
                    Produtividade que faz sentido para a sua vida
                  </h3>
                  <p className={t.spotlightCardDesc}>
                    A maioria dos apps de produtividade ignora que você tem finanças, metas de lazer e
                    uma vida fora das tarefas. O Kurumí conecta tudo — e ainda transforma seu esforço em
                    recompensas reais: dinheiro para gastar ou tempo livre para aproveitar.
                    Sua evolução também protege animais da fauna brasileira em risco de extinção.
                  </p>
                  <ul className={t.spotlightList}>
                    {[
                      "Finanças, tarefas, metas e calendário integrados em um só lugar",
                      "Recompensas em dinheiro ou tempo de lazer acumulado — você decide",
                      "Gamificação com propósito: cada avanço seu resgata animais nativos",
                      "Insights que aprendem com seus hábitos, não respostas genéricas",
                    ].map((item) => (
                      <li key={item} className={t.spotlightListItem}>
                        <span className={t.spotlightListDotGreen} />
                        <span className={t.spotlightListText}>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Concursos posicionamento */}
              <div style={fadeUp(spotlightReveal.visible, 200)}>
                <div className={t.spotlightCardPurple}>
                  <div className={t.spotlightCardIconPurple}>
                    <GraduationCap className={t.spotlightCardIcon} />
                  </div>
                  <span className={`${t.spotlightCardTag} ${t.spotlightCardTagPurple}`}>
                    Kurumí Concursos
                  </span>
                  <h3 className={`${t.spotlightCardTitle} ${t.spotlightCardTitlePurple}`}>
                    Do edital à aprovação, com método e sem dispersão
                  </h3>
                  <p className={t.spotlightCardDesc}>
                    Candidatos a concursos saltam entre planilhas, apps de flashcard, planner e grupos de
                    WhatsApp. O Kurumí Concursos unifica tudo — organização por edital, plano de estudos,
                    flashcards, revisão espaçada e métricas reais de progresso — em uma plataforma
                    desenhada para quem leva a aprovação a sério.
                  </p>
                  <ul className={t.spotlightList}>
                    {[
                      "Jornada completa por edital: da organização à revisão final",
                      "Flashcards e revisão espaçada integrados ao conteúdo do edital",
                      "Plano de estudos estruturado que se adapta ao seu ritmo",
                      "Interface simples — foco no que importa, não em aprender a plataforma",
                    ].map((item) => (
                      <li key={item} className={t.spotlightListItem}>
                        <span className={t.spotlightListDotPurple} />
                        <span className={t.spotlightListText}>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━  FOR YOU  ━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
        <section ref={forYouReveal.ref} className={t.forYouSection}>
          <div className={t.forYouInner}>

            <div className={t.forYouHeader} style={fadeUp(forYouReveal.visible, 0)}>
              <p className={t.forYouEyebrow}>Você se reconhece aqui?</p>
              <h2 className={t.forYouHeading}>
                Feito para quem quer<br className="hidden sm:block" /> resultado de verdade
              </h2>
            </div>

            <div className={t.forYouGrid}>

              {/* Kurumí persona */}
              <div style={fadeUp(forYouReveal.visible, 100)}>
                <div className={t.forYouCardGreen}>
                  <p className={t.forYouQuoteGreen}>
                    "Ganho razoavelmente bem, mas nunca sei para onde o dinheiro foi.
                    Começo metas com energia, mas perco o ritmo em uma semana.
                    Tenho objetivos — de viagem, de reserva, de qualidade de vida —
                    mas eles ficam na cabeça e não viram plano. Quero organização
                    sem precisar de cinco apps diferentes para isso."
                  </p>
                  <div className={t.forYouDividerGreen} />
                  <div className={t.forYouCtaRowGreen}>
                    <p className={t.forYouCtaLabelGreen}>
                      O Kurumí foi feito para você.
                    </p>
                    <button type="button" onClick={onGoToKurumi} className={t.forYouCtaButtonGreen}>
                      Começar
                      <ArrowRight className={t.forYouCtaArrow} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Concursos persona */}
              <div style={fadeUp(forYouReveal.visible, 200)}>
                <div className={t.forYouCardPurple}>
                  <p className={t.forYouQuotePurple}>
                    "Estudo horas por dia, mas saio da sessão sem saber se aprendi
                    de verdade. Tenho planilha, caderno, flashcard em um app, planner
                    em outro — e nenhum deles conversa entre si. Na semana da prova
                    não sei o que revisar. Preciso de método, não de mais uma
                    ferramenta para aprender a usar."
                  </p>
                  <div className={t.forYouDividerPurple} />
                  <div className={t.forYouCtaRowPurple}>
                    <p className={t.forYouCtaLabelPurple}>
                      O Kurumí Concursos foi feito para você.
                    </p>
                    <a href={concursosLoginUrl} className={t.forYouCtaButtonPurple}>
                      Começar
                      <ArrowRight className={t.forYouCtaArrow} />
                    </a>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━  DARK PANEL  ━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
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
                <div>
                  <p className={t.darkEyebrow}>Por que Kurumí?</p>
                  <h2 className={t.darkHeading}>
                    Tecnologia que respeita{" "}
                    <span className={t.darkHeadingAccent}>seu tempo</span>
                  </h2>
                  <p className={t.darkSubtitle}>
                    Num mercado cheio de apps que prometem produtividade e entregam complexidade, o
                    Kurumí foi projetado ao contrário — simples primeiro, poderoso por baixo.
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

        {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━  FINAL CTA  ━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
        <section ref={ctaReveal.ref} className={t.ctaSection}>
          <div className={t.ctaInner}>
            <div style={fadeUp(ctaReveal.visible, 0)}>
              <div className={t.ctaBrand}>
                <Sparkles className={t.ctaBrandIcon} />
              </div>
              <h2 className={t.ctaHeading}>
                Seu próximo{" "}
                <span className={t.ctaHeadingAccent}>grande passo</span>{" "}
                começa aqui.
              </h2>
              <p className={t.ctaSubtitle}>
                Escolha a plataforma que faz sentido para o seu momento agora. Você pode usar as duas —
                elas foram feitas para se complementar.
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

        {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━  FOOTER  ━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
        <footer className={t.footer}>
          <p className={t.footerText}>
            Kurumí · Ferramentas para transformar planos em progresso
          </p>
        </footer>

      </div>
    </>
  );
}
