export enum ETypeOfGoodDestination {
   Money = 1,
   Percentage = 2,
}

export const typeOfGoodDestinationOptions = [
   { value: ETypeOfGoodDestination.Money, label: "Na totalidade" },
   { value: ETypeOfGoodDestination.Percentage, label: "Em percentual" },
];
