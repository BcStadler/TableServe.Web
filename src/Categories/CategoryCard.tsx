import Dropdown from "react-bootstrap/Dropdown";
import { Link } from "react-router-dom";
import { ICategory } from "./ICategory";
import { categoryAPI } from "./CategoryAPI";
import toast from "react-hot-toast";

interface ICategoryCardProps {
  category: ICategory;
  onRemove: (category: ICategory) => void;
}

function CategoryCard({ category, onRemove }: ICategoryCardProps) {
  return (
    <div className="card p-4 position-relative" style={{ width: "23rem" }}>
      <Dropdown className="position-absolute top-0 end-0 mt-2 me-2" align="end">
        <Dropdown.Toggle
          className="btn btn-link text-body border-0 p-1 dropdown-toggle-no-caret"
          aria-label={`Open actions for ${category.name}`}
          style={{ textDecoration: "none" }}
        >
          <i
            className="bi bi-three-dots-vertical pe-none fs-5"
            aria-hidden="true"
          />
        </Dropdown.Toggle>
        <Dropdown.Menu>
          <Dropdown.Item as={Link} to={`/categories/detail/${category.id}`}>
            View
          </Dropdown.Item>
          <Dropdown.Item as={Link} to={`/categories/edit/${category.id}`}>
            Edit
          </Dropdown.Item>
          <Dropdown.Item
            as="a"
            href="#"
            onClick={async (event) => {
              event.preventDefault();
              if (confirm("Delete this category?") && category.id) {
                try {
                  await categoryAPI.delete(category.id);
                  onRemove(category);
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

      <div className="d-flex flex-column gap-2">
        <span className="fs-4 fw-medium">{category.name}</span>
        <span className="text-secondary">Sort Order: {category.sortOrder}</span>
      </div>
    </div>
  );
}

export default CategoryCard;
