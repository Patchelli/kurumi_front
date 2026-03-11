export enum EOrdinaryFormTestament {
   Public = 1,
   Particular = 2,
   Thick = 3,
}

export const ordinaryFormTestamentOptions = [
   { value: EOrdinaryFormTestament.Public, label: "Público" },
   { value: EOrdinaryFormTestament.Particular, label: "Particular" },
   { value: EOrdinaryFormTestament.Thick, label: "Cerrado" },
];
