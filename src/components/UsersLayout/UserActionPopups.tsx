import React from 'react'

const UserActionPopups:React.FC = () => {
  return (
    <div>
      <div className="bg-white w-[375px] h-[812px] rounded-[40px] shadow-2xl overflow-hidden flex flex-col relative">
         

        <div className=" flex items-center justify-between px-6 pt-12 pb-4">
            <button className="text-gray-800 text-xl"><i className="fa-solid fa-arrow-left"></i></button>
            <h1 className="text-lg font-bold text-indigo-900">Personal Data</h1>
            <div className="w-6"></div> </div>

        <div className="flex-1 overflow-y-auto no-scrollbar px-6 pb-6">
            
            <div className="flex justify-center my-6">
                <div className="relative">
                    <div className="w-24 h-24 rounded-2xl overflow-hidden bg-purple-100">
                        {/* <img src="https://i.pravatar.cc/150?u=william" alt="User" className="w-full h-full object-cover"> */}
                    </div>
                    <button className="absolute -bottom-2 -right-2 bg-purple-100 text-indigo-600 p-2 rounded-xl shadow-md hover:bg-purple-200 transition">
                        <i className="fa-solid fa-camera"></i>
                    </button>
                </div>
            </div>

            <form className="space-y-5">
                
                <div>
                    <label className="block text-sm font-medium text-gray-500 mb-2">Your Name</label>
                    {/* <input type="text" value="William John Malik" 
                        className="w-full bg-indigo-50 text-indigo-900 font-medium rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-indigo-300 transition"> */}
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-500 mb-2">Date of Birth</label>
                    <div className="relative">
                        {/* <input type="text" value="24 December 1999" 
                            className="w-full bg-indigo-50 text-indigo-900 font-medium rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-indigo-300 transition appearance-none"> */}
                        <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 pointer-events-none">
                            <i className="fa-solid fa-chevron-down"></i>
                        </div>
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-500 mb-2">Your Job</label>
                    {/* <input type="text" value="Successor Designer" 
                        className="w-full bg-indigo-50 text-indigo-900 font-medium rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-indigo-300 transition"> */}
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-500 mb-2">Monthly Income</label>
                    {/* <input type="text" value="$500 - $3000/Year" 
                        className="w-full bg-indigo-50 text-indigo-900 font-medium rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-indigo-300 transition"> */}
                </div>

            </form>
        </div>
    </div>
    </div>
  )
}

export default UserActionPopups
