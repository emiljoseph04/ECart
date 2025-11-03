import { createSlice } from "@reduxjs/toolkit";

const wishlistSlice=createSlice({
    name:"wishlist",
    initialState:[],  //empty because more than one data will come
    reducers:{
        //add to wishlist
        addToWishListItem:(state,action)=>{
            state.push(action.payload)
        },
        removeWishListItem:(state,action)=>{
            return state.filter(item=>item.id!=action.payload)
        }
    }
})

export const {addToWishListItem,removeWishListItem}=wishlistSlice.actions
export default wishlistSlice.reducer