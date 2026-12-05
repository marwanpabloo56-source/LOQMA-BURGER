export interface CartAddon {
  id: string;
  name: string;
  price: number;
}

export interface CartItem {
  key: string;
  itemId: string;
  name: string;
  variantId?: string;
  variantLabel?: string;
  unitPrice: number;
  quantity: number;
  addons: CartAddon[];
  notes?: string;
  isOfferBundle: boolean;
  eligibleForTwoSandwichPromo: boolean;
  image?: string;
}

export type OrderFulfillmentType = 'delivery' | 'pickup';

export interface CustomerOrderInfo {
  name: string;
  phone: string;
  address: string;
  fulfillment: OrderFulfillmentType;
  generalNotes: string;
}
