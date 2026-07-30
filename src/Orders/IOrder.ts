import { IStaff } from "../staff/IStaff";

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
  }
}
