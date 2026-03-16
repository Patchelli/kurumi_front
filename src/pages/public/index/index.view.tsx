import BrandLockup from "@src/components/brand/BrandLockup";
import Button from "@src/components/button/button";
import Seo from "@src/components/seo/seo";
import { publicIndexTokens } from "./index.tokens";
import { usePublicIndexController } from "./index.controller";

type PublicIndexViewProps = ReturnType<typeof usePublicIndexController>;

const features = [
  {
    icon: "RIT",
    iconClassName: "bg-[var(--orange-100)] text-[var(--orange-700)]",
    title: "Missoes curtas que mantem ritmo",
    text: "Cada tarefa vira um passo claro, com sensacao de progresso imediato em vez de lista infinita.",
  },
  {
    icon: "XP",
    iconClassName: "bg-[var(--yellow-100)] text-[var(--yellow-700)]",
    title: "Recompensas que puxam retorno",
    text: "Streaks, pets, metas e conquistas visuais criam repeticao saudavel sem depender so de forca de vontade.",
  },
  {
    icon: "FB",
    iconClassName: "bg-[var(--blue-100)] text-[var(--blue-700)]",
    title: "Mentoria com feedback visivel",
    text: "Mentores acompanham evolucao, liberam incentivo e ajustam o plano conforme o momento do aluno.",
  },
  {
    icon: "ZEN",
    iconClassName: "bg-[var(--green-100)] text-[var(--green-700)]",
    title: "Disciplina sem cara de punicao",
    text: "A interface e leve, amigavel e orientada a pequenas vitorias para reduzir friccao no dia a dia.",
  },
] as const;

const roadmap = [
  {
    number: "1",
    title: "Escolha uma trilha",
    text: "Organize metas de estudo, produtividade ou rotina pessoal em blocos simples.",
  },
  {
    number: "2",
    title: "Complete desafios diarios",
    text: "Ganhe pontos, preserve sequencia e veja a evolucao acontecer em tempo real.",
  },
  {
    number: "3",
    title: "Receba orientacao e recompensa",
    text: "O mentor acompanha o avanco e libera proximos passos com contexto e motivacao.",
  },
] as const;

const stats = [
  { value: "7 dias", label: "para consolidar um novo ritmo" },
  { value: "+3x", label: "mais clareza sobre o que fazer agora" },
  { value: "1 painel", label: "para tarefas, metas e recompensas" },
] as const;

const missionCards = [
  {
    id: "01",
    title: "Missao da manha",
    text: "Abrir o dia com um bloco curto de foco, revisao e check-in emocional.",
  },
  {
    id: "02",
    title: "Plano guiado",
    text: "A plataforma prioriza o proximo passo em vez de jogar dezenas de tarefas na tela.",
  },
  {
    id: "03",
    title: "Recompensa viva",
    text: "Cada acao alimenta progresso visual, avatar, streak e liberacao de novas camadas.",
  },
] as const;

const galleryCards = [
  {
    chip: "feed de progresso",
    title: "Galeria de conquistas e historico",
    description: "Cards com variacao de altura, status e metas para a home nao parecer um painel duro.",
    score: "94%",
    blocks: ["h-18", "h-28", "h-14", "h-24", "h-16", "h-32", "h-20", "h-12", "h-24"],
  },
  {
    chip: "ambiente mentorado",
    title: "Cards para missao, feedback e premio",
    description: "A leitura fica mais editorial: cada bloco entrega um contexto diferente da jornada.",
    score: "12x",
    blocks: ["h-24", "h-14", "h-28", "h-16", "h-20", "h-12", "h-32", "h-16", "h-18"],
  },
] as const;

const communityPills = ["streak", "pets", "rank semanal", "feedback do mentor", "recompensa desbloqueada"] as const;

