// // import React, { useContext, useEffect, useState } from 'react'
// // import { useParams } from 'react-router-dom'
// // import { ShopContext } from '../context/ShopContext';
// // import { assets } from '../assets/assets';
// // import RelatedProducts from '../components/RelatedProducts';

// // const Product = () => {

// //   const {productId} = useParams();
// //   const {products,currency} = useContext(ShopContext);
// //   const [productData,setProductData] = useState(false);
// //   const [image,setImage] = useState('');
// //   const [size,setSize] = useState('');

// //   const fetchProductData = async ()=>{

// //     products.map((item)=>{
// //       if (item._id === productId ) {
// //         setProductData(item)
// //         setImage(item.image[0]);
// //           console.log(item);
          
// //         return null;
        
// //       }
// //     })
// //   }

// //   useEffect(()=>{
// //     fetchProductData();
// //   },[productId,products]);
  
// //   return productData ?  (
// //     <div className='pt-10 duration-500 ease-in border-t-2 opacity-100 transition-opasity'>
// //       {/* product data */}
// //       <div className='flex flex-col gap-12 sm:gap-12 sm:flex-row'>

// //         {/* product images */}
// //         <div className='flex flex-col-reverse flex-1 g-3 sm:flex-row'>
// //           <div className='flex sm:flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal sm:w-[18.7%] w-full '>
// //             {
// //               productData.image.map((item,index)=>(
// //                 <img onClick={()=>(setImage(item))} src={item}  key={index} className='w-[24%] sm:w-full sm:mb-3 flex-shrink-0 cursor-pointer' alt="" />
// //               ))
// //             }
// //           </div>
// //           <div className='w-full sm:w-[80%]'>
// //             <img src={image} className='w-full h-auto'  alt="" />
// //           </div>

// //         </div>

// //         {/*  product information details */}
// //         <div className='flex-1'>
// //           <h1 className='mt-2 text-2xl font-medium'>{productId.name}</h1>
// //               <div className='flex items-center gap-1 mt-2'>
// //                 <img src={assets.star_icon} className='w-3 5' alt="" />
// //                 <img src={assets.star_icon} className='w-3 5' alt="" />
// //                 <img src={assets.star_icon} className='w-3 5' alt="" />
// //                 <img src={assets.star_icon} className='w-3 5' alt="" />
// //                 <img src={assets.star_dull_icon} className='w-3 5' alt="" />
// //                 <p className='pl-2'>{122}</p>
// //               </div>
// //               <p className='mt-5 text-3xl font-medium'>{currency}{productData.price}</p>
// //               <p className='mt-5 text-gray-500 md:w-4/5'>{productData.description}</p>
// //               <div className='flex flex-col gap-4 my-8'>
// //                 <p>Select Size</p>
// //                 <div className='flex gap-2'>
// //                   {
// //                     productData.sizes.map((item,index)=>(
// //                       <button onClick={()=>setSize(item)} className={`border py-2 px-4 rounded bg-gray-100 ${item === size ? 'border-orange-500': ''}`} key={index} >{item}</button>
// //                     ))
// //                   }

// //                 </div>

// //               </div>

// //               <button className='px-8 py-3 text-sm text-white bg-black active:bg-gray-700 '>ADD TO CART</button>
// //               <hr className='mt-8 sm:w-4/5 ' />
// //               <div className='flex flex-col gap-1 mt-5 text-sm text-gray-500'>
// //                 <p>100% Original Product.</p>
// //                 <p>Cash on Delivery is Available on this Product. </p>
// //                 <p>Easy Return and Exchange Ploicy within 7-Days.</p>

// //               </div>
// //         </div>

// //       </div>
// //       {/* for review section and description section. */}
// //       <div className='mt-20'>
// //         <div className='flex'>
// //           <b className='px-5 py-3 text-sm border'>Description</b>
// //           <p className='px-5 py-3 text-sm border'>Reviews (122)</p>
// //         </div>
// //         <div className='flex flex-col gap-4 px-6 py-6 text-sm text-gray-600'>
// //           <p>An E-Commerce website is an online</p>
// //           <p>E-commerce websites typically display products </p>

// //         </div>
// //       </div>

