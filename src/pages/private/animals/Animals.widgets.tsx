import { FiHeart } from "react-icons/fi";
import { animalsTokens } from "./Animals.tokens";
import { TAnimalItem, TAnimalStatus } from "./Animals.controller";

const statusLabel: Record<TAnimalStatus, string> = {
  ok: "Em dia",
  attention: "Atencao",
  critical: "Urgente",
};

const statusClass: Record<TAnimalStatus, string> = {
  ok: animalsTokens.statusOk,
  attention: animalsTokens.statusAttention,
  critical: animalsTokens.statusCritical,
};

export const AnimalsGrid = ({ animals }: { animals: TAnimalItem[] }) => {
  return (
    <div className={animalsTokens.grid}>
      {animals.map((animal) => (
        <div key={animal.id} className={animalsTokens.card}>
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)]">
                <FiHeart />
              </div>
              <div className="min-w-0">
                <div className={animalsTokens.cardTitle}>{animal.name}</div>
                <div className={animalsTokens.cardMeta}>{animal.species}</div>
              </div>
            </div>

            <span className={`${animalsTokens.statusBase} ${statusClass[animal.status]}`}>
              {statusLabel[animal.status]}
            </span>
          </div>

          <div className="mt-4 flex flex-col gap-1">
            <div className={animalsTokens.cardMeta}>Proximo cuidado</div>
            <div className="text-[13px] font-medium text-[var(--md-sys-color-on-surface)]">
              {animal.nextCareLabel}
            </div>
          </div>

          <div className={`mt-3 ${animalsTokens.cardMeta}`}>{animal.note}</div>
        </div>
      ))}
    </div>
  );
};
