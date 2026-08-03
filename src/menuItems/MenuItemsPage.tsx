import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { IMenuItem } from "./IMenuItem";
import MenuItemCard from "./MenuItemCard";
import MenuItemCardSkeleton from "./MenuItemCardSkeleton.tsx";
import { menuItemAPI } from "./MenuItemAPI";
import toast from "react-hot-toast";

function MenuItemsPage() {
  const [loading, setLoading] = useState(false);
  const [menuItems, setMenuItems] = useState<IMenuItem[]>([]);
  const menuItemCardSkeletons = Array.from({ length: 12 }, (_value, index) => (
    <MenuItemCardSkeleton key={index} />
  ));

  useEffect(() => {
    let active = true;

    const loadMenuItems = async () => {
      setLoading(true);
      try {
        const data = await menuItemAPI.list();
        if (active) {
          setMenuItems(data);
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

    void loadMenuItems();

    return () => {
      active = false;
    };
  }, []);

  function removeMenuItem(deleted: IMenuItem) {
    setMenuItems((previousMenuItems) =>
      previousMenuItems.filter((menuItem) => menuItem.id !== deleted.id),
    );
  }

  return (
    <section className="content container-fluid mx-5 my-2 py-4">
      <div className="d-flex justify-content-between pb-4 mb-4 border-bottom border-2">
        <h2>Menu</h2>
        <Link
          to="/menuitems/create"
          className="btn btn-primary d-inline-flex align-items-center justify-content-center"
          style={{ backgroundColor: "#FF7A00", borderColor: "#FF7A00" }}
        >
          <svg
            className="bi pe-none me-2"
            width={16}
            height={16}
            viewBox="0 0 16 16"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M8 1a.5.5 0 0 1 .5.5v6h6a.5.5 0 0 1 0 1h-6v6a.5.5 0 0 1-1 0v-6h-6a.5.5 0 0 1 0-1h6v-6A.5.5 0 0 1 8 1Z" />
          </svg>
          Add Item
        </Link>
      </div>
      <section className="list d-flex flex-row flex-wrap bg-light gap-4 p-4 rounded-4">
        {loading && menuItemCardSkeletons}
        {menuItems.map((menuItem) => (
          <MenuItemCard
            key={menuItem.id}
            menuItem={menuItem}
            onRemove={removeMenuItem}
          />
        ))}
      </section>
    </section>
  );
}

export default MenuItemsPage;
