# API integration

## Required path

```text
DTO/request + DTO/response → domain service → clientRequest → instances[type] → endpoint
```

Create request and response types in `@business/dto`, then add focused functions to the domain service. Services call `clientRequest<T>` from `@business/service/base/httpHandler.service.ts`; pages/controllers call services only.

```ts
return clientRequest<ResponseType>({
  url: "Domain/action",
  method: "get" | "post" | "put" | "patch" | "delete",
  body,
  instanceType: "private",
});
```

Use the closest service's endpoint casing and query-string style. Examples exist in `User.service.ts` for all verbs and pagination, and in `FinancialTransaction.service.ts` for a recent domain pattern. The latter is evolving local work; use it only when the task explicitly concerns that module.

## Axios

`@libs/axios/axios.instances.ts` owns public/private/privateFile/privateGateway clients and reads Vite API URLs. The interceptor injects a bearer token when absent and delegates failed responses to the global status handler. Do not create a new Axios client, bypass the interceptor, or add page-level auth headers.

`privateFile` exists but no productive upload integration was identified. Do not infer multipart endpoints, field names, or upload behavior.

## Errors and success

The interceptor centralizes HTTP errors; it handles 400/401/403/429 and unexpected status feedback. Services may request a success toast through `sucessAlert` (spelling is existing API); controllers/pages may use `toastMessage` for domain feedback. Avoid duplicate generic failure toasts after an intercepted error unless the existing comparable flow does so.

## Data mapping

Use a mapper only where the UI/API representation differs meaningfully. Keep conversions out of view JSX. `financialTransaction.mapper.ts` illustrates this but belongs to an evolving module.
