import {Link,useNavigate} from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../../firebase/firebase";
import { useAuth } from "../../context/AuthContext";


function Navbar(){
    const {user,loading}= useAuth();
    const navigate= useNavigate();
    
    const handleLogout = async () => {
        try {
            await signOut(auth);
            navigate("/blogs");
        } catch (error) {
            console.error("Logout failed:", error);
        }
    };


    return (
        <nav className="navbar">
            <Link to={"/blogs"} className="logo">
                BlogSpace<span>.</span> 
            </Link>

            {!loading &&(
                <div className="nav-actions">
                    {user ?(
                        <>
                            <span className="nav-username">
                                {user.displayName || user.email}
                            </span>

                            <button 
                                className="logout-btn" 
                                onClick={handleLogout}
                            >
                                Logout
                            </button>
                        </>
                    ):(
                        <button 
                            className="login-btn"
                            onClick={()=>navigate("/login")}
                             >
                                Login
                             </button>
                    )}

                </div>
            )}
        </nav>
    );

}

export default Navbar;