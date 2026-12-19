import { createContext,useContext,useEffect
    ,useState
 } from "react";

 import { onAuthStateChanged } from "firebase/auth";
 import { auth } from "../firebase/firebase";

 const AuthContext= createContext();

 export function AuthProvider({children}){
    const [user,setUser]= useState(null);
    const [loading,setLoading]=useState(true);

    useEffect(()=>{
        const unsuscribe= onAuthStateChanged(auth,(currentUser)=>{
            setUser(currentUser);
            setLoading(false);
        });
        return ()=>unsuscribe();
    },[]);

    return (
        <AuthContext.Provider value={{user,loading}}>
        {children}
        </AuthContext.Provider>
    );
 }

 // eslint-disable-next-line react-refresh/only-export-components
 export function useAuth(){
    return useContext(AuthContext);
 }