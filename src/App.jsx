import Navbar from './components/Navbar'
import CartContainer from './components/CartContainer'
import {  useEffect } from 'react'
import { calculateTotals } from './features/cart/cartSlice';
import { useDispatch,useSelector } from 'react-redux';
import Modal from './components/Modal';

function App() {
  const {cartItem,isLoading}=useSelector((store)=>store.cart);
  const {isOpen}=useSelector((store)=>store.modal);
  const dispatch=useDispatch();
  console.log(isOpen);
  

  useEffect(()=>{
    dispatch(calculateTotals());
  },[cartItem])

  return (
    <>
    {isOpen && <Modal></Modal>}
    <Navbar />
    <CartContainer></CartContainer>
    </>
  )
}

export default App
