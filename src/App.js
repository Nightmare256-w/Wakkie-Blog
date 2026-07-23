import './App.css';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Login from './pages/Login';
import Posts from './pages/Posts';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Myposts from './pages/Myposts';

function App() {
  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route element={<ProtectedRoute />}>
          <Route element={<Layout />}>
            <Route path="/posts" element={<Posts />} />
            <Route path="/dashboard" element={<Posts />} />
            <Route path="/myposts" element={<Myposts />} />
          </Route>
        </Route>
        <Route path="/Posts" element={<Navigate to="/posts" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;
