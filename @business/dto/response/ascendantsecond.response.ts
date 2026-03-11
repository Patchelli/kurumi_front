export type TAscendantSecondResponse = {
   id: number;
   name?: string;
   isAlive?: boolean;
   birthDate?: Date;
   deathDate?: Date;
   idHolder?: number;
   createdAt?: Date;
   updatedAt?: Date;
};

export type TAscendantSecondPaginatedResponse = {
   id: number;
   name: string;
   parentType: number;
   familiarType: number;
   maritalStatus: number;
   stableUnion: boolean;
   alive: boolean;
   notes: string;
   idReview: number;
};
