import { TPageSliceResult } from "@business/dto/common.types";
import { TSpotsPaginationRequest } from "@business/dto/request/spots.request";
import { TMySpotsResponse } from "@business/dto/response/myspots.response";
import { TMySpotsPaginationResponse } from "@business/dto/response/myspotspagination.response";
import { clientRequest } from "@business/service/base/httpHandler.service";

async function list_paginated(
  pageParams: TSpotsPaginationRequest
): Promise<TPageSliceResult<TMySpotsPaginationResponse >> {
  const queryParams = new URLSearchParams();

  queryParams.set("PageSize", String(pageParams.pageSize));
  queryParams.set("PageNumber", String(pageParams.pageNumber));

  if (pageParams.name?.trim()) queryParams.set("Name", pageParams.name.trim());
  if (pageParams.slug?.trim()) queryParams.set("Slug", pageParams.slug.trim());

  if (typeof pageParams.status === "number")
    queryParams.set("Status", String(pageParams.status));

  if (typeof pageParams.publisherProfileId === "number")
    queryParams.set("PublisherProfileId", String(pageParams.publisherProfileId));

  if (typeof pageParams.hasAddress === "boolean")
    queryParams.set("HasAddress", String(pageParams.hasAddress));

  if (pageParams.orderBy?.trim()) queryParams.set("OrderBy", pageParams.orderBy.trim());
  if (pageParams.orderDirection) queryParams.set("OrderDirection", pageParams.orderDirection);

  return clientRequest<TPageSliceResult<TMySpotsPaginationResponse >>({
    url: `spots/list_paginated?${queryParams.toString()}`,
    method: "get",
    sucessAlert: false,
  });
}

export const spotsService = {
  list_paginated,
};
