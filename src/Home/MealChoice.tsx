import React from 'react'
import './MealChoice.css'

interface TopChoiceMeal {
    menu_item_id: number;
    name: string;
    description: string;
    category_name?: string;
    price: number;
    menuitemimage_url: string;
    is_available: boolean;
}

const TopChoiceMeals: TopChoiceMeal[] = [
  {
    menu_item_id: 1,
    name: "Grilled Chicken Deluxe",
    description: "Tender marinated chicken breast grilled to perfection, served with roasted vegetables and garlic butter sauce.",
    category_name: "Main Course",
    price: 850,
    menuitemimage_url: "https://images.unsplash.com/photo-1704007573697-6a516da421ec?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=870",
    is_available: true,
  },
  {
    menu_item_id: 2,
    name: "Beef Steak & Fries",
    description: "Juicy sirloin steak served with golden fries, sautéed onions, and a side of creamy mushroom sauce.",
    category_name: "Main Course",
    price: 1100,
    menuitemimage_url: "https://images.unsplash.com/photo-1746214093457-2305c2f8605e?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8QmVlZiUyMFN0ZWFrJTIwJTI2JTIwRnJpZXN8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=500",
    is_available: true,
  },
  {
    menu_item_id: 3,
    name: "Spaghetti Bolognese",
    description: "Classic Italian pasta tossed in rich beef and tomato sauce, topped with Parmesan cheese and basil.",
    category_name: "Pasta",
    price: 750,
    menuitemimage_url: "https://images.unsplash.com/photo-1598866594230-a7c12756260f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1416",
    is_available: true,
  },
  {
    menu_item_id: 4,
    name: "Vegetarian Buddha Bowl",
    description: "A vibrant mix of quinoa, roasted chickpeas, avocado, sweet potatoes, and tahini dressing.",
    category_name: "Vegetarian",
    price: 690,
    menuitemimage_url: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800",
    is_available: true,
  },
  {
    menu_item_id: 5,
    name: "Seafood Platter",
    description: "An ocean-inspired feast of grilled prawns, calamari, and fish fillet served with lemon butter sauce.",
    category_name: "Seafood",
    price: 1350,
    menuitemimage_url: "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&q=80&w=800",
    is_available: false,
  },
  {
    menu_item_id: 6,
    name: "Cheesy Margherita Pizza",
    description: "Fresh mozzarella, basil, and tomato sauce baked on a crispy crust — simple and delicious.",
    category_name: "Pizza",
    price: 950,
    menuitemimage_url: "https://images.unsplash.com/photo-1527133256227-fc3549f55332?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fENoZWVzeSUyME1hcmdoZXJpdGElMjBQaXp6YXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=500",
    is_available: true,
  },
  {
    menu_item_id: 7,
    name: "Chocolate Lava Cake",
    description: "Rich molten chocolate cake served warm with vanilla ice cream and caramel drizzle.",
    category_name: "Dessert",
    price: 550,
    menuitemimage_url: "https://images.unsplash.com/photo-1617305855058-336d24456869?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bGF2YSUyMGNha2V8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=500",
    is_available: true,
  },
  {
    menu_item_id: 8,
    name: "Iced Caramel Macchiato",
    description: "Smooth espresso layered with milk, ice, and a swirl of caramel syrup for a refreshing treat.",
    category_name: "Beverages",
    price: 480,
    menuitemimage_url: "https://images.unsplash.com/photo-1662047102608-a6f2e492411f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8SWNlZCUyMENhcmFtZWwlMjBNYWNjaGlhdG98ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=500",
    is_available: true,
  },
];


const MealChoice:React.FC = () => {
  return (
            <section className="top-meals">
            <div className="container">
                <h2 className="section-title">Our Top Choice Meals</h2>
                <p className="section-subtitle">
                    Discover our most loved dishes, carefully crafted with fresh ingredients and authentic flavors
                </p>

                <div className="meals-grid">
                    {TopChoiceMeals.map((meal) => (
                        <div key={meal.menu_item_id} className="meal-card">
                            <div className="meal-image">
                                <img src={meal.menuitemimage_url} alt={meal.name} />
                                <div className="meal-category">{meal.category_name}</div>
                            </div>

                            <div className="meal-content">
                                <h3 className="meal-name">{meal.name}</h3>
                                <p className="meal-description">{meal.description}</p>

                                <div className="meal-footer">
                                    <div className="meal-price">${meal.price}</div>
                                    <button className="order-btn">Order Now</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
  )
}

export default MealChoice
