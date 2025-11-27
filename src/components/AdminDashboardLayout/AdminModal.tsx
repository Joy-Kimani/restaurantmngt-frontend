import React, { useState, useEffect } from "react";

interface MenuItemFormData {
  name: string;
  description: string;
  price: number;
  category_name: string;
}

interface CrudModalProps {
  mode: "add" | "edit" | "delete";
  item?: any;
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: any) => void;
}
const AdminModal:React.FC<CrudModalProps> = ({
  mode,
  item,
  isOpen,
  onClose,
  onSubmit
}) => {
  const [form, setForm] = useState<MenuItemFormData>({
    name: "",
    description: "",
    price: 0,
    category_name: ""
  });

  
  useEffect(() => {
    if (mode === "edit" && item) {
      setForm({
        name: item.name,
        description: item.description,
        price: item.price,
        category_name: item.category_name
      });
    }
  }, [mode, item]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const renderTitle = () => {
    if (mode === "add") return "Add New Menu Item";
    if (mode === "edit") return "Edit Menu Item";
    return "Delete Menu Item";
  };

  const renderContent = () => {
    if (mode === "delete") {
      return (
        <p className="py-4 text-red-600 font-semibold">
          Are you sure you want to delete {item?.name}? This action cannot
          be undone.
        </p>
      );
    }
    return (
      <div className="grid gap-3">
        <input
          name="name"
          type="text"
          className="input input-bordered w-full"
          placeholder="Item Name"
          value={form.name}
          onChange={handleChange}
        />
        <input
          name="description"
          type="text"
          className="input input-bordered w-full"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
        />
        <input
          name="price"
          type="number"
          className="input input-bordered w-full"
          placeholder="Price"
          value={form.price}
          onChange={handleChange}
        />
        <input
          name="category_name"
          type="text"
          className="input input-bordered w-full"
          placeholder="Category"
          value={form.category_name}
          onChange={handleChange}
        />
      </div>
    );
  };

  const handleSubmit = () => {
    if (mode === "add" || mode === "edit") {
      onSubmit(form);
    } else {
      onSubmit({ menu_item_id: item.menu_item_id });
    }
    onClose();
  };

  if (!isOpen) return null;

  return (
    <dialog open className="modal">
      <div className="modal-box">
        <h3 className="font-bold text-xl">{renderTitle()}</h3>
        {renderContent()}

        <div className="modal-action flex justify-between">
          <button className="btn btn-ghost" onClick={onClose}>
            Cancel
          </button>

          <button
            className={`btn ${
              mode === "delete" ? "btn-error" : "btn-primary"
            }`}
            onClick={handleSubmit}
          >
            {mode === "delete" ? "Delete" : "Save"}
          </button>
        </div>
      </div>
    </dialog>
  );
};

export default AdminModal
