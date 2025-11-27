import React from 'react'
import { DollarSign, HardDriveDownload, Heart, ShoppingCart, ArrowRight, Star } from 'lucide-react'
import { Link } from 'react-router'
import UserLayout from '../../components/UsersLayout/UserLayout'
import { OrderItemsApi } from '../../features/api/OrdersApi';
import { useSelector } from 'react-redux';


interface FavoriteItems {
    id:number;
    name:string;
    price:number;
    image:string;
    orders:number;
}

interface RecentOrders {
    message: string
    order_id:number;
    restaurant_id:number;
    customer_id: number;
    order_type: string;
    total_amount:number;
    status:string;
    created_at: string
}

export interface RecentOrderCard {
  id: number;
  restaurant: string;
  amount: number;
  rawStatus: string;
  status: string;
  date: string;
  rating: number;
}



const Dashboard:React.FC = () => {

    const user_id = Number(localStorage.getItem("user_id"));

     // Fetching Data
      //const { data: allFavourites = [], isLoading, isError } = OrderItemsApi.useGetFavouritesQuery({user_id })

      const { data: allFavourites = [], isLoading, isError } = user_id ? OrderItemsApi.useGetFavouritesQuery({ user_id }): { data: [] };
      console.log("allFavourites",allFavourites)

      const favoriteItems: FavoriteItems[] = allFavourites || [];

      const { data: recentOrdersData, isLoading: ordersLoading, isError: ordersError } = OrderItemsApi.useGetRecentOrdersByCustomerIdQuery({ user_id });

    const recentOrders: RecentOrderCard[] = (recentOrdersData || []).map(o => ({
    id: o.order_id,
    restaurant: String(o.restaurant_id),
    amount: o.total_amount,
    rawStatus: o.status,
    status: o.status === "pending" ? "Pending Payment" : o.status,
    date: new Date(o.created_at).toDateString(),
    rating: 0

    }));


      
      console.log("recent orders:", recentOrders);

      const totalOrders = recentOrders.length;

      const totalSpent = recentOrders.reduce((sum, order) => sum + (order.amount || 0), 0);
      
      const loyaltyPoints = totalSpent * 0.1; // they get 10% of their total as loyalty points
      
      const favoriteItemsCount = favoriteItems.length
      
      const userStats = {
            totalOrders,
            favoriteItems: favoriteItemsCount,
            totalSpent: totalSpent.toFixed(2),
            loyaltyPoints: Math.floor(loyaltyPoints)
        };


    const getStatusClass = (status: string) => {
    switch (status.toLowerCase()) {
        case "delivered": return "badge badge-success";
        case "in transit": return "badge badge-info";
        case "preparing": return "badge badge-warning";
        case "cancelled": return "badge badge-error";
        case "pending": return "badge badge-neutral"; 
        default: return "badge badge-neutral";
    }
   };


    const renderStars = (rating:number) => {
        return Array.from({ length:5 }, (_, i) => (
            <svg
                key={i}
                className={`star-icon ${i < rating ? "star-filled" : "star-empty"}`}
                viewBox="0 0 20 20"
            >

            </svg>
        ))

      };

     
      return(
            <UserLayout>
            <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-8">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                            Welcome back, Valued Customer!
                        </h1>
                        <p className="text-gray-500 mt-1">Here's your dining journey summary.</p>
                    </div>
                    <div className="hidden md:block text-sm font-medium text-gray-500 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100">
                        {new Date().toDateString()}
                    </div>
                </div>
{/* 
                {recentOrders.status === "Pending Payment" && (
                     <button className="px-4 py-2 text-sm font-medium text-white bg-orange-600 hover:bg-orange-700 rounded-lg transition">
                         Pay Now
                     </button>

                 )} */}
                {recentOrders.some(o => o.status === "Pending Payment") && (
                    <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-xl flex justify-between items-center">
                        <div>
                            <p className="text-yellow-700 font-semibold">You have a pending payment</p>
                            <p className="text-gray-600 text-sm">Complete your payment to confirm your order.</p>
                        </div>
                
                        <button className="px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700">
                            Pay Now
                        </button>
                    </div>
                )}
                
                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {/* Card 1 */}
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-sm font-medium text-gray-500">My Orders</p>
                                <h3 className="text-3xl font-bold text-gray-900 mt-2">{userStats.totalOrders}</h3>
                                <span className="inline-flex items-center mt-2 px-2 py-1 rounded bg-green-50 text-xs font-medium text-green-700">
                                    {recentOrders.length}
                                </span>
                            </div>
                            <div className="p-3 bg-emerald-100 text-emerald-600 rounded-xl">
                                <ShoppingCart size={24} />
                            </div>
                        </div>
                    </div>

                    {/* Card 2 */}
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-sm font-medium text-gray-500">Total Spent</p>
                                <h3 className="text-3xl font-bold text-gray-900 mt-2">${userStats.totalSpent}</h3>
                                <span className="inline-flex items-center mt-2 px-2 py-1 rounded bg-gray-50 text-xs font-medium text-gray-600">
                                    This year
                                </span>
                            </div>
                            <div className="p-3 bg-orange-100 text-orange-600 rounded-xl">
                                <DollarSign size={24} />
                            </div>
                        </div>
                    </div>

                    {/* Card 3 */}
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-sm font-medium text-gray-500">Loyalty Points</p>
                                <h3 className="text-3xl font-bold text-gray-900 mt-2">{userStats.loyaltyPoints}</h3>
                                <span className="inline-flex items-center mt-2 px-2 py-1 rounded bg-purple-50 text-xs font-medium text-purple-700">
                                    +{recentOrders.length}
                                </span>
                            </div>
                            <div className="p-3 bg-purple-100 text-purple-600 rounded-xl">
                                <Star size={24} />
                            </div>
                        </div>
                    </div>

                    {/* Card 4 */}
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-sm font-medium text-gray-500">Favorite Items</p>
                                <h3 className="text-3xl font-bold text-gray-900 mt-2">{userStats.favoriteItems}</h3>
                                <span className="inline-flex items-center mt-2 px-2 py-1 rounded bg-pink-50 text-xs font-medium text-pink-700">
                                    Saved items
                                </span>
                            </div>
                            <div className="p-3 bg-pink-100 text-pink-600 rounded-xl">
                                <Heart size={24} />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Recent Orders */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                        <h2 className="text-lg font-bold text-gray-900">My Recent Orders</h2>
                        <Link to="/dashboard/my-orders" className="text-sm font-semibold text-orange-600 hover:text-orange-700 flex items-center gap-1">
                            View All <ArrowRight size={16} />
                        </Link>
                    </div>

                    <div className="divide-y divide-gray-50">
                        {ordersLoading ? (
                            <div className="p-12 text-center text-gray-500">
                                Loading recent orders...
                            </div>
                        ) : ordersError ? (
                            <div className="p-12 text-center text-red-500">
                                Failed to load recent orders.
                            </div>
                        ) : !recentOrders || recentOrders.length === 0 ? (
                            <div className="p-12 flex flex-col items-center justify-center text-gray-400 text-center">
                                <HardDriveDownload size={48} strokeWidth={1.5} className="mb-4" />
                                <p>You have no recent orders. Start exploring our menu!</p>
                            </div>
                        ) : (
                            recentOrders.map(order => (
                                <div
                                    className="p-6 hover:bg-gray-50 transition-colors flex flex-col sm:flex-row justify-between sm:items-center gap-4"
                                    key={order.id}
                                >
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-1">
                                            {/* <h3 className="font-semibold text-gray-900">{order.items}</h3> */}
                                            <span
                                                className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusClass(order.status)}`}
                                            >
                                                {order.status}
                                            </span>
                                        </div>
                        
                                        <p className="text-sm text-gray-500 flex items-center gap-2">
                                            {order.restaurant} • <span className="text-gray-400">{order.date}</span>
                                        </p>
                        
                                        {order.rating > 0 && (
                                            <div className="mt-2">{renderStars(order.rating)}</div>
                                        )}
                                    </div>
                        
                                    <div className="flex items-center justify-between sm:justify-end gap-4 min-w-[140px]">
                                        <p className="font-bold text-gray-900 text-lg">${order.amount}</p>
                                        {order.status === "Delivered" && order.rating === 0 && (
                                            <button className="px-4 py-2 text-sm font-medium text-amber-700 bg-amber-50 hover:bg-amber-100 rounded-lg transition-colors">
                                                Rate
                                            </button>
                                        )}
                                    </div>
                                </div>
                            ))
                        )}

                    </div>
                </div>

                {/* Favorite Items */}
                <div>
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-bold text-gray-900">Your Favorite Items</h2>
                        <Link to="/meals" className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                            Browse Menu
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                       {isLoading ? (
                           <div className="col-span-full p-12 text-center text-gray-500">
                               Loading favourites...
                           </div>
                       ) : isError ? (
                           <div className="col-span-full p-12 text-center text-red-500">
                               Failed to load favourites.
                           </div>
                       ) : favoriteItems.length === 0 ? (
                           <div className="col-span-full p-12 bg-white rounded-2xl border border-gray-100 flex flex-col items-center justify-center text-gray-400 text-center">
                               <Heart size={48} className="mb-4" />
                               <p>You have no favorite items yet.</p>
                           </div>
                       ) : (
                           favoriteItems.map(item => (
                               <div
                                   key={item.id}
                                   className="group bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                               >
                                   <div className="flex flex-col items-center text-center">
                                       <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center text-4xl mb-4 group-hover:scale-110 transition-transform">
                                           {item.image}
                                       </div>
                       
                                       <h3 className="font-bold text-gray-900 mb-1">{item.name}</h3>
                                       <p className="text-sm text-gray-500 mb-3">Ordered {item.orders} times</p>
                       
                                       <div className="flex items-center justify-between w-full mt-2">
                                           <p className="font-bold text-lg text-gray-900">${item.price}</p>
                       
                                           <button className="p-2 rounded-full bg-orange-50 text-orange-600 hover:bg-orange-600 hover:text-white transition-colors">
                                               <ShoppingCart size={18} />
                                           </button>
                                       </div>
                                   </div>
                               </div>
                           ))
                       )}  
                    </div>
                </div>
            </div>
        </UserLayout>
    )
}

export default Dashboard
