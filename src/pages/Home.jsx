import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { fetchAllProducts } from '../Redux/ProductSlice'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBackward, faForward } from '@fortawesome/free-solid-svg-icons'

function Home() {

  const dispatch = useDispatch()

  const { allProducts, error, loading } = useSelector((state) => state.productReducer)
  // console.log(allProducts,error,loading);

  const ProductsPerPage = 8
  const TotalPages = Math.ceil(allProducts.length / ProductsPerPage)
  const [currentPage, setCurrentPage] = useState(1)
  const currentPageProductLastIndex = currentPage * ProductsPerPage//1*8=8
  const currentPageProductFirstIndex = currentPageProductLastIndex - ProductsPerPage//8-8=0

  const visibleProducts = allProducts?.slice(currentPageProductFirstIndex, currentPageProductLastIndex)

  const navigatePrevPage=()=>{
    if(currentPage!=1){
      setCurrentPage(currentPage-1)
    }
  }
   const navigateNextPage=()=>{
    if(currentPage!=TotalPages){
      setCurrentPage(currentPage+1)
    }
  }
  useEffect(() => {
    dispatch(fetchAllProducts())
  }, [])
  return (
    <>
      <Header insideHome={true} />
      <div className='pt-36 mx-5'>
        {
          loading ?
            <p>Loading......</p>
            :
            <div className='grid grid-cols-4 gap-4'>
              {allProducts?.length > 0 ?
                visibleProducts?.map((product) => (
                  <div key={product?.id} className='rounded p-2 shadow'>
                    <img height={"200px"} src={product?.thumbnail} alt='' />
                    <div className='text-center'>
                      <h3 className=''>{product?.title}</h3>
                      <Link to={`/${product?.id}/view`} className='bg-violet-600 p-1 rounded text-white mt-3 inline-block'>View More...</Link>
                    </div>
                  </div>
                ))
                :
                "Product not found"
              }

            </div>
        }
        {/* Pagination */}
        <div className='text-center mt-20 font-bold text-2xl text-violet-700'>
          <button onClick={navigatePrevPage} className='cursor-pointer'><FontAwesomeIcon icon={faBackward} /></button>
          <span className='ms-3 me-3'>{currentPage} of {TotalPages}</span>
          <button onClick={navigateNextPage} className='cursor-pointer'><FontAwesomeIcon icon={faForward} /></button>
        </div>
      </div>
    </>
  )
}

export default Home
