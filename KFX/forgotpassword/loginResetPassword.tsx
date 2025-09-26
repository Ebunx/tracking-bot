// app/ResetPasswordScreen.tsx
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
import AppButton from "@/components/ui/AppButton";
import { useCustomMutation } from "@/hooks/useCustomMutation";
import { usePasswordResetStore } from "@/store/auth";

// Validation schemas
const emailSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
});

const phoneSchema = z.object({
  phone: z.string().min(10, "Please enter a valid phone number"),
});

type EmailFormData = z.infer<typeof emailSchema>;
type PhoneFormData = z.infer<typeof phoneSchema>;

export default function ResetPasswordScreen() {
  const [mode, setMode] = useState<"email" | "phone">("email");
  
  const { updateData, setCurrentStep } = usePasswordResetStore();

  // Form setup
  const emailForm = useForm<EmailFormData>({
    resolver: zodResolver(emailSchema),
    defaultValues: { email: "" },
  });

  const phoneForm = useForm<PhoneFormData>({
    resolver: zodResolver(phoneSchema),
    defaultValues: { phone: "" },
  });

  const currentForm = mode === "email" ? emailForm : phoneForm;

  // Password reset request mutation
  const passwordResetMutation = useCustomMutation<any, any>({
    route: "auth/password-reset-request",
    method: "POST",
    loadingMsg: "Sending OTP...",
    successMsg: "OTP sent successfully!",
    errorMsg: "Failed to send OTP. Please try again.",
    onSuccess: (data) => {
      console.log("Password reset request response:", data);
      setCurrentStep(2);
      router.push("/newPassword");
    },
  });

  // Toggle login mode
  const toggleMode = (newMode: "email" | "phone") => {
    setMode(newMode);
    emailForm.reset();
    phoneForm.reset();
  };

  // Handle form submission
  const handleSendOTP = () => {
    currentForm.handleSubmit((data) => {
      const identifier = mode === "email" ? data.email : data.phone;
      
      // Store the reset data
      updateData({
        resetMethod: mode,
        ...(mode === "email" ? { email: identifier } : { phone: identifier })
      });

      const payload = mode === "email" 
        ? { email: identifier }
        : { phone_number: identifier };

      console.log("Sending OTP to:", payload);
      passwordResetMutation.mutate(payload);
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
      <AppHeading text="Reset Password" type="H2" />
      <AppText
        text="Choose how you would want to receive your OTP"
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
              className="mb-6"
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
              className="mb-6"
            />
          )}
        />
      )}

      <View className="mt-4 gap-4">
        {/* Send OTP Button */}
        <AppButton
          title="Send OTP"
          onPress={handleSendOTP}
          loading={passwordResetMutation.isPending}
        />

        {/* Back to Login Button */}
        <AppButton
          title="Back to Login"
          onPress={() => router.back()}
          variant="outlineblack"
        />
      </View>

      {/* Sign Up */}
      <View className="mt-6">
        <Text className="text-center text-gray-500">
          Don't have an account?{" "}
          <Text 
            className="text-indigo-500 font-bold"
            onPress={() => router.push("/register")}
          >
            Sign up
          </Text>
        </Text>
      </View>
    </SafeAreaView>
  );
}