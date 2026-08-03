import { useEffect, useState, ChangeEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { IOrder } from "./IOrder";
import { orderAPI } from "./OrderAPI";
import OrderRow from "./OrderRow";
import toast from "react-hot-toast";

function OrdersPage() {
  const [loading, setLoading] = useState(false);
  const [orders, setOrders] = useState<IOrder[]>([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedStatus = searchParams.get("status") ?? "";

  const addButtonStyle = {
    backgroundColor: "#ff7a00",
    borderColor: "#ff7a00",
    color: "#fff",
  } as const;

  function removeOrder(order: IOrder) {
    setOrders((previousOrders) =>
      previousOrders.filter((o) => o.id !== order.id),
    );
  }

  function handleStatusChange(event: ChangeEvent<HTMLSelectElement>) {
    const status = event.target.value;
    if (status) {
      setSearchParams({ status });
      return;
    }

    setSearchParams({});
  }

  useEffect(() => {
    let active = true;

    const loadOrders = async (status?: string) => {
      setLoading(true);
      try {
        const data = await orderAPI.list(status);
        if (active) {
          setOrders(data);
        }
      } catch (error) {
        const message =
          error instanceof Error
            ? error.message
            : "An unexpected error occurred.";
        toast.error(message, { duration: 6000 });
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    void loadOrders(selectedStatus || undefined);

    return () => {
      active = false;
    };
  }, [selectedStatus]);

  return (
    <section className="content container-fluid mx-5 my-2 py-4">
      <div className="d-flex justify-content-between align-items-center pb-4 mb-4 border-bottom border-2">
        <h2 className="mb-0">Orders</h2>
        <Link
          to="/orders/create"
          className="btn d-inline-flex align-items-center gap-2"
          style={addButtonStyle}
        >
          <span
            style={{ fontSize: "1.50rem", lineHeight: 1, fontWeight: 700 }}
            aria-hidden="true"
          >
            +
          </span>
          <span>Add Order</span>
        </Link>
      </div>
      <section className="list bg-body-tertiary p-4 rounded-4">
        <select
          id="status"
          className="form-select w-auto mb-3"
          value={selectedStatus}
          onChange={handleStatusChange}
        >
          <option value="">All</option>
          <option value="PLACED">Placed</option>
          <option value="PREPARING">Preparing</option>
          <option value="READY">Ready</option>
          <option value="SERVED">Served</option>
          <option value="CANCELLED">Cancelled</option>
        </select>
        {loading && <p>Loading...</p>}
        <table className="table table-hover w-100 rounded-4">
          <thead>
            <tr>
              <th scope="col">Order #</th>
              <th scope="col">Table</th>
              <th scope="col">Notes</th>
              <th scope="col">Status</th>
              <th scope="col">Total</th>
              <th scope="col">Staff</th>
              <th scope="col">Ordered At</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <OrderRow key={order.id} order={order} onRemove={removeOrder} />
            ))}
          </tbody>
        </table>
      </section>
    </section>
  );
}

export default OrdersPage;
