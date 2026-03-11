export enum EAcquisitionType {
   Onerous = 1,
   Donation = 2,
   Inheritance = 3,
   Subrogation = 4,
}

export const acquisitionTypeOptions = [
   { label: "Oneroso", value: EAcquisitionType.Onerous },
   { label: "Doação", value: EAcquisitionType.Donation },
   { label: "Herança", value: EAcquisitionType.Inheritance },
   { label: "Sub-rogação", value: EAcquisitionType.Subrogation },
];
