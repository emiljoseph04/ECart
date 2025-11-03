import React from 'react'
import Header from '../components/Header'
import { Link } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCartShopping, faHeartCircleXmark } from '@fortawesome/free-solid-svg-icons'
import { useDispatch, useSelector } from 'react-redux'
import { removeWishListItem } from '../Redux/WishlistSlice'
import { addToCart } from '../Redux/CartSlice'
function Wishlist() {
      const userWishlist = useSelector((state) => state.wishlistReducer);
        const dispatch=useDispatch()
      const userCart = useSelector((state) => state.cartReducer);

        const handleAddToCart=(product)=>{
          dispatch(addToCart(product))
          dispatch(removeWishListItem(product?.id))
          const existingProduct=userCart?.find(item=>item?.id==product.id)
          if(existingProduct){
            alert("Product updated successfully")
          }
        }

  return (
    
    <>
       <Header/>
      <div className='pt-36 mx-5'>
        <h1 className='text-3xl text-center my-5 text-red-500'>My Wishlist</h1>
        {userWishlist?.length>0?
         <div className='grid grid-cols-4 gap-4'>
          {userWishlist?.map((product)=>(
            <div className='rounded p-2 shadow'>
              <img height={"200px"} src={product?.thumbnail} alt=''/>
                    <h3 className='text-center font-bold text-xl'>{product?.title}</h3>
                    <div className='flex justify-evenly text-2xl my-2'>
                        <button onClick={()=>dispatch(removeWishListItem(product?.id))}><FontAwesomeIcon icon={faHeartCircleXmark} className='text-red-500'/></button>
                        <button onClick={()=>handleAddToCart(product)}><FontAwesomeIcon icon={faCartShopping} className='text-green-500'/></button>
                    </div>
            </div>
          ))}
           </div>
           :
           <p>Your wishlist is empty..!</p>
        }
        
            
      </div>
    </>
  )
}

export default Wishlist
