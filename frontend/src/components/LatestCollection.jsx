// LatestCollection.jsx
import React, { useContext, useEffect, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

import { ShopContext } from '../context/ShopContext';
import Title from './Title';
import ProductItem from './ProductItem';

const LatestCollection = () => {
  const { products } = useContext(ShopContext);
  const [latestProducts, setLatestProducts] = useState([]);

  useEffect(() => {
    AOS.init({
      duration: 1500,
      easing: 'ease-out-cubic',
      once: true,
      offset: 100,
    });
    AOS.refresh();
  }, []);

  useEffect(() => {
    setLatestProducts(products.slice(0, 10));
  }, [products]);

  return (
    <div className="my-14 font-outfit">
      <div className="py-8 text-center">
        <div data-aos="fade-down" data-aos-delay="100">
          <Title
            text1="LATEST"
            text2=" COLLECTIONS"
            color1="text-gray-500 hover:text-indigo-700"
            color2="text-gray-700 hover:text-indigo-700"
          />
        </div>
        <p
          data-aos="fade-right"
          data-aos-delay="200"
          className="w-3/4 m-auto text-xs text-gray-600 sm:text-sm md:text-base"
        >
          Discover our latest collection, where timeless style meets modern comfort.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-y-8">
        {latestProducts.map((item, index) => (
          <ProductItem
            key={item._id}
            id={item._id}
            image={item.image}
            name={item.name}
            price={item.price}
            aosDelay={index * 100}  // <-- pass stagger delay here
          />
        ))}
      </div>
    </div>
  );
};

export default LatestCollection;