// //       {/* display related products */}
// //       <RelatedProducts category={productData.category} subCategory={productData.subCategory}/>
      
// //     </div>
// //   ) : <div className='opacity-0'>

// //   </div>
// // }

// // export default Product


// import React, { useContext, useEffect, useState } from 'react';
// import { useParams } from 'react-router-dom';
// import { ShopContext } from '../context/ShopContext';
// import { assets } from '../assets/assets';
// import RelatedProducts from '../components/RelatedProducts';
// import ProductTabs from '../components/ProductTabs';

// const Product = () => {
//   const { productId } = useParams();
//   const { products, currency,addToCart } = useContext(ShopContext);
//   const [productData, setProductData] = useState(null);
//   const [image, setImage] = useState('');
//   const [size, setSize] = useState('');

//   const fetchProductData = () => {
//     const foundProduct = products.find((item) => item._id === productId);
//     if (foundProduct) {
//       setProductData(foundProduct);
//       setImage(foundProduct.image[0]);
//     }
//   };

//   useEffect(() => {
//     fetchProductData();
//   }, [productId, products]);

//   if (!productData) {
//     return <div className="opacity-0"></div>;
//   }

//   return (
//     <div className="pt-10 transition-opacity duration-500 ease-in border-t-2 opacity-100">
//       {/* Product data */}
//       <div className="flex flex-col gap-12 sm:gap-12 sm:flex-row">
//         {/* Product images */}
//         <div className="flex flex-col-reverse flex-1 gap-3 sm:flex-row">
//           <div className="flex sm:flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal sm:w-[18.7%] w-full">
//             {productData.image.map((item, index) => (
//               <img
//                 onClick={() => setImage(item)}
//                 src={item}
//                 key={index}
//                 className="w-[24%] sm:w-full sm:mb-3 flex-shrink-0 cursor-pointer"
//                 alt=""
//               />
//             ))}
//           </div>
//           <div className="w-full sm:w-[80%]">
//             <img src={image} className="w-full h-auto" alt="" />
//           </div>
//         </div>

//         {/* Product details */}
//         <div className="flex-1">
//           <h1 className="mt-2 text-2xl font-medium">{productData.name}</h1>
//           <div className="flex items-center gap-1 mt-2">
//             <img src={assets.star_icon} className="w-3.5" alt="" />
//             <img src={assets.star_icon} className="w-3.5" alt="" />
//             <img src={assets.star_icon} className="w-3.5" alt="" />
//             <img src={assets.star_icon} className="w-3.5" alt="" />
//             <img src={assets.star_dull_icon} className="w-3.5" alt="" />
//             <p className="pl-2">122</p>
//           </div>
//           <p className="mt-5 text-3xl font-medium">
//             {currency}
//             {productData.price}
//           </p>
//           <p className="mt-5 text-gray-500 md:w-4/5">{productData.description}</p>
//           <div className="flex flex-col gap-4 my-8">
//             <p>Select Size</p>
//             <div className="flex gap-2">
//               {productData.sizes.map((item, index) => (
//                 <button
//                   onClick={() => setSize(item)}
//                   className={`border py-2 px-4 rounded bg-gray-100 ${
//                     item === size ? 'border-orange-500' : ''
//                   }`}
//                   key={index}
//                 >
//                   {item}
//                 </button>
//               ))}
//             </div>
//           </div>

//           <button className="px-8 py-3 text-sm text-white bg-black rounded active:bg-gray-700"
//             onClick={()=>addToCart(productData._id,size)}>
//             ADD TO CART
//           </button>
//           <hr className="mt-8 sm:w-4/5" />
//           <div className="flex flex-col gap-1 mt-5 text-sm text-gray-500">
//             <p>✅ 100% Original Product.</p>
//             <p>💵 Cash on Delivery is Available on this Product.</p>
//             <p>♻️ Easy Return and Exchange Policy within 7-Days.</p>

//           </div>
//         </div>
//       </div>

//       {/* Description and reviews */}
//       <ProductTabs/>
//       {/* <div className="mt-20">
//         <div className="flex">
//           <b className="px-5 py-3 text-sm border">Description</b>
//           <p className="px-5 py-3 text-sm border">Reviews (122)</p>
//         </div>
//         <div className="flex flex-col gap-4 px-6 py-6 text-sm text-gray-600">
//           <p>An E-Commerce website is an online store where products are sold.</p>
//           <p>E-commerce websites typically display products with descriptions, prices, and reviews.</p>
//         </div>
//       </div> */}

