// app/LoginScreen.tsx
import React, { useState } from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

export default function LoginScreen() {
  const [mode, setMode] = useState<"email" | "phone">("email");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  const toggleMode = (newMode: "email" | "phone") => setMode(newMode);

  const handleLogin = () => {
    if (mode === "email") {
      console.log("Logging in with Email:", email, password);
    } else {
      console.log("Logging in with Phone:", phone, password);
    }
    router.push("./OtpCheck");
  };

  return (
    <SafeAreaProvider className="bg-white px-6 pt-6">
      <SafeAreaView
        className={`flex-1 bg-white px-6 ${
          Platform.OS === "android" ? "pt-10" : "pt-0"
        }`}
      >
        {/* Back Arrow */}
        <TouchableOpacity>
          <Ionicons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>

        {/* Heading */}
        <Text className="text-xl font-bold mt-5">Reset Password</Text>
        <Text className="text-gray-500 mt-1 mb-5">
          Choose how you would want to receive OTP
        </Text>

        {/* Mode Switch */}
        <View className="flex-row mb-5 border-b border-gray-300">
          <TouchableOpacity
            className={`flex-1 items-center py-2 ${
              mode === "email" ? "border-b-2 border-indigo-500" : ""
            }`}
            onPress={() => toggleMode("email")}
          >
            <Text
              className={`text-base ${
                mode === "email"
                  ? "text-indigo-500 font-bold"
                  : "text-gray-500"
              }`}
            >
              Email
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            className={`flex-1 items-center py-2 ${
              mode === "phone" ? "border-b-2 border-indigo-500" : ""
            }`}
            onPress={() => toggleMode("phone")}
          >
            <Text
              className={`text-base ${
                mode === "phone"
                  ? "text-indigo-500 font-bold"
                  : "text-gray-500"
              }`}
            >
              Phone Number
            </Text>
          </TouchableOpacity>
        </View>

        {/* Email or Phone Input */}
        {mode === "email" ? (
          <View className="flex-row items-center border border-gray-300 rounded-lg px-3 py-2 mb-4 bg-gray-100">
            <Ionicons name="mail-outline" size={20} color="gray" />
            <TextInput
              className="flex-1 h-11 ml-2"
              placeholder="Your email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>
        ) : (
          <View className="flex-row items-center border border-gray-300 rounded-lg px-3 py-2 mb-4 bg-gray-100">
            <Ionicons name="call-outline" size={20} color="gray" />
            <TextInput
              className="flex-1 h-11 ml-2"
              placeholder="Your phone number"
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
            />
          </View>
        )}

        {/* Send OTP Button */}
        <TouchableOpacity
          className="bg-indigo-500 py-3 rounded-full items-center mb-5"
          onPress={handleLogin}
        >
          <Text className="text-white text-base">Send OTP</Text>
        </TouchableOpacity>

        {/* Back to Login Button */}
        <TouchableOpacity
          className="bg-white border border-indigo-500 py-3 rounded-full items-center mb-5"
          onPress={handleLogin}
        >
          <Text className="text-indigo-500 text-base">Back to Login</Text>
        </TouchableOpacity>

        {/* Sign Up */}
        <Text
          className="text-center text-gray-500"
          onPress={() => router.push("../(register)/home")}
        >
          Don’t have an account?{" "}
          <Text className="text-indigo-500 font-bold">Sign up</Text>
        </Text>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
