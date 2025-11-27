import React, { useEffect, useState } from 'react';
import { X, MapPin, Truck, CreditCard } from 'lucide-react';



interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  totalAmount: number; 
}

const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose, totalAmount }) => {
  const [shippingAddress, setShippingAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('M-Pesa');
  
  //fetch this from the user state later(dont forget)
  const deliveryFee = 50.00;
  const grandTotal = totalAmount + deliveryFee;

  if (!isOpen) return null;

  const handleCheckout = () => {
    // validation
    if (!shippingAddress.trim()) {
      alert("Please enter a valid shipping address.");
      return;
    }
    
    //  an order placement action 
    console.log("Placing Order...");
    console.log({ 
        items: "Cart contents", 
        address: shippingAddress, 
        payment: paymentMethod, 
        total: grandTotal.toFixed(2)
    });

    onClose();
    alert(`Order placed successfully! Total: Ksh ${grandTotal.toFixed(2)}. Preparing delivery to ${shippingAddress}.`);
  };

  // useEffect(() => {
  // const handleEsc = (e:any) => {
  //   if (e.key === "Escape") onClose();
  // };

  // if (isOpen) {
  //   window.addEventListener("keydown", handleEsc);
  // }

  // return () => window.removeEventListener("keydown", handleEsc);
  // }, [isOpen, onClose]);

  return (
    // Overlay 
    <div 
      className="fixed inset-0 bg-black bg-opacity-0 z-50 flex items-center justify-center transition-opacity duration-300"
      onClick={onClose} 
    >
      <div 
        className="bg-white rounded-xl shadow-2xl w-full max-w-lg m-4 p-6 transform transition-transform duration-300 scale-100"
        onClick={(e) => e.stopPropagation()} 
      >
        
        {/* Modal Header */}
        <div className="flex justify-between items-center border-b pb-3 mb-4">
          <h2 className="text-2xl font-bold text-gray-800 flex items-center">
            <CreditCard className="w-6 h-6 mr-2 text-red-500" /> Finalize Order
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Shipping Section */}
        <h3 className="text-xl font-semibold mb-3 flex items-center text-gray-700">
            <MapPin className="w-5 h-5 mr-2 text-blue-500" /> Delivery Details
        </h3>
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Shipping Address</label>
          <input
            type="text"
            value={shippingAddress}
            onChange={(e) => setShippingAddress(e.target.value)}
            placeholder="Enter your street address, town, or landmark"
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-red-500 focus:border-red-500"
            required
          />
        </div>

        {/* Payment Section */}
        <h3 className="text-xl font-semibold mb-3 flex items-center text-gray-700">
            <CreditCard className="w-5 h-5 mr-2 text-blue-500" /> Payment Method
        </h3>
        <div className="flex space-x-4 mb-6">
          <label className="flex items-center space-x-2 border p-3 rounded-lg cursor-pointer transition duration-150 hover:bg-gray-50">
            <input
              type="radio"
              name="payment"
              value="M-Pesa"
              checked={paymentMethod === 'M-Pesa'}
              onChange={(e) => setPaymentMethod(e.target.value)}
              className="text-red-500 focus:ring-red-500"
            />
            <span className="font-medium">M-Pesa (Mobile Money)</span>
          </label>
          <label className="flex items-center space-x-2 border p-3 rounded-lg cursor-pointer transition duration-150 hover:bg-gray-50">
            <input
              type="radio"
              name="payment"
              value="Card"
              checked={paymentMethod === 'Card'}
              onChange={(e) => setPaymentMethod(e.target.value)}
              className="text-red-500 focus:ring-red-500"
            />
            <span className="font-medium">Credit/Debit Card</span>
          </label>
        </div>


        {/* Summary */}
        <div className="border-t pt-4">
          <div className="flex justify-between text-lg mb-1 text-gray-700">
            <span>Items Total:</span>
            <span className="font-semibold">Ksh {totalAmount.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-lg mb-3 text-gray-700">
            <span className="flex items-center"><Truck className="w-4 h-4 mr-1"/> Delivery Fee:</span>
            <span className="font-semibold">Ksh {deliveryFee.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-2xl font-extrabold text-red-600 border-t pt-2">
            <span>Grand Total:</span>
            <span>Ksh {grandTotal.toFixed(2)}</span>
          </div>
        </div>

        <button 
          onClick={handleCheckout} 
          className="w-full bg-green-600 text-white font-bold py-3 rounded-lg mt-6 hover:bg-green-700 transition duration-200 shadow-md"
        >
          Confirm Order & Pay
        </button>
        <button
          onClick={onClose}
          className="w-full bg-gray-300 text-gray-800 font-semibold py-3 rounded-lg mt-3 hover:bg-gray-400 transition"
        >
          Cancel
        </button>
        
        {/* reroute and clear cart after payment */}
        {/* {onClose} */}
        
        
      </div>
    </div>
  );
};

export default CheckoutModal;