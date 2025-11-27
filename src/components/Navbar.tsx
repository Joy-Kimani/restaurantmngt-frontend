import React from "react";
import './Navbar.css'
import { CircleChevronDown, LogOut } from 'lucide-react';
import { Link, useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { type RootState } from "../store/store";
import { clearCredentials } from "../features/slice/AuthSlice";
// import { AuthApi } from "../features/api/AuthApi";
import { ShoppingCart } from "lucide-react";


const Navbar:React.FC = () => {

//  const{data, error, isLoading, success} = AuthApi.useLoginUserMutation();
 const {isAuthenticated, token, user} = useSelector((state:RootState)=>state.authSlice)
//  console.log(isAuthenticated)
 const dispatch = useDispatch();
 const navigate = useNavigate();

 const handleLogout = () => {
    try {
    dispatch(clearCredentials())

    navigate("/login")
    } catch (error:any) {  
        console.error(error)
    }
 }

const cartByUser = useSelector((state: RootState) =>
  user ? state.cartSlice.itemsByUser[user.user_id] || [] : []
);



    return(
        <nav className="navbar">
            <div className="navbar-container">
                {/* logo */}
                <div className="navbar-brand">
                    <div className="logo-icon">
                        <img src = "https://static.thenounproject.com/png/restaurant-icon-8149590-512.png" alt = "rest-icon"/>
                    </div>
                    <p>Mama Joy's Place</p>
                </div>
                {/* navigation */}
                <div className="navbar-menu">
                    <Link to="/" className="navbar-links">Home</Link>
                    <Link to="/meals" className = "navbar-links">Meals</Link>
                    <Link to="/about" className = "navbar-links">About</Link>
                    <Link to="/contact" className = "navbar-links">Contact</Link>
                    
                   
                     {isAuthenticated ?<Link to="/dashboard" className = "navbar-links">My Dashboard</Link>
                     : <Link to="/register"className = "navbar-links">Register</Link>}
                     
                   {isAuthenticated && user && (
                      <Link to="/cart" className="cart-icon">
                        <ShoppingCart size={24} />
                        <span className="cart-count">{cartByUser.length}</span>
                      </Link>
                    )}
                   
                    
                </div>
                <div className="navbar-end">
                   {!isAuthenticated ? (
                   <Link to="/login">
                       <button className="btn bg-brown-800 hover:bg-green-900 text-white border-green-800 hover:border-brown-900 px-6 py-2 font-medium transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg">
                           Login
                                   </button>
                    </Link>
                    ) : (
                    <div className="dropdown dropdown-end">
                        <button className="btn btn-ghost flex items-center" >
                        
                            <div className="flex items-center gap-2">
                                <span className="text-dark">Hey, {user?.first_name}</span>
                                <CircleChevronDown color="#a65c17" />
                            </div>
                        </button>
            
                        <ul className="dropdown-content bg-neutral-200 rounded-box z-10 mt-3 w-52 p-2 shadow">
                            <li>
                                <button
                                    
                                    onClick={handleLogout}
                                    className="flex items-center text-brown-600 hover:text-green-800 cursor-pointer"
                                >
                                    <LogOut color="#a65c17"className="mr-3" />
                                    Logout
                                </button>
            
                            </li>
                        </ul>
                    </div>
                )}


            </div>
            
            </div>
        </nav>
    )
}
 export default Navbar