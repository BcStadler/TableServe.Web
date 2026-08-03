import Dropdown from "react-bootstrap/Dropdown";
import { Link } from "react-router-dom";
import { IOrder } from "./IOrder";
import { orderAPI } from "./OrderAPI";
import { getTextBackgroundByStatus } from "../utility/formatUtilities";
import toast from "react-hot-toast";

interface OrderRowProps {
  order: IOrder;
  onRemove: (order: IOrder) => void;
}

function OrderRow({ order, onRemove }: OrderRowProps) {
  return (
    <tr>
      <th scope="row">{order.id}</th>
      <td>{order.tableNumber}</td>
      <td className="text-body-secondary small text-wrap">
        {order.notes || "—"}
      </td>
      <td>
        <span className={`badge ${getTextBackgroundByStatus(order.status)}`}>
          {order.status}
        </span>
      </td>
      <td>${order.total.toFixed(2)}</td>
      <td>
        {order.staff?.firstName || order.staffName || "-"}{" "}
        {order.staff?.lastName || ""}
      </td>
      <td>
        {new Date(order.orderedAt).toLocaleTimeString([], {
          hour: "numeric",
          minute: "2-digit",
        })}
      </td>
      <td>
        <Dropdown className="d-inline">
          <Dropdown.Toggle
            className="btn btn-link text-body border-0 p-1 staff-card-menu-toggle dropdown-toggle-no-caret"
            aria-label={`Open actions for order ${order.id}`}
            style={{ textDecoration: "none" }}
          >
            <svg
              width={18}
              height={18}
              viewBox="0 0 16 16"
              fill="currentColor"
              aria-hidden="true"
              className="pe-none"
            >
              <circle cx="8" cy="3" r="1.5" />
              <circle cx="8" cy="8" r="1.5" />
              <circle cx="8" cy="13" r="1.5" />
            </svg>
          </Dropdown.Toggle>
          <Dropdown.Menu>
            <Dropdown.Item as={Link} to={`/orders/detail/${order.id}`}>
              View
            </Dropdown.Item>
            <Dropdown.Item as={Link} to={`/orders/edit/${order.id}`}>
              Edit
            </Dropdown.Item>
            <Dropdown.Item
              as="a"
              href="#"
              onClick={async (event) => {
                event.preventDefault();
                if (confirm("Are you sure you want to delete this order?")) {
                  if (order.id) {
                    try {
                      await orderAPI.delete(order.id);
                      onRemove(order);
                      toast.success("Successfully deleted.");
                    } catch (error) {
                      const message =
                        error instanceof Error
                          ? error.message
                          : "An unexpected error occurred.";
                      toast.error(message, { duration: 6000 });
                    }
                  }
                }
              }}
            >
              Delete
            </Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown>
      </td>
    </tr>
  );
}

export default OrderRow;
