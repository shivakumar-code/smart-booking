import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Home from '../pages/Home';
import PrivateRoute from '../components/PrivateRoute';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import ForgotPage from '../pages/ForgotPage';
// import SplashLogin from '../components/SplashLogin';

const AppRoutes: React.FC = () => {
  return (
    <>
    <div style={{padding:20, fontSize:24, fontWeight:'bold', textAlign:'center'}}>
    Welcome To Smart Budget Booking World
    </div>
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<LoginPage />} />
      {/* <Route path="/login" element={<SplashLogin />} /> */}

      <Route
        path="/home"
        element={
            <PrivateRoute>
            <Home />
          </PrivateRoute>
        }
        />
         <Route path="/register" element={<RegisterPage/>}/>
      <Route path="/forgot" element={<ForgotPage/>} />
      {/* <Route path="/register" element={<div style={{padding:20}}>Register (placeholder)</div>} />
      <Route path="/forgot" element={<div style={{padding:20}}>Forgot password (placeholder)</div>} /> */}
      <Route path="*" element={<div style={{padding:20}}>Not found</div>} />
    </Routes>
    </>
  );
};

export default AppRoutes;