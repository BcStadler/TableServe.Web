import type { IStaff } from "../staff/IStaff";

export interface IOrder {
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
}
