import {Routes,Route,Navigate} from "react-router-dom"
import Login from "./pages/Login";

import BlogList
 from "./pages/BlogList";
 import AddBlog from "./pages/AddBlog";
 import EditBlog from "./pages/EditBlog";
 import Register from "./pages/Register";
 import Navbar from "./components/layout/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";


function App(){
  return (
    <>
      <Navbar/>
        <Routes>
          <Route path="/" element={<Navigate to="/blogs" replace/>}/>
          <Route path="/blogs" element={<BlogList/>}/>
          <Route path="/login" element={<Login/>} />
          <Route path="/register" element={<Register />} />
         

            <Route path="/add-blog" element={
                  <ProtectedRoute>
                    <AddBlog/>
                  </ProtectedRoute>

            }
            />
            <Route path="/edit-blog/:id" element={
              <ProtectedRoute>
                    <EditBlog/>
                  </ProtectedRoute>
            } 
            />

            <Route  path="/" element={<Navigate to="/blogs" replace  />}/>
        </Routes>
      </>
    );

}

export default App;