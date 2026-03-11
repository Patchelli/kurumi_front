import { TTestTypeRequest } from "@dtos/request/testType.request";
import {
  TTestTypePaginationResponse,
  TTestTypeSchemaResponse,
} from "@dtos/response/testType.response";

const testTypePaginationResponseMock: TTestTypePaginationResponse = {
  items: [
    {
      id: 1,
      description: "Teste1",
      isOnline: true,
      restrictions: ["SkinDiseases"],
      status: true,
    },
    {
      id: 2,
      description: "Teste2",
      isOnline: true,
      restrictions: ["Allergies"],
      status: true,
    },
    {
      id: 3,
      description: "Teste3",
      isOnline: true,
      restrictions: ["SkinDiseases"],
      status: true,
    },
    {
      id: 4,
      description: "Teste4",
      isOnline: true,
      restrictions: ["OlfactoryDiseases"],
      status: true,
    },
    {
      id: 5,
      description: "Teste5",
      isOnline: true,
      restrictions: ["HairDiseases"],
      status: true,
    },
    {
      id: 6,
      description: "Teste6",
      isOnline: true,
      restrictions: ["SkinDiseases"],
      status: true,
    },
    {
      id: 7,
      description: "Teste7",
      isOnline: true,
      restrictions: ["SkinDiseases"],
      status: true,
    },
    {
      id: 8,
      description: "Teste8",
      isOnline: true,
      restrictions: ["SkinDiseases"],
      status: true,
    },
    {
      id: 9,
      description: "Teste9",
      isOnline: true,
      restrictions: ["SkinDiseases"],
      status: true,
    },
    {
      id: 10,
      description: "Teste10",
      isOnline: true,
      restrictions: ["SkinDiseases"],
      status: true,
    },
  ],
  currentPage: 1,
  totalPages: 2,
  pageSize: 10,
  totalCount: 10,
};

const testTypeActivateOrInactivateRequestMock = {
  id: 1,
};

const testTypeFilterPaginationResponseMock = {
  items: [
    {
      id: 1,
      description: "Teste1",
      isOnline: true,
      restrictions: ["SkinDiseases"],
      status: true,
    },
  ],
  currentPage: 1,
  totalPages: 1,
  pageSize: 10,
  totalCount: 1,
};

const testTypePaginationResponsePageTwoMock: TTestTypePaginationResponse = {
  items: [
    {
      id: 12,
      description: "Teste12",
      isOnline: true,
      restrictions: ["SkinDiseases"],
      status: true,
    },
  ],
  currentPage: 2,
  totalPages: 2,
  pageSize: 10,
  totalCount: 11,
};

const testTypeRegisterRequestMock: TTestTypeRequest = {
  id: 13,
  description: "Teste criado",
  isOnline: true,
  restrictions: ["SkinDiseases"],
  status: true,
};

const testTypePaginationResponseAfterRegisterMock: TTestTypePaginationResponse =
  {
    items: [
      {
        description: "Teste criado",
        id: 13,
        isOnline: true,
        restrictions: ["SkinDiseases"],
        status: true,
      },
      {
        description: "Teste2",
        id: 1,
        isOnline: true,
        restrictions: ["SkinDiseases"],
        status: true,
      },
      {
        description: "Teste3",
        id: 2,
        isOnline: true,
        restrictions: ["SkinDiseases"],
        status: true,
      },
      {
        description: "Teste 4",
        id: 3,
        isOnline: true,
        restrictions: ["SkinDiseases"],
        status: true,
      },
      {
        description: "Teste 5",
        id: 4,
        isOnline: true,
        restrictions: ["SkinDiseases"],
        status: true,
      },
      {
        description: "Teste 6",
        id: 5,
        isOnline: true,
        restrictions: ["SkinDiseases"],
        status: true,
      },
      {
        description: "Teste 7",
        id: 6,
        isOnline: true,
        restrictions: ["SkinDiseases"],
        status: true,
      },
      {
        description: "Teste 8",
        id: 7,
        isOnline: true,
        restrictions: ["SkinDiseases"],
        status: true,
      },
      {
        description: "Teste 9",
        id: 8,
        isOnline: true,
        restrictions: ["SkinDiseases"],
        status: true,
      },
      {
        description: "Teste 10",
        id: 9,
        isOnline: true,
        restrictions: ["SkinDiseases"],
        status: true,
      },
    ],
    currentPage: 1,
    totalPages: 2,
    pageSize: 10,
    totalCount: 11,
  };

const testTypePaginationResponseAfterUpdateMock: TTestTypePaginationResponse = {
  items: [
    {
      id: 13,
      description: "Teste editado",
      isOnline: false,
      restrictions: ["SkinDiseases"],
      status: true,
    },
    {
      id: 1,
      description: "Teste 1",
      isOnline: true,
      restrictions: ["SkinDiseases"],
      status: true,
    },
    {
      id: 2,
      description: "Teste 2",
      isOnline: true,
      restrictions: ["SkinDiseases"],
      status: true,
    },
    {
      id: 3,
      description: "Teste 3",
      isOnline: true,
      restrictions: ["SkinDiseases"],
      status: true,
    },
    {
      id: 4,
      description: "Teste 4",
      isOnline: true,
      restrictions: ["SkinDiseases"],
      status: true,
    },
    {
      id: 5,
      description: "Teste 5",
      isOnline: true,
      restrictions: ["SkinDiseases"],
      status: true,
    },
    {
      id: 6,
      description: "Teste 6",
      isOnline: true,
      restrictions: ["SkinDiseases"],
      status: true,
    },
    {
      id: 7,
      description: "Teste 7",
      isOnline: true,
      restrictions: ["SkinDiseases"],
      status: true,
    },
    {
      id: 8,
      description: "Teste 8",
      isOnline: true,
      restrictions: ["SkinDiseases"],
      status: true,
    },
    {
      id: 9,
      description: "Teste 9",
      isOnline: true,
      restrictions: ["SkinDiseases"],
      status: true,
    },
  ],
  currentPage: 1,
  totalPages: 2,
  pageSize: 10,
  totalCount: 11,
};

const testTypeGetByIdResponseMock: TTestTypeSchemaResponse = {
  id: 13,
  description: "Teste criado",
  isOnline: true,
  restrictions: ["SkinDiseases"],
  status: true,
};

export const testTypeMock = {
  testTypePaginationResponseMock,
  testTypeActivateOrInactivateRequestMock,
  testTypeFilterPaginationResponseMock,
  testTypePaginationResponsePageTwoMock,
  testTypeRegisterRequestMock,
  testTypePaginationResponseAfterRegisterMock,
  testTypePaginationResponseAfterUpdateMock,
  testTypeGetByIdResponseMock,
};
