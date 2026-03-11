import { TCategoryRequest } from "@dtos/request/category.request";
import {
  TCategoryPaginationResponse,
  TCategoryResponse,
  TCategorySchemaResponse,
} from "@dtos/response/category.response";

const categoryPaginationResponseMock: TCategoryPaginationResponse = {
  items: [
    {
      id: 12,
      name: "111111",
      organizer: 13131,
      sensitiveData: false,
      visualizationType: "Volunteer",
      status: true,
    },
    {
      id: 8,
      name: "qwewr",
      organizer: 1234,
      sensitiveData: false,
      visualizationType: "Volunteer",
      status: true,
    },
    {
      id: 7,
      name: "123",
      organizer: 13213,
      sensitiveData: false,
      visualizationType: "Volunteer",
      status: true,
    },
    {
      id: 6,
      name: "tesa23",
      organizer: 232,
      sensitiveData: true,
      visualizationType: "Volunteer",
      status: true,
    },
    {
      id: 5,
      name: "testeasddsa",
      organizer: 232,
      sensitiveData: true,
      visualizationType: "Volunteer",
      status: true,
    },
    {
      id: 4,
      name: "testeadssda",
      organizer: 23,
      sensitiveData: true,
      visualizationType: "Volunteer",
      status: true,
    },
    {
      id: 3,
      name: "tes",
      organizer: 1234567891,
      sensitiveData: false,
      visualizationType: "Volunteer",
      status: true,
    },
    {
      id: 2,
      name: "lucas",
      organizer: 2331,
      sensitiveData: true,
      visualizationType: "Volunteer",
      status: true,
    },
    {
      id: 1,
      name: "testead",
      organizer: 231,
      sensitiveData: true,
      visualizationType: "Volunteer",
      status: true,
    },
    {
      id: 0,
      name: "testead",
      organizer: 231,
      sensitiveData: true,
      visualizationType: "Volunteer",
      status: true,
    },
  ],
  currentPage: 1,
  totalPages: 2,
  pageSize: 10,
  totalCount: 11,
};

const categoryPaginationResponsePageTwoMock: TCategoryPaginationResponse = {
  items: [
    {
      id: 12,
      name: "testePageTwo",
      organizer: 13131,
      sensitiveData: false,
      visualizationType: "Volunteer",
      status: true,
    },
  ],
  currentPage: 2,
  totalPages: 2,
  pageSize: 10,
  totalCount: 11,
};

const categoryActivateOrInactivateRequestMock = {
  id: 12,
};

const categoryFilterPaginationResponseMock = {
  items: [
    {
      id: 12,
      name: "111111",
      organizer: 13131,
      sensitiveData: false,
      visualizationType: "Volunteer",
      status: true,
    },
  ],
  currentPage: 1,
  totalPages: 1,
  pageSize: 10,
  totalCount: 1,
};

const categoryRegisterRequestMock: TCategoryRequest = {
  name: "Teste",
  organizer: 123,
  sensitiveData: true,
  visualizationType: "Volunteer",
  status: true,
  description: "TesteDescription",
  id: 16,
};

const categoryPaginationResponseAfterRegisterMock: TCategoryPaginationResponse =
  {
    items: [
      {
        id: 16,
        name: "Teste",
        organizer: 123,
        sensitiveData: true,
        visualizationType: "Volunteer",
        status: true,
      },
      {
        id: 12,
        name: "111111",
        organizer: 13131,
        sensitiveData: false,
        visualizationType: "Volunteer",
        status: true,
      },
      {
        id: 8,
        name: "qwewr",
        organizer: 1234,
        sensitiveData: false,
        visualizationType: "Volunteer",
        status: true,
      },
      {
        id: 7,
        name: "123",
        organizer: 13213,
        sensitiveData: false,
        visualizationType: "Volunteer",
        status: true,
      },
      {
        id: 6,
        name: "tesa23",
        organizer: 232,
        sensitiveData: true,
        visualizationType: "Volunteer",
        status: true,
      },
      {
        id: 5,
        name: "testeasddsa",
        organizer: 232,
        sensitiveData: true,
        visualizationType: "Volunteer",
        status: true,
      },
      {
        id: 4,
        name: "testeadssda",
        organizer: 23,
        sensitiveData: true,
        visualizationType: "Volunteer",
        status: true,
      },
      {
        id: 3,
        name: "tes",
        organizer: 1234567891,
        sensitiveData: false,
        visualizationType: "Volunteer",
        status: true,
      },
      {
        id: 2,
        name: "lucas",
        organizer: 2331,
        sensitiveData: true,
        visualizationType: "Volunteer",
        status: true,
      },
      {
        id: 1,
        name: "testead",
        organizer: 231,
        sensitiveData: true,
        visualizationType: "Volunteer",
        status: true,
      },
    ],
    currentPage: 1,
    totalPages: 2,
    pageSize: 10,
    totalCount: 11,
  };

const categoryPaginationResponseAfterUpdateMock: TCategoryPaginationResponse = {
  items: [
    {
      id: 16,
      name: "Teste Editado",
      organizer: 123456,
      sensitiveData: false,
      visualizationType: "Panelist",
      status: true,
    },
    {
      id: 12,
      name: "111111",
      organizer: 13131,
      sensitiveData: false,
      visualizationType: "Volunteer",
      status: true,
    },
    {
      id: 8,
      name: "qwewr",
      organizer: 1234,
      sensitiveData: false,
      visualizationType: "Volunteer",
      status: true,
    },
    {
      id: 7,
      name: "123",
      organizer: 13213,
      sensitiveData: false,
      visualizationType: "Volunteer",
      status: true,
    },
    {
      id: 6,
      name: "tesa23",
      organizer: 232,
      sensitiveData: true,
      visualizationType: "Volunteer",
      status: true,
    },
    {
      id: 5,
      name: "testeasddsa",
      organizer: 232,
      sensitiveData: true,
      visualizationType: "Volunteer",
      status: true,
    },
    {
      id: 4,
      name: "testeadssda",
      organizer: 23,
      sensitiveData: true,
      visualizationType: "Volunteer",
      status: true,
    },
    {
      id: 3,
      name: "tes",
      organizer: 1234567891,
      sensitiveData: false,
      visualizationType: "Volunteer",
      status: true,
    },
    {
      id: 2,
      name: "lucas",
      organizer: 2331,
      sensitiveData: true,
      visualizationType: "Volunteer",
      status: true,
    },
    {
      id: 1,
      name: "testead",
      organizer: 231,
      sensitiveData: true,
      visualizationType: "Volunteer",
      status: true,
    },
  ],
  currentPage: 1,
  totalPages: 2,
  pageSize: 10,
  totalCount: 11,
};

const categoryGetByIdResponseMock: TCategorySchemaResponse = {
  id: 16,
  name: "Teste",
  description: "TesteDescription",
  organizer: 123,
  sensitiveData: true,
  visualizationType: "Volunteer",
  status: true,
  image: null,
};

export const categoryMock = {
  categoryPaginationResponseMock,
  categoryPaginationResponsePageTwoMock,
  categoryActivateOrInactivateRequestMock,
  categoryFilterPaginationResponseMock,
  categoryPaginationResponseAfterRegisterMock,
  categoryRegisterRequestMock,
  categoryGetByIdResponseMock,
  categoryPaginationResponseAfterUpdateMock,
};
