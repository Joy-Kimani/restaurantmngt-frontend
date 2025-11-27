import React from 'react'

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
    menuitemimage_url: "https://images.unsplash.com/photo-1604908177446-3d3c507aa8ba?auto=format&fit=crop&q=80&w=800",
    is_available: true,
  },
  {
    menu_item_id: 2,
    name: "Beef Steak & Fries",
    description: "Juicy sirloin steak served with golden fries, sautéed onions, and a side of creamy mushroom sauce.",
    category_name: "Main Course",
    price: 1100,
    menuitemimage_url: "https://images.unsplash.com/photo-1617196034796-73a2f1e4b3a5?auto=format&fit=crop&q=80&w=800",
    is_available: true,
  },
  {
    menu_item_id: 3,
    name: "Spaghetti Bolognese",
    description: "Classic Italian pasta tossed in rich beef and tomato sauce, topped with Parmesan cheese and basil.",
    category_name: "Pasta",
    price: 750,
    menuitemimage_url: "https://images.unsplash.com/photo-1603133872878-684f6b6d3d6e?auto=format&fit=crop&q=80&w=800",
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
    menuitemimage_url: "https://images.unsplash.com/photo-1601924638867-3ec4c5f4bafc?auto=format&fit=crop&q=80&w=800",
    is_available: true,
  },
  {
    menu_item_id: 7,
    name: "Chocolate Lava Cake",
    description: "Rich molten chocolate cake served warm with vanilla ice cream and caramel drizzle.",
    category_name: "Dessert",
    price: 550,
    menuitemimage_url: "https://images.unsplash.com/photo-1606851091865-4d31c160cc1f?auto=format&fit=crop&q=80&w=800",
    is_available: true,
  },
  {
    menu_item_id: 8,
    name: "Iced Caramel Macchiato",
    description: "Smooth espresso layered with milk, ice, and a swirl of caramel syrup for a refreshing treat.",
    category_name: "Beverages",
    price: 480,
    menuitemimage_url: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&q=80&w=800",
    is_available: true,
  },
]

const TheMeals:React.FC = () => {
  return (
    <div>
      
    </div>
  )
}

export default TheMeals
