import { useDispatch } from "react-redux";
import { ChevronDown, ChevronUp } from "../icons";
import { increment,decrement, calculateTotals ,removeItem} from "../features/cart/cartSlice";

const CartItem = ({id,img,title,amount,price}) => {
  const dispatch=useDispatch();
    
  return (
    <article>
       <img src={img} alt={title} className="img"/>
       <div >
         <h4 className="title">{title}</h4>
         <h4 className="price">${price}</h4>
         <button className="remove-btn" 
         onClick={()=>{
          dispatch(removeItem({id}));
         }}
          >remove</button>
       </div>
       <div>
            <button className="amount-btn"
                 onClick={()=>{
                 dispatch(increment({id}));
                }
              }><ChevronUp></ChevronUp></button>  
            <p className="amount">{amount}</p>
            <button className="amount-btn"
               onClick={()=>{
                dispatch(decrement({id}))
               }}
               ><ChevronDown></ChevronDown></button>
       </div>
    </article>
  );
};


export default CartItem;