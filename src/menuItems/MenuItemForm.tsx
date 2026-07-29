import { Link, useNavigate, useParams } from "react-router-dom";
import bootstrapIcons from "../assets/bootstrap-icons.svg";
import { useForm, type SubmitHandler } from "react-hook-form";
import { useState } from "react";
import type { IMenuItem } from "./IMenuItem";
import type { ICategory } from "../Categories/ICategory";
import { menuItemAPI } from "./MenuItemAPI";
import { categoryAPI } from "../Categories/CategoryAPI";
import toast from "react-hot-toast";

const emptyMenuItem: IMenuItem = {
  id: undefined,
  name: "",
  price: undefined,
  categoryId: undefined,
  category: {} as ICategory,
};

function MenuItemForm() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [categories, setCategories] = useState<ICategory[]>([]);

  async function loadCategories() {
    setCategories(await categoryAPI.list());
  }

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<IMenuItem>({
    defaultValues: async () => {
      await loadCategories();
      if (!id) {
        return emptyMenuItem;
      }

      return await menuItemAPI.find(Number(id));
    },
  });

  const save: SubmitHandler<IMenuItem> = async (menuItem) => {
    try {
      delete menuItem.category;
      if (!menuItem.id) {
        await menuItemAPI.post(menuItem);
      } else {
        await menuItemAPI.put(menuItem);
      }
    } catch (error: any) {
      toast.error(error.message, { duration: 6000 });
      return;
    }

    toast.success("Successfully saved.");
    navigate("/menuitems");
  };

  return (
    <form className="d-flex flex-wrap w-75 gap-2" onSubmit={handleSubmit(save)}>
      <div className="mb-3 w-75">
        <label htmlFor="name" className="form-label">
          Name
        </label>
        <input
          id="name"
          type="text"
          {...register("name", { required: "Name is required" })}
          className={`form-control ${errors?.name && "is-invalid"}`}
        />
        <div className="invalid-feedback">{errors?.name?.message}</div>
      </div>
      <div className="mb-3 w-25">
        <label htmlFor="price" className="form-label">
          Price
        </label>
        <input
          id="price"
          type="number"
          step="0.01"
          {...register("price", {
            valueAsNumber: true,
            required: "Price is required",
          })}
          className={`form-control ${errors?.price && "is-invalid"}`}
        />
        <div className="invalid-feedback">{errors?.price?.message}</div>
      </div>
      <div className="mb-3 w-50">
        <label htmlFor="categoryId" className="form-label">
          Category
        </label>
        <select
          id="categoryId"
          {...register("categoryId", {
            valueAsNumber: true,
            required: "Category is required",
          })}
          className={`form-select ${errors?.categoryId && "is-invalid"}`}
        >
          <option value="">Select Category...</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        <div className="invalid-feedback">{errors?.categoryId?.message}</div>
      </div>
      <div className="d-flex justify-content-end w-100 mt-4">
        <Link
          to="/menuitems"
          className="btn me-2"
          style={{
            color: "#ff0000",
            borderColor: "#ff0000",
            borderWidth: 1,
            borderStyle: "solid",
          }}
        >
          Cancel
        </Link>
        <button
          type="submit"
          className="btn btn-primary"
          style={{ backgroundColor: "#FF7A00", borderColor: "#FF7A00" }}
        >
          <svg
            className="bi pe-none me-2"
            width={16}
            height={16}
            fill="#FFFFFF"
          >
            <use xlinkHref={`${bootstrapIcons}#save`} />
          </svg>
          Save menu item
        </button>
      </div>
    </form>
  );
}

export default MenuItemForm;
