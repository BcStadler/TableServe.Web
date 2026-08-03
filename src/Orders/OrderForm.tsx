import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useForm, type SubmitHandler } from "react-hook-form";
import toast from "react-hot-toast";
import { useStaffContext } from "../App";
import { staffAPI } from "../staff/StaffAPI";
import type { IStaff } from "../staff/IStaff";
import type { IOrder } from "./IOrder";
import { orderAPI } from "./OrderAPI";

const emptyOrder: IOrder = {
  id: undefined,
  tableNumber: undefined,
  notes: undefined,
  status: "PLACED",
  cancellationReason: undefined,
  total: 0,
  orderedAt: new Date().toISOString(),
  staffId: undefined,
  orderItems: [],
};

function OrderForm() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const isEdit = Boolean(id);
  const { staff } = useStaffContext();
  const [staffList, setStaffList] = useState<IStaff[]>([]);

  async function loadStaff() {
    setStaffList(await staffAPI.list());
  }

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<IOrder>({
    defaultValues: async () => {
      await loadStaff();

      if (!id) {
        emptyOrder.staffId = staff?.id;
        return emptyOrder;
      }

      return await orderAPI.find(Number(id));
    },
  });

  const save: SubmitHandler<IOrder> = async (order) => {
    try {
      order.staffId = staff?.id;
      order.status = order.status || "PLACED";
      delete order.staff;
      delete order.orderItems;

      if (!order.id) {
        const newOrder = await orderAPI.post(order);
        toast.success("Successfully saved.");
        navigate(`/orders/detail/${newOrder.id}`);
      } else {
        await orderAPI.put(order);
        toast.success("Successfully saved.");
        navigate(`/orders/detail/${order.id}`);
      }
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "An unexpected error occurred.";
      toast.error(message, { duration: 6000 });
      return;
    }
  };

  return (
    <form className="d-flex flex-wrap gap-4 w-75" onSubmit={handleSubmit(save)}>
      <div className="w-50">
        <label htmlFor="tableNumber" className="form-label">
          Table Number
        </label>
        <input
          id="tableNumber"
          type="number"
          {...register("tableNumber", {
            valueAsNumber: true,
            required: "Table number is required",
          })}
          className={`form-control ${errors?.tableNumber && "is-invalid"}`}
        />
        <div className="invalid-feedback">{errors?.tableNumber?.message}</div>
      </div>
      <div className="w-50">
        <label htmlFor="staffId" className="form-label">
          Staff
        </label>
        <select
          id="staffId"
          {...register("staffId", {
            valueAsNumber: true,
            required: "Staff is required",
          })}
          disabled
          className={`form-select ${errors?.staffId && "is-invalid"}`}
        >
          {staffList.map((s) => (
            <option key={s.id} value={s.id}>
              {s.firstName} {s.lastName}
            </option>
          ))}
        </select>
        <div className="invalid-feedback">{errors?.staffId?.message}</div>
      </div>
      <div className="w-75">
        <label htmlFor="notes" className="form-label">
          Notes
        </label>
        <textarea
          id="notes"
          rows={4}
          {...register("notes")}
          className="form-control"
        ></textarea>
      </div>
      <div className="w-50">
        <label htmlFor="status" className="form-label">
          Status
        </label>
        <select
          id="status"
          {...register("status", { required: "Status is required" })}
          disabled={!isEdit}
          className={`form-select ${errors?.status && "is-invalid"}`}
          defaultValue="PLACED"
        >
          <option value="PLACED">Placed</option>
          <option value="PREPARING">Preparing</option>
          <option value="READY">Ready</option>
          <option value="SERVED">Served</option>
          <option value="CANCELLED">Cancelled</option>
        </select>
        <div className="invalid-feedback">{errors?.status?.message}</div>
      </div>
      <div className="d-flex justify-content-end w-100 mt-4">
        <Link to="/orders" className="btn btn-outline-primary me-2">
          Cancel
        </Link>
        <button type="submit" className="btn btn-primary">
          Save order
        </button>
      </div>
    </form>
  );
}

export default OrderForm;
