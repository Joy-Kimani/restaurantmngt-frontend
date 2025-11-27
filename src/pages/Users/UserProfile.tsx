import React from 'react'
import UserLayout from '../../components/UsersLayout/UserLayout'
import UserActionPopups from '../../components/UsersLayout/UserActionPopups'



const UserProfile:React.FC = () => {

    // const {data: customer, isLoading, isError} = 

  return (
    <div className='flex flex-row'>
    <UserLayout>
    <div className="bg-white w-[375px] h-[812px] rounded-[20px] shadow-2xl overflow-hidden flex flex-col relative ">
        {/* <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-40 h-6 bg-gray-900 rounded-b-xl z-20"></div> */}

        <div className="flex-1 overflow-y-auto no-scrollbar p-6 pt-12">
            
            <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 rounded-2xl bg-purple-100 overflow-hidden">
                    {/* <img src="https://i.pravatar.cc/150?u=william" alt="User" className="w-full h-full object-cover"> */}
                </div>
                <div>
                    <h2 className="text-lg font-bold text-gray-800">William John Malik</h2>
                </div>
            </div>

            <div className="space-y-2">
                <a href="#" className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition group">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-indigo-900 shadow-sm group-hover:shadow-md">
                            <i className="fa-solid fa-user"></i>
                        </div>
                        <span className="font-medium text-gray-500">Personal Data</span>
                    </div>
                    <i className="fa-solid fa-chevron-right text-gray-400 text-xs"></i>
                </a>

                <a href="#" className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition group">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-indigo-900 shadow-sm group-hover:shadow-md">
                            <i className="fa-solid fa-gear"></i>
                        </div>
                        <span className="font-medium text-gray-500">Settings</span>
                    </div>
                    <i className="fa-solid fa-chevron-right text-gray-400 text-xs"></i>
                </a>

                <a href="#" className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition group">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-indigo-900 shadow-sm group-hover:shadow-md">
                            <i className="fa-solid fa-heart"></i>
                        </div>
                        <span className="font-medium text-gray-500">Referral Code</span>
                    </div>
                    <i className="fa-solid fa-chevron-right text-gray-400 text-xs"></i>
                </a>
            </div>

            <div className="h-px bg-gray-100 my-6"></div>
        </div>
    </div>

    <UserActionPopups/>

    </UserLayout>
      
      
    </div>
  )
}

export default UserProfile
