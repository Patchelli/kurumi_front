export type TAnimalStatus = "ok" | "attention" | "critical";

export type TAnimalItem = {
  id: string;
  name: string;
  species: string;
  status: TAnimalStatus;
  nextCareLabel: string;
  note: string;
};

const mockAnimals: TAnimalItem[] = [
  {
    id: "animal-1",
    name: "Luna",
    species: "Gato",
    status: "ok",
    nextCareLabel: "Hoje, 18:00",
    note: "Alimentacao em dia",
  },
  {
    id: "animal-2",
    name: "Thor",
    species: "Cachorro",
    status: "attention",
    nextCareLabel: "Hoje, 20:00",
    note: "Verificar agua e passeio",
  },
  {
    id: "animal-3",
    name: "Nina",
    species: "Coelho",
    status: "critical",
    nextCareLabel: "Agora",
    note: "Agua baixa",
  },
];

export const useAnimalsController = () => {
  return {
    animals: mockAnimals,
  };
};