//       {/* Related products */}
//       <RelatedProducts category={productData.category} subCategory={productData.subCategory} />
//     </div>
//   );
// };

// export default Product;


import React, { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/assets';
import RelatedProducts from '../components/RelatedProducts';
import ProductTabs from '../components/ProductTabs';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Product = () => {
  const { productId } = useParams();
  const { products, currency, addToCart } = useContext(ShopContext);
  const [productData, setProductData] = useState(null);
  const [image, setImage] = useState('');
  const [size, setSize] = useState('');

  // Fetch product details from products array
  const fetchProductData = () => {
    const foundProduct = products.find((item) => item._id === productId);
    if (foundProduct) {
      setProductData(foundProduct);
      setImage(foundProduct.image[0]);
    }
  };

  useEffect(() => {
    fetchProductData();
  }, [productId, products]);

  // Add to cart with validation
  const handleAddToCart = () => {
    if (!size) {
      toast.warning('Please select a size before adding to cart!', {
        position: 'top-right',
        autoClose: 2000,
      });
      return;
    }

    addToCart(productData._id, size);
    toast.success(`${productData.name} added to cart!`, {
      position: 'top-right',
      autoClose: 2000,
      theme: 'colored',
    });
  };

  if (!productData) {
    return <div className="opacity-0"></div>;
  }

  return (
    <div className="pt-10 transition-opacity duration-500 ease-in border-t-2 opacity-100">
      <ToastContainer />
      {/* Product images and details */}
      <div className="flex flex-col gap-12 sm:gap-12 sm:flex-row">
        {/* Product images */}
        <div className="flex flex-col-reverse flex-1 gap-3 sm:flex-row">
          <div className="flex sm:flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal sm:w-[18.7%] w-full">
            {productData.image.map((item, index) => (
              <img
                onClick={() => setImage(item)}
                src={item}
                key={index}
                className="w-[24%] sm:w-full sm:mb-3 flex-shrink-0 cursor-pointer"
                alt=""
              />
            ))}
          </div>
          <div className="w-full sm:w-[80%]">
            <img src={image} className="w-full h-auto" alt="" />
          </div>
        </div>

        {/* Product details */}
        <div className="flex-1">
          <h1 className="mt-2 text-2xl font-medium">{productData.name}</h1>
          <div className="flex items-center gap-1 mt-2">
            {[...Array(4)].map((_, i) => (
              <img src={assets.star_icon} className="w-3.5" key={i} alt="" />
            ))}
            <img src={assets.star_dull_icon} className="w-3.5" alt="" />
            <p className="pl-2">122</p>
          </div>
          <p className="mt-5 text-3xl font-medium">
            {currency}
            {productData.price}
          </p>
          <p className="mt-5 text-gray-500 md:w-4/5">{productData.description}</p>

          {/* Size selection */}
          <div className="flex flex-col gap-4 my-8">
            <p>Select Size</p>
            <div className="flex gap-2">
              {productData.sizes.map((item, index) => (
                <button
                  onClick={() => setSize(item)}
                  className={`border py-2 px-4 rounded bg-gray-100 ${
                    item === size ? 'border-orange-500' : ''
                  }`}
                  key={index}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <button
            className="px-8 py-3 text-sm text-white bg-black rounded active:bg-gray-700"
            onClick={handleAddToCart}
          >
            ADD TO CART
          </button>

          <hr className="mt-8 sm:w-4/5" />
          <div className="flex flex-col gap-1 mt-5 text-sm text-gray-500">
            <p>✅ 100% Original Product.</p>
            <p>💵 Cash on Delivery is Available on this Product.</p>
            <p>♻️ Easy Return and Exchange Policy within 7-Days.</p>
          </div>
        </div>
      </div>

      {/* Product description & reviews */}
      <ProductTabs />

      {/* Related products */}
      <RelatedProducts
        category={productData.category}
        subCategory={productData.subCategory}
      />
    </div>
  );
};

export default Product;

 