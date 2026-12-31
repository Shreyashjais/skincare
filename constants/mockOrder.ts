
export type OrderStatus = "packed" | "in_transit" | "delivered";

export type OrderTimelineStatus =
  | "confirmed"
  | "packed"
  | "in_transit"
  | "delivered";

export interface IOrderTimelineEvent {
  status: OrderTimelineStatus;
  date: string;
}

export interface IOrderItem {
  productId: string;
  variantId: string;
  quantity: number;
  unitPrice: number;
}

export interface IOrder {
  id: string;
  orderNumber: string;
  placedAt: string;
  status: OrderStatus;
  estimatedDeliveryAt?: string;
  deliveredAt?: string;
  items: IOrderItem[];
  timeline: IOrderTimelineEvent[];
  total: number;
  currency: "INR";
}

export const mockOrders: IOrder[] = [
  {
    id: "order_001",
    orderNumber: "SK-2026-4819",
    placedAt: "2026-12-26T10:30:00",
    status: "in_transit",
    estimatedDeliveryAt: "2027-01-02",
    items: [
      {
        productId: "prod_001",
        variantId: "prod_001-30ml",
        quantity: 1,
        unitPrice: 1499,
      },
      {
        productId: "prod_002",
        variantId: "prod_002-50g",
        quantity: 1,
        unitPrice: 1399,
      },
    ],
    timeline: [
      { status: "confirmed", date: "2026-12-26T10:30:00" },
      { status: "packed", date: "2026-12-27T15:00:00" },
      { status: "in_transit", date: "2026-12-29T09:30:00" },
    ],
    total: 2898,
    currency: "INR",
  },

  {
    id: "order_002",
    orderNumber: "SK-2026-4402",
    placedAt: "2026-12-22T14:15:00",
    status: "packed",
    estimatedDeliveryAt: "2027-01-04",
    items: [
      {
        productId: "prod_009",
        variantId: "prod_009-3pieceset",
        quantity: 1,
        unitPrice: 2499,
      },
    ],
    timeline: [
      { status: "confirmed", date: "2026-12-22T14:15:00" },
      { status: "packed", date: "2026-12-24T11:00:00" },
    ],
    total: 2499,
    currency: "INR",
  },

  {
    id: "order_003",
    orderNumber: "SK-2026-3911",
    placedAt: "2026-12-12T09:45:00",
    status: "delivered",
    deliveredAt: "2026-12-18",
    items: [
      {
        productId: "prod_004",
        variantId: "prod_004-50ml",
        quantity: 1,
        unitPrice: 1099,
      },
      {
        productId: "prod_003",
        variantId: "prod_003-150ml",
        quantity: 1,
        unitPrice: 899,
      },
    ],
    timeline: [
      { status: "confirmed", date: "2026-12-12T09:45:00" },
      { status: "packed", date: "2026-12-13T14:00:00" },
      { status: "in_transit", date: "2026-12-15T08:30:00" },
      { status: "delivered", date: "2026-12-18T13:20:00" },
    ],
    total: 1998,
    currency: "INR",
  },

  {
    id: "order_004",
    orderNumber: "SK-2026-3528",
    placedAt: "2026-11-28T16:20:00",
    status: "delivered",
    deliveredAt: "2026-12-04",
    items: [
      {
        productId: "prod_005",
        variantId: "prod_005-120ml",
        quantity: 1,
        unitPrice: 849,
      },
      {
        productId: "prod_006",
        variantId: "prod_006-15ml",
        quantity: 1,
        unitPrice: 1199,
      },
    ],
    timeline: [
      { status: "confirmed", date: "2026-11-28T16:20:00" },
      { status: "packed", date: "2026-11-29T12:00:00" },
      { status: "in_transit", date: "2026-12-01T10:00:00" },
      { status: "delivered", date: "2026-12-04T14:30:00" },
    ],
    total: 2048,
    currency: "INR",
  },

  {
    id: "order_005",
    orderNumber: "SK-2026-3106",
    placedAt: "2026-11-15T11:10:00",
    status: "delivered",
    deliveredAt: "2026-11-21",
    items: [
      {
        productId: "prod_007",
        variantId: "prod_007-75ml",
        quantity: 2,
        unitPrice: 1299,
      },
    ],
    timeline: [
      { status: "confirmed", date: "2026-11-15T11:10:00" },
      { status: "packed", date: "2026-11-16T13:00:00" },
      { status: "in_transit", date: "2026-11-18T09:00:00" },
      { status: "delivered", date: "2026-11-21T12:30:00" },
    ],
    total: 2598,
    currency: "INR",
  },
];
