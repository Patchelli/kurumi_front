import { TTestTypeRequest } from "@dtos/request/testType.request";
import { TUserRequest } from "@dtos/request/user.request";
import {
   TTestTypePaginationResponse,
   TTestTypeSchemaResponse,
} from "@dtos/response/testType.response";
import {
   TUserPaginationResponse,
   TUserResponse,
} from "@dtos/response/user.response";

const userPaginationResponseMock: TUserPaginationResponse = {
   items: [
      {
         id: "f93a80f5-77f6-4ccc-69c1-08dd9de442cc",
         name: "Teste 1",
         login: "teste@xbits.com",
         email: "teste@xbits.com",
         identifier: "123",
         status: true,
         roles: [
            {
               roleId: "b0eebf72-eb13-4ae9-9389-03e441e81357",
               roleName: "Administrador",
            },
         ],
      },
      {
         id: "f93a30f5-77f6-4ccc-69c1-08dd9de442cc",
         name: "Teste 2",
         login: "teste@xbits.com.com",
         email: "teste@xbits.com.br",
         identifier: "123",
         status: true,
         roles: [
            {
               roleId: "b0eebf72-eb13-4ae9-9389-03e441e81357",
               roleName: "Administrador",
            },
         ],
      },
      {
         id: "f95a80f5-77f6-4ccc-69c1-08dd9de442cc",
         name: "Teste 3",
         login: "teste@xbits.com.com",
         email: "teste@xbits.com.br",
         identifier: "123",
         status: true,
         roles: [
            {
               roleId: "b0eebf72-eb13-4ae9-9389-03e441e81357",
               roleName: "Administrador",
            },
         ],
      },
      {
         id: "f93a80f5-37f6-4ccc-69c1-08dd9de442cc",
         name: "Teste 4",
         login: "teste@xbits.com.com",
         email: "teste@xbits.com.br",
         identifier: "123",
         status: true,
         roles: [
            {
               roleId: "b0eebf72-eb13-4ae9-9389-03e441e81357",
               roleName: "Administrador",
            },
         ],
      },
      {
         id: "f93a80f5-77g6-4ccc-69c1-08dd9de442cc",
         name: "Teste 5",
         login: "teste@xbits.com.com",
         email: "teste@xbits.com.br",
         identifier: "123",
         status: true,
         roles: [
            {
               roleId: "b0eebf72-eb13-4ae9-9389-03e441e81357",
               roleName: "Administrador",
            },
         ],
      },
      {
         id: "f93a80f5-77d6-4ccc-69c1-08dd9de442cc",
         name: "Teste 6",
         login: "teste@xbits.com.com",
         email: "teste@xbits.com.br",
         identifier: "123",
         status: true,
         roles: [
            {
               roleId: "b0eebf72-eb13-4ae9-9389-03e441e81357",
               roleName: "Administrador",
            },
         ],
      },
      {
         id: "f93a80f5-27f6-4ccc-69c1-08dd9de442cc",
         name: "Teste 7",
         login: "teste@xbits.com.com",
         email: "teste@xbits.com.br",
         identifier: "123",
         status: true,
         roles: [
            {
               roleId: "b0eebf72-eb13-4ae9-9389-03e441e81357",
               roleName: "Administrador",
            },
         ],
      },
      {
         id: "f93a80f5-47f6-4ccc-69c1-08dd9de442cc",
         name: "Teste 8",
         login: "teste@xbits.com.com",
         email: "teste@xbits.com.br",
         identifier: "123",
         status: true,
         roles: [
            {
               roleId: "b0eebf72-eb13-4ae9-9389-03e441e81357",
               roleName: "Administrador",
            },
         ],
      },
      {
         id: "f93a80f5-77f6-1ccc-69c1-08dd9de442cc",
         name: "Teste 9",
         login: "teste@xbits.com.com",
         email: "teste@xbits.com.br",
         identifier: "123",
         status: true,
         roles: [
            {
               roleId: "b0eebf72-eb13-4ae9-9389-03e441e81357",
               roleName: "Administrador",
            },
         ],
      },
      {
         id: "f93a80f5-77f6-1ccc-69c1-08dd9de442cc",
         name: "Teste 10",
         login: "teste@xbits.com.com",
         email: "teste@xbits.com.br",
         identifier: "123",
         status: true,
         roles: [
            {
               roleId: "b0eebf72-eb13-4ae9-9389-03e441e81357",
               roleName: "Administrador",
            },
         ],
      },
   ],

   currentPage: 1,
   totalPages: 2,
   pageSize: 10,
   totalCount: 1,
};

