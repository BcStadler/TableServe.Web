import Dropdown from "react-bootstrap/Dropdown";
import { Link } from "react-router-dom";
import { IMenuItem } from "./IMenuItem";
import { menuItemAPI } from "./MenuItemAPI";
import toast from "react-hot-toast";

interface IMenuItemCardProps {
  menuItem: IMenuItem;
  onRemove: (menuItem: IMenuItem) => void;
}

function MenuItemCard({ menuItem, onRemove }: IMenuItemCardProps) {
  return (
    <div className="card p-4 position-relative" style={{ width: "23rem" }}>
      <div className="d-flex justify-content-end">
        <Dropdown align="end">
          <Dropdown.Toggle
            className="btn btn-link text-body border-0 p-1 staff-card-menu-toggle dropdown-toggle-no-caret"
            aria-label={`Open actions for ${menuItem.name}`}
            style={{ textDecoration: "none" }}
          >
            <i
              className="bi bi-three-dots-vertical pe-none fs-5"
              aria-hidden="true"
            />
          </Dropdown.Toggle>
          <Dropdown.Menu>
            <Dropdown.Item as={Link} to={`/menuitems/edit/${menuItem.id}`}>
              Edit
            </Dropdown.Item>
            <Dropdown.Item
              as="a"
              href="#"
              onClick={async (event) => {
                event.preventDefault();
                if (
                  confirm("Are you sure you want to delete this menu item?") &&
                  menuItem.id
                ) {
                  try {
                    await menuItemAPI.delete(menuItem.id);
                    onRemove(menuItem);
                    toast.success("Successfully deleted.");
                  } catch (error) {
                    const message =
                      error instanceof Error
                        ? error.message
                        : "An unexpected error occurred.";
                    toast.error(message, { duration: 6000 });
                  }
                }
              }}
            >
              Delete
            </Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown>
      </div>
      <span className="fs-4 fw-medium">{menuItem.name}</span>
      <span className="fs-5 fw-light">${menuItem.price}</span>
      <div className="badge bg-secondary">{menuItem.category?.name}</div>
    </div>
  );
}

export default MenuItemCard;
