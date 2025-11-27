import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../store/store";
import { increaseQty, decreaseQty, removeFromCart, clearCart } from "../features/slice/CartSlice";
import { X, Minus, Plus, ShoppingCart, Trash2 } from "lucide-react"; 
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import CheckoutModal from '../components/CheckOutModal';

const Cart: React.FC = () => {
  const {isAuthenticated, user} = useSelector ((state:RootState)=> state.authSlice)

  const dispatch = useDispatch();
  const userId = user?.user_id;
const cart = useSelector(  (state: RootState) => (userId ? state.cartSlice.itemsByUser[userId] ?? [] : []));

  const [isModalOpen, setIsModalOpen] = useState(false);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalDisplay = total.toFixed(2);

  return (
    <>
    <Navbar />
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="flex items-center text-3xl md:text-4xl font-extrabold text-gray-900 mb-8 border-b pb-4">
          <ShoppingCart className="w-8 h-8 mr-3 text-red-500" />
          Your Shopping Cart
        </h1>
        
        {/*Cart Content*/}
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Item List Section*/}
          <div className="lg:w-2/3 bg-white p-6 rounded-xl shadow-lg space-y-4">
            
            {/* Empty Cart */}
            {cart.length === 0 && (
              <div className="text-center py-12">
                <p className="text-xl text-gray-600 font-medium">Your cart is currently empty. 🙁</p>
                <p className="text-gray-400 mt-2">Add some delicious items from the menu to get started!</p>
              </div>
            )}

            {/* Cart Items */}
            {cart.map(item => (
              <div 
                key={item.menu_item_id} 
                className="flex items-center justify-between border-b last:border-b-0 py-4"
              >
                <div className="flex items-center space-x-4">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-20 h-20 object-cover rounded-lg shadow-md" 
                  />
                  <div className="flex flex-col">
                    <h3 className="text-lg font-semibold text-gray-800">{item.name}</h3>
                    <p className="text-sm text-gray-500">Ksh {(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>

                {/* Quantity and Actions */}
                <div className="flex items-center space-x-6">
                  {/* Quantity*/}
                  <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                    <button 
                      onClick={() => dispatch(decreaseQty(item.menu_item_id))}
                      className="p-2 w-10 text-xl font-bold text-red-500 hover:bg-red-50 transition duration-150 disabled:opacity-50"
                      disabled={item.quantity <= 1} 
                    >
                      <Minus className="w-4 h-4 mx-auto" />
                    </button>
                    <span className="px-3 font-medium text-gray-700">{item.quantity}</span>
                    <button 
                      onClick={() => dispatch(increaseQty(item.menu_item_id))}
                      className="p-2 w-10 text-xl font-bold text-green-500 hover:bg-green-50 transition duration-150"
                    >
                      <Plus className="w-4 h-4 mx-auto" />
                    </button>
                  </div>

                  {/* Remove Button */}
                  <button 
                    className="text-gray-400 hover:text-red-600 transition duration-150 p-2" 
                    onClick={() => dispatch(removeFromCart(item.menu_item_id))}
                    title="Remove Item"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Summary and Actions Section  */}
          {cart.length > 0 && (
            <div className="lg:w-1/3 bg-white p-6 rounded-xl shadow-lg h-fit border border-gray-100 sticky top-8">
              
              <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b pb-3">Order Summary</h2>

              <div className="flex justify-between text-lg mb-2">
                <span>Subtotal ({cart.length} item{cart.length > 1 ? 's' : ''}):</span>
                <span className="font-medium">Ksh {totalDisplay}</span>
              </div>
              
              {/* add tax and shipping here */}
              <div className="flex justify-between text-lg text-gray-600 border-b border-dashed pb-3 mb-4">
                 <span>Delivery Fee:</span>
                 <span>Ksh 50.00</span> 
              </div>

              <div className="flex justify-between text-2xl font-extrabold mt-4 pt-2 border-t border-gray-200">
                <span>Total:</span>
                <span className="text-red-600">Ksh {(total + 50).toFixed(2)}</span>
              </div>

             <button
               className="btn btn-primary w-full mt-4"
               onClick={() => setIsModalOpen(true)}
             >
               Checkout
             </button>
             
              <button 
                className="w-full mt-3 flex items-center justify-center text-sm text-gray-600 hover:text-red-500 transition duration-200"
                onClick={() => dispatch(clearCart())}
              >
                <Trash2 className="w-4 h-4 mr-1" />
                Clear All Items
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
    <CheckoutModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)} 
        totalAmount={total} 
      />
    <Footer />
    </>
  );
};

export default Cart;