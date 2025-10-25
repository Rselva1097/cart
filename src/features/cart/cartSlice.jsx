import { createSlice } from "@reduxjs/toolkit";
import cartItems from "../../cartItems";

const initialState={
    cartItem:cartItems,
    amount:0,
    total:0,
    isLoading:false
}

const cartSlice=createSlice(
    {
        name:"cart",
        initialState,
        reducers:{
            increment:(state, {payload} ) => {
                const cartItem=state.cartItem.find((item)=>item.id===payload.id)
                cartItem.amount+=1;
            },
            decrement:(state,{payload})=>{
                const cartItem=state.cartItem.find((item)=>item.id===payload.id);
                cartItem.amount-=1;
            },
            removeItem:(state,{payload})=>{
                 state.cartItem=state.cartItem.filter((item)=>item.id !==payload.id);
            },
            clearCart:(state)=>{
                state.cartItem=[];
            }
            ,
            calculateTotals:(state)=>{
                let amount=0;
                let total=0;

                state.cartItem.forEach(element => {
                    amount+=element.amount;
                    total+=element.price * amount;
                });

                state.total=total.toPrecision(5);
                state.amount=amount;
            }
        }
    }
)

export const {increment,decrement,calculateTotals,removeItem,clearCart}=cartSlice.actions;

console.log(cartSlice);


export default cartSlice.reducer;