import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useForm, SubmitHandler } from "react-hook-form";
import toast from "react-hot-toast";
import { IMenuItem } from "../menuItems/IMenuItem";
import { menuItemAPI } from "../menuItems/MenuItemAPI";
import { IOrderItem } from "./IOrderItem";
import { orderItemAPI } from "./OrderItemAPI";
import { formatCurrency } from "../utility/formatUtilities";

function OrderItemForm() {
  const { itemId, id } = useParams<{ itemId: string; id: string }>();
  const navigate = useNavigate();
  const [menuItems, setMenuItems] = useState<IMenuItem[]>([]);
  const [selectedMenuItem, setSelectedMenuItem] = useState<
    IMenuItem | undefined
  >(undefined);
  const orderItemId = Number(itemId);
  const orderId = Number(id);

  const emptyOrderItem: IOrderItem = {
    id: undefined,
    quantity: 0,
    notes: undefined,
    orderId: orderId,
    menuItemId: 0,
    menuItem: undefined,
    order: undefined,
  };

  async function loadMenuItems() {
    setMenuItems(await menuItemAPI.list());
  }

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<IOrderItem>({
    defaultValues: async () => {
      await loadMenuItems();
      if (!itemId) {
        return emptyOrderItem;
      }

      return await orderItemAPI.find(orderItemId);
    },
  });

  const menuItemId = watch("menuItemId");
  const quantity = watch("quantity");

  useEffect(() => {
    const currentMenuItem = menuItems.find(
      (menuItem) => menuItem?.id === menuItemId,
    );
    setSelectedMenuItem(currentMenuItem);
  }, [menuItemId, menuItems]);

  const save: SubmitHandler<IOrderItem> = async (orderItem) => {
    try {
      delete orderItem.menuItem;
      delete orderItem.order;

      if (!orderItem.id) {
        orderItem = await orderItemAPI.post(orderItem);
      } else {
        await orderItemAPI.put(orderItem);
      }
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "An unexpected error occurred.";
      toast.error(message, { duration: 6000 });
      return;
    }

    toast.success("Successfully saved.");
    navigate(`/orders/detail/${orderItem.orderId}`);
  };

  return (
    <form className="d-flex flex-wrap w-75 gap-2" onSubmit={handleSubmit(save)}>
      <div className="mb-3 w-25">
        <label htmlFor="quantity" className="form-label">
          Quantity
        </label>
        <input
          id="quantity"
          type="number"
          min="1"
          {...register("quantity", {
            valueAsNumber: true,
            required: "Quantity is required",
            min: { value: 1, message: "Quantity must be at least 1" },
          })}
          className={`form-control ${errors?.quantity && "is-invalid"}`}
        />
        <div className="invalid-feedback">{errors?.quantity?.message}</div>
      </div>
      <div className="mb-3 w-75">
        <label htmlFor="menuItemId" className="form-label">
          Menu Item
        </label>
        <select
          id="menuItemId"
          {...register("menuItemId", {
            valueAsNumber: true,
            required: "Menu item is required",
          })}
          className={`form-select ${errors?.menuItemId && "is-invalid"}`}
        >
          <option value="">Select Menu Item...</option>
          {menuItems.map((menuItem) => (
            <option key={menuItem.id} value={menuItem.id}>
              {menuItem.name}
            </option>
          ))}
        </select>
        <div className="invalid-feedback">{errors?.menuItemId?.message}</div>
      </div>
      <div className="mb-3 w-100">
        <label className="form-label">Price</label>
        <div className="form-label">
          {formatCurrency(selectedMenuItem?.price ?? 0)}
        </div>
      </div>
      <div className="mb-3 w-100">
        <label className="form-label">Amount</label>
        <div className="form-label">
          {formatCurrency((selectedMenuItem?.price ?? 0) * (quantity ?? 0))}
        </div>
      </div>
      <div className="mb-3 w-100">
        <label htmlFor="notes" className="form-label">
          Notes
        </label>
        <textarea
          id="notes"
          rows={4}
          {...register("notes")}
          className="form-control"
        />
      </div>
      <div className="d-flex justify-content-end w-100 mt-4">
        <Link
          to={`/orders/detail/${orderId}`}
          className="btn btn-outline-primary me-2"
        >
          Cancel
        </Link>
        <button type="submit" className="btn btn-primary">
          Save order item
        </button>
      </div>
    </form>
  );
}

export default OrderItemForm;
