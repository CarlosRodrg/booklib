import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store';

import { ProtectedRoute, AdminRoute } from './components/layout/ProtectedRoute';
import AppLayout from './components/layout/AppLayout';

import Login    from './components/sections/Login';
import Register from './components/sections/Register';
import Landing  from './components/sections/Landing';
import Dashboard from './components/sections/Dashboard';
import Books    from './components/sections/Books';
import Authors  from './components/sections/Authors';
import Members  from './components/sections/Members';
import Loans    from './components/sections/Loans';
import About    from './components/sections/About';
import AdminUsers from './components/sections/AdminUsers';

import './index.css';

export default function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          {/* Rutas públicas */}
          <Route path="/login"    element={<Login/>}/>
          <Route path="/register" element={<Register/>}/>

          {/* Rutas protegidas — requieren login */}
          <Route element={<ProtectedRoute><AppLayout/></ProtectedRoute>}>
            <Route path="/"          element={<Landing/>}/>
            <Route path="/dashboard" element={<Dashboard/>}/>
            <Route path="/books"     element={<Books/>}/>
            <Route path="/authors"   element={<Authors/>}/>
            <Route path="/members"   element={<Members/>}/>
            <Route path="/loans"     element={<Loans/>}/>
            <Route path="/about"     element={<About/>}/>

            {/* Ruta oculta — solo admin */}
            <Route path="/admin/users" element={<AdminRoute><AdminUsers/></AdminRoute>}/>
          </Route>

          {/* Redirigir rutas desconocidas al login */}
          <Route path="*" element={<Navigate to="/login" replace/>}/>
        </Routes>
      </BrowserRouter>
    </Provider>
  );
}