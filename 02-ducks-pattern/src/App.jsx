import { useDispatch, useSelector } from 'react-redux';
import { login, logout, selectUser } from './store/auth.duck';
import { increment, decrement, selectCount } from './store/counter.duck';

export default function App() {
  const dispatch = useDispatch();
  const user = useSelector(selectUser);
  const count = useSelector(selectCount);
  return <main>
    <h1>Ducks Pattern</h1>
    <p>Reducer, actions, and selectors for a domain live together in one <code>.duck.js</code> file.</p>
    <div className="card"><p>User: {user || 'Guest'}</p><button onClick={() => dispatch(login())}>Login</button><button onClick={() => dispatch(logout())}>Logout</button></div>
    <div className="card"><p>Count: {count}</p><button onClick={() => dispatch(decrement())}>-</button><button onClick={() => dispatch(increment())}>+</button></div>
  </main>;
}
