export type TPlanDetailResponse = {
  id?: string;
  name?: string;
  price?: number;
  description?: string;
  cycle?: string;
  active?: boolean;
  productId?: string;
  planDetail?: {
    eLimitation?: string;
    premiumBalance?: number;
    user?: number;
  };
};

export type TPlanDetailRepurchasePixResponse = {
  payload?: string;
  encodedImage?: string;
  expirationDate?: string;
};

export type TPlanDetailCouponResponse = {
  result?: string;
  valueForDiscount?: number;
};
