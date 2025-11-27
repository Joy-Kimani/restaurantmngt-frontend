import React, { useState, useMemo } from "react";
import AdminDashboardLayout from "../../components/AdminDashboardLayout/AdminDashboardLayout";
import { MenuItemApi } from "../../features/api/MenuItemApi";
import { FaUtensils, FaPlus, FaDollarSign, FaEdit, FaTrash } from "react-icons/fa";
import AdminModal from "../../components/AdminDashboardLayout/AdminModal";


//Stat Card
interface StatCardProps {
  icon: React.ReactNode;
  title: string;
  value: string | number;
  description: string;
  color: string;
}

const StatCard: React.FC<StatCardProps> = ({ icon, title, value, description, color }) => (
  <div className="bg-white p-6 rounded-xl shadow-lg transition duration-300 hover:shadow-xl transform hover:-translate-y-0.5 border border-gray-100">
    <div className="flex items-center justify-between">
      <div className="flex flex-col">
        <span className="text-sm font-medium text-gray-500">{title}</span>
        <span className="text-3xl font-bold text-gray-900 mt-1">{value}</span>
      </div>
      <div className={`p-3 rounded-full ${color} text-white`}>
        {icon}
      </div>
    </div>
    <p className="text-xs text-gray-400 mt-4 pt-4 border-t border-gray-100">{description}</p>
  </div>
);


//Modal Content
const ModalContent = ({ mode, item, onSubmit, onClose }: any) => {
  const isDelete = mode === "delete";

  const [name, setName] = useState(item?.name || "");
  const [price, setPrice] = useState(item?.price?.toString() || "0");

  const modalTitle = isDelete
    ? `Delete Item: ${item?.name}`
    : mode === "edit"
    ? `Edit Item: ${item?.name}`
    : "Add New Menu Item";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (isDelete) {
      onSubmit(item);
    } else {
      onSubmit({
        name,
        price: parseFloat(price),
      });
    }
  };

  // DELETE UI
  if (isDelete) {
    return (
      <form onSubmit={handleSubmit} className="p-4">
        <h3 className="text-xl font-bold mb-4 text-gray-800">{modalTitle}</h3>
        <p className="text-red-500 mb-6">
          Are you sure you want to delete <strong>{item?.name}</strong>? This action cannot be undone.
        </p>

        <div className="mt-6 flex justify-end gap-3">
          <button onClick={onClose} type="button" className="px-4 py-2 bg-gray-200 rounded-lg">
            Cancel
          </button>
          <button type="submit" className="px-4 py-2 bg-red-600 text-white rounded-lg">
            Confirm Delete
          </button>
        </div>
      </form>
    );
  }

  // ADD / EDIT UI
  return (
    <form onSubmit={handleSubmit} className="p-4 space-y-4">
      <h3 className="text-xl font-bold mb-4 text-gray-800">{modalTitle}</h3>

      <div>
        <label className="block text-sm font-medium">Name</label>
        <input
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-1 w-full border rounded p-2"
        />
      </div>

      <div>
        <label className="block text-sm font-medium">Price</label>
        <input
          required
          type="number"
          step="0.01"
          min="0.01"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="mt-1 w-full border rounded p-2"
        />
      </div>

      <div className="mt-6 flex justify-end gap-3">
        <button onClick={onClose} type="button" className="px-4 py-2 bg-gray-200 rounded-lg">
          Cancel
        </button>
        <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg">
          Save Changes
        </button>
      </div>
    </form>
  );
};


