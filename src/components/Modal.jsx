import { clearCart } from "../features/cart/cartSlice";
import { useDispatch } from 'react-redux';
import { closeModal } from "../features/modal/modalSlice";

const Modal = () => {
    const dispatch=useDispatch();
  return (
    <aside className="modal">
        <div className="modal-container">
            <h4>do you wanna to remove all the items in your bag ? </h4>
            <div className="btn-container">
                <button type="button" className="btn confirm-btn"
                onClick={()=>{
                    dispatch(clearCart())
                    dispatch(closeModal())
                }}
                >confirm</button>
                <button type="button" className="btn clear-btn"
                 onClick={()=>{
                    dispatch(closeModal())
                }}
                >cancel</button>
            </div>
        </div>
    </aside>
  );
};

export default Modal;