import React from 'react'
import AdminSideNav from './AdminSideNav'
import Navbar from '../Navbar'
import Footer from '../Footer'


interface DashboardLayoutProps {
    children: React.ReactNode
}

const AdminDashboardLayout:React.FC<DashboardLayoutProps>  = ({children}) => {
  return (
    <div>
      {/* top */}
      <Navbar/>
      <div>
        <main className='flex'>
        <AdminSideNav/>
        {/* main content */}
        
            <div>
                {children}
            </div>
        </main>
      </div>
      {/* bottom */}
      <div>
        <Footer/>
      </div>
    </div>
  )
}

export default AdminDashboardLayout