// MAIN COMPONENT 
const AllMenuItems: React.FC = () => {
  const { data: menuItems, error, isLoading } = MenuItemApi.useGetAllMenuItemsQuery();

  // CRUD Mutation Hooks
  const [addMenuItem] = MenuItemApi.useAddMenuItemMutation();
  const [updateMenuItem] = MenuItemApi.useUpdateMenuItemMutation();
  const [deleteMenuItem] = MenuItemApi.useDeleteMenuItemMutation();

  // Modal State
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"add" | "edit" | "delete">("add");
  const [selectedItem, setSelectedItem] = useState<any>(null);

  // Search + Filters
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");

  // Derived Stats
  const totalItems = menuItems?.length || 0;

  const { uniqueCategories, } = useMemo(() => {
    const categories = menuItems ? new Set(menuItems.map((i) => i.category_name)) : new Set();
    const totalPrice = menuItems?.reduce((sum, item) => sum + item.price, 0) || 0;

    return {
      uniqueCategories: categories.size,
      // averagePrice: totalItems > 0 ? (totalPrice / totalItems).toFixed(2) : "0.00",
    };
  }, [menuItems, totalItems]);

  // Filtered menu
  const filteredItems = useMemo(() => {
    if (!menuItems) return [];
    return menuItems.filter((item: any) => {
      const matchSearch = item.name.toLowerCase().includes(search.toLowerCase());
      const matchCategory = filterCategory === "All" || item.category_name === filterCategory;
      return matchSearch && matchCategory;
    });
  }, [menuItems, search, filterCategory]);

  // Modal handlers
  const openAdd = () => {
    setModalMode("add");
    setSelectedItem(null);
    setModalOpen(true);
  };

  const openEdit = (item: any) => {
    setModalMode("edit");
    setSelectedItem(item);
    setModalOpen(true);
  };

  const openDelete = (item: any) => {
    setModalMode("delete");
    setSelectedItem(item);
    setModalOpen(true);
  };

  // CRUD Submit Handler
  const handleSubmit = async (data: any) => {
    try {
      if (modalMode === "add") {
        await addMenuItem(data).unwrap();
      } else if (modalMode === "edit") {
        await updateMenuItem({ ...data, menu_item_id: selectedItem.menu_item_id }).unwrap();
      } else if (modalMode === "delete") {
        await deleteMenuItem({ menu_item_id: selectedItem.menu_item_id }).unwrap();
      }

      setModalOpen(false);
    } catch (err) {
      console.error("CRUD Operation Failed:", err);
      alert(`Operation failed: ${JSON.stringify(err)}`);
    }
  };


  return (
    <AdminDashboardLayout>
      <div className="p-6 md:p-10">
        
        {/* HEADER */}
        <header className="mb-8 flex justify-between items-center border-b pb-4">
          <h1 className="text-3xl font-extrabold text-gray-800">Menu Items Overview</h1>
          <button
            onClick={openAdd}
            className="flex items-center bg-blue-600 text-white px-4 py-2 rounded-lg shadow-md hover:bg-blue-700"
          >
            <FaPlus className="mr-2" /> Add New Item
          </button>
        </header>

        {/* STAT CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          <StatCard
            icon={<FaUtensils className="text-2xl" />}
            title="Total Menu Items"
            value={totalItems}
            description="The total number of menu items available."
            color="bg-purple-500"
          />
          <StatCard
            icon={<FaDollarSign className="text-2xl" />}
            title="Mean Price"
            value={'Ksh 1'}
            // value={`Ksh ${totalPrice}`}
            description="Average price across all menu items."
            color="bg-green-500"
          />
          <StatCard
            icon={<FaUtensils className="text-2xl" />}
            title="Categories"
            value={uniqueCategories}
            description="Total distinct menu categories."
            color="bg-yellow-500"
          />
        </div>

        {/* SEARCH + FILTERS */}
        <div className="flex gap-4 mb-6">
          <input
            type="text"
            placeholder="Search by name..."
            className="border p-2 rounded w-1/3"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className="border p-2 rounded"
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
          >
            <option value="All">All Categories</option>
            {[...new Set(menuItems?.map((i) => i.category_name))].map((cat) => (
              <option key={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {/* TABLE */}
        <section className="bg-white p-6 rounded-xl shadow-lg">
          <h2 className="text-2xl font-semibold mb-4 text-gray-700">Current Inventory</h2>

          {isLoading && (
            <div className="py-10 text-center">Loading menu items...</div>
          )}

          {error && (
            <div className="bg-red-200 text-red-700 p-4 rounded">
              Could not load menu items.
            </div>
          )}

          {!isLoading && !error && filteredItems.length === 0 && (
            <p className="text-gray-500 py-6 text-center">No items found.</p>
          )}

          {!isLoading && !error && filteredItems.length > 0 && (
            <div className="overflow-x-auto mt-4">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-100">
                  <tr className="text-gray-700 text-left text-sm font-semibold uppercase tracking-wider">
                    <th className="px-6 py-3">#</th>
                    <th className="px-6 py-3">Name</th>
                    <th className="px-6 py-3">Category</th>
                    <th className="px-6 py-3">Price</th>
                    <th className="px-6 py-3">Description</th>
                    <th className="px-6 py-3">Restaurant ID</th>
                    <th className="px-6 py-3 text-center">Actions</th>
                  </tr>
                </thead>

                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredItems.map((item: any, index: number) => (
                    <tr key={item.menu_item_id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">{index + 1}</td>
                      <td className="px-6 py-4 font-medium text-gray-900">{item.name}</td>
                      <td className="px-6 py-4 text-gray-600">{item.category_name}</td>
                      <td className="px-6 py-4 text-green-600 font-bold">
                        Ksh {item.price.toFixed(2)}
                      </td>
                      <td className="px-6 py-4 text-gray-500 max-w-xs truncate">
                        {item.description}
                      </td>
                      <td className="px-6 py-4 text-gray-500">{item.restaurant_id}</td>

                      <td className="px-6 py-4 text-center">
                        <div className="flex justify-center gap-3">
                          <button
                            onClick={() => openEdit(item)}
                            className="text-blue-600 hover:text-blue-800 p-2 hover:bg-blue-100 rounded-full"
                          >
                            <FaEdit />
                          </button>
                          <button
                            onClick={() => openDelete(item)}
                            className="text-red-600 hover:text-red-800 p-2 hover:bg-red-100 rounded-full"
                          >
                            <FaTrash />
                          </button>
                        </div>
                      </td>

                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* MODAL */}
        <AdminModal isOpen={modalOpen} onClose={() => setModalOpen(false)}>
          <ModalContent
            mode={modalMode}
            item={selectedItem}
            onSubmit={handleSubmit}
            onClose={() => setModalOpen(false)}
          />
        </AdminModal>
      </div>
    </AdminDashboardLayout>
  );
};

export default AllMenuItems;
