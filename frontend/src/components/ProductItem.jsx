// import React, { useContext } from 'react';
// import { ShopContext } from '../context/ShopContext';
// import { Link } from 'react-router-dom';

// const ProductItem = ({ id, image, name, price, aosDelay }) => {
//   const { currency } = useContext(ShopContext);

//   return (
//     <Link
//       to={`/product/${id}`}
//       className="text-gray-700 cursor-pointer"
//       data-aos="fade-up"
//       data-aos-delay={aosDelay}
//     >
//       <div className="overflow-hidden transition-transform duration-300 rounded-lg shadow hover:shadow-lg hover:scale-105">
//         <img
//           className="object-cover w-full"
//           src={image[0]}
//           alt={name}
//         />
//       </div>
//       <p className="pt-3 pb-1 text-sm">{name}</p>
//       <p className="text-sm font-medium">
//         {currency}
//         {price}
//       </p>
//     </Link>
//   );
// };

// export default ProductItem;


import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import { Link } from 'react-router-dom';

const ProductItem = ({ id, image, name, price, aosDelay }) => {
  const { currency } = useContext(ShopContext);

  return (
    <Link
      to={`/product/${id}`}
      className="text-gray-700 cursor-pointer"
      data-aos="fade-up"
      data-aos-delay={aosDelay}
    >
      <div className="overflow-hidden transition-transform duration-300 rounded-lg shadow hover:shadow-lg hover:scale-105">
        <img className="object-cover w-full" src={image[0]} alt={name} />
      </div>
      <p className="pt-3 pb-1 text-sm">{name}</p>
      <p className="text-sm font-medium">
        {currency}
        {price}
      </p>
    </Link>
  );
};

export default ProductItem;
