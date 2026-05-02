import React from 'react'
import { Outlet } from 'react-router-dom';

const PrivateRoute = ({ allowedRoles }) => {
  const userRole = localStorage.getItem('userRole');

  if (!userRole || !allowedRoles.includes(userRole)) {
    return <div>Access Denied</div>;
  }

  return <Outlet />;
};

export default PrivateRoute;