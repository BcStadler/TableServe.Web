import Dropdown from "react-bootstrap/Dropdown";
import { Link } from "react-router-dom";
import type { IMenuItem } from "./IMenuItem";

interface IMenuItemCardProps {
  menuItem: IMenuItem;
}

function MenuItemCard({ menuItem }: IMenuItemCardProps) {
  return (
    <div className="card p-4 position-relative" style={{ width: "23rem" }}>
      <div className="d-flex justify-content-end">
        <Dropdown>
          <Dropdown.Toggle
            className="btn btn-link text-body border-0 p-1 staff-card-menu-toggle dropdown-toggle-no-caret"
            aria-label={`Open actions for ${menuItem.name}`}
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
            <Dropdown.Item as={Link} to={`/menuitems/edit/${menuItem.id}`}>
              Edit
            </Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown>
      </div>
      <span className="fs-4 fw-medium">{menuItem.name}</span>
      <span className="fs-5 fw-light">${menuItem.price}</span>
    </div>
  );
}

export default MenuItemCard;
