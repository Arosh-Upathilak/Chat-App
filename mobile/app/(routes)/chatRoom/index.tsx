import {
  View,
  Text,
  Pressable,
  KeyboardAvoidingView,
  ScrollView,
  TextInput,
} from "react-native";
import React, { useContext, useEffect, useLayoutEffect, useState } from "react";
import { useNavigation } from "expo-router";
import { AuthContext } from "@/context/AuthContext";
import { useSocketContext } from "@/context/SocketContext";
import { RouteProp, useRoute } from "@react-navigation/native";
import Ionicons from "@expo/vector-icons/Ionicons";
import Entypo from "@expo/vector-icons/Entypo";
import Feather from "@expo/vector-icons/Feather";
import axios from "axios";
import { useRef } from "react";

const ChatRoomIndex = () => {
  const navigation = useNavigation<any>();
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<MessagesProps[]>([]);
  const { token, userId, setToken, setUserId } = useContext(AuthContext);
  const { socket } = useSocketContext();
  type RequestRouteProp = RouteProp<RootStackParamList, "Request">;
  const route = useRoute<RequestRouteProp>();
  const scrollViewRef = useRef<ScrollView>(null);
  useEffect(() => {
  scrollViewRef.current?.scrollToEnd({ animated: true });
}, [messages]);

  useLayoutEffect(() => {
    return navigation.setOptions({
      headerTitle: "",
      headerLeft: () => (
        <Pressable
          style={{ flexDirection: "row", alignItems: "center", gap: 10 }}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color="black" />
          <View>
            <Text>{route?.params?.name}</Text>
          </View>
        </Pressable>
      ),
    });
  }, []);

useEffect(() => {
  if (!socket) return;

  const handleNewMessage = (newMessage: any) => {
    newMessage.shouldShake = true;

    setMessages((prev) => [...prev, newMessage]); // ✅ FIX
  };

  socket.on("newMessage", handleNewMessage);

  return () => {
    socket.off("newMessage", handleNewMessage);
  };
}, [socket,message,setMessage]);

   const fetchMessages = async () => {
    try {
      const senderId = userId;
      const receiverId = route?.params?.receiverId;

      const response = await axios.get(`${process.env.EXPO_PUBLIC_SERVER_URL}/message/getMessage`, {
        params: {senderId, receiverId},
      });

      setMessages(response.data.messages);
    } catch (error) {
      console.log('Error', error);
    }
  };


  useEffect(() => {
    fetchMessages();
  }, []);

  
  const sendMessage = async (senderId: string, receiverId: string) => {
    try {
      await axios.post(
        `${process.env.EXPO_PUBLIC_SERVER_URL}/message/sendMessage`,
        { senderId, receiverId, message },
      );

      socket.emit("sendMessage",{ senderId, receiverId, message })
      setMessage("")
      setTimeout(()=>{
        fetchMessages()
      },100)
    } catch (error) {
      console.log("Error", error);
    }
  };

  const formatTime = (time: string | Date) => {
  return new Date(time).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "numeric",
  });
};


  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: "white" }}>
      <ScrollView ref={scrollViewRef}> 
        {messages?.map((item, index) => {
          return (
            <Pressable
            key={index}
              style={[
                item?.senderId === userId
                  ? {
                      alignSelf: "flex-end",
                      backgroundColor: "#DCF8C6",
                      padding: 8,
                      maxWidth: "60%",
                      borderRadius: 7,
                      margin: 10,
                    }
                  : {
                      alignSelf: "flex-start",
                      backgroundColor: "white",
                      padding: 8,
                      margin: 10,
                      borderRadius: 7,
                      maxWidth: "60%",
                    },
              ]}
            >
              <Text style={{ fontSize: 13, textAlign: "left" }}>
                {item?.message}
              </Text>
              <Text
                style={{
                  textAlign: "right",
                  fontSize: 9,
                  color: "gray",
                  marginTop: 4,
                }}
              >
                {formatTime(item?.timeStamp)}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <View
        style={{
          backgroundColor: "white",
          flexDirection: "row",
          alignItems: "center",
          paddingHorizontal: 10,
          paddingVertical: 10,
          borderTopWidth: 1,
          borderTopColor: "#dddddd",
          marginBottom: 20,
        }}
      >
        <Entypo name="emoji-happy" size={24} color="gray" />

        <TextInput
          placeholder="type your message..."
          value={message}
          onChangeText={setMessage}
          style={{
            flex: 1,
            height: 40,
            borderWidth: 1,
            borderColor: "#ddddd",
            borderRadius: 20,
            paddingHorizontal: 10,
            marginLeft: 10,
          }}
        />

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 8,
            marginHorizontal: 8,
          }}
        >
          <Entypo name="camera" size={24} color="gray" />

          <Feather name="mic" size={24} color="gray" />
        </View>

        <Pressable
          onPress={() => sendMessage(userId, route?.params?.receiverId)}
          style={{
            backgroundColor: "#0066b2",
            paddingHorizontal: 12,
            paddingVertical: 8,
            borderRadius: 20,
          }}
        >
          <Text style={{ textAlign: "center", color: "white" }}>Send</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
};

export default ChatRoomIndex;