const userActivateOrInactivateRequestMock = {
   id: "f93a80f5-77f6-4ccc-69c1-08dd9de442cc",
};

const userFilterPaginationResponseMock = {
   items: [
      {
         id: "f93a80f5-77f6-4ccc-69c1-08dd9de442cc",
         name: "Teste 1",
         login: "teste@xbits.com",
         email: "teste@xbits.com",
         identifier: "123",
         status: true,
         roles: [
            {
               roleId: "b0eebf72-eb13-4ae9-9389-03e441e81357",
               roleName: "Administrador",
            },
         ],
      },
   ],
   currentPage: 1,
   totalPages: 1,
   pageSize: 10,
   totalCount: 1,
};

const userPaginationResponsePageTwoMock: TUserPaginationResponse = {
   items: [
      {
         id: "f93a80f5-77f6-4ccc-69c1-08dd9de442cc",
         name: "Teste 11",
         login: "teste@xbits.com",
         email: "teste@xbits.com",
         identifier: "123",
         status: true,
         roles: [
            {
               roleId: "b0eebf72-eb13-4ae9-9389-03e441e81357",
               roleName: "Administrador",
            },
         ],
      },
   ],
   currentPage: 2,
   totalPages: 2,
   pageSize: 10,
   totalCount: 11,
};

const userRegisterRequestMock: TUserRequest = {
   id: "e37a590b-f7c2-42c5-bb38-d7069b9addb9",
   email: "testecriado@xbits.com",
   identifier: "123456",
   login: "testecriado@xbits.com",
   loginType: "Internal",
   name: "Teste criado",
   roles: ["a42e1a39-bd0a-47b7-9ea1-06e0fbf8a5fe"],
   status: true,
};

