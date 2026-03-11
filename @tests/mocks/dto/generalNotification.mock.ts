import { TNotificationRequest } from "@dtos/request/notification.request";
import { TTestTypeRequest } from "@dtos/request/testType.request";
import { TUserRequest } from "@dtos/request/user.request";
import {
   TNotificationPaginationResponse,
   TNotificationResponse,
   TNotificationSchemaResponse,
} from "@dtos/response/notification.response";
import {
   TTestTypePaginationResponse,
   TTestTypeSchemaResponse,
} from "@dtos/response/testType.response";
import {
   TUserPaginationResponse,
   TUserResponse,
} from "@dtos/response/user.response";

const notificationPaginationResponseMock: TNotificationPaginationResponse = {
   items: [
      {
         id: 1,
         name: "Teste 1",
         notificationText: "Teste 1",
         userName: "Igor Seven",
         sendDate: "2025-06-07T12:00:00",
         status: "Awaiting",
      },
      {
         id: 2,
         name: "Teste 2",
         notificationText: "Teste 1",
         userName: "Igor Seven",
         sendDate: "2025-06-14T12:00:00",
         status: "Awaiting",
      },
      {
         id: 3,
         name: "Teste 3",
         notificationText: "Teste 1",
         userName: "Igor Seven",
         sendDate: "2025-06-14T12:00:00",
         status: "Awaiting",
      },
      {
         id: 4,
         name: "Teste 4",
         notificationText: "Teste 1",
         userName: "Igor Seven",
         sendDate: "2025-06-14T12:00:00",
         status: "Awaiting",
      },
      {
         id: 5,
         name: "Teste 5",
         notificationText: "Teste 1",
         userName: "Igor Seven",
         sendDate: "2025-06-14T12:00:00",
         status: "Awaiting",
      },
      {
         id: 6,
         name: "Teste 6",
         notificationText: "Teste 1",
         userName: "Igor Seven",
         sendDate: "2025-06-14T12:00:00",
         status: "Awaiting",
      },
      {
         id: 7,
         name: "Teste 7",
         notificationText: "Teste 1",
         userName: "Igor Seven",
         sendDate: "2025-06-14T12:00:00",
         status: "Awaiting",
      },
      {
         id: 8,
         name: "Teste 8",
         notificationText: "Teste 1",
         userName: "Igor Seven",
         sendDate: "2025-06-14T12:00:00",
         status: "Awaiting",
      },
      {
         id: 9,
         name: "Teste 9",
         notificationText: "Teste 1",
         userName: "Igor Seven",
         sendDate: "2025-06-14T12:00:00",
         status: "Awaiting",
      },
      {
         id: 10,
         name: "Teste 10",
         notificationText: "Teste 1",
         userName: "Igor Seven",
         sendDate: "2025-06-14T12:00:00",
         status: "Awaiting",
      },
   ],

   currentPage: 1,
   totalPages: 2,
   pageSize: 10,
   totalCount: 1,
};

const notificationFilterPaginationResponseMock = {
   items: [
      {
         id: 1,
         name: "Teste 1",
         notificationText: "Teste 1",
         userName: "Igor Seven",
         sendDate: "2025-06-07T12:00:00",
         status: "Awaiting",
      },
   ],
   currentPage: 1,
   totalPages: 1,
   pageSize: 10,
   totalCount: 1,
};

const notificationPaginationResponsePageTwoMock: TNotificationPaginationResponse =
   {
      items: [
         {
            id: 11,
            name: "Teste 11",
            notificationText: "Teste 11",
            userName: "Igor Seven",
            sendDate: "2025-06-07T12:00:00",
            status: "Awaiting",
         },
      ],
      currentPage: 2,
      totalPages: 2,
      pageSize: 10,
      totalCount: 11,
   };

const allTestSitesMock = [
   {
      id: 1,
      description: "Teste local",
   },
   {
      id: 2,
      description: "Teste local 2",
   },
];
const filterMock = {
   categories: [
      {
         id: 1,
         name: "teste 1",
         characteristics: [
            {
               id: 1,
               name: "Caracteristica 1",
               question: "Pergunta 1",
               options: [
                  {
                     id: 1,
                     description: "Opcao 1",
                  },
                  {
                     id: 2,
                     description: "Opcao 2",
                  },
               ],
            },
         ],
      },
   ],
};
const notificationRegisterRequestMock: TNotificationRequest = {
   id: 11,
   name: "Teste criado",
   notificationText: "Teste notificaçao",
   sendDate: "2026-01-06T12:00:00.000Z",
   enums: [
      { type: "EVolunteerType", value: "External" },
      { type: "EVolunteerCondition", value: "Apt" },
      { type: "EUserStatus", value: "Active" },
   ],
   filters: [
      {
         type: "Category",
         entityId: 1,
      },
   ],
   panelist: true,
   initialAge: 12,
   finalAge: 20,
   testSiteId: 1,
   userId: "f93a80f5-77f6-4ccc-69c1-01dd9de442cc",
};

