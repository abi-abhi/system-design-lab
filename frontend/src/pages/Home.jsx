import { useAuth } from '../context/AuthContext';

function Home() {
  const { user, logout } = useAuth();

  return (
    <div>
      <h1>Photo Sharing App</h1>

      <p>
        Welcome, {user?.name}!
      </p>

      <button onClick={logout}>
        Logout
      </button>
    </div>
  );
}

export default Home;