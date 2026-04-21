import { View, Text, Pressable, Image } from "react-native";
import React, { useContext, useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import AntDesign from "@expo/vector-icons/AntDesign";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";
import Entypo from "@expo/vector-icons/Entypo";
import * as SecureStore from "expo-secure-store";
import { AuthContext } from "@/context/AuthContext";
import axios from "axios";
import Chat from "@/components/Chat";

const ChatIndex = () => {
  const [options, setOptions] = useState(["Chats"]);
  const [chats, setChats] = useState<UserProps[]>([]);
  const [requests, setRequests] = useState<RequestType[]>([]);
  const { token, setToken, setUserId, userId,userImage } = useContext(AuthContext);

  const chooseOption = (option: string) => {
    if (options.includes(option)) {
      setOptions(options.filter((c) => c !== option));
    } else {
      setOptions([...options, option]);
    }
  };
  const navigation = useNavigation<any>();
  const logout = () => {
    clearAuthToken();
  };

  const getrequests = async () => {
    try {
      const response = await axios.get(
        `${process.env.EXPO_PUBLIC_SERVER_URL}/chat/${userId}`,
      );
      setRequests(response.data.requests);
    } catch (error) {
      console.log('error', error);
    }
  };

  useEffect(() => {
    if (userId) {
      getrequests();
    }
  }, [userId]);

  const clearAuthToken = async () => {
    try {
      await SecureStore.deleteItemAsync("token");
      setToken("");
      navigation.replace("Login");
    } catch (error) {
      console.log("Error", error);
    }
  };

  const acceptRequest = async (requestId : string) => {
    try {
      const response = await axios.post( `${process.env.EXPO_PUBLIC_SERVER_URL}/chat/acceptrequest`, {
        userId: userId,
        requestId: requestId,
      });

      

      if (response.status === 200) {
        await getrequests();
      }
    } catch (error) {
      console.log('error', error);
    }
  };

   const getUser = async () => {
    try {
      const response = await axios.get(`${process.env.EXPO_PUBLIC_SERVER_URL}/chat/chatUser/${userId}`);
      setChats(response.data.friends);
      console.log(response.data)
    } catch (error) {
      console.log('Error fetching user', error);
      throw error;
    }
  };

   useEffect(() => {
    if (userId) {
      getUser();
    }
  }, [userId]);

  console.log("userImage",userImage)

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "white" }}>
      <View
        style={{
          padding: 10,
          flexDirection: "row",
          alignItems: "center",
          gap: 10,
          justifyContent: "space-between",
        }}
      >
        <Pressable onPress={logout}>
          <Image
            style={{ width: 60, height: 60, borderRadius: 15 }}
            source={{
              uri: userImage,
            }}
          />
        </Pressable>
        <Text style={{ fontSize: 15, fontWeight: "500" }}>Chats</Text>

        <View>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
            <AntDesign name="camera" size={26} color="black" />
            <Ionicons
              name="person-outline"
              onPress={() => navigation.navigate("People")}
              size={26}
              color="black"
            />
          </View>
        </View>
      </View>

      <View style={{ padding: 10 }}>
        <Pressable
          onPress={() => chooseOption('Chats')}
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <View>
            <Text>Chats</Text>
          </View>
          <Entypo name="chevron-small-down" size={24} color="black" />
        </Pressable>

        <View>
          {options?.includes("Chats") &&
            (chats?.length > 0 ? (
              <View>
                {chats?.map((item) => (
                  <Chat item={item} key={item?.id} />
                ))}
              </View>
            ) : (
              <View
                style={{
                  height: 300,
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <View>
                  <Text style={{ textAlign: "center", color: "gray" }}>
                    No Chats yet
                  </Text>
                  <Text style={{ marginTop: 4, color: "gray" }}>
                    Get started by messaging a friend
                  </Text>
                </View>
              </View>
            ))}
        </View>

        <Pressable
          onPress={() => chooseOption('Requests')}
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <View>
            <Text>Requests</Text>
          </View>
          <Entypo name="chevron-small-down" size={26} color="black" />
        </Pressable>

        <View style={{ marginVertical: 12 }}>
          {options?.includes("Requests") && (
            <View>
              <Text style={{ fontSize: 15, fontWeight: "500" }}>
                Checkout all the requests
              </Text>

              {requests?.map((item, index) => (
                <Pressable key={index} style={{ marginVertical: 12 }}>
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 10,
                    }}
                  >
                    <Pressable>
                      <Image
                        source={{ uri: item.from?.image.replace('/svg','/jpg') }}
                        style={{ width: 40, height: 40, borderRadius: 20 }}
                      />
                    </Pressable>

                    <View style={{ flex: 1 }}>
                      <Text style={{ fontSize: 15, fontWeight: "500" }}>
                        {item?.from?.name}
                      </Text>

                      <Text style={{ marginTop: 4, color: "gray" }}>
                        {item?.message}
                      </Text>
                    </View>

                    <Pressable
                      onPress={() => acceptRequest(item.id)}
                      style={{
                        padding: 8,
                        backgroundColor: "#005187",
                        width: 75,
                        borderRadius: 5,
                      }}
                    >
                      <Text
                        style={{
                          fontSize: 13,
                          textAlign: "center",
                          color: "white",
                        }}
                      >
                        Accept
                      </Text>
                    </Pressable>

                    <AntDesign name="delete" size={26} color="red" />
                  </View>
                </Pressable>
              ))}
            </View>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
};

export default ChatIndex;
