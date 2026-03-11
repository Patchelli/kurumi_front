export enum EProcessStatus {
   InProgress = 1,
   Concluded = 2,
   Archived = 3,
   GeneratedDocument = 7,
}

export const processStatusOptions = [
   { label: "Em andamento", value: EProcessStatus.InProgress },
   { label: "Gerar Documento", value: EProcessStatus.Concluded },
   { label: "Arquivado", value: EProcessStatus.Archived },
   { label: "Documento gerado", value: EProcessStatus.GeneratedDocument },
];
