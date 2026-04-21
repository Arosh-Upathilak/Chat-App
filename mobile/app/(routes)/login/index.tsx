import {
  View,
  Text,
  KeyboardAvoidingView,
  Image,
  TextInput,
  Pressable,
  Platform,
  Alert,
  ActivityIndicator,
} from "react-native";
import React, { useContext, useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { GoogleSignin } from "@react-native-google-signin/google-signin";
import { validateEmail } from "@/configs/validateEmail";
import axios from "axios";
import * as SecureStore from "expo-secure-store";
import { AuthContext } from "@/context/AuthContext";

const LoginIndex = () => {
  const [formData, setFormData] = useState<LoginProps>({
    email: "",
    password: "",
  });
  const navigation = useNavigation<any>();
  const onChangeHadler = (name: keyof LoginProps, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const [loading, setLoading] = useState<boolean>(false);
  const { token,setToken } = useContext(AuthContext);
  /*const [isSigningIn, setIsSigningIn] = useState(false);

  const configureGoogleSignIn = () => {
    if (Platform.OS === "android") {
      GoogleSignin.configure({
        webClientId:
          "713997767378-brdlandekcihdj9108clv7imfekjr0db.apps.googleusercontent.com",
      });
    }
    console.log(process.env.EXPO_PUBLIC_ANDROID_GOOGLE_API_KEY);
  };

  useEffect(() => {
    configureGoogleSignIn();
  }, []);

  const googleSignIn = async () => {
    if (isSigningIn) return; 

    try {
      setIsSigningIn(true);
      await GoogleSignin.hasPlayServices();
      const userInfo = await GoogleSignin.signIn();
      console.log("userInfo : ", userInfo);
    } catch (error: any) {
      console.log(error);
    } finally {
      setIsSigningIn(false);
    }
  };*/


  useEffect(()=>{
    if(token){
      navigation.replace("MainStack",{screen:"Main"})
    }
  },[token,navigation])
  const handleLogin = async () => {
    if (!formData.email || !formData.password) {
      Alert.alert("Error", "Please fill the all fields");
      return;
    }
    if (!validateEmail(formData.email)) {
      Alert.alert("Error", "Please enter a valid email");
      return;
    }
    try {
      setLoading(true);
      const response = await axios.post(
        `${process.env.EXPO_PUBLIC_SERVER_URL}/user/login`,
        formData,
      );
      console.log(response);
      const responseToken = response.data.token;
      await SecureStore.setItemAsync("token", responseToken);
      setToken(responseToken);
      setFormData({
        email: "",
        password: "",
      });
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
          <View
            style={{
              marginTop: 60,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Text style={{ fontSize: 25, fontWeight: "500" }}>
              Login to your account
            </Text>
          </View>
          <View style={{ marginTop: 50 }}>
            <Text style={{ fontSize: 18, fontWeight: "600", color: "gray" }}>
              Email
            </Text>
            <View>
              <TextInput
                value={formData.email}
                onChangeText={(text: string) => onChangeHadler("email", text)}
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
                onChangeText={(text: string) =>
                  onChangeHadler("password", text)
                }
                placeholderTextColor="#BEBEBE"
                style={{
                  width: 340,
                  marginTop: 15,
                  borderBottomColor: "#BEBEBE",
                  borderBottomWidth: 1,
                  paddingBottom: 10,
                  fontSize: formData.password ? 15 : 15,
                  color: "#000",
                }}
                placeholder="Enter your password"
              />
            </View>
            <Pressable
              /*onPress={googleSignIn}
              disabled={isSigningIn}*/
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
              onPress={handleLogin}
              disabled={loading}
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
                  Login
                </Text>
              )}
            </Pressable>
            <Pressable onPress={() => navigation.navigate("Register")}>
              <Text
                style={{
                  textAlign: "center",
                  color: "gray",
                  fontSize: 16,
                  margin: 12,
                }}
              >
                {"Don't have an account? Sign Up"}
              </Text>
            </Pressable>
          </View>
          <View
            style={{
              marginTop: 20,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Image
              style={{ width: 140, height: 170 }}
              source={{
                uri: "https://signal.org/assets/images/features/Media.png",
              }}
            />
          </View>
        </KeyboardAvoidingView>
      </View>
    </SafeAreaView>
  );
};

export default LoginIndex;
