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
  { value: "2", label: "plataformas, um ecossistema", accent: "green" },
  { value: "6+", label: "módulos que conversam entre si", accent: "purple" },
  { value: "3", label: "idiomas disponíveis", accent: "green" },
  { value: "0", label: "planilhas paralelas necessárias", accent: null },
  { value: "∞", label: "desculpas para não começar", accent: null },
] as const;

const kurumiFeatures = [
  {
    icon: ListTodo,
    label: "Tarefas que você ganha por fazer",
    desc: "Defina o valor de cada tarefa em dinheiro ou tempo de lazer. Quando concluir, o saldo é seu — sem truque, sem ponto fictício.",
  },
  {
    icon: Coins,
    label: "Finanças sem planilha",
    desc: "Registre, categorize e visualize para onde seu dinheiro vai. Sem Excel, sem app separado, sem copiar e colar entre telas.",
  },
  {
    icon: Target,
    label: "Metas que saem do papel",
    desc: "Crie uma meta de viagem, reserva ou lazer — em reais ou em minutos de tempo livre. A plataforma acompanha e te mostra quando você chega lá.",
  },
  {
    icon: Calendar,
    label: "Sua agenda no mesmo lugar",
    desc: "Eventos e compromissos integrados com suas tarefas. Você vê o dia inteiro de uma vez — não uma parte isolada da sua rotina.",
  },
  {
    icon: PawPrint,
    label: "Hábito com propósito real",
    desc: "Cada progresso seu contribui para o resgate de animais da fauna brasileira — incluindo espécies ameaçadas de extinção. Não é slogan, é parte da plataforma.",
  },
  {
    icon: TrendingUp,
    label: "Alertas que valem a pena ler",
    desc: "Sem spam de notificação genérica. Os insights são gerados a partir dos seus próprios dados — e aparecem quando fazem diferença.",
  },
] as const;

const kurumiSteps = [
  {
    number: "01",
    title: "Você cadastra o que importa",
    desc: "Tarefas do seu dia, receitas, despesas e metas. Cinco minutos e você já tem uma visão real da sua vida — não uma promessa de organização.",
  },
  {
    number: "02",
    title: "O app acompanha por você",
    desc: "Dashboard em tempo real mostra saldo acumulado, progresso nas metas e para onde o dinheiro foi. Sem você precisar perguntar.",
  },
  {
    number: "03",
    title: "Você colhe o que plantou",
    desc: "Recompensas em dinheiro ou tempo de lazer, metas batidas, animais resgatados. Resultado real — não pontuação que não leva a nada.",
  },
] as const;

const concursosFeatures = [
  {
    icon: MapPin,
    label: "Cada concurso, uma jornada",
    desc: "Cadastre o edital, o cargo e a banca. A estrutura de matérias aparece organizada automaticamente — você só precisa começar a estudar.",
  },
  {
    icon: Brain,
    label: "Um plano que você consegue seguir",
    desc: "Cronograma baseado no edital e no tempo que você realmente tem. Realista — não o plano ideal que ninguém segue na prática.",
  },
  {
    icon: Layers,
    label: "Flashcards onde o conteúdo está",
    desc: "Crie flashcards dentro de cada tópico do edital, enquanto estuda. Não tem app separado — está tudo no mesmo lugar, integrado.",
  },
  {
    icon: RotateCcw,
    label: "Revisão que não depende de você lembrar",
    desc: "O sistema decide quando revisar cada conteúdo, baseado no seu desempenho. Você estuda; ele garante que não vai esquecer.",
  },
  {
    icon: BookOpen,
    label: "Você sabe exatamente onde está",
    desc: "Progresso por área, matéria e tópico. Antes da prova, você vê claramente o que domina e onde ainda há lacuna — sem achismo.",
  },
  {
    icon: Zap,
    label: "Simples de usar desde o primeiro acesso",
    desc: "Candidatos não têm tempo a perder aprendendo ferramenta. Você abre e já sabe o que fazer — sem curva de aprendizado, sem tutorial obrigatório.",
  },
] as const;

const concursosSteps = [
  {
    number: "01",
    title: "Monte sua jornada",
    desc: "Informe o concurso, cargo e banca. As matérias do edital são organizadas por área, tópico e subtópico em segundos — prontas para você estudar.",
  },
  {
    number: "02",
    title: "Estude com estrutura, não no improviso",
    desc: "Siga o plano por dia, crie flashcards enquanto aprende e revise com espaçamento inteligente. Estudo ativo — não leitura passiva.",
  },
  {
    number: "03",
    title: "Entre na prova sabendo onde está",
    desc: "Métricas honestas mostram seu nível real por matéria. Sem surpresa no dia da prova — você sabe o que sabe e o que ainda precisa de atenção.",
  },
] as const;

const darkChecks = [
  "Se você precisa de manual para usar, tem algo errado com o produto — não com você",
  "Recompensas em dinheiro ou tempo real, não pontos que não levam a nada",
  "Gamificação com consequência: cada hábito seu protege a fauna brasileira",
  "Dois produtos diferentes para momentos diferentes — que se complementam quando você precisa dos dois",
  "Flashcards, revisão e organização no mesmo lugar onde você já estuda",
] as const;

