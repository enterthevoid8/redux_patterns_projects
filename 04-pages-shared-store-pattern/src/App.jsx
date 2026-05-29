import { useDispatch, useSelector } from 'react-redux';
import { setName } from './shared/store/authSlice';
import { selectProduct } from './pages/ProductPage/productPageSlice';
import { nextStep, reset } from './pages/CheckoutPage/checkoutSlice';

export default function App() {
  const dispatch = useDispatch();
  const state = useSelector(s => s);
  return <main>
    <h1>Pages + Shared Store Pattern</h1>
    <p>Route-specific state sits beside pages; reusable global state sits in <code>shared/store</code>.</p>
    <div className="card"><p>User: {state.auth.name}</p><button onClick={() => dispatch(setName('Meera'))}>Set shared auth</button></div>
    <div className="card"><p>Product page selected: {state.productPage.selectedProduct}</p><button onClick={() => dispatch(selectProduct('Mouse'))}>Select Mouse</button></div>
    <div className="card"><p>Checkout step: {state.checkout.step}</p><button onClick={() => dispatch(nextStep())}>Next step</button><button onClick={() => dispatch(reset())}>Reset</button></div>
  </main>;
}
