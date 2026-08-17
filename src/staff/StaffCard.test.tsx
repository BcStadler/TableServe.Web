/**
 * @vitest-environment jsdom
 */
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import StaffCard from "./StaffCard";
import { IStaff } from "./IStaff";

function makeStaff(overrides: Partial<IStaff> = {}): IStaff {
  return {
    id: 1,
    username: "ada.lovelace",
    password: "",
    firstName: "Ada",
    lastName: "Lovelace",
    phone: "8005551234",
    email: "ada@tableserve.test",
    isManager: false,
    isAdmin: false,
    ...overrides,
  };
}

function renderStaffCard(staff: IStaff = makeStaff()) {
  return render(
    <MemoryRouter>
      <StaffCard staff={staff} onRemove={() => {}} />
    </MemoryRouter>,
  );
}

describe("StaffCard", () => {
  it("shows the staff member's username, email, and avatar initials", () => {
    renderStaffCard();

    expect(screen.getByText("@ada.lovelace")).toBeInTheDocument();
    expect(screen.getByText("ada@tableserve.test")).toBeInTheDocument();
    expect(screen.getByText("AL")).toBeInTheDocument();
  });

  it("shows the formatted phone number", () => {
    renderStaffCard();

    expect(screen.getByText("(800) 555-1234")).toBeInTheDocument();
  });

  it("shows the Manager badge only for managers", () => {
    renderStaffCard(makeStaff({ isManager: true }));

    expect(screen.getByText("Manager")).toBeInTheDocument();
    expect(screen.queryByText("Admin")).not.toBeInTheDocument();
  });

  it("shows the Admin badge only for administrators", () => {
    renderStaffCard(makeStaff({ isAdmin: true }));

    expect(screen.getByText("Admin")).toBeInTheDocument();
    expect(screen.queryByText("Manager")).not.toBeInTheDocument();
  });

  it("shows neither badge for regular staff", () => {
    renderStaffCard();

    expect(screen.queryByText("Manager")).not.toBeInTheDocument();
    expect(screen.queryByText("Admin")).not.toBeInTheDocument();
  });

  it("reveals Edit and Delete when the menu is opened", async () => {
    const user = userEvent.setup();
    renderStaffCard();

    expect(screen.queryByText("Edit")).not.toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: "Open actions for Ada Lovelace" }),
    );

    expect(screen.getByText("Edit")).toBeInTheDocument();
    expect(screen.getByText("Delete")).toBeInTheDocument();
  });
});
