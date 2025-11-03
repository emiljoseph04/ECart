import { faCartShopping, faHeart, faTruckFast } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'   
import { searchProduct } from '../Redux/ProductSlice'

function Header({insideHome}) {
    const userWishlist = useSelector((state) => state.wishlistReducer);
      const userCart = useSelector((state) => state.cartReducer);
      const dispatch=useDispatch()


    return (
        <>
            <nav className='flex justify-between p-5 text-xl bg-violet-700 text-white font-bold fixed w-full'>
                <Link to={"/"} className='text-2xl'>
                    <FontAwesomeIcon icon={faTruckFast} className='ms-3' /> Daily Cart
                </Link>

                <ul className='flex'>
                    {insideHome && <li className='mx-5 rounded-1 border-2 p-3'>
                        <input onChange={(e)=>dispatch(searchProduct(e.target.value))} type='text' className='p-1 rounded ' placeholder='Search products here...'/>
                    </li> }  
                    <li className='mx-5 rounded-1 border-2 p-3'>
                        <Link to={"/wishlist"}>
                            <FontAwesomeIcon icon={faHeart} className='text-red-500' /> Wishlist
                            <span className='p-1 bg-black rounded-full ms-1'>
                                {userWishlist?.length}
                            </span>
                        </Link>
                    </li>

                    <li className='mx-5 rounded-1 border-2 p-3'>
                        <Link to={"/cart"}>
                            <FontAwesomeIcon icon={faCartShopping} className='text-green-500' /> Cart
                            <span className='p-1 bg-black rounded-full ms-1'>
                                {userCart?.length}
                            </span>
                        </Link>
                    </li>
                </ul>
            </nav>
        </>
    )
}

export default Header
