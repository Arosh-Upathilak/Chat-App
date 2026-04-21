import { createContext, useEffect, useState } from "react";
import * as SecureStore from "expo-secure-store";
import { jwtDecode } from "jwt-decode";
import axios from "axios";
export const AuthContext = createContext<any>(null);

const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [token, setToken] = useState<string>("");
  const [userId, setUserId] = useState<string>("");
  const [userImage,setUserImage] = useState<string>("");
  const [authUser, setAuthUser] = useState<string | null>(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const storedToken  = await SecureStore.getItemAsync("token");
        if (!storedToken || typeof storedToken !== "string") {
          return;
        }
        setAuthUser(storedToken);
        setToken(storedToken);
        const decodeToken = jwtDecode<DecodeTokenProps>(storedToken);
        const userId = decodeToken.id;
        setUserId(userId);
        const response = await axios.get(
        `${process.env.EXPO_PUBLIC_SERVER_URL}/user/${userId}`,
      );
      setUserImage(response.data.existingUser.image.replace('/svg','/jpg'))
      } catch (error) {
        console.log("Token error:", error);
      }
    };

    fetchUser();
  }, []);
  return (
    <AuthContext.Provider value={{ token, userId, setToken,setUserId,userImage,authUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
