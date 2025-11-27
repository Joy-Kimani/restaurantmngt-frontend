import React from 'react';
import AdminDashboardLayout from '../../components/AdminDashboardLayout/AdminDashboardLayout';
import { AdminApi} from '../../features/api/AdminApi';
import { AlertCircle, ShoppingBag } from 'lucide-react'; 

const getStatusClass = (status: string): string => {
    switch (status) {
        case 'Open':
            return 'badge badge-success';
        case 'Closed':
            return 'badge badge-error';
        default:
            return 'badge badge-info';
    }
};

interface Restaurant {
  restaurant_id: string;
  owner_id: string; 
  address: string; 
  phone_number: string | null; 
  created_at: Date; 
  owner_name: string | null; 
}

const AllRestaurants: React.FC = () => {

    const { data: allRestaurants, isLoading, isError } = AdminApi.useGetAllRestaurantsQuery();

    const restaurants = allRestaurants || [];

    console.log("allRests", allRestaurants)

    return (
        <AdminDashboardLayout>
          <div className=''>
                            {isLoading && (
                    <div className="stats shadow w-full bg-base-100 overflow-hidden">
                        <div className="stat">
                            <div className="stat-figure text-secondary">
                                <div className="skeleton w-10 h-10 rounded-full"></div>
                            </div>
                            <div className="stat-title"><div className="skeleton h-4 w-32"></div></div>
                            <div className="stat-value"><div className="skeleton h-8 w-20 mt-2"></div></div>
                            <div className="stat-desc"><div className="skeleton h-3 w-24 mt-2"></div></div>
                        </div>
                    </div>
                )}


                {/*if isError is true*/}
                {isError && (
                    <div role="alert" className="alert alert-error shadow-lg">
                        <AlertCircle className="stroke-current shrink-0 h-6 w-6" />
                        <div>
                            <h3 className="font-bold">Error Loading Restaurants</h3>
                            <div className="text-xs">We couldn't fetch the restaurant data. Please try again later.</div>
                        </div>
                    </div>
                )}


                {/* data (allRestaurants) */}
              
                {!isLoading && !isError && restaurants.length > 0 && ( 
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                        {/*Total Restaurants */}

                        <div className="stats shadow bg-base-100 w-full border border-base-200 overflow-hidden">
                            <div className="stat">
                                <div className="stat-figure text-primary">
                                    <ShoppingBag size={32} />
                                </div>
                                <div className="stat-title">Total Restaurants</div> 
                                <div className="stat-value text-primary">
                                    {restaurants.length}
                                </div>
                                <div className="stat-desc text-gray-500">Registered this month</div> 
                            </div>
                        </div>

                    </div>
                )}

                {/* {table} */}
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-50/50">
                            <th className="p-4 text-xs font-semibold tracking-wide text-gray-500 uppercase">Restaurant Name</th> 
                            <th className="p-4 text-xs font-semibold tracking-wide text-gray-500 uppercase">Address</th>      
                            <th className="p-4 text-xs font-semibold tracking-wide text-gray-500 uppercase">City</th>
                            <th className="p-4 text-xs font-semibold tracking-wide text-gray-500 uppercase">Phone Number</th> 
                            <th className="p-4 text-xs font-semibold tracking-wide text-gray-500 uppercase">Cuisine Type</th>       
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {restaurants?.map((restaurant:Restaurant) =>( 
                            <tr key={restaurant.restaurant_id} className="hover:bg-gray-50 transition-colors" >
                            
                               <td  
                               className="px-4 text-sm text-gray-500">
                                   {restaurant.owner_id}
                                  </td> 
                               
                                <td className="px-4 text-sm text-gray-500 ">{restaurant.owner_name}</td> 
                                <td className="px-2">
                                    
                                    <span>
                                        {restaurant.address}
                                    </span>
                                </td> 
                               
                                 <td className="px-4 text-sm text-gray-500">{restaurant.phone_number}</td>
                                <td className="px-4 text-sm text-gray-500">{restaurant.created_at}</td> 
                            </tr>
                        ))}
                    </tbody>
                </table>

                {/* if isLoading is true */}

            </div>
            </div>
        </AdminDashboardLayout>
    );
};

export default AllRestaurants;
