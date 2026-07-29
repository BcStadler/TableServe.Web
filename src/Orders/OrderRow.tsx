import Dropdown from "react-bootstrap/Dropdown";
import { Link } from "react-router-dom";
import type { IOrder } from "./IOrder";
import { orderAPI } from "./OrderAPI";
import { getTextBackgroundByStatus } from "../utility/formatUtilities";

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
              className="bi pe-none"
              width={20}
              height={20}
              viewBox="0 0 16 16"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M8 12a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Zm0-4.5A1.5 1.5 0 1 1 8 4.5a1.5 1.5 0 0 1 0 3Zm0-4.5A1.5 1.5 0 1 1 8 0a1.5 1.5 0 0 1 0 3Z" />
            </svg>
          </Dropdown.Toggle>
          <Dropdown.Menu>
            <Dropdown.Item as={Link} to={`/orders/detail/${order.id}`}>
              View
            </Dropdown.Item>
            <Dropdown.Item
              as="a"
              href="#"
              onClick={async (event) => {
                event.preventDefault();
                if (confirm("Are you sure you want to delete this order?")) {
                  if (order.id) {
                    await orderAPI.delete(order.id);
                    onRemove(order);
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
