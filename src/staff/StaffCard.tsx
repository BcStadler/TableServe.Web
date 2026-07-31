import { IStaff } from "./IStaff";
import Dropdown from "react-bootstrap/Dropdown";
import { Link } from "react-router-dom";
import { formatPhoneNumber } from "../utility/formatUtilities";
import { staffAPI } from "./StaffAPI";

interface IStaffCardProps {
  staff: IStaff;
  onRemove: (staff: IStaff) => void;
}

function StaffCard({ staff, onRemove }: IStaffCardProps) {
  return (
    <div className="card p-4 position-relative" style={{ width: "23rem" }}>
      <Dropdown className="position-absolute top-0 end-0 mt-2 me-2" align="end">
        <Dropdown.Toggle
          className="btn btn-link text-body border-0 p-1 staff-card-menu-toggle dropdown-toggle-no-caret"
          aria-label={`Open actions for ${staff.firstName} ${staff.lastName}`}
          style={{ textDecoration: "none" }}
        >
          <i
            className="bi bi-three-dots-vertical pe-none fs-5"
            aria-hidden="true"
          />
        </Dropdown.Toggle>
        <Dropdown.Menu>
          <Dropdown.Item as={Link} to={`/staff/edit/${staff.id}`}>
            Edit
          </Dropdown.Item>
          <Dropdown.Item
            as="a"
            href="#"
            onClick={async (event) => {
              event.preventDefault();
              if (confirm("Delete this staff member?") && staff.id) {
                await staffAPI.delete(staff.id);
                onRemove(staff);
              }
            }}
          >
            Delete
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown>
      <div className="d-flex align-items-start gap-3">
        <div className="d-flex flex-column">
          <span className="fs-4 fw-medium">
            {staff.firstName} {staff.lastName}
          </span>
          <span className="text-secondary">@{staff.username}</span>
          <span>{formatPhoneNumber(staff.phone)}</span>
          <span>{staff.email}</span>
          <div className="mt-3">
            {staff.isManager && (
              <span className="badge text-bg-dark mt-1">Manager</span>
            )}{" "}
            {staff.isAdmin && (
              <span
                className="badge mt-1"
                style={{ backgroundColor: "#ff7a00", color: "#fff" }}
              >
                Admin
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default StaffCard;
