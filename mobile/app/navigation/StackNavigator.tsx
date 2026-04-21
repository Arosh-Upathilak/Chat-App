import React, { useContext, useEffect } from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import AntDesign from "@expo/vector-icons/AntDesign";
import LoginIndex from "../(routes)/login";
import RegisterIndex from "../(routes)/register";
import PeopleIndex from "../(routes)/people";
import ChatIndex from "../(tab)/chat";
import ProfileIndex from "../(tab)/profile";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "react-native";
import * as NavigationBar from "expo-navigation-bar";
import { AuthContext } from "@/context/AuthContext";
import RequestChatRoomIndex from "../(routes)/requestChatRoom";
import ChatRoomIndex from "../(routes)/chatRoom";

const StackNavigator = () => {
  const Stack = createNativeStackNavigator();
  const Tab = createBottomTabNavigator();
  const insets = useSafeAreaInsets();
  useEffect(() => {
    NavigationBar.setButtonStyleAsync("dark");
  }, []);
  const { token } = useContext(AuthContext);

  function BottomTabs() {
    return (
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            backgroundColor: "#101010",
            height: 60 + insets.bottom,
            paddingTop: 10,
            paddingBottom: insets.bottom + 10,
          },
          tabBarActiveTintColor: "#ffffff",
          tabBarInactiveTintColor: "#989898",
          tabBarLabelStyle: {
            fontSize: 12,
            marginBottom: 4,
          },
        }}
      >
        <Tab.Screen
          name="Chats"
          component={ChatIndex}
          options={{
            tabBarIcon: ({ color }) => (
              <AntDesign name="message" size={22} color={color} />
            ),
          }}
        />
        <Tab.Screen
          name="Profile"
          component={ProfileIndex}
          options={{
            tabBarIcon: ({ color }) => (
              <AntDesign name="profile" size={22} color={color} />
            ),
          }}
        />
      </Tab.Navigator>
    );
  }

  const AuthStack = () => {
    return (
      <Stack.Navigator>
        <Stack.Screen
          name="Login"
          component={LoginIndex}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Register"
          component={RegisterIndex}
          options={{ headerShown: false }}
        />
      </Stack.Navigator>
    );
  };

  function MainStack() {
    return (
      <Stack.Navigator>
        <Stack.Screen
          name="Main"
          component={BottomTabs}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="People"
          component={PeopleIndex}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Request"
          component={RequestChatRoomIndex}
          options={{ headerShown: true }}
        />
        <Stack.Screen
          name="ChatRoom"
          component={ChatRoomIndex}
          options={{ headerShown: true }}
        />
      </Stack.Navigator>
    );
  }
  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      {token === null || token === "" ? <AuthStack /> : <MainStack />}
    </>
  );
};

export default StackNavigator;
