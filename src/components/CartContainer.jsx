import { useDispatch, useSelector } from "react-redux";
import CartItem from "./CartItem";
import { openModal } from "../features/modal/modalSlice";
const CartContainer = () => {
  const dispatch=useDispatch();
  const {cartItem,isLoading,total}=useSelector((state)=>state.cart);

  if(isLoading){
    return <div className="loading">Loading...</div>
  }

  if(cartItem.length===0){
    return (
      <section className="cart">
        <header>
          <h2>Your Bag</h2>
          <h4 className="empty-cart">is currently empty</h4>
        </header>
      </section>
    )
  }

  return (
    <section className="cart">
    <header>
      <h2>My Bag</h2>
    </header>
    <section className="section-center">
        {cartItem.map((item) => {
          return  <CartItem key={item.id} {...item} />
        })}
    </section>
    <footer>
        <hr />
        <div className="cart-total">
            <h4>
               total   <span>${total}</span>
            </h4>
        </div>
        <button className="clear-btn"
        onClick={()=>{
          dispatch(openModal())
        }}
        >clear cart</button>
    </footer>
    </section>
  );
};

export default CartContainer;