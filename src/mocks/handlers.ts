import { http, HttpResponse } from "msw";
import { IMenuItem } from "../menuItems/IMenuItem";

export const menuItems: IMenuItem[] = [
  {
    id: 1,
    name: "Loaded Fries",
    price: 8.5,
    categoryId: 2,
    category: { id: 2, name: "Sides", sortOrder: 1 },
  },
  {
    id: 2,
    name: "House Burger",
    price: 14,
    categoryId: 1,
    category: { id: 1, name: "Mains", sortOrder: 0 },
  },
];

export const handlers = [
  http.get("http://localhost:5027/api/menuitems", () => {
    return HttpResponse.json(menuItems);
  }),
];