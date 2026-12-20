
import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

const Login = lazy(() => import("./pages/Login"));
const Register = lazy(() => import("./pages/Register"));
const BlogList = lazy(() => import("./pages/BlogList"));
const AddBlog = lazy(() => import("./pages/AddBlog"));
const EditBlog = lazy(() => import("./pages/EditBlog"));

function App() {
  return (
    <>
      <Navbar />

      <Suspense fallback={<p>Loading page...</p>}>
        <Routes>
          <Route
            path="/"
            element={<Navigate to="/blogs" replace />}
          />

          <Route path="/blogs" element={<BlogList />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route
            path="/add-blog"
            element={
              <ProtectedRoute>
                <AddBlog />
              </ProtectedRoute>
            }
          />

          <Route
            path="/edit-blog/:id"
            element={
              <ProtectedRoute>
                <EditBlog />
              </ProtectedRoute>
            }
          />
        </Routes>
      </Suspense>
    </>
  );
}

export default App;

