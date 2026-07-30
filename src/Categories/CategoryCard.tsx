import Dropdown from "react-bootstrap/Dropdown";
import { Link } from "react-router-dom";
import type { ICategory } from "./ICategory";
import { categoryAPI } from "./CategoryAPI";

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
                await categoryAPI.delete(category.id);
                onRemove(category);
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
