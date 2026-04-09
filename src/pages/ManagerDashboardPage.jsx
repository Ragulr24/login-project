import React from "react";
import Button from "../components/Button";
import { useNavigate } from "react-router";

const ManagerDashboardPage = () => {
     const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("role");
    navigate('/')
  };
  return (
    <>
      <div className="flex justify-end m-2">
        <Button className='secondary' type="button" onClick={handleLogout}>
          Logout
        </Button>
      </div>
      <div className="flex justify-center items-center h-screen text-2xl font-bold">
        Welcome Manager
      </div>
    </>
  );
};

export default ManagerDashboardPage;
