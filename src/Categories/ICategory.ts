export class ICategory {
  id: number | undefined;
  name: string;
  sortOrder: number;

  constructor(id: number | undefined = undefined, name = "", sortOrder = 0) {
    this.id = id;
    this.name = name;
    this.sortOrder = sortOrder;
  }
}
