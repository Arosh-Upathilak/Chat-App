import {
  View,
  Text,
  KeyboardAvoidingView,
  Pressable,
  Image,
  TextInput,
  ScrollView,
  ActivityIndicator,
  Alert,
} from "react-native";
import React, { useContext, useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import axios from "axios";
import { validateEmail } from "@/configs/validateEmail";
import * as SecureStore from "expo-secure-store";
import { AuthContext } from "@/context/AuthContext";

const RegisterIndex = () => {
  const [image, setImage] = useState("");
  const [formData, setFormData] = useState<RegisterProps>({
    name: "",
    email: "",
    password: "",
  });
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();
  const onChangeHadler = (name: keyof RegisterProps, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const [loading, setLoading] = useState<boolean>(false);
  const { token,setToken } = useContext(AuthContext);

  useEffect(()=>{
      if(token){
        navigation.replace("MainStack",{screen:"Main"})
      }
    },[token,navigation])
  const handleRegister = async () => {
    if (!formData.name || !formData.email || !formData.password) {
      Alert.alert("Error", "Please fill the all fields");
      return;
    }
    if (!validateEmail(formData.email)) {
      Alert.alert("Error", "Please enter a valid email");
      return;
    }
    try {
      setLoading(true);
      const profileImage = image
        ? image
        : `https://api.dicebear.com/7.x/adventurer/svg?seed=${formData.email}`;
      const response = await axios.post(
        `${process.env.EXPO_PUBLIC_SERVER_URL}/user/register`,
        { ...formData, image: profileImage },
      );
      console.log(response);
      const responseToken = response.data.token;
      await SecureStore.setItemAsync("token", responseToken);
      setToken(responseToken);
      setFormData({
        email: "",
        password: "",
        name: "",
      });
      setImage("");
    } catch (error: any) {
      console.log(error?.response?.data || error.message);
      const message =
        error?.response?.data?.message || error.message || "Failed";
      Alert.alert("Error", message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "white" }}>
      <View style={{ padding: 10, alignItems: "center" }}>
        <KeyboardAvoidingView>
          <ScrollView
            contentContainerStyle={{
              padding: 16,
              paddingBottom: insets.bottom,
            }}
            showsVerticalScrollIndicator={false}
          >
            <View
              style={{
                marginTop: 80,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Text style={{ fontSize: 20, fontWeight: "500" }}>
                Set up yout profile
              </Text>

              <Text
                style={{
                  marginTop: 10,
                  color: "gray",
                  textAlign: "center",
                  marginHorizontal: 12,
                }}
              >
                Profiles are visible to your friends and connections and groups
              </Text>
              <Pressable style={{ marginTop: 20 }}>
                <Image
                  source={{
                    uri: image
                      ? image
                      : "https://cdn-icons-png.flaticon.com/128/149/149071.png",
                  }}
                  style={{ width: 50, height: 50, borderRadius: 25 }}
                />
                <Text
                  style={{
                    textAlign: "center",
                    marginTop: 4,
                    color: "gray",
                    fontSize: 12,
                  }}
                >
                  Add
                </Text>
              </Pressable>
            </View>
            <View style={{ marginTop: 10, paddingHorizontal: 10 }}>
              <Text style={{ fontSize: 18, fontWeight: "600", color: "gray" }}>
                Name
              </Text>
              <View>
                <TextInput
                  value={formData.name}
                  onChangeText={(text) => onChangeHadler("name", text)}
                  placeholderTextColor="#BEBEBE"
                  style={{
                    width: 340,
                    marginTop: 15,
                    borderBottomColor: "#BEBEBE",
                    borderBottomWidth: 1,
                    paddingBottom: 10,
                    fontSize: formData.name ? 15 : 15,
                  }}
                  placeholder="Enter your name"
                />
                <Text
                  style={{
                    fontSize: 18,
                    fontWeight: "600",
                    color: "gray",
                    marginTop: 25,
                  }}
                >
                  Email
                </Text>
                <View>
                  <TextInput
                    value={formData.email}
                    onChangeText={(text) => onChangeHadler("email", text)}
                    placeholderTextColor="#BEBEBE"
                    style={{
                      width: 340,
                      marginTop: 15,
                      borderBottomColor: "#BEBEBE",
                      borderBottomWidth: 1,
                      paddingBottom: 10,
                      fontSize: formData.email ? 15 : 15,
                    }}
                    placeholder="Enter your email"
                  />
                </View>
                <Text
                  style={{
                    fontSize: 18,
                    fontWeight: "600",
                    color: "gray",
                    marginTop: 25,
                  }}
                >
                  Password
                </Text>
                <View>
                  <TextInput
                    secureTextEntry={true}
                    value={formData.password}
                    onChangeText={(text) => onChangeHadler("password", text)}
                    placeholderTextColor="#BEBEBE"
                    style={{
                      width: 340,
                      marginTop: 15,
                      borderBottomColor: "#BEBEBE",
                      borderBottomWidth: 1,
                      paddingBottom: 10,
                      fontFamily: "GeezaPro-Bold",
                      fontSize: formData.password ? 15 : 15,
                      color: "#000",
                    }}
                    placeholder="Enter your password"
                  />
                </View>
                <Text
                  style={{
                    fontSize: 18,
                    fontWeight: "600",
                    color: "gray",
                    marginTop: 25,
                  }}
                >
                  Image
                </Text>
                <View>
                  <TextInput
                    value={image}
                    onChangeText={setImage}
                    placeholderTextColor="#BEBEBE"
                    style={{
                      width: 340,
                      marginTop: 15,
                      borderBottomColor: "#BEBEBE",
                      borderBottomWidth: 1,
                      paddingBottom: 10,
                      fontFamily: "GeezaPro-Bold",
                      fontSize: formData.email ? 15 : 15,
                    }}
                    placeholder="Enter your image url"
                  />
                </View>
              </View>
              <Pressable
                style={{
                  flexDirection: "row",
                  gap: 10,
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: "#fff",
                  borderWidth: 1,
                  borderColor: "#BEBEBE",
                  padding: 15,
                  borderRadius: 30,
                  marginBottom: 16,
                  marginTop: 20,
                }}
              >
                <Image
                  source={require("@/assets/others/google.png")}
                  style={{
                    width: 20,
                    height: 20,
                  }}
                />
                <Text
                  style={{
                    fontSize: 15,
                    fontWeight: "600",
                    color: "#000",
                  }}
                >
                  Continue with Google
                </Text>
              </Pressable>
              <Pressable
                onPress={handleRegister}
                style={{
                  width: 200,
                  backgroundColor: "#4A55A2",
                  padding: 15,
                  marginTop: 10,
                  marginLeft: "auto",
                  marginRight: "auto",
                  borderRadius: 6,
                }}
              >
                {loading ? (
                  <ActivityIndicator size="small" color="#fff" />
                ) : (
                  <Text
                    style={{
                      color: "white",
                      fontSize: 16,
                      fontWeight: "bold",
                      textAlign: "center",
                    }}
                  >
                    Register
                  </Text>
                )}
              </Pressable>
              <Pressable onPress={() => navigation.navigate("Login")}>
                <Text
                  style={{
                    textAlign: "center",
                    color: "gray",
                    fontSize: 16,
                    margin: 12,
                  }}
                >
                  Already have an account? Sign In
                </Text>
              </Pressable>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </View>
    </SafeAreaView>
  );
};

export default RegisterIndex;