export default function PublicIndexView({
  onGoToLogin,
  onGoToRegister,
}: PublicIndexViewProps) {
  return (
    <>
      <Seo
        title="Kurumi | Inicio"
        description="Plataforma gamificada de mentoria para crescimento pessoal, disciplina e evolucao com recompensas."
        name="Kurumi"
        type="website"
      />

      <main className={publicIndexTokens.pageBackground}>
        <div className={publicIndexTokens.liquidCanvas} aria-hidden="true">
          <div
            className={`${publicIndexTokens.liquidBlobBase} ${publicIndexTokens.liquidBlobA}`}
          />
          <div
            className={`${publicIndexTokens.liquidBlobBase} ${publicIndexTokens.liquidBlobB}`}
          />
          <div
            className={`${publicIndexTokens.liquidBlobBase} ${publicIndexTokens.liquidBlobC}`}
          />
          <div className={publicIndexTokens.grainOverlay} />
        </div>

        <section className={publicIndexTokens.shell}>
          <nav className={publicIndexTokens.nav}>
            <BrandLockup />

            <div className={publicIndexTokens.navActions}>
              <Button
                description="Entrar"
                onClick={onGoToLogin}
                className={publicIndexTokens.navLogin}
              />
              <Button
                description="Criar conta"
                onClick={onGoToRegister}
                className={publicIndexTokens.navRegister}
              />
            </div>
          </nav>

          <section className={publicIndexTokens.hero}>
            <div className={publicIndexTokens.heroHalo} aria-hidden="true" />
            <div className={publicIndexTokens.heroRing} aria-hidden="true" />

            <div className={publicIndexTokens.heroContent}>
              <p className={publicIndexTokens.eyebrow}>
                rotina guiada + progresso visivel
              </p>

              <h1 className={publicIndexTokens.title}>
                A home precisa parecer um
                <span className={publicIndexTokens.highlight}> jogo vivo.</span>
              </h1>

              <p className={publicIndexTokens.body}>
                O Kurumi transforma metas em missoes curtas, reforca constancia
                com recompensa visual e aproxima mentor e mentorado com uma home
                mais fluida, mais dinamica e menos quadrada.
              </p>

              <div className={publicIndexTokens.heroActions}>
                <Button
                  description="Comecar agora"
                  onClick={onGoToRegister}
                  className={publicIndexTokens.actionPrimary}
                />

                <Button
                  description="Ja tenho conta"
                  onClick={onGoToLogin}
                  style="primary-outline"
                  className={publicIndexTokens.actionSecondary}
                />
              </div>

              <div className={publicIndexTokens.statRow}>
                {stats.map((stat) => (
                  <div key={stat.label} className={publicIndexTokens.statCard}>
                    <div className={publicIndexTokens.statValue}>{stat.value}</div>
                    <div className={publicIndexTokens.statLabel}>{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className={publicIndexTokens.heroArt} aria-hidden="true">
              <div className={publicIndexTokens.glowOrb} />

              <div className={publicIndexTokens.stageShell}>
                <div className={publicIndexTokens.stageSummary}>
                  <div className={publicIndexTokens.summaryLabel}>ritmo atual</div>
                  <div className={publicIndexTokens.summaryValue}>78%</div>
                  <p className={publicIndexTokens.summaryText}>
                    Evolucao semanal com barra, meta e leitura mais humana.
                  </p>

                  <div className={publicIndexTokens.summaryBars}>
                    <div className={publicIndexTokens.summaryBarRow}>
                      <div className={publicIndexTokens.summaryBarLabel}>
                        <span>foco</span>
                        <span>82</span>
                      </div>
                      <div className={publicIndexTokens.summaryBarTrack}>
                        <div className="h-full w-[82%] rounded-full bg-[linear-gradient(90deg,#ff7043_0%,#ffd54f_100%)]" />
                      </div>
                    </div>

                    <div className={publicIndexTokens.summaryBarRow}>
                      <div className={publicIndexTokens.summaryBarLabel}>
                        <span>constancia</span>
                        <span>74</span>
                      </div>
                      <div className={publicIndexTokens.summaryBarTrack}>
                        <div className="h-full w-[74%] rounded-full bg-[linear-gradient(90deg,#c6ff00_0%,#62b45e_100%)]" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className={publicIndexTokens.artCard}>
                  <div className={publicIndexTokens.artCardTop}>
                    <div className={publicIndexTokens.artBadge}>modo campanha</div>
                    <div className={publicIndexTokens.artBadgeSoft}>
                      <div className={publicIndexTokens.artBadgeNumber}>12</div>
                      <div className={publicIndexTokens.artBadgeText}>dias em streak</div>
                    </div>
                  </div>

                  <h2 className={publicIndexTokens.artHeadline}>
                    Dashboard com profundidade e camadas.
                  </h2>
                  <p className={publicIndexTokens.artBody}>
                    A area principal mistura cards grandes, blocos menores e
                    informacao viva para quebrar o aspecto de quadro estatico.
                  </p>

                  <div className={publicIndexTokens.missionList}>
                    {missionCards.map((card) => (
                      <div key={card.id} className={publicIndexTokens.missionItem}>
                        <div className={publicIndexTokens.missionBullet}>{card.id}</div>
                        <div>
                          <div className={publicIndexTokens.missionTitle}>{card.title}</div>
                          <div className={publicIndexTokens.missionText}>{card.text}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  className={`${publicIndexTokens.floatingBadge} ${publicIndexTokens.badgeLeft}`}
                >
                  <div className={publicIndexTokens.miniLabel}>feedback</div>
                  <div className={publicIndexTokens.miniValue}>mentor online agora</div>
                  <div className={publicIndexTokens.miniText}>
                    Revisando a ultima entrega e ajustando os proximos desafios.
                  </div>
                </div>

                <div
                  className={`${publicIndexTokens.floatingBadge} ${publicIndexTokens.badgeRight}`}
                >
                  <div className={publicIndexTokens.miniLabel}>recompensa</div>
                  <div className={publicIndexTokens.miniValue}>avatar raro liberado</div>
                  <div className={publicIndexTokens.miniText}>
                    A home destaca premio, efeito visual e contexto da conquista.
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className={publicIndexTokens.sectionStack}>
            <div className={publicIndexTokens.storyPanel}>
              <div className={publicIndexTokens.sectionEyebrow}>estrutura nova</div>
              <h2 className={publicIndexTokens.sectionTitle}>
                Menos blocos iguais. Mais ritmo visual entre conteudo, status e acao.
              </h2>
              <p className={publicIndexTokens.sectionBody}>
                Em vez de empilhar modulos retos, a home agora alterna respiro,
                sobreposicao e variacao de escala. Isso aproxima mais de produto
                gamificado e menos de dashboard administrativo.
              </p>

              <div className={publicIndexTokens.featureGrid}>
                {features.map((feature) => (
                  <article
                    key={feature.title}
                    className={publicIndexTokens.featureCard}
                  >
                    <div
                      className={`${publicIndexTokens.featureIcon} ${feature.iconClassName}`}
                    >
                      <span aria-hidden="true">{feature.icon}</span>
                    </div>
                    <h3 className={publicIndexTokens.featureTitle}>
                      {feature.title}
                    </h3>
                    <p className={publicIndexTokens.featureText}>{feature.text}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className={publicIndexTokens.galleryPanel}>
              <div className={publicIndexTokens.quoteGlow} aria-hidden="true" />
              <div className={publicIndexTokens.quoteBadge}>galeria de cards</div>
              <p className={publicIndexTokens.quoteText}>
                Agora existe uma area que realmente parece galeria, nao so uma sequencia de caixas.
              </p>
              <p className={publicIndexTokens.quoteAuthor}>
                Varia altura, hierarquia e cria leitura diagonal entre os blocos.
              </p>

              <div className={publicIndexTokens.galleryRail}>
                {galleryCards.map((card, index) => (
                  <article
                    key={card.title}
                    className={`${publicIndexTokens.galleryCard} ${index === 1 ? publicIndexTokens.galleryCardTall : ""}`}
                  >
                    <div className={publicIndexTokens.galleryFrame}>
                      <div className={publicIndexTokens.galleryTop}>
                        <span className={publicIndexTokens.galleryChip}>{card.chip}</span>
                        <div className={publicIndexTokens.galleryDots}>
                          <span className={publicIndexTokens.galleryDot} />
                          <span className={publicIndexTokens.galleryDot} />
                          <span className={publicIndexTokens.galleryDot} />
                        </div>
                      </div>

                      <div className={publicIndexTokens.galleryVisual}>
                        <div className={publicIndexTokens.galleryColumns}>
                          {[0, 1, 2].map((columnIndex) => (
                            <div key={columnIndex} className={publicIndexTokens.galleryColumn}>
                              {card.blocks
                                .filter((_, blockIndex) => blockIndex % 3 === columnIndex)
                                .map((blockClassName, blockIndex) => (
                                  <div
                                    key={`${card.title}-${columnIndex}-${blockIndex}`}
                                    className={`${publicIndexTokens.galleryBlock} ${blockClassName}`}
                                  />
                                ))}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className={publicIndexTokens.galleryMeta}>
                      <div>
                        <div className={publicIndexTokens.galleryTitle}>{card.title}</div>
                        <div className={publicIndexTokens.galleryDesc}>{card.description}</div>
                      </div>
                      <div className={publicIndexTokens.galleryScore}>{card.score}</div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className={publicIndexTokens.showcase}>
            <div className={publicIndexTokens.showcaseLead}>
              <div className={publicIndexTokens.sectionEyebrow}>cards de verdade</div>
              <h2 className={publicIndexTokens.sectionTitle}>
                A home ganhou contraste entre painel principal, apoio e galeria lateral.
              </h2>
              <p className={publicIndexTokens.sectionBody}>
                O objetivo aqui foi tirar a sensacao de layout montado em quadrados repetidos.
                Cada card comunica um papel diferente dentro da experiencia.
              </p>

              <div className={publicIndexTokens.pillRow}>
                {communityPills.map((pill) => (
                  <span key={pill} className={publicIndexTokens.pill}>
                    {pill}
                  </span>
                ))}
              </div>
            </div>

            <div className={publicIndexTokens.mosaic}>
              <article className={`${publicIndexTokens.mosaicCard} ${publicIndexTokens.mosaicCardTall}`}>
                <div className={publicIndexTokens.mosaicLabel}>painel central</div>
                <div className={publicIndexTokens.mosaicValue}>3 visoes</div>
                <p className={publicIndexTokens.mosaicText}>
                  Um card amplo para progresso, um intermediario para acompanhamento e um menor para feedback rapido.
                </p>
                <div className={publicIndexTokens.metricGrid}>
                  <div className={publicIndexTokens.metricCard}>
                    <div className={publicIndexTokens.metricTitle}>Mapa diario</div>
                    <div className={publicIndexTokens.metricText}>Leitura imediata do que foi feito, do que falta e do proximo premio.</div>
                  </div>
                  <div className={publicIndexTokens.metricCard}>
                    <div className={publicIndexTokens.metricTitle}>Feedback ativo</div>
                    <div className={publicIndexTokens.metricText}>O retorno do mentor aparece como parte do fluxo, nao como item isolado.</div>
                  </div>
                </div>
              </article>

              <article className={publicIndexTokens.mosaicCard}>
                <div className={publicIndexTokens.mosaicLabel}>microcard</div>
                <div className={publicIndexTokens.mosaicValue}>+12</div>
                <p className={publicIndexTokens.mosaicText}>
                  Mini cards ajudam a quebrar o grid duro e deixam a interface mais respirada.
                </p>
              </article>

              <article className={publicIndexTokens.mosaicCard}>
                <div className={publicIndexTokens.mosaicLabel}>recompensa</div>
                <div className={publicIndexTokens.mosaicValue}>nivel raro</div>
                <p className={publicIndexTokens.mosaicText}>
                  O destaque de premio fica visivel sem roubar o foco do CTA principal.
                </p>
              </article>
            </div>
          </section>

          <section className={publicIndexTokens.roadmapShell}>
            <div className={publicIndexTokens.roadmapPanel}>
              <div className={publicIndexTokens.sectionEyebrow}>jornada</div>
              <h2 className={publicIndexTokens.sectionTitle}>Como a experiencia acontece</h2>
              <p className={publicIndexTokens.sectionBody}>
                A proposta continua simples: reduzir atrito, mostrar progresso e deixar a acao principal clara em cada etapa.
              </p>

              <div className={publicIndexTokens.roadmap}>
                {roadmap.map((step) => (
                  <article key={step.number} className={publicIndexTokens.roadmapStep}>
                    <div className={publicIndexTokens.roadmapNumber}>{step.number}</div>
                    <div>
                      <h3 className={publicIndexTokens.roadmapTitle}>{step.title}</h3>
                      <p className={publicIndexTokens.roadmapText}>{step.text}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className={publicIndexTokens.spotlightStack}>
              <article className={publicIndexTokens.spotlightCard}>
                <div className={publicIndexTokens.sectionEyebrow}>antes e depois</div>
                <h3 className="mt-3 text-[26px] font-black tracking-[-0.04em] text-[var(--neutral-900)]">
                  Sai o quadro duro, entra uma home com profundidade.
                </h3>
                <p className="mt-3 text-[15px] leading-7 text-[var(--neutral-700)]">
                  A composicao agora alterna cards grandes, apoios menores e uma galeria lateral para quebrar repeticao.
                </p>
              </article>

              <article className={publicIndexTokens.spotlightAccent}>
                <div className={publicIndexTokens.spotlightTitle}>O que fica evidente agora</div>
                <div className={publicIndexTokens.spotlightText}>
                  A pagina comunica progresso, recompensa, mentoria e acao em camadas diferentes, sem depender de quadros identicos.
                </div>
                <div className={publicIndexTokens.spotlightList}>
                  <div className={publicIndexTokens.spotlightItem}>
                    <span className={publicIndexTokens.spotlightItemTitle}>galeria</span>
                    <span className={publicIndexTokens.spotlightItemValue}>sim</span>
                  </div>
                  <div className={publicIndexTokens.spotlightItem}>
                    <span className={publicIndexTokens.spotlightItemTitle}>cards variados</span>
                    <span className={publicIndexTokens.spotlightItemValue}>sim</span>
                  </div>
                  <div className={publicIndexTokens.spotlightItem}>
                    <span className={publicIndexTokens.spotlightItemTitle}>layout duro</span>
                    <span className={publicIndexTokens.spotlightItemValue}>nao</span>
                  </div>
                </div>
              </article>
            </div>
          </section>

          <section className={publicIndexTokens.cta}>
            <div>
              <h2 className={publicIndexTokens.ctaTitle}>
                Uma rotina melhor comeca com uma primeira missao.
              </h2>
              <p className={publicIndexTokens.ctaText}>
                Entre agora para testar uma home mais viva, mais clara e mais proxima do que apps gamificados de alto engajamento fazem bem.
              </p>
            </div>

            <div className={publicIndexTokens.ctaActions}>
              <Button
                description="Criar minha conta"
                onClick={onGoToRegister}
                className={publicIndexTokens.ctaPrimary}
              />

              <Button
                description="Fazer login"
                onClick={onGoToLogin}
                style="primary-outline"
                className={publicIndexTokens.ctaSecondary}
              />
            </div>
          </section>
        </section>
      </main>
    </>
  );
}
