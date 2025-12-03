import React, { useState } from "react";
import { FaStar, FaRegStar } from "react-icons/fa";

const ProductTabs = () => {
  const [activeTab, setActiveTab] = useState("description");

  return (
    <div className="mt-20">
      {/* Tabs */}
      <div className="flex border-b border-gray-300">
        <button
          onClick={() => setActiveTab("description")}
          className={`px-5 py-3 text-sm font-medium transition ${
            activeTab === "description"
              ? "border-b-2 border-indigo-500 text-indigo-600"
              : "text-gray-600 hover:text-indigo-500"
          }`}
        >
          Description
        </button>
        <button
          onClick={() => setActiveTab("reviews")}
          className={`px-5 py-3 text-sm font-medium transition ${
            activeTab === "reviews"
              ? "border-b-2 border-indigo-500 text-indigo-600"
              : "text-gray-600 hover:text-indigo-500"
          }`}
        >
          Reviews (122)
        </button>
      </div>

      {/* Tab Content */}
      <div className="flex flex-col gap-4 px-6 py-6 text-sm text-gray-700 rounded-b-lg shadow-inner bg-gray-50">
        {activeTab === "description" && (
          <>
            <p>
              🛒 <strong>E-Commerce</strong> platforms bring the store to your
              fingertips, letting you shop anytime, anywhere.
            </p>
            <p>
              💡 Each product comes with detailed descriptions, transparent
              pricing, and genuine customer reviews — so you can buy with
              confidence.
            </p>
            <p>
              🚚 Enjoy lightning-fast delivery and a hassle-free 7-day return
              policy for a worry-free shopping experience.
            </p>
            <p>
              🎁 Special seasonal discounts available — grab your favorites
              before they're gone!
            </p>
          </>
        )}

        {activeTab === "reviews" && (
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="pb-3 border-b">
                <div className="flex items-center gap-2">
                  <span className="font-medium">User {i + 1}</span>
                  <div className="flex text-yellow-500">
                    <FaStar />
                    <FaStar />
                    <FaStar />
                    <FaStar />
                    <FaRegStar />
                  </div>
                </div>
                <p className="text-gray-600">
                  Great product! Really happy with the quality and delivery
                  speed.
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductTabs;
