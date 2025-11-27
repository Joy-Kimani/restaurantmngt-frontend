import React from 'react'
import AdminDashboardLayout from '../../components/AdminDashboardLayout/AdminDashboardLayout'
import { AdminApi } from '../../features/api/AdminApi';

interface Customer {
  user_id: string; 
  first_name: string;
  last_name: string;
  email: string;
  phone_number: string | null; 
  created_at: Date; 
}

const AllCustomers:React.FC = () => {

   const { data: allCustomers, isLoading, isError } = AdminApi.useGetAllCustomersQuery();

   const customers = allCustomers || [];

  return (
    <AdminDashboardLayout>
    <div>
      <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100">
        <table className="w-full text-left border-collapse">
          {/* head */}
          <thead>
            <tr className="bg-gray-50/50">
              <th className="p-4 text-xs font-semibold tracking-wide text-gray-500 uppercase"></th>
              <th className="p-4 text-xs font-semibold tracking-wide text-gray-500 uppercase">First Name</th>
              <th className="p-4 text-xs font-semibold tracking-wide text-gray-500 uppercase">Last Name</th>
              <th className="p-4 text-xs font-semibold tracking-wide text-gray-500 uppercase">Email</th>
              <th className="p-4 text-xs font-semibold tracking-wide text-gray-500 uppercase">Phone Number</th>
              <th className="p-4 text-xs font-semibold tracking-wide text-gray-500 uppercase">Created at</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {customers?.map((customer: Customer) =>(
              <tr key={customer.user_id} className="hover:bg-gray-50 transition-colors" >
              <td className="px-4 text-sm text-gray-500">{customer.first_name}</td>
              <td className="px-4 text-sm text-gray-500">{customer.last_name}</td>
              <td className="px-4 text-sm text-gray-500">{customer.email}</td>
              <td className="px-4 text-sm text-gray-500">{customer.phone_number}</td>
              <td className="px-4 text-sm text-gray-500">{customer.created_at}</td>

              </tr>
            ))}
            {/* row 1 */}
            
              <tr>
              
            </tr>
            
          </tbody>
        </table>
      </div>
      
    </div>
    </AdminDashboardLayout>
  )
}

export default AllCustomers
