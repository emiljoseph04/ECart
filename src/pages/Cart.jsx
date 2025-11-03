import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTrash } from '@fortawesome/free-solid-svg-icons'
import { useDispatch, useSelector } from 'react-redux'
import { decrementQuantity, emptyCart, incrementQuantity, removeItemFromCart } from '../Redux/CartSlice'
import { Link, useNavigate } from 'react-router-dom'

function Cart() {

  const userCart = useSelector(state => state.cartReducer)
  const [totalCartAmount, setTotalCartAmount] = useState(0)
  const dispatch = useDispatch()
  const navigate=useNavigate()
  const handleDecrementQuantity=(product)=>{
    if(product.quantity>1){
      dispatch(decrementQuantity(product?.id))
    }else{
      dispatch(removeItemFromCart(product?.id))
    }
  }
  useEffect(() => {
    if (userCart?.length > 0) {
      setTotalCartAmount(Math.ceil(userCart?.map(item => item.totalPrice).reduce((prev, curr) => prev + curr)))
    }
  }, [userCart])

  const checkout=()=>{
    dispatch(emptyCart())
    alert("Your order has been confirmed..... Thank you for Shopping with us!")
    navigate("/")
  }



  return (
    <>
      <Header />

      <div className='pt-32 mx-5 '>
        <h1 className='text-5xl font-bold my-5'>Cart Summary</h1>
        {userCart?.length > 0 ?
          <div className='grid grid-cols-3 gap-4'>

            <div className='col-span-2 rounded shadow p-5'>
              <table className='table-auto w-full text-center justify-center'>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Name</th>
                    <th>Image</th>
                    <th>Quantity</th>
                    <th>Price</th>
                    <th>...</th>
                  </tr>
                </thead>
                <tbody>
                  {userCart?.map((product, index) => (
                    <tr key={product.id}>
                      <td>{index + 1}</td>
                      <td>{product?.title}</td>
                      <td><img width={"70px"} height={"70px"} src={product?.thumbnail} alt="" /></td>
                      <td>
                        <div className='flex'>
                          <button onClick={()=>handleDecrementQuantity(product)}  className='font-bold'>-</button>
                          <input type="text" value={product?.quantity} name="" id="" className='border p-1 mx-3 rounded w-10' readOnly />
                          <button onClick={()=>dispatch(incrementQuantity(product?.id))} className='font-bold'>+</button>
                        </div>
                      </td>
                      <td>₹ {product?.totalPrice}</td>
                      <td>  <button onClick={() => dispatch(removeItemFromCart(product?.id))}><FontAwesomeIcon icon={faTrash} className='text-red-500' /></button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className='float-right mt-4'>
                <button onClick={()=>dispatch(emptyCart())} className='text-white text-xl p-2 rounded mx-2 bg-red-600'>Empty Cart</button>
                <Link to={"/"} className='text-white text-xl p-2 rounded mx-2 bg-blue-600'>Shop More</Link>
              </div>
            </div>


            <div className='col-span-1 rounded shadow p-5'>
              <h2 className='font-bold text-2xl mb-4'>Total Amount : <span className='text-red-500'>₹ {totalCartAmount}</span></h2>
              <hr />
              <button onClick={checkout} className='rounded bg-green-600 p-2 text-white w-full mt-4 text-xl'>CHECKOUT</button>

            </div>
          </div>
          : <p> Your Cart Is Empty!...</p>
        }
      </div>
    </>
  )
}
export  default Cart