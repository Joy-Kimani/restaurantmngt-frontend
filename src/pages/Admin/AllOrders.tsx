import React from 'react'
import AdminDashboardLayout from '../../components/AdminDashboardLayout/AdminDashboardLayout'

import { ShoppingBag, AlertCircle, TrendingUp } from 'lucide-react'
import { AdminApi } from '../../features/api/AdminApi'

const AllOrders:React.FC = () => {
  const { data: allOrders, isLoading, isError } = AdminApi.useGetAllOrdersQuery()
  console.log("allOrders",allOrders)
  return (
    <AdminDashboardLayout>
    <div className="min-h-screen bg-base-200/50 p-4 md:p-8">
        <div className="max-w-7xl mx-auto space-y-8">
          
          {/*header*/}
          <div className="flex items-center gap-4">
            <div className="p-3 bg-primary/10 text-primary rounded-2xl ring-1 ring-primary/20">
              <ShoppingBag size={28} />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-base-content">Order Management</h1>
              <p className="text-base-content/60 text-sm mt-1">View and manage your recent purchases</p>
            </div>
          </div>

          {/* <div className="divider"></div> */}

         
          {/*  if isLoading is true */}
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
                <h3 className="font-bold">Error Loading Orders</h3>
                <div className="text-xs">We couldn't fetch your order data. Please try again later.</div>
              </div>
            </div>
          )}

        
          {/*  data (allOrders) */}
          {!isLoading && !isError && allOrders && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/*Total Orders */}
              
              <div className="stats shadow bg-base-100 w-full border border-base-200 overflow-hidden">
                <div className="stat">
                  <div className="stat-figure text-primary">
                    <ShoppingBag size={32} />
                  </div>
                  <div className="stat-title">Total Orders</div>
                  <div className="stat-value text-primary">
                    {allOrders?.length}
                  </div>
                  <div className="stat-desc text-gray-500">Recorded this month</div>
                </div>
              </div>

              {/* Pending */}
              <div className="stats shadow bg-base-100 w-full border border-base-200 hidden md:flex overflow-hidden">
                <div className="stat">
                  <div className="stat-figure text-secondary">
                    <TrendingUp size={32} />
                  </div>
                  <div className="stat-title">Pending Processing</div>
                  <div className="stat-value text-secondary">--</div>
                  <div className="stat-desc">Orders in transit</div>
                </div>
              </div>
            </div>
          )}
          </div>
      </div>
           
    </AdminDashboardLayout>
  )
}

export default AllOrders