const userPaginationResponseAfterRegisterMock: TUserPaginationResponse = {
   items: [
      {
         id: "e37a590b-f7c2-42c5-bb38-d7069b9addb9",
         name: "Teste criado",
         login: "testecriado@xbits.com",
         email: "testecriado@xbits.com",
         identifier: "123456",
         status: true,
         roles: [
            {
               roleId: "b0eebf72-eb13-4ae9-9389-03e441e81357",
               roleName: "Administrador",
            },
         ],
      },
      {
         id: "f93a80f5-77f6-42cc-69c1-08dd9de442cc",
         name: "Teste 1",
         login: "testecriado@xbits.com",
         email: "testecriado@xbits.com",
         identifier: "123456",
         status: true,
         roles: [
            {
               roleId: "b0eebf72-e313-4ae9-9389-03e441e81357",
               roleName: "Administrador",
            },
         ],
      },
      {
         id: "f93a80f5-77f6-4ccc-19c1-08dd9de442cc",
         name: "Teste 2",
         login: "testecriado@xbits.com",
         email: "testecriado@xbits.com",
         identifier: "123456",
         status: true,
         roles: [
            {
               roleId: "b0eebf72-e513-4ae9-9389-03e441e81357",
               roleName: "Administrador",
            },
         ],
      },
      {
         id: "f93a80f5-77f6-4ccc-19c1-08dd9de442cc",
         name: "Teste 3",
         login: "testecriado@xbits.com",
         email: "testecriado@xbits.com",
         identifier: "123456",
         status: true,
         roles: [
            {
               roleId: "b0eebf72-eb13-4ae9-9389-03e441e81357",
               roleName: "Administrador",
            },
         ],
      },
      {
         id: "f93a80f5-77f6-4ccc-61c1-08dd9de442cc",
         name: "Teste 4",
         login: "testecriado@xbits.com",
         email: "testecriado@xbits.com",
         identifier: "123456",
         status: true,
         roles: [
            {
               roleId: "b0eebf72-eb13-4ae9-9389-03e441e81357",
               roleName: "Administrador",
            },
         ],
      },
      {
         id: "f93a80f5-77f6-4ccc-61c1-08dd9de442cc",
         name: "Teste 5",
         login: "testecriado@xbits.com",
         email: "testecriado@xbits.com",
         identifier: "123456",
         status: true,
         roles: [
            {
               roleId: "b0eebf72-eb13-4ae9-9389-03e441e81357",
               roleName: "Administrador",
            },
         ],
      },
      {
         id: "f93a80f5-77f6-4ccc-19c1-08dd9de442cc",
         name: "Teste 6",
         login: "testecriado@xbits.com",
         email: "testecriado@xbits.com",
         identifier: "123456",
         status: true,
         roles: [
            {
               roleId: "b0eebf72-eb13-4ae9-9389-03e441e81357",
               roleName: "Administrador",
            },
         ],
      },
      {
         id: "f93a80f5-77f6-4ccc-69c1-08dd9de442cc",
         name: "Teste 7",
         login: "testecriado@xbits.com",
         email: "testecriado@xbits.com",
         identifier: "123456",
         status: true,
         roles: [
            {
               roleId: "b0eebf72-eb13-4ae9-9389-03e441e81357",
               roleName: "Administrador",
            },
         ],
      },
      {
         id: "f93a80f5-77f6-4ccc-6931-08dd9de442cc",
         name: "Teste 8",
         login: "testecriado@xbits.com",
         email: "testecriado@xbits.com",
         identifier: "123456",
         status: true,
         roles: [
            {
               roleId: "b0eebf72-eb13-4ae9-9389-03e441e81357",
               roleName: "Administrador",
            },
         ],
      },
      {
         id: "f93a80f5-77f6-4ccc-6931-08dd9de442cc",
         name: "Teste 9",
         login: "testecriado@xbits.com",
         email: "testecriado@xbits.com",
         identifier: "123456",
         status: true,
         roles: [
            {
               roleId: "b0eebf72-eb13-4ae9-9389-03e441e81357",
               roleName: "Administrador",
            },
         ],
      },
   ],
   currentPage: 1,
   totalPages: 2,
   pageSize: 10,
   totalCount: 11,
};

