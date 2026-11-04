export type TProfileImageType =
  | "default"
  | "curupira"
  | "saci"
  | "iara"
  | "boitata"
  | "cuca"
  | "boto"
  | "mulaSemCabeca"
  | "caipora"
  | "lobisomem";

export type TMentoredRegisterRequest = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  personalData: {
    socialName?: string;
    cellPhone?: string;
    document: string;
    birthDate: string;
    profileImageType: TProfileImageType;
  };
};

export type TMentoredUpdateRequest = {
  userId: string;
  name: string;
  email: string;
  personalData: {
    socialName: string;
    cellPhone?: string;
    document: string;
    birthDate: string;
  };
};
