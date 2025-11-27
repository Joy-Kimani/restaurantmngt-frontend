import React from "react";
import { Clipboard, DollarSign, ShoppingCart, Users } from "lucide-react";
import AdminDashboardLayout from "../../components/AdminDashboardLayout/AdminDashboardLayout";

const AdminDashboard: React.FC = () => {
    
    const dashboardData = {
        totalOrders: 312,
        totalRevenue: 20450,
        totalCustomers: 256,
        totalMenuItems: 48,
    };

    const recentOrders = [
        { id: 1, customer: "Kevin Kamau", amount: 52.0, status: "Delivered", time: "3 hours ago" },
        { id: 2, customer: "Aisha Noor", amount: 25.75, status: "Preparing", time: "45 min ago" },
        { id: 3, customer: "Brian Otieno", amount: 84.2, status: "Ready", time: "10 min ago" },
        { id: 4, customer: "Lucy Wambui", amount: 33.99, status: "Delivered", time: "1 hour ago" },
    ];

    const getStatusClass = (status: string) => {
        const baseClasses = "px-3 py-1 rounded-full text-xs font-medium";
        switch (status) {
            case "Delivered": return `${baseClasses} bg-emerald-100 text-emerald-700`;
            case "Preparing": return `${baseClasses} bg-amber-100 text-amber-700`;
            case "Ready": return `${baseClasses} bg-blue-100 text-blue-700`;
            default: return `${baseClasses} bg-gray-100 text-gray-700`;
        }
    };

    return (
        <AdminDashboardLayout>
            <div className="p-6 bg-gray-50 min-h-screen font-sans">
                {/* HEADER */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">Restaurant Dashboard</h1>
                    <p className="text-gray-500 mt-1">Welcome to your admin management overview.</p>
                </div>

                {/* STATS CARDS */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {/* Total Orders */}
                    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-center">
                            <div>
                                <p className="text-sm font-medium text-gray-500">Total Orders</p>
                                <p className="text-2xl font-bold text-gray-900 mt-1">{dashboardData.totalOrders}</p>
                            </div>
                            <div className="p-3 bg-emerald-50 rounded-lg">
                                <ShoppingCart size={24} className="text-emerald-600" />
                            </div>
                        </div>
                    </div>

                    {/* Total Revenue */}
                    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-center">
                            <div>
                                <p className="text-sm font-medium text-gray-500">Total Revenue</p>
                                <p className="text-2xl font-bold text-gray-900 mt-1">${dashboardData.totalRevenue.toLocaleString()}</p>
                            </div>
                            <div className="p-3 bg-orange-50 rounded-lg">
                                <DollarSign size={24} className="text-orange-600" />
                            </div>
                        </div>
                    </div>

                    {/* Total Customers */}
                    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-center">
                            <div>
                                <p className="text-sm font-medium text-gray-500">Total Customers</p>
                                <p className="text-2xl font-bold text-gray-900 mt-1">{dashboardData.totalCustomers}</p>
                            </div>
                            <div className="p-3 bg-blue-50 rounded-lg">
                                <Users size={24} className="text-blue-600" />
                            </div>
                        </div>
                    </div>

                    {/* Menu Items */}
                    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-center">
                            <div>
                                <p className="text-sm font-medium text-gray-500">Menu Items</p>
                                <p className="text-2xl font-bold text-gray-900 mt-1">{dashboardData.totalMenuItems}</p>
                            </div>
                            <div className="p-3 bg-purple-50 rounded-lg">
                                <Clipboard size={24} className="text-purple-600" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* RECENT ORDERS & QUICK ACTIONS GRID */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    
                    {/* RECENT ORDERS (Takes up 2 columns on large screens) */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 lg:col-span-2 flex flex-col">
                        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                            <h2 className="text-lg font-bold text-gray-900">Recent Orders</h2>
                            <button className="text-sm font-medium text-emerald-600 hover:text-emerald-700 transition-colors">
                                View All
                            </button>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-gray-50/50">
                                        <th className="p-4 text-xs font-semibold tracking-wide text-gray-500 uppercase">Customer</th>
                                        <th className="p-4 text-xs font-semibold tracking-wide text-gray-500 uppercase">Amount</th>
                                        <th className="p-4 text-xs font-semibold tracking-wide text-gray-500 uppercase">Status</th>
                                        <th className="p-4 text-xs font-semibold tracking-wide text-gray-500 uppercase">Time</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {recentOrders.map(order => (
                                        <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                                            <td className="p-4 text-sm text-gray-800 font-medium">{order.customer}</td>
                                            <td className="p-4 text-sm text-gray-600 font-semibold">${order.amount.toFixed(2)}</td>
                                            <td className="p-4">
                                                <span className={getStatusClass(order.status)}>
                                                    {order.status}
                                                </span>
                                            </td>
                                            <td className="p-4 text-sm text-gray-500">{order.time}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* QUICK ACTIONS */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 h-fit">
                        <h2 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h2>

                        <div className="grid grid-cols-2 gap-4">
                            <button className="flex flex-col items-center justify-center p-4 border border-gray-200 rounded-xl hover:bg-emerald-50 hover:border-emerald-200 hover:text-emerald-700 transition-all duration-200 group">
                                <span className="text-2xl mb-2 group-hover:scale-110 transition-transform">➕</span>
                                <span className="text-sm font-medium text-gray-600 group-hover:text-emerald-700">Add Item</span>
                            </button>

                            <button className="flex flex-col items-center justify-center p-4 border border-gray-200 rounded-xl hover:bg-orange-50 hover:border-orange-200 hover:text-orange-700 transition-all duration-200 group">
                                <span className="text-2xl mb-2 group-hover:scale-110 transition-transform">🛒</span>
                                <span className="text-sm font-medium text-gray-600 group-hover:text-orange-700">New Order</span>
                            </button>

                            <button className="flex flex-col items-center justify-center p-4 border border-gray-200 rounded-xl hover:bg-blue-50 hover:border-blue-200 hover:text-blue-700 transition-all duration-200 group">
                                <span className="text-2xl mb-2 group-hover:scale-110 transition-transform">📊</span>
                                <span className="text-sm font-medium text-gray-600 group-hover:text-blue-700">Reports</span>
                            </button>

                            <button className="flex flex-col items-center justify-center p-4 border border-gray-200 rounded-xl hover:bg-purple-50 hover:border-purple-200 hover:text-purple-700 transition-all duration-200 group">
                                <span className="text-2xl mb-2 group-hover:scale-110 transition-transform">⚙️</span>
                                <span className="text-sm font-medium text-gray-600 group-hover:text-purple-700">Settings</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </AdminDashboardLayout>
    );
};

export default AdminDashboard;