const userPaginationResponseAfterUpdateMock: TUserPaginationResponse = {
   items: [
      {
         id: "e37a590b-f7c2-42c5-bb38-d7069b9addb9",
         email: "testeeditado1@xbits.com",
         login: "testeeditado1@xbits.com",
         name: "Teste editado",
         status: true,
         identifier: "654321",
         roles: [
            {
               roleId: "a42e1a39-bd0a-47b7-9ea1-06e0fbf8a5fe",
               roleName: "Tester",
            },
         ],
      },
      {
         id: "f93a80f5-77f6-4ccc-69c1-01dd9de442cc",
         email: "teste@xbits.com",
         login: "teste@xbits.com",
         name: "Teste 1",
         status: true,
         identifier: "654321",
         roles: [
            {
               roleId: "a42e1a39-bd0a-47b7-9ea1-06e0fbf8a5fe",
               roleName: "Tester",
            },
         ],
      },
      {
         id: "f93a80f5-77f6-4ccc-69c1-01dd9de442cc",
         email: "teste@xbits.com",
         login: "teste@xbits.com",
         name: "Teste 1",
         status: true,
         identifier: "654321",
         roles: [
            {
               roleId: "a42e1a39-bd0a-47b7-9ea1-06e0fbf8a5fe",
               roleName: "Tester",
            },
         ],
      },
      {
         id: "f93a80f5-77f6-4ccc-69c1-01dd9de442cc",
         email: "teste@xbits.com",
         login: "teste@xbits.com",
         name: "Teste 1",
         status: true,
         identifier: "654321",
         roles: [
            {
               roleId: "a42e1a39-bd0a-47b7-9ea1-06e0fbf8a5fe",
               roleName: "Tester",
            },
         ],
      },
      {
         id: "f93a80f5-77f6-4ccc-69c1-01dd9de442cc",
         email: "teste@xbits.com",
         login: "teste@xbits.com",
         name: "Teste 1",
         status: true,
         identifier: "654321",
         roles: [
            {
               roleId: "a42e1a39-bd0a-47b7-9ea1-06e0fbf8a5fe",
               roleName: "Tester",
            },
         ],
      },
      {
         id: "f93a80f5-77f6-4ccc-69c1-01dd9de442cc",
         email: "teste@xbits.com",
         login: "teste@xbits.com",
         name: "Teste 1",
         status: true,
         identifier: "654321",
         roles: [
            {
               roleId: "a42e1a39-bd0a-47b7-9ea1-06e0fbf8a5fe",
               roleName: "Tester",
            },
         ],
      },
      {
         id: "f93a80f5-77f6-4ccc-69c1-01dd9de442cc",
         email: "teste@xbits.com",
         login: "teste@xbits.com",
         name: "Teste 1",
         status: true,
         identifier: "654321",
         roles: [
            {
               roleId: "a42e1a39-bd0a-47b7-9ea1-06e0fbf8a5fe",
               roleName: "Tester",
            },
         ],
      },
      {
         id: "f93a80f5-77f6-4ccc-69c1-01dd9de442cc",
         email: "teste@xbits.com",
         login: "teste@xbits.com",
         name: "Teste 1",
         status: true,
         identifier: "654321",
         roles: [
            {
               roleId: "a42e1a39-bd0a-47b7-9ea1-06e0fbf8a5fe",
               roleName: "Tester",
            },
         ],
      },
      {
         id: "f93a80f5-77f6-4ccc-69c1-01dd9de442cc",
         email: "teste@xbits.com",
         login: "teste@xbits.com",
         name: "Teste 1",
         status: true,
         identifier: "654321",
         roles: [
            {
               roleId: "a42e1a39-bd0a-47b7-9ea1-06e0fbf8a5fe",
               roleName: "Tester",
            },
         ],
      },
      {
         id: "f93a80f5-77f6-4ccc-69c1-01dd9de442cc",
         name: "Teste 1",
         login: "teste@xbits.com",
         email: "teste@xbits.com",
         identifier: "654321",
         status: true,
         roles: [
            {
               roleId: "a42e1a39-bd0a-47b7-9ea1-06e0fbf8a5fe",
               roleName: "Tester",
            },
         ],
      },
   ],
   currentPage: 1,
   totalPages: 2,
   pageSize: 10,
   totalCount: 12,
};

const userGetByIdResponseMock: TUserResponse = {
   id: "f93a80f5-77f6-4ccc-69c1-08dd9de442cc",
   email: "testecriado@xbits.com",
   identifier: "123456",
   login: "testecriado@xbits.com",
   name: "Teste criado",
   status: true,
   roles: [
      {
         roleId: "b0eebf72-eb13-4ae9-9389-03e441e81357",
         roleName: "Administrador",
      },
   ],
};

export const userMock = {
   userPaginationResponseMock,
   userActivateOrInactivateRequestMock,
   userFilterPaginationResponseMock,
   userPaginationResponsePageTwoMock,
   userRegisterRequestMock,
   userPaginationResponseAfterRegisterMock,
   userPaginationResponseAfterUpdateMock,
   userGetByIdResponseMock,
};
