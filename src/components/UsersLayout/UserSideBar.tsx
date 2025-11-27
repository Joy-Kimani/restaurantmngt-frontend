import React from 'react'
import { Link, useLocation } from 'react-router'
import { LayoutDashboardIcon, ShoppingBag, User } from 'lucide-react'

const UserSideBar:React.FC = () => {
    const location = useLocation()

    const isActive = (path: string) => location.pathname === path

    const navigationItems = [
        {
            name: 'My Dashboard',
            path: '/dashboard',
            icon: <LayoutDashboardIcon className="w-5 h-5" />
            
        },
        {
            name: 'My Orders',
            path: '/dashboard/my-orders',
            icon: <ShoppingBag className="w-5 h-5" />
        },
        {
            name: 'My Profile',
            path: '/dashboard/user-profile',
            icon: <User className="w-5 h-5" />
        }
    ]
  return (
    <aside className="flex flex-col h-screen w-64 bg-white border-r border-gray-200 shrink-0 sticky top-0">
            {/* Navigation Menu */}
            <nav className="flex-1 flex flex-col gap-1 p-4">
                <div className="mb-2 text-xs font-semibold text-gray-400 uppercase tracking-wider px-3">
                    Menu
                </div>
                
                {navigationItems.map((item) => {
                    const active = isActive(item.path);
                    return (
                        <Link
                            key={item.name}
                            to={item.path}
                            className={`
                                flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group
                                ${active 
                                    ? 'bg-blue-50 text-brown-600 font-medium shadow-sm' 
                                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                }
                            `}
                        >
                           
                            <span className={`${active ? 'text-brown-600' : 'text-gray-400 group-hover:text-gray-600'}`}>
                                {item.icon}
                            </span>
                            <span className="text-sm">{item.name}</span>
                        </Link>
                    )
                })}
            </nav>

           
           
        </aside>
    )
}

export default UserSideBar
