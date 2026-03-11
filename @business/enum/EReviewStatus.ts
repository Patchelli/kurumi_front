export enum EReviewStatus {
   InProgress = 1,
   NotStarted = 2,
   Concluded = 3,
   CalledOff = 4,
   InReview = 5,
   Inactive = 6,
   GeneratedDocument = 7,
}

export const reviewStatusOptions = [
   { label: "Em andamento", value: EReviewStatus.InProgress },
   { label: "Não iniciado", value: EReviewStatus.NotStarted },
   { label: "Concluído", value: EReviewStatus.Concluded },
   { label: "Cancelado", value: EReviewStatus.CalledOff },
   { label: "Em revisão", value: EReviewStatus.InReview },
   { label: "Inativo", value: EReviewStatus.Inactive },
   { label: "Documento gerado", value: EReviewStatus.GeneratedDocument },
];
