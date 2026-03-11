export type THeirResponse = {
   id: number;
   name?: string;
   relationship?: string;
   percentage?: number;
   idHolder?: number;
   createdAt?: Date;
   updatedAt?: Date;
};

export type THeirSelectResponse = {
   id: number;
   tableReference?: string;
   name?: string;
   liveStatus?: number;
};

export type THeirStatusResponse = {
   hasHeirs: boolean;
   hasDescendants: boolean;
   areAllDescendantsUnworthy: boolean;
   hasAscendants: boolean;
   areAllAscendantsUnworthy: boolean;
   hasCollaterals: boolean;
   areAllCollateralsUnworthy: boolean;
   hasUnions: boolean;
   areAllUnionsUnworthy: boolean;
   areAllHeirsUnworthy: boolean;
};
