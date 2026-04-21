import AuthProvider from "@/context/AuthContext";
import StackNavigator from "./navigation/StackNavigator";
import { SocketContextProvider } from "@/context/SocketContext";

export default function Index() {
  return (
    <AuthProvider>
      <SocketContextProvider>
      <StackNavigator />
      </SocketContextProvider>
    </AuthProvider>
  );
}
