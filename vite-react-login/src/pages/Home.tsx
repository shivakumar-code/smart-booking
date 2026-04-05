import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const logout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div style={{padding:24}}>
      <h1>Home</h1>
      <p>Protected content for signed-in users.</p>
      <button onClick={logout} className="btn">Logout</button>
    </div>
  );
};

export default Home;