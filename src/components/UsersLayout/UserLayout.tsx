import React from 'react'
import Navbar from '../Navbar'
import UserSideBar from './UserSideBar'
import Footer from '../Footer'

interface DashboardLayoutProps {
    children: React.ReactNode
}

const UserLayout:React.FC<DashboardLayoutProps> = ({children}) => {
  return (
    <div>
      <Navbar />

      <div className='flex '>
        <UserSideBar />
        <main>
          <div> 
            {children}
          </div>
        </main>
      </div>

      <div>
        <Footer />
      </div>
    </div>
  )
}

export default UserLayout
