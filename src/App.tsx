import {createBrowserRouter,RouterProvider,} from "react-router";
import About from "./pages/About";
import Meals from "./pages/Meals";
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Users/Dashboard";
import AdminDashboard from "./pages/Admin/AdminDashboard";
import Orders from "./pages/Users/Orders";
import UserProfile from "./pages/Users/UserProfile";
import AllOrders from "./pages/Admin/AllOrders";
import AllMenuItems from "./pages/Admin/AllMenuItems";
import AllCustomers from "./pages/Admin/AllCustomers";
import AllRestaurants from "./pages/Admin/AllRestaurants";
import Analytics from "./pages/Admin/Analytics";
import Cart from "./pages/Cart";

function App() {
  const router = createBrowserRouter([
    {
      //default route
      path:'/',
      element:<Home />
    },
    {
      path:'/meals',
      element:<Meals />
    },
    {
      path:'/about',
      element:<About />
    },
    {
      path:'/contact',
      element:<Contact />
    },
    {
      path:'/register',
      element:<Register />
    },
    {
      path:'/login',
      element:<Login />
    },

    {
      path:'/dashboard',
      element:<Dashboard/>
    },
        {
      path: '/dashboard/my-orders',
      element: <Orders />
    },
     {
      path: '/dashboard/user-profile',
      element: <UserProfile />
    },
    {
      path:'/admin-dashboard',
      element:<AdminDashboard />
    },
    {
      path: '/admin-dashboard/all-orders',
      element: <AllOrders />
    },
    {
      path: '/admin-dashboard/all-menu-items',
      element: <AllMenuItems />
    },
    {
      path: '/admin-dashboard/all-customers',
      element: <AllCustomers />
    },
    {
      path: '/admin-dashboard/all-restaurants',
      element: <AllRestaurants />
    },
    {
      path: '/admin-dashboard/analytics',
      element: <Analytics />
    },
    {
      path: "/cart",
      element:<Cart />
    }  
  ])

  return (
    <RouterProvider router={router} />
  )
}

export default App
