import { ICategory } from "../Categories/ICategory";

export class IMenuItem {
  id: number | undefined;
  name: string;
  price: number | undefined;
  categoryId: number | undefined;
  category: ICategory | undefined;

  constructor(
    id: number | undefined = undefined,
    name = "",
    price: number | undefined = undefined,
    categoryId: number | undefined = undefined,
    category: ICategory | undefined = undefined,
  ) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.categoryId = categoryId;
    this.category = category;
  }
}
