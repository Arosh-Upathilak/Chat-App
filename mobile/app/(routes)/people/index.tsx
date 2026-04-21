import { View, Text, FlatList, Alert } from "react-native";
import React, { useContext, useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { AuthContext } from "@/context/AuthContext";
import User from "@/components/User";
import axios from "axios";
import { useNavigation } from "expo-router";

const PeopleIndex = () => {
  const [users, setUsers] = useState<UserProps[]>([]);
  const { token, userId } = useContext(AuthContext);
  const [loading, setLoading] = useState<boolean>(false);
  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        `${process.env.EXPO_PUBLIC_SERVER_URL}/user/getUsers`,
      );
      setUsers(response.data.users);
    } catch (error: any) {
      console.log(error?.response?.data || error.message);
      const message =
        error?.response?.data?.message || error.message || "Failed";
      Alert.alert("Error", message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);
  return (
    <SafeAreaView>
      <View>
        <Text
          style={{
            textAlign: "center",
            fontSize: 15,
            fontWeight: "500",
            marginTop: 12,
          }}
        >
          People using signal
        </Text>
      </View>
      <FlatList
        data={users}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <User item={item} />}
      />
    </SafeAreaView>
  );
};

export default PeopleIndex;
