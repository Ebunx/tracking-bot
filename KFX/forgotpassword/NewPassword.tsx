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
import { useForm, Controller, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import AppInput from "@/components/inputs/AppInput";
import AppHeading from "@/components/texts/AppHeading";
import AppText from "@/components/texts/AppText";
import AppButton from "@/components/ui/AppButton";
import { useCustomMutation } from "@/hooks/useCustomMutation";
import { usePasswordResetStore } from "@/store/auth";
import { SafeAreaProvider } from "react-native-safe-area-context";


// Validation schema
const newPasswordSchema = z.object({
  newPassword: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[0-9]/, "Password must contain at least one number")
    .regex(/[^A-Za-z0-9]/, "Password must contain at least one special character"),
  confirmPassword: z.string().min(1, "Please confirm your password"),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

type NewPasswordFormData = z.infer<typeof newPasswordSchema>;

export default function NewPasswordScreen() {
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  const { data, updateData, clearData, getIdentifier } = usePasswordResetStore();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<NewPasswordFormData>({
    resolver: zodResolver(newPasswordSchema),
    defaultValues: { 
      newPassword: "", 
      confirmPassword: "" 
    },
  });

  // Watch password field for strength indicator
  const newPassword = useWatch({ control, name: "newPassword" });

  // Password strength function
  const getPasswordStrength = (pwd: string) => {
    if (!pwd) return 0;
    let strength = 0;
    if (pwd.length >= 8) strength++;
    if (/[A-Z]/.test(pwd)) strength++;
    if (/[0-9]/.test(pwd)) strength++;
    if (/[^A-Za-z0-9]/.test(pwd)) strength++;
    return strength; // 0 - 4
  };

  const strength = getPasswordStrength(newPassword);

  // Password reset confirm mutation
  const passwordResetConfirmMutation = useCustomMutation<any, any>({
    route: "auth/password-reset/confirm",
    method: "POST",
    loadingMsg: "Resetting password...",
    successMsg: "Password reset successfully!",
    errorMsg: "Failed to reset password. Please try again.",
    onSuccess: (response) => {
      console.log("Password reset response:", response);
      // Clear stored data
      clearData();
      // Navigate to login
      router.replace("/login");
    },
  });

  const onSubmit = async (formData: NewPasswordFormData) => {
    const identifier = getIdentifier();
    
    if (!identifier || !data.otp || !data.resetMethod) {
      router.push("/ResetPassword");
      return;
    }

    // Store password data
    updateData({
      newPassword: formData.newPassword,
      confirmPassword: formData.confirmPassword,
    });

    // Prepare API payload
    const payload = {
      ...(data.resetMethod === 'email' ? { email: identifier } : { phone_number: identifier }),
      otp: data.otp,
      new_password: formData.newPassword,
    };

    console.log("Password reset payload:", payload);
    passwordResetConfirmMutation.mutate(payload);
  };

  const handleBackPress = () => router.back();

  return (
    <SafeAreaProvider>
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
        <AppHeading text="Create New Password" type="H2" />
        <AppText
          text="Enter your new password below. Make sure it's strong and secure."
          className="mt-2 mb-8 max-w-[90%]"
          type="MEDIUM"
        />

        <View className="flex-1">
          {/* New Password */}
          <Controller
            control={control}
            name="newPassword"
            render={({ field: { onChange, value, onBlur } }) => (
              <AppInput
                topLabel="New Password"
                placeholder="Enter your new password"
                secureTextEntry={!showNewPassword}
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                error={errors.newPassword?.message}
                leftIcon={
                  <Ionicons
                    name="lock-closed-outline"
                    size={20}
                    color="#6B7280"
                  />
                }
                rightIcon={
                  <TouchableOpacity
                    onPress={() => setShowNewPassword((prev) => !prev)}
                  >
                    <Ionicons
                      name={showNewPassword ? "eye-off-outline" : "eye-outline"}
                      size={20}
                      color="#6B7280"
                    />
                  </TouchableOpacity>
                }
                className="mb-4"
              />
            )}
          />

          {/* Confirm Password */}
          <Controller
            control={control}
            name="confirmPassword"
            render={({ field: { onChange, value, onBlur } }) => (
              <AppInput
                topLabel="Confirm New Password"
                placeholder="Confirm your new password"
                secureTextEntry={!showConfirmPassword}
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                error={errors.confirmPassword?.message}
                leftIcon={
                  <Ionicons
                    name="lock-closed-outline"
                    size={20}
                    color="#6B7280"
                  />
                }
                rightIcon={
                  <TouchableOpacity
                    onPress={() => setShowConfirmPassword((prev) => !prev)}
                  >
                    <Ionicons
                      name={showConfirmPassword ? "eye-off-outline" : "eye-outline"}
                      size={20}
                      color="#6B7280"
                    />
                  </TouchableOpacity>
                }
                className="mb-4"
              />
            )}
          />

          {/* Password Strength Indicator */}
          {newPassword && (
            <View className="w-full gap-2 mb-6">
              <View className="flex-row items-center gap-2 mb-1">
                {[1, 2, 3, 4].map((level) => (
                  <View
                    key={level}
                    className={`h-1 flex-1 rounded ${
                      strength >= level
                        ? level === 1
                          ? "bg-red-500"
                          : level === 2
                            ? "bg-yellow-400"
                            : level === 3
                              ? "bg-green-500"
                              : "bg-green-700"
                        : "bg-gray-300"
                    }`}
                  />
                ))}
              </View>
              <Text className="text-xs text-gray-500">
                Use 8 or more characters with a mix of letters, numbers & symbols
              </Text>
            </View>
          )}
        </View>

        <View className="py-3 gap-4">
          {/* Submit Button */}
          <AppButton
            title="Reset Password"
            onPress={handleSubmit(onSubmit)}
            loading={passwordResetConfirmMutation.isPending}
          />
          
          {/* Back to Login Button */}
          <AppButton
            title="Back to Login"
            onPress={() => router.push("/login")}
            variant="outlineblack"
          />
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default NewPasswordScreen;