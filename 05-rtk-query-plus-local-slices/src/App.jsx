import { useDispatch, useSelector } from 'react-redux';
import { useGetPostsQuery } from './services/api';
import { togglePosts } from './features/ui/uiSlice';

export default function App() {
  const dispatch = useDispatch();
  const showPosts = useSelector(s => s.ui.showPosts);
  const { data = [], isLoading, isError } = useGetPostsQuery();
  return <main>
    <h1>RTK Query + Local Slices</h1>
    <p>RTK Query manages server cache; normal slices manage local UI/client state.</p>
    <button onClick={() => dispatch(togglePosts())}>Toggle posts</button>
    {isLoading && <p>Loading posts...</p>}
    {isError && <p>Could not load posts. Check your internet connection.</p>}
    {showPosts && <ul>{data.map(post => <li key={post.id}>{post.title}</li>)}</ul>}
  </main>;
}
