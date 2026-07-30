import { IStaff } from "../staff/IStaff";
import type { IOrderItem } from "../orderItems/IOrderItem";

export class IOrder {
  id?: number;
  tableNumber?: number;
  notes?: string;
  status: string;
  total: number;
  orderedAt: string;
  staffId?: number;
  staff?: IStaff;
  staffName?: string;
  cancellationReason?: string;
  orderItems?: IOrderItem[];

  constructor(
    status = "",
    total = 0,
    orderedAt = "",
    id?: number,
    tableNumber?: number,
    notes?: string,
    staffId?: number,
    staff?: IStaff,
    staffName?: string,
    cancellationReason?: string,
    orderItems?: IOrderItem[],
  ) {
    this.id = id;
    this.tableNumber = tableNumber;
    this.notes = notes;
    this.status = status;
    this.total = total;
    this.orderedAt = orderedAt;
    this.staffId = staffId;
    this.staff = staff;
    this.staffName = staffName;
    this.cancellationReason = cancellationReason;
    this.orderItems = orderItems;
  }
}