const notificationPaginationResponseAfterRegisterMock: TNotificationPaginationResponse =
   {
      items: [
         {
            id: 12,
            name: "Teste criado",
            notificationText: "Teste notificaçao",
            userName: "Igor Seven",
            sendDate: "2025-06-07T12:00:00",
            status: "Awaiting",
         },
         {
            id: 2,
            name: "Teste 2",
            notificationText: "Teste 1",
            userName: "Igor Seven",
            sendDate: "2025-06-14T12:00:00",
            status: "Awaiting",
         },
         {
            id: 3,
            name: "Teste 3",
            notificationText: "Teste 1",
            userName: "Igor Seven",
            sendDate: "2025-06-14T12:00:00",
            status: "Awaiting",
         },
         {
            id: 4,
            name: "Teste 4",
            notificationText: "Teste 1",
            userName: "Igor Seven",
            sendDate: "2025-06-14T12:00:00",
            status: "Awaiting",
         },
         {
            id: 5,
            name: "Teste 5",
            notificationText: "Teste 1",
            userName: "Igor Seven",
            sendDate: "2025-06-14T12:00:00",
            status: "Awaiting",
         },
         {
            id: 6,
            name: "Teste 6",
            notificationText: "Teste 1",
            userName: "Igor Seven",
            sendDate: "2025-06-14T12:00:00",
            status: "Awaiting",
         },
         {
            id: 7,
            name: "Teste 7",
            notificationText: "Teste 1",
            userName: "Igor Seven",
            sendDate: "2025-06-14T12:00:00",
            status: "Awaiting",
         },
         {
            id: 8,
            name: "Teste 8",
            notificationText: "Teste 1",
            userName: "Igor Seven",
            sendDate: "2025-06-14T12:00:00",
            status: "Awaiting",
         },
         {
            id: 9,
            name: "Teste 9",
            notificationText: "Teste 1",
            userName: "Igor Seven",
            sendDate: "2025-06-14T12:00:00",
            status: "Awaiting",
         },
         {
            id: 10,
            name: "Teste 10",
            notificationText: "Teste 1",
            userName: "Igor Seven",
            sendDate: "2025-06-14T12:00:00",
            status: "Awaiting",
         },
      ],

      currentPage: 1,
      totalPages: 2,
      pageSize: 10,
      totalCount: 11,
   };

const notificationPaginationResponseAfterUpdateMock: TNotificationPaginationResponse =
   {
      items: [
         {
            id: 12,
            name: "Teste editado",
            notificationText: "Teste notificaçao",
            userName: "Igor Seven",
            sendDate: "2025-06-07T12:00:00",
            status: "Awaiting",
         },
         {
            id: 2,
            name: "Teste 2",
            notificationText: "Teste 1",
            userName: "Igor Seven",
            sendDate: "2025-06-14T12:00:00",
            status: "Awaiting",
         },
         {
            id: 3,
            name: "Teste 3",
            notificationText: "Teste 1",
            userName: "Igor Seven",
            sendDate: "2025-06-14T12:00:00",
            status: "Awaiting",
         },
         {
            id: 4,
            name: "Teste 4",
            notificationText: "Teste 1",
            userName: "Igor Seven",
            sendDate: "2025-06-14T12:00:00",
            status: "Awaiting",
         },
         {
            id: 5,
            name: "Teste 5",
            notificationText: "Teste 1",
            userName: "Igor Seven",
            sendDate: "2025-06-14T12:00:00",
            status: "Awaiting",
         },
         {
            id: 6,
            name: "Teste 6",
            notificationText: "Teste 1",
            userName: "Igor Seven",
            sendDate: "2025-06-14T12:00:00",
            status: "Awaiting",
         },
         {
            id: 7,
            name: "Teste 7",
            notificationText: "Teste 1",
            userName: "Igor Seven",
            sendDate: "2025-06-14T12:00:00",
            status: "Awaiting",
         },
         {
            id: 8,
            name: "Teste 8",
            notificationText: "Teste 1",
            userName: "Igor Seven",
            sendDate: "2025-06-14T12:00:00",
            status: "Awaiting",
         },
         {
            id: 9,
            name: "Teste 9",
            notificationText: "Teste 1",
            userName: "Igor Seven",
            sendDate: "2025-06-14T12:00:00",
            status: "Awaiting",
         },
         {
            id: 10,
            name: "Teste 10",
            notificationText: "Teste 1",
            userName: "Igor Seven",
            sendDate: "2025-06-14T12:00:00",
            status: "Awaiting",
         },
      ],
      currentPage: 1,
      totalPages: 2,
      pageSize: 10,
      totalCount: 12,
   };

const notificationGetByIdResponseMock: TNotificationSchemaResponse = {
   id: 12,
   name: "Teste criado",
   notificationText: "Teste notificaçao",
   sendDate: "2026-01-06T12:00:00.000Z",
   panelist: true,
   initialAge: 10,
   finalAge: 20,
   userName: "Igor Seven",
   userId: "f93a80f5-77f6-4ccc-69c1-01dd9de442cc",
   testSiteDescription: "Teste local",
   testSiteId: 1,
   enums: [
      { type: "EVolunteerType", value: "External" },
      { type: "EVolunteerCondition", value: "Apt" },
      { type: "EUserStatus", value: "Active" },
   ],
   filters: [
      {
         type: "Category",
         entityId: 1,
         entityName: "Categoria 1",
      },
   ],
};

export const notificationMock = {
   notificationPaginationResponseMock,
   notificationFilterPaginationResponseMock,
   notificationPaginationResponsePageTwoMock,
   allTestSitesMock,
   filterMock,
   notificationRegisterRequestMock,
   notificationPaginationResponseAfterRegisterMock,
   notificationPaginationResponseAfterUpdateMock,
   notificationGetByIdResponseMock,
};
