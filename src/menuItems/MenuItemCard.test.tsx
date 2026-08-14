/**
 * @vitest-environment jsdom
 */
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom/vitest";
import { MemoryRouter } from "react-router-dom";
import MenuItemCard from "./MenuItemCard";
import { IMenuItem } from "./IMenuItem";

const menuItem: IMenuItem = {
  id: 1,
  name: "Loaded Fries",
  price: 8.5,
  categoryId: 2,
  category: { id: 2, name: "Sides", sortOrder: 1 },
};

describe("MenuItemCard", () => {
  it("shows the menu item's name, price, and category", () => {
    render(
      <MemoryRouter>
        <MenuItemCard menuItem={menuItem} onRemove={() => {}} />
      </MemoryRouter>,
    );

    expect(screen.getByText("Loaded Fries")).toBeInTheDocument();
    expect(screen.getByText("$8.5")).toBeInTheDocument();
    expect(screen.getByText("Sides")).toBeInTheDocument();
  });

  it("reveals Edit and Delete when the menu is opened", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <MenuItemCard menuItem={menuItem} onRemove={() => {}} />
      </MemoryRouter>,
    );

    expect(screen.queryByText("Edit")).not.toBeInTheDocument();
    expect(screen.queryByText("Delete")).not.toBeInTheDocument();

    await user.click(
      screen.getAllByRole("button", { name: "Open actions for Loaded Fries" })[0],
    );

    expect(screen.getByText("Edit")).toBeInTheDocument();
    expect(screen.getByText("Delete")).toBeInTheDocument();
  });
});
