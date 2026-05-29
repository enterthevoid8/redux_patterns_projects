import { useDispatch, useSelector } from 'react-redux';
import { login, logout } from './features/auth/authSlice';
import { addItem, clearCart } from './features/cart/cartSlice';

export default function App() {
  const dispatch = useDispatch();
  const user = useSelector(state => state.auth.user);
  const items = useSelector(state => state.cart.items);
  return <main>
    <h1>Feature Slices Pattern</h1>
    <p>Each feature has its own slice file under <code>src/features</code>.</p>
    <div className="card">
      <h2>Auth</h2>
      <p>User: {user ? user.name : 'Guest'}</p>
      <button onClick={() => dispatch(login())}>Login</button>
      <button onClick={() => dispatch(logout())}>Logout</button>
    </div>
    <div className="card">
      <h2>Cart</h2>
      <p>Items: {items.length}</p>
      <button onClick={() => dispatch(addItem({ id: Date.now(), name: 'Book' }))}>Add item</button>
      <button onClick={() => dispatch(clearCart())}>Clear</button>
    </div>
  </main>;
}
