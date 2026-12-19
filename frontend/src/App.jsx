import React, { useEffect, useState } from "react";

import { setUserData } from "./redux/userSlice";
import { useDispatch, useSelector } from "react-redux";

import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

import Login from "./pages/Login";
import Home from "./pages/Home";
import Agents from "./pages/Agents";
import Intergartion from "./pages/Intergartion";
import CreateAgent from "./pages/CreateAgent";

import { fetchMeApi } from "./features/auth";

const App = () => {
  const dispatch = useDispatch();

  const { userData } = useSelector((state) => state.user);

  // Authentication loading state
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const fetchUserData = async () => {
      try {
        const user = await fetchMeApi();

        if (active) {
          dispatch(setUserData(user));
        }

      } catch (error) {
        console.error("Authentication failed:", error);

        if (active) {
          dispatch(setUserData(null));
        }

      } finally {
        if (active) {
          setAuthLoading(false);
        }
      }
    };

    fetchUserData();

    return () => {
      active = false;
    };
  }, [dispatch]);

  // Wait until authentication check completes
  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#121317] text-white">
        <p>Checking authentication...</p>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/login"
          element={
            userData
              ? <Navigate to="/" replace />
              : <Login />
          }
        />

        <Route
          path="/"
          element={
            userData
              ? <Home />
              : <Navigate to="/login" replace />
          }
        />

        <Route
          path="/agents"
          element={
            userData
              ? <Agents />
              : <Navigate to="/login" replace />
          }
        />

        <Route
          path="/integrations"
          element={
            userData
              ? <Intergartion />
              : <Navigate to="/login" replace />
          }
        />

        <Route
          path="/agents/new"
          element={
            userData
              ? <CreateAgent />
              : <Navigate to="/login" replace />
          }
        />

      </Routes>
    </BrowserRouter>
  );
};

export default App;