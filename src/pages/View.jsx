import React, { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";
import Header from '../components/Header'
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToWishListItem } from "../Redux/WishlistSlice";
import { addToCart } from "../Redux/CartSlice";

function View() {
  const [product, setProduct] = useState({})

  const dispatch=useDispatch()
  const userWishlist=useSelector(state=>state.wishlistReducer)
  //id the name come because it is defined in app.jsx route
  const { id } = useParams()
  // console.log(id);
  console.log(product);

  const handleAddToWishlist=()=>{
    const existingProduct=userWishlist?.find(item=>item.id==product.id)
    if(existingProduct){
      alert("Product Already in your wishlist and another!!")
    }
    else{
      dispatch(addToWishListItem(product))
    }
  }

  useEffect(() => {
    const allProducts = JSON.parse(sessionStorage.getItem("allProducts"))
    // console.log(allProducts);
    setProduct(allProducts.find(item => item.id == id))

  }, [])



  return (

    <>
      <Header />
      {/* Product Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-6 md:px-20 py-10 items-center">
        {/* Product Image */}
        <div className="flex flex-col items-center">
          <img
            src={product?.thumbnail}
            alt="Essence Mascara"
            className="max-h-64 object-contain"
          />
          <div className="flex gap-4 mt-6">
            <button onClick={handleAddToWishlist} className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-semibold hover:bg-blue-700 transition">
              ADD TO WISHLIST
            </button>
            <button onClick={()=>dispatch(addToCart(product))} className="bg-green-600 text-white px-4 py-2 rounded-md text-sm font-semibold hover:bg-green-700 transition">
              ADD TO CART
            </button>
          </div>
        </div>

        {/* Product Details */}
        <div>
          <h2 className="text-2xl font-bold mb-1 pt-18">{product?.title}</h2>
          <p className="text-red-600 text-lg font-semibold mb-2">₹{product?.price}</p>
          <p className="text-sm mb-1">
            <strong>Brand :</strong> {product?.brand}
          </p>
          <p className="text-sm mb-1">
            <strong>Category :</strong>{product?.category}
          </p>
          <p className="text-sm mb-2">
            <strong>Description :</strong> {product?.description}
          </p>

          {/* Reviews */}
          <div className="mt-2">
            <h3 className="font-bold mb-3 text-lg">Client Reviews</h3>
            {
              product?.reviews?.length > 0 &&
              product?.reviews?.map((item) => (
                <div className="bg-gray-50 rounded-md px-4 py-2 mb-2">
                  <p className="font-semibold">{item?.reviewerName}</p>
                  <p className="text-sm">{item?.comment}</p>
                  <p className="text-sm">
                    Rating : <FontAwesomeIcon icon={faStar} className="text-yellow-400" />{item?.rating}
                  </p>
                </div>
              ))
            }


          </div>
        </div>
      </div>
    </>
  );
}

export default View
