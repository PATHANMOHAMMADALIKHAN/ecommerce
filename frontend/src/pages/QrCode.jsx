import React from 'react';
import CartTotal from '../components/CartTotal';
import Title from '../components/Title';
import { assets } from '../assets/assets'; // replace with your QR code image
import { useNavigate } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';

const QrCode = () => {
  const navigate = useNavigate(ShopContext);

  return (
    <div className="flex flex-col lg:flex-row justify-between gap-6 pt-5 sm:pt-14 min-h-[80vh] bg-gray-50 px-4 sm:px-8 lg:px-16">

      {/* Left Side - QR Payment Info */}
      <div className="flex flex-col gap-6 w-full lg:w-2/3 bg-white p-6 rounded-xl shadow-md">
        <div className="text-xl sm:text-2xl mb-3">
          <Title text1="QR PAYMENT" text2="DETAILS" />
        </div>

        {/* Bank Name */}
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
          <p className="font-medium text-gray-700 w-40">Bank Account Name:</p>
          <p className="text-gray-600">PATHAN MOHAMMAD ALIKHAN</p>
        </div>

        {/* Mobile Number */}
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
          <p className="font-medium text-gray-700 w-40">Mobile Number:</p>
          <p className="text-gray-600">+91 7013131897</p>
        </div>

        {/* QR Code Image */}
        <div className="flex justify-center mt-4">
          <img
            className="w-60 h-60 sm:w-72 sm:h-72 object-contain border rounded-lg shadow"
            src={assets.Qr_code} // replace with your QR code image path
            alt="QR Code"
          />
        </div>

        {/* Place Order Button */}
        <div className="flex justify-center mt-4">
          <button
           onClick={()=>navigate('/orders')}
            className="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-3 px-6 rounded-lg shadow-md transition-colors duration-200"
          >
            Place Order
          </button>
        </div>
      </div>

      {/* Right Side - Cart Total */}
      <div className="w-full lg:w-1/3 mt-6 lg:mt-0">
        <CartTotal />
      </div>
    </div>
  );
};

export default QrCode;