const darkStats = [
  { value: "2", label: "Produtos construídos para durar no dia a dia", card: t.darkStatCardGreen, val: t.darkStatValueGreen },
  { value: "0", label: "Apps paralelos necessários para funcionar", card: t.darkStatCardWhite, val: t.darkStatValueWhite },
  { value: "3", label: "Idiomas disponíveis na plataforma", card: t.darkStatCardPurple, val: t.darkStatValuePurple },
  { value: "∞", label: "Motivos para começar agora", card: t.darkStatCardWhite, val: t.darkStatValueWhite },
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
              Kurumí · Um ecossistema, duas plataformas
            </p>

            <h1 className={t.heroHeading} style={fadeUp(heroVisible, 220)}>
              Você não precisa de mais um app.{" "}
              <span className={t.heroHeadingAccent}>Precisa de um que funcione.</span>
            </h1>

            <p className={t.heroSubtitle} style={fadeUp(heroVisible, 340)}>
              O Kurumí reúne o que você realmente usa —{" "}
              <strong className={t.heroSubtitleStrong}>finanças, tarefas, metas</strong> e{" "}
              <strong className={t.heroSubtitleStrong}>preparação para concursos</strong> — sem a dispersão de dez ferramentas que não conversam entre si.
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
                    Kurumí · Para quem vive a vida real
                  </span>
                </div>
                <h2 className={t.sectionHeading}>
                  Parou de usar porque complicou?{" "}
                  <span className="gradient-green">Aqui é diferente.</span>
                </h2>
                <p className={t.sectionSubtitle}>
                  A maioria dos apps de produtividade te pede mais do que você tem tempo para dar.
                  O Kurumí funciona no seu ritmo — e te recompensa de verdade por isso.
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
                    Kurumí Concursos · Para quem estuda de verdade
                  </span>
                </div>
                <h2 className={t.sectionHeading}>
                  Estudar muito não é{" "}
                  <span className="gradient-purple">o mesmo que estudar certo.</span>
                </h2>
                <p className={t.sectionSubtitle}>
                  Muitos candidatos reprovam não por falta de esforço, mas por falta de método.
                  O Kurumí Concursos organiza o que você precisa estudar, acompanha o que aprendeu
                  e mostra onde estão as lacunas — antes que a prova mostre.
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
              <p className={t.spotlightEyebrow}>O que muda na prática</p>
              <h2 className={t.spotlightHeading}>
                Você não precisa de mais funcionalidades.<br className="hidden sm:block" /> Precisa de menos atrito.
              </h2>
            </div>

            <div className={t.spotlightGrid}>

              {/* Kurumí posicionamento */}
              <div className={t.spotlightRevealWrapper} style={fadeUp(spotlightReveal.visible, 100)}>
                <div className={t.spotlightCardGreen}>
                  <div className={t.spotlightCardIconGreen}>
                    <Leaf className={t.spotlightCardIcon} />
                  </div>
                  <span className={`${t.spotlightCardTag} ${t.spotlightCardTagGreen}`}>
                    Kurumí
                  </span>
                  <h3 className={`${t.spotlightCardTitle} ${t.spotlightCardTitleGreen}`}>
                    Você não falta motivação. Falta um sistema que não abandona você.
                  </h3>
                  <p className={t.spotlightCardDesc}>
                    Apps de produtividade pedem que você se adapte a eles. O Kurumí funciona no seu ritmo —
                    conecta finanças, tarefas e metas em um lugar só, e te recompensa de verdade quando você
                    avança. Não com pontos fictícios: com dinheiro real ou tempo livre que você merece usar.
                  </p>
                  <ul className={t.spotlightList}>
                    {[
                      "Você para de perguntar 'onde foi meu dinheiro' — o app mostra antes que você precise perguntar",
                      "Cada tarefa concluída vira algo real: dinheiro na conta ou tempo livre garantido",
                      "Sua consistência protege animais da fauna brasileira ameaçados — não é enfeite, é parte da plataforma",
                      "Os alertas são sobre o que você faz, não sobre o que todo mundo faz",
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
              <div className={t.spotlightRevealWrapper} style={fadeUp(spotlightReveal.visible, 200)}>
                <div className={t.spotlightCardPurple}>
                  <div className={t.spotlightCardIconPurple}>
                    <GraduationCap className={t.spotlightCardIcon} />
                  </div>
                  <span className={`${t.spotlightCardTag} ${t.spotlightCardTagPurple}`}>
                    Kurumí Concursos
                  </span>
                  <h3 className={`${t.spotlightCardTitle} ${t.spotlightCardTitlePurple}`}>
                    Você estuda. Mas sem método, o esforço se perde antes da prova.
                  </h3>
                  <p className={t.spotlightCardDesc}>
                    A maioria dos candidatos não reprovam por preguiça — reprovam porque saltam entre
                    planilha, app de flashcard, planner e grupo de WhatsApp sem saber se estão
                    avançando de verdade. O Kurumí Concursos coloca tudo no mesmo lugar e mostra
                    exatamente onde você está — antes que a prova mostre.
                  </p>
                  <ul className={t.spotlightList}>
                    {[
                      "Do primeiro tópico ao dia da prova, tudo em um lugar — sem pular entre apps",
                      "Você cria flashcards enquanto estuda e o sistema decide quando revisar — sem esforço extra",
                      "O plano é feito para o tempo que você tem, não para o candidato ideal que ninguém é",
                      "Você abre e já sabe o que estudar hoje. Sem tutorial, sem curva de aprendizado",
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

        {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━  COMMUNITY  ━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
        <section ref={forYouReveal.ref} className={t.communitySection}>
          <div className={t.communityInner}>

            <div className={t.communityHeader} style={fadeUp(forYouReveal.visible, 0)}>
              <p className={t.communityEyebrow}>Em números</p>
              <h2 className={t.communityHeading}>
                Quem começou antes de você<br className="hidden sm:block" /> já está vendo diferença.
              </h2>
            </div>

            <div className={t.communityGrid}>

              {/* Kurumí numbers */}
              <div className={t.communityRevealWrapper} style={fadeUp(forYouReveal.visible, 100)}>
                <div className={t.communityCardGreen}>
                  <div className={t.communityCardHeader}>
                    <div className={t.communityCardIconGreen}>
                      <Leaf className={t.communityCardIconSize} />
                    </div>
                    <span className={`${t.communityCardProduct} ${t.communityCardProductGreen}`}>
                      Kurumí
                    </span>
                  </div>

                  <p className={`${t.communityBigNumber} ${t.communityBigNumberGreen}`}>
                    12k+
                  </p>
                  <p className={t.communityBigLabel}>
                    pessoas já organizam finanças, tarefas e metas com o Kurumí
                  </p>

                  <div className={t.communityBottomGroup}>
                    <div className={t.communityDividerGreen} />

                    <div className={t.communitySubgrid}>
                      {[
                        { value: "340k+", label: "tarefas concluídas" },
                        { value: "89k+", label: "metas criadas" },
                        { value: "R$2M+", label: "em recompensas geradas" },
                      ].map(({ value, label }) => (
                        <div key={label} className={t.communitySubItem}>
                          <span className={`${t.communitySubValue} ${t.communitySubValueGreen}`}>{value}</span>
                          <span className={t.communitySubLabel}>{label}</span>
                        </div>
                      ))}
                    </div>

                    <button type="button" onClick={onGoToKurumi} className={t.communityCtaGreen}>
                      <Leaf className={`${t.communityCtaIcon} ${t.communityCtaIconGreen}`} />
                      Entrar no Kurumí
                      <ArrowRight className={t.communityCtaArrow} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Concursos numbers */}
              <div className={t.communityRevealWrapper} style={fadeUp(forYouReveal.visible, 200)}>
                <div className={t.communityCardPurple}>
                  <div className={t.communityCardHeader}>
                    <div className={t.communityCardIconPurple}>
                      <GraduationCap className={t.communityCardIconSize} />
                    </div>
                    <span className={`${t.communityCardProduct} ${t.communityCardProductPurple}`}>
                      Kurumí Concursos
                    </span>
                  </div>

                  <p className={`${t.communityBigNumber} ${t.communityBigNumberPurple}`}>
                    5k+
                  </p>
                  <p className={t.communityBigLabelPurple}>
                    candidatos estudando com método e organização no Kurumí Concursos
                  </p>

                  <div className={t.communityBottomGroup}>
                    <div className={t.communityDividerPurple} />

                    <div className={t.communitySubgrid}>
                      {[
                        { value: "18k+", label: "jornadas criadas" },
                        { value: "210k+", label: "flashcards produzidos" },
                        { value: "1.4M+", label: "questões respondidas" },
                      ].map(({ value, label }) => (
                        <div key={label} className={t.communitySubItem}>
                          <span className={`${t.communitySubValue} ${t.communitySubValuePurple}`}>{value}</span>
                          <span className={t.communitySubLabel}>{label}</span>
                        </div>
                      ))}
                    </div>

                    <a href={concursosLoginUrl} className={t.communityCtaPurple}>
                      <GraduationCap className={`${t.communityCtaIcon} ${t.communityCtaIconPurple}`} />
                      Entrar em Concursos
                      <ArrowRight className={t.communityCtaArrow} />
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
                    Simples por fora.{" "}
                    <span className={t.darkHeadingAccent}>Sério por dentro.</span>
                  </h2>
                  <p className={t.darkSubtitle}>
                    Não é posicionamento de marketing. É a decisão que guiou cada detalhe: se você
                    precisa de tutorial para usar, tem algo errado com o produto — não com você.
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
                Qual é o seu{" "}
                <span className={t.ctaHeadingAccent}>desafio agora?</span>
              </h2>
              <p className={t.ctaSubtitle}>
                Escolha o que faz sentido para o seu momento. Você pode usar os dois — eles foram
                feitos para momentos diferentes da mesma trajetória.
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
            Kurumí · Menos desculpas. Mais resultado.
          </p>
        </footer>

      </div>
    </>
  );
}
