import Dropdown from "react-bootstrap/Dropdown";
import { Link, useNavigate } from "react-router-dom";
import { useStaffContext } from "./App";

function Header() {
  const navigate = useNavigate();
  const { staff, setStaff } = useStaffContext();

  function signout() {
    localStorage.removeItem("staff");
    setStaff(undefined);
    navigate("/signin");
  }

  const initials = `${staff?.firstName.substring(0, 1) ?? ""}${staff?.lastName.substring(0, 1) ?? ""}`;

  return (
    <header>
      <div className="navbar bg-body-tertiary py-4 border-bottom">
        <div className="container-fluid">
          <Link
            to="/"
            className="d-flex align-items-center link-body-emphasis text-decoration-none"
          >
            <svg
              width={52}
              height={21}
              viewBox="0 0 78 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M55.5 0H77.5L58.5 32H36.5L55.5 0Z" fill="#FF7A00" />
              <path d="M35.5 0H51.5L32.5 32H16.5L35.5 0Z" fill="#FF9736" />
              <path d="M19.5 0H31.5L12.5 32H0.5L19.5 0Z" fill="#FFBC7D" />
            </svg>
            <span
              className="small mx-2 fw-semibold"
              style={{ color: "#FF7A00" }}
            >
              TableServe
            </span>
          </Link>
          {staff ? (
            <Dropdown align="end">
              <Dropdown.Toggle
                variant="link"
                id="staff-menu"
                className="d-flex align-items-center gap-2 border-0 bg-transparent p-0 text-decoration-none shadow-none"
                style={{ color: "#667085" }}
              >
                <span
                  className="rounded-circle d-inline-flex align-items-center justify-content-center"
                  style={{
                    width: 40,
                    height: 40,
                    fontSize: "1rem",
                    fontWeight: 500,
                    backgroundColor: "#DCEBFF",
                    color: "#6B8DBA",
                  }}
                >
                  {initials}
                </span>
                <span className="fw-semibold" style={{ color: "#667085" }}>
                  {staff.firstName} {staff.lastName}
                </span>
              </Dropdown.Toggle>
              <Dropdown.Menu>
                <Dropdown.Item href="#">Settings</Dropdown.Item>
                <Dropdown.Divider />
                <Dropdown.Item as="button" onClick={signout}>
                  Sign out
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          ) : (
            <Link to="/signin" className="btn btn-primary">
              Sign in
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
