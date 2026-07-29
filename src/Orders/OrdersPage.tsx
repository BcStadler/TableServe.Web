import { useEffect, useState, type ChangeEvent } from "react";
import { useSearchParams } from "react-router-dom";
import type { IOrder } from "./IOrder";
import { orderAPI } from "./OrderAPI";
import OrderRow from "./OrderRow";

function OrdersPage() {
  const [loading, setLoading] = useState(false);
  const [orders, setOrders] = useState<IOrder[]>([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedStatus = searchParams.get("status") ?? "";

  async function loadOrders(status?: string) {
    setLoading(true);
    try {
      const data = await orderAPI.list(status);
      setOrders(data);
    } finally {
      setLoading(false);
    }
  }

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
    void loadOrders(selectedStatus || undefined);
  }, [selectedStatus]);

  return (
    <section className="content container-fluid mx-5 my-2 py-4">
      <h2 className="pb-4 mb-4 border-bottom border-2">Orders</h2>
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
