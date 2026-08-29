import Seo from "@src/components/seo/seo";
import { ArrowRight, Check, GraduationCap, Leaf, Sparkles } from "lucide-react";
import { usePublicIndexController } from "./index.controller";

type PublicIndexViewProps = ReturnType<typeof usePublicIndexController>;

const products = [
  {
    id: "kurumi",
    eyebrow: "Organização pessoal",
    title: "Kurumí",
    description: "Organize sua rotina, cuide das finanças e transforme objetivos em ações simples para o dia a dia.",
    features: ["Tarefas e calendário", "Metas e progresso", "Finanças em um só lugar"],
    action: "Acessar o Kurumí",
    Icon: Leaf,
  },
  {
    id: "concursos",
    eyebrow: "Preparação para provas",
    title: "Kurumí Concursos",
    description: "Planeje seus estudos, acompanhe sua evolução e mantenha o foco até a aprovação.",
    features: ["Plano de estudos", "Jornada por edital", "Evolução acompanhada"],
    action: "Acessar Concursos",
    Icon: GraduationCap,
  },
] as const;

export default function PublicIndexView({ onGoToKurumi, concursosLoginUrl }: PublicIndexViewProps) {
  return (
    <>
      <Seo title="Kurumí | Escolha sua jornada" description="Escolha entre Kurumí e Kurumí Concursos para continuar." name="Kurumí" type="website" />

      <main className="relative min-h-screen overflow-hidden bg-[#f4f5ef] px-5 py-8 text-[#1d211b] sm:px-8 lg:flex lg:items-center lg:py-12">
        <div className="pointer-events-none absolute -left-28 -top-28 h-[360px] w-[360px] rounded-full bg-[#c6ff00]/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -right-24 h-[420px] w-[420px] rounded-full bg-[#a78bfa]/20 blur-3xl" />
        <div className="pointer-events-none absolute left-1/2 top-1/3 h-[260px] w-[260px] -translate-x-1/2 rounded-full bg-white/80 blur-3xl" />

        <div className="relative z-10 mx-auto w-full max-w-[1120px]">
          <header className="mx-auto max-w-[720px] text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-[22px] bg-[#1d2c16] text-[#c6ff00] shadow-[0_18px_45px_rgba(29,44,22,0.2)]">
              <Sparkles className="h-7 w-7" aria-hidden="true" />
            </div>
            <p className="mt-7 text-[12px] font-extrabold uppercase tracking-[0.22em] text-[#66705e]">Um universo, duas jornadas</p>
            <h1 className="mt-3 text-[40px] font-black leading-[0.98] tracking-[-0.055em] sm:text-[56px]">Onde você quer chegar hoje?</h1>
            <p className="mx-auto mt-5 max-w-[590px] text-[16px] leading-7 text-[#687064] sm:text-[18px]">
              Escolha a experiência que combina com o seu momento. Você pode voltar e trocar quando quiser.
            </p>
          </header>

          <section className="mt-10 grid gap-5 md:grid-cols-2 lg:mt-12 lg:gap-7" aria-label="Produtos Kurumí">
            {products.map((product) => {
              const isKurumi = product.id === "kurumi";
              const cardColor = isKurumi
                ? "border-[#dbe9b8] bg-[linear-gradient(145deg,#ffffff_0%,#f4fbdc_100%)] hover:border-[#b6db5a]"
                : "border-[#ded8ee] bg-[linear-gradient(145deg,#ffffff_0%,#f3efff_100%)] hover:border-[#b8a7e8]";
              const iconColor = isKurumi ? "bg-[#dfff78] text-[#29400f]" : "bg-[#ddd2ff] text-[#453274]";
              const buttonColor = isKurumi
                ? "bg-[#1d2c16] shadow-[0_14px_30px_rgba(29,44,22,0.2)]"
                : "bg-[#3d2c69] shadow-[0_14px_30px_rgba(61,44,105,0.2)]";
              const className = `group rounded-[30px] border p-6 text-left shadow-[0_20px_60px_rgba(42,52,35,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_28px_70px_rgba(42,52,35,0.13)] sm:p-8 ${cardColor}`;

              const content = (
                <>
                  <div className="flex items-start justify-between gap-4">
                    <div className={`flex h-14 w-14 items-center justify-center rounded-[19px] ${iconColor}`}>
                      <product.Icon className="h-7 w-7" aria-hidden="true" />
                    </div>
                    <span className="rounded-full border border-black/5 bg-white/70 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#687064]">{product.eyebrow}</span>
                  </div>
                  <h2 className="mt-7 text-[30px] font-black tracking-[-0.045em] sm:text-[34px]">{product.title}</h2>
                  <p className="mt-3 min-h-[84px] text-[15px] leading-7 text-[#687064] sm:text-[16px]">{product.description}</p>
                  <ul className="mt-6 space-y-3">
                    {product.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-3 text-[14px] font-semibold text-[#40473c]">
                        <span className={`flex h-6 w-6 items-center justify-center rounded-full ${iconColor}`}><Check className="h-3.5 w-3.5" aria-hidden="true" /></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className={`mt-8 flex min-h-14 items-center justify-between rounded-[17px] px-5 text-[14px] font-extrabold text-white transition-transform duration-200 group-hover:-translate-y-0.5 ${buttonColor}`}>
                    <span>{product.action}</span>
                    <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                  </div>
                </>
              );

              return isKurumi ? (
                <button key={product.id} type="button" onClick={onGoToKurumi} className={className}>{content}</button>
              ) : (
                <a key={product.id} href={concursosLoginUrl} className={className}>{content}</a>
              );
            })}
          </section>

          <footer className="mt-9 text-center text-[12px] font-semibold text-[#8a9185]">Kurumí · ferramentas para transformar planos em progresso</footer>
        </div>
      </main>
    </>
  );
}
