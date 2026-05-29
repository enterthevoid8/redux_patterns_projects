import { useDispatch, useSelector } from 'react-redux';
import { addTodo, selectTodos } from './modules/todos';
import { toggleCompact, selectCompact } from './modules/preferences';

export default function App() {
  const dispatch = useDispatch();
  const todos = useSelector(selectTodos);
  const compact = useSelector(selectCompact);
  return <main>
    <h1>Module-Based Pattern</h1>
    <p>Each module exposes a public API through its own <code>index.js</code>.</p>
    <button onClick={() => dispatch(addTodo(`Todo ${todos.length + 1}`))}>Add todo</button>
    <button onClick={() => dispatch(toggleCompact())}>Toggle compact</button>
    <ul>{todos.map(t => <li key={t} style={{ margin: compact ? 0 : 8 }}>{t}</li>)}</ul>
  </main>;
}
