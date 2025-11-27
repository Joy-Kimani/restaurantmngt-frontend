import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./Meals.css";
import { MenuItemApi } from "../features/api/MenuItemApi";
import { AlertCircle } from "lucide-react";
import { useSelector } from "react-redux";
import type { RootState } from "../store/store";
import { Link } from "react-router";
import { useDispatch } from "react-redux";
import { addToCart, type CartItem } from "../features/slice/CartSlice";
import { Toaster } from "sonner";

// interface MenuItem {
//   menu_item_id: number;
//   name: string;
//   description: string;
//   category_name?: string;
//   price: number;
//   menuitemimage_url: string;
//   is_available: boolean;
//   rating?: number;
//   prep_time?: string;
// }

// const MealsData: MenuItem[] = [
//   {
//     menu_item_id: 1,
//     name: "Classic Burger",
//     description: "Juicy beef patty with melted cheese, lettuce, tomato, and house sauce.",
//     category_name: "Burgers",
//     price: 850,
//     menuitemimage_url: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=800",
//     is_available: true,
//     rating: 4.8,
//     prep_time: "15 mins",
//   },
//   {
//     menu_item_id: 2,
//     name: "Pepperoni Pizza",
//     description: "Thin crust pizza topped with mozzarella, pepperoni, and tomato sauce.",
//     category_name: "Pizza",
//     price: 1100,
//     menuitemimage_url: "https://images.unsplash.com/photo-1594007654729-407eedc4be65?auto=format&fit=crop&q=80&w=800",
//     is_available: true,
//     rating: 4.7,
//     prep_time: "20 mins",
//   },
//   {
//     menu_item_id: 3,
//     name: "Vegan Salad Bowl",
//     description: "Fresh greens, avocado, cherry tomatoes, chickpeas, and balsamic dressing.",
//     category_name: "Salads",
//     price: 650,
//     menuitemimage_url: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800",
//     is_available: true,
//     rating: 4.5,
//     prep_time: "10 mins",
//   },
//   {
//     menu_item_id: 4,
//     name: "Grilled Salmon",
//     description: "Perfectly seared salmon fillet with lemon butter and garlic mash.",
//     category_name: "Seafood",
//     price: 1450,
//     menuitemimage_url: "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&q=80&w=800",
//     is_available: false,
//     rating: 4.9,
//     prep_time: "25 mins",
//   },
//   {
//     menu_item_id: 5,
//     name: "Chicken Alfredo Pasta",
//     description: "Creamy fettuccine tossed with grilled chicken and parmesan cheese.",
//     category_name: "Pasta",
//     price: 950,
//     menuitemimage_url: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Q2hpY2tlbiUyMEFsZnJlZG8lMjBQYXN0YXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=500",
//     is_available: true,
//     rating: 4.6,
//     prep_time: "18 mins",
//   },
//   {
//     menu_item_id: 6,
//     name: "Chocolate Brownie Sundae",
//     description: "Warm brownie with vanilla ice cream and chocolate drizzle.",
//     category_name: "Desserts",
//     price: 500,
//     menuitemimage_url: "https://images.unsplash.com/photo-1648857529887-28d03f6774ea?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=387",
//     is_available: true,
//     rating: 4.9,
//     prep_time: "8 mins",
//   },
// ];


interface MenuItem {
  menu_item_id: number;
  name: string;
  description: string;
  category_name?: string;
  price: number;
  menuitemimage_url: string;
  is_available: boolean;
  rating?: number;
  prep_time?: string;
}

const Meals: React.FC = () => {
  const { data: menuItems, isError, isLoading } = MenuItemApi.useGetAllMenuItemsQuery();
  const { isAuthenticated, user } = useSelector((state: RootState) => state.authSlice);
  const dispatch = useDispatch();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("name");
  const [showAvailableOnly, setShowAvailableOnly] = useState(false);

  // Safe default to prevent undefined errors
  const allMenuItems: MenuItem[] = menuItems ?? [];

  const handleAddToCart = (meal: MenuItem) => {
  if (!isAuthenticated || !user) return;

  const cartItem: CartItem = {
    menu_item_id: meal.menu_item_id,
    name: meal.name,
    price: meal.price,
    image: meal.menuitemimage_url,
    quantity: 1,
  };
  dispatch(addToCart(cartItem));
  alert(`${meal.name} has been added to the cart. Proceed to checkout when you're ready`)
};


  const renderActionButton = (meal: MenuItem) => {
    if (!meal.is_available) {
      return (
        <button className="order-btn disabled" disabled>
          Unavailable
        </button>
      );
    }

    if (isAuthenticated) {
      return (
        <button
          onClick={() => handleAddToCart(meal)}
          className="btn btn-primary"
          
        >
          Add to Cart
        </button>
      );
    }

    return (
      <Link to="/signin" className="order-btn signin-btn">
        Sign In to Order
      </Link>
    );
  };

  const categories = ["All", ...Array.from(new Set(allMenuItems.map((meal) => meal.category_name).filter(Boolean)))];

  const filteredMeals = allMenuItems
    .filter((meal) => {
      const matchesSearch =
        meal.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        meal.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === "All" || meal.category_name === selectedCategory;
      const matchesAvailability = !showAvailableOnly || meal.is_available;
      return matchesSearch && matchesCategory && matchesAvailability;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return a.price - b.price;
        case "price-high":
          return b.price - a.price;
        case "rating":
          return (b.rating || 0) - (a.rating || 0);
        default:
          return a.name.localeCompare(b.name);
      }
    });

  return (
    <>
      <Navbar />
      <Toaster />
      <div className="meals-page">
        <header className="meals-hero">
          <h1>Explore Our Meals</h1>
          <p>Freshly made, flavor-packed, and crafted just for you.</p>
          {isAuthenticated && (
            <p className="welcome-message">
              Welcome back, <strong>{user?.first_name || 'Customer'}</strong>! Ready to place your order?
            </p>
          )}
        </header>

        {/* Filters */}
        <div className="filters">
          <input
            type="text"
            placeholder="Search meals..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
            {categories.map((cat) => (
              <option key={cat}>{cat}</option>
            ))}
          </select>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="name">Sort by Name</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Rating</option>
          </select>
          <label className="availability-toggle">
            <input
              type="checkbox"
              checked={showAvailableOnly}
              onChange={() => setShowAvailableOnly(!showAvailableOnly)}
            />
            Available only
          </label>
        </div>

        {/* Loading/Error */}
        {isLoading && <p>Loading menu...</p>}
        {isError && (
          <div role="alert" className="alert alert-error shadow-lg">
            <AlertCircle className="stroke-current shrink-0 h-6 w-6" />
            <div>
              <h3 className="font-bold">Error Loading Menu</h3>
              <div className="text-xs">We couldn't fetch the Menu. Please try again later.</div>
            </div>
          </div>
        )}

        {/* Meals Grid */}
        <div className="meals-grid">
          {filteredMeals.length > 0 ? (
            filteredMeals.map((meal) => (
              <div key={meal.menu_item_id} className="meal-card">
                <div className="meal-image">
                  <img src={meal.menuitemimage_url} alt={meal.name} />
                  {!meal.is_available && <span className="unavailable">Out of Stock</span>}
                </div>

                <div className="meal-info">
                  <h3>{meal.name}</h3>
                  <p>{meal.description}</p>
                  <div className="meal-meta">
                    <span>⭐ {meal.rating}</span>
                    <span>{meal.prep_time}</span>
                  </div>
                  <div className="meal-footer">
                    <span className="price">Ksh {meal.price}</span>
                    {renderActionButton(meal)}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="no-results">No meals match your search.</p>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Meals;
