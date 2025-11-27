import React from 'react'
import { Link, useLocation } from 'react-router'
import { BarChart, Clipboard, ShoppingCart, StoreIcon, Users } from 'lucide-react'

const AdminSideNav:React.FC = () => {

  const location = useLocation()

    const isActive = (path: string) => location.pathname === path

    const navigationItems = [
        {
            name: 'Analytics',
            path: '/admin-dashboard',
            icon: <BarChart  />
        },
        {
            name: 'All Orders',
            path: '/admin-dashboard/all-orders',
            icon: <ShoppingCart  />
        },
        {
            name: 'Menu Items',
            path: '/admin-dashboard/all-menu-items',
            icon: <Clipboard  />
        },
        {
            name: 'All Customers',
            path: '/admin-dashboard/all-customers',
            icon: <Users  />
        },
        {
            name:'All Restaurants',
            path: '/admin-dashboard/all-restaurants',
            icon: <StoreIcon />
        }
    ]

  return (
    <div className="w-64 min-h-screen bg-white border-r border-gray-200 p-4 flex flex-col gap-6">
    {/* Sidebar Header */}
    <div className="pb-4 border-b border-gray-200 text-center">
        <h1 className="text-xl font-bold text-emerald-900">Admin Panel</h1>
    </div>

    {/* Navigation Menu */}
    <nav className="flex flex-col gap-3 mt-4">
        {navigationItems.map((item) => (
            <Link
                key={item.name}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-base font-medium text-gray-700 transition-colors duration-200 ease-in-out hover:bg-gray-100 hover:text-gray-900 ${isActive(item.path) ? "active" : ""}`}
            >
                <span className="flex items-center justify-center text-xl">{item.icon}</span>
                {item.name}
            </Link>
        ))}
    </nav>
   </div>

  )
}

export default AdminSideNav
