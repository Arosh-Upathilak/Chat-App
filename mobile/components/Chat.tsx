import { View, Text, Pressable,Image } from 'react-native'
import React, { useContext, useEffect, useState } from 'react'
import { AuthContext } from '@/context/AuthContext';
import { useNavigation } from 'expo-router';
import axios from 'axios';

const Chat = ({item}: ChatProps) => {
  const navigation = useNavigation<any>();
  const {userId} = useContext(AuthContext);
   const [messages, setMessages] = useState<MessagesProps[]>([]);
   
 const fetchMessages = async () => {
    try {
      const senderId = userId;
      const receiverId = item?.id;

      console.log(senderId);
      console.log(receiverId);

      const response = await axios.get(`${process.env.EXPO_PUBLIC_SERVER_URL}/message/getMessage`, {
        params: {senderId, receiverId},
      });

      setMessages(response.data.messages);
    } catch (error) {
      console.log(error);
    }
  };
  console.log("messages",messages)
  useEffect(() => {
    fetchMessages();
  }, []);
  const getLastMessage = () => {
    const n = messages.length;

    return messages[n - 1];
  };
  const lastMessage = getLastMessage();

  return (
     <Pressable
      onPress={() =>
        navigation.navigate('ChatRoom',{
          name: item?.name,
          receiverId: item?.id,
          image: item?.image,
        })
      }
      style={{marginVertical: 5}}>
      <View style={{flexDirection: 'row', alignItems: 'center', gap: 10}}>
        <Pressable>
          <Image
            source={{uri: item.image.replace('/svg','/jpg') }}
            style={{width: 40, height: 40, borderRadius: 20}}
          />
        </Pressable>

        <View>
          <Text style={{fontSize: 15, fontWeight: '500'}}>{item.name}</Text>
          <Text style={{marginTop: 4, color: 'gray'}}>
            {lastMessage
              ? lastMessage.message
              : `Start chat with ${item?.name}`}
          </Text>
        </View>
      </View>
    </Pressable>
  )
}

export default Chat