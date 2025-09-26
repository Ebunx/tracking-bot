// app/LoginScreen.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import AppInput from "@/components/inputs/AppInput";
import AppHeading from "@/components/texts/AppHeading";
import AppText from "@/components/texts/AppText";
import { useCustomMutation } from "@/hooks/useCustomMutation";
import { useAuthStore } from "@/store/auth";
import { emailSchema, phoneSchema } from "@/schema/login";

 
type EmailFormData = z.infer<typeof emailSchema>;
type PhoneFormData = z.infer<typeof phoneSchema>;

interface LoginResponse {
  user: any;
  tokens: {
    access: string;
    refresh: string;
  };
}

export default function LoginScreen() {
  const [mode, setMode] = useState<"email" | "phone">("email");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const { setTokens, setUser } = useAuthStore();

  // Form setup
  const emailForm = useForm<EmailFormData>({
    resolver: zodResolver(emailSchema),
    defaultValues: { email: "", password: "" },
  });

  const phoneForm = useForm<PhoneFormData>({
    resolver: zodResolver(phoneSchema),
    defaultValues: { phone: "", password: "" },
  });

  const currentForm = mode === "email" ? emailForm : phoneForm;

  // Login mutation
  const loginMutation = useCustomMutation<LoginResponse, any>({
    route: "auth/login",
    method: "POST",
    loadingMsg: "Signing you in...",
    successMsg: "Login successful!",
    errorMsg: "Login failed. Please check your credentials.",
    onSuccess: (data) => {
      setTokens(data.tokens);
      setUser(data.user);

      // Navigate to PIN setup or dashboard
      router.push("./loginPinSetUp");
    },
  });

  // Toggle login mode
  const toggleMode = (newMode: "email" | "phone") => {
    setMode(newMode);
    emailForm.reset();
    phoneForm.reset();
  };

  // Optimized login handler
  const handleLogin = () => {
    currentForm.handleSubmit((data) => {
      const payload = {
        loginType: mode,
        identifier: mode === "email" ? data.email : data.phone, // backend only gets one key
        password: data.password,
        remember,
      };

      console.log("Submitting:", payload);
      loginMutation.mutate(payload);
    })();
  };

  const handleBackPress = () => router.back();

  return (
    <SafeAreaView
      className={`flex-1 bg-white px-6 ${
        Platform.OS === "android" ? "pt-10" : "pt-6"
      }`}
    >
      {/* Back Arrow */}
      <TouchableOpacity onPress={handleBackPress} className="mb-4">
        <Ionicons name="arrow-back" size={24} color="black" />
      </TouchableOpacity>

      {/* Heading */}
      <AppHeading text="Welcome Back!" type="H2" />
      <AppText
        text="Continue your remittance journey by signing in to your account"
        className="mt-2 mb-8 max-w-[90%]"
        type="MEDIUM"
      />

      {/* Mode Switch */}
      <View className="flex-row border-b border-gray-300 mb-6">
        <TouchableOpacity
          className={`flex-1 items-center py-3 ${
            mode === "email" ? "border-b-2 border-indigo-500" : ""
          }`}
          onPress={() => toggleMode("email")}
        >
          <Text
            className={`text-base ${
              mode === "email" ? "text-indigo-500 font-bold" : "text-gray-500"
            }`}
          >
            Email
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          className={`flex-1 items-center py-3 ${
            mode === "phone" ? "border-b-2 border-indigo-500" : ""
          }`}
          onPress={() => toggleMode("phone")}
        >
          <Text
            className={`text-base ${
              mode === "phone" ? "text-indigo-500 font-bold" : "text-gray-500"
            }`}
          >
            Phone Number
          </Text>
        </TouchableOpacity>
      </View>

      {/* Email or Phone Input */}
      {mode === "email" ? (
        <Controller
          control={emailForm.control}
          name="email"
          render={({ field: { onChange, value, onBlur } }) => (
            <AppInput
              topLabel="Email Address"
              placeholder="Enter your email"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={emailForm.formState.errors.email?.message}
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              leftIcon={
                <Ionicons name="mail-outline" size={20} color="#6B7280" />
              }
              className="mb-4"
            />
          )}
        />
      ) : (
        <Controller
          control={phoneForm.control}
          name="phone"
          render={({ field: { onChange, value, onBlur } }) => (
            <AppInput
              topLabel="Phone Number"
              placeholder="Enter your phone number"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={phoneForm.formState.errors.phone?.message}
              keyboardType="phone-pad"
              autoComplete="tel"
              leftIcon={
                <Ionicons name="call-outline" size={20} color="#6B7280" />
              }
              className="mb-4"
            />
          )}
        />
      )}

      {/* Password */}
      <Controller
        control={currentForm.control}
        name="password"
        render={({ field: { onChange, value, onBlur } }) => (
          <AppInput
            topLabel="Password"
            placeholder="Enter your password"
            secureTextEntry={!showPassword}
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={currentForm.formState.errors.password?.message}
            autoCapitalize="none"
            autoComplete="password"
            leftIcon={
              <Ionicons name="lock-closed-outline" size={20} color="#6B7280" />
            }
            rightIcon={
              <TouchableOpacity
                onPress={() => setShowPassword((prev) => !prev)}
              >
                <Ionicons
                  name={showPassword ? "eye-off-outline" : "eye-outline"}
                  size={20}
                  color="#6B7280"
                />
              </TouchableOpacity>
            }
            className="mb-4"
          />
        )}
      />

      {/* Forgot Password */}
      <TouchableOpacity
        onPress={() => router.push("../(forgotpassword)/resetPasswordTwo")}
        className="self-end mb-4"
      >
        <Text className="text-indigo-500 text-sm font-medium">
          Forgot Password?
        </Text>
      </TouchableOpacity>

      {/* Remember Me */}
      <TouchableOpacity
        className="flex-row items-center mb-8"
        onPress={() => setRemember(!remember)}
      >
        <Ionicons
          name={remember ? "checkbox-outline" : "square-outline"}
          size={20}
          color={remember ? "#6366f1" : "#9CA3AF"}
        />
        <Text className="ml-2 text-gray-600 text-sm">
          Remember me on this device
        </Text>
      </TouchableOpacity>

      {/* Login Button */}
      <TouchableOpacity
        className={`py-4 rounded-full items-center mb-6 ${
          loginMutation.isPending ? "bg-indigo-300" : "bg-indigo-500"
        }`}
        onPress={handleLogin}
        disabled={loginMutation.isPending}
      >
        <Text className="text-white text-base font-semibold">
          {loginMutation.isPending ? "Signing in..." : "Sign In"}
        </Text>
      </TouchableOpacity>

      {/* Sign Up */}
      <View className="flex-row justify-center">
        <Text className="text-gray-500 text-sm">Don't have an account? </Text>
        <TouchableOpacity >
          <Text className="text-indigo-500 font-semibold text-sm">Sign up</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
