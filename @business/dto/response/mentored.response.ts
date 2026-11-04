export type TMentoredResponse = {
  id: string;
  name: string;
  email: string;
  status: "active" | "inactive";
  personalData: {
    document: string;
    birthDate: string;
    cellPhone?: string;
  };
};

export type TMentoredListItem = {
  id: string;
  name: string;
  email: string;
  document: string;
  status: boolean | "active" | "inactive";
  identifier: string;
};

export type TMentoredPage = {
  items: TMentoredListItem[];
  currentPage: number;
  totalPages: number;
  pageSize: number;
  totalCount: number;
};
