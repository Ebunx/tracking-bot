import React, { useState } from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { useForm, Controller, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

import AppButton from "@/components/ui/AppButton";
import AppStepper from "@/components/ui/AppStepper";
import AppInput from "@/components/inputs/AppInput";
import AppHeading from "@/components/texts/AppHeading";
import AppText from "@/components/texts/AppText";
import AppCheckbox from "@/components/inputs/AppCheckbox";
import z from "zod";
import { RegisterSchema } from "@/schema/register";
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { useRegistrationStore } from "@/store/auth";

type FormValues = z.infer<typeof RegisterSchema>;

export default function OnboardingCreateAccount() {
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [notRobot, setNotRobot] = useState(false);
  const [showTermsError, setShowTermsError] = useState(false);
  const [showRobotError, setShowRobotError] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const { updateData, setCurrentStep, data } = useRegistrationStore();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(RegisterSchema),
    defaultValues: { 
      email: data.email || "", 
      password: data.password || "", 
      confirmPassword: data.confirmPassword || "" 
    },
  });

  // Watch password field for changes
  const password = useWatch({ control, name: "password" });

  // password strength function
  const getPasswordStrength = (pwd: string) => {
    if (!pwd) return 0;
    let strength = 0;
    if (pwd.length >= 8) strength++;
    if (/[A-Z]/.test(pwd)) strength++;
    if (/[0-9]/.test(pwd)) strength++;
    if (/[^A-Za-z0-9]/.test(pwd)) strength++;
    return strength; // 0 - 4
  };

  const strength = getPasswordStrength(password);

  const onSubmit = async (data: FormValues) => {
    let hasError = false;
    if (!termsAccepted) {
      setShowTermsError(true);
      hasError = true;
    } else {
      setShowTermsError(false);
    }

    if (!notRobot) {
      setShowRobotError(true);
      hasError = true;
    } else {
      setShowRobotError(false);
    }

    if (hasError) return;

    // Store the registration data
    updateData({
      email: data.email,
      password: data.password,
      confirmPassword: data.confirmPassword,
    });

    setCurrentStep(2);
    
    // Navigate to verification page
    router.push("/register/VerifyEmail");
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <ScrollView>
          <View className="flex-1 bg-primary-black-50 px-5 py-2 items-start justify-center">
            <View className="flex flex-col w-full h-[100%] mt-[5%]">
              {/* Top bar with close + stepper */}
              <View className="flex items-start justify-between mb-5 w-full">
                <AppStepper steps={4} currentStep={1} className="flex-1" />
              </View>

              {/* Title */}
              <AppHeading text="Create new account" type="H2" />
              <AppText
                text="Create a Remittance account with just a few details, your Email and Password"
                className="mt-0 mb-6 max-w-[80%]"
                type="MEDIUM"
              />

              <View className="w-full flex flex-col gap-8 mt-4">
                {/* Email */}
                <Controller
                  control={control}
                  name="email"
                  render={({ field: { onChange, value, onBlur } }) => (
                    <AppInput
                      topLabel="Email Address"
                      placeholder="Your email"
                      value={value}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      error={errors.email?.message}
                      leftIcon={
                        <Ionicons name="mail-outline" size={20} color="#6B7280" />
                      }
                    />
                  )}
                />

                {/* Password */}
                <Controller
                  control={control}
                  name="password"
                  render={({ field: { onChange, value, onBlur } }) => (
                    <AppInput
                      topLabel="Create Password"
                      placeholder="Insert your password"
                      secureTextEntry={!showPassword}
                      value={value}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      error={errors.password?.message}
                      leftIcon={
                        <Ionicons
                          name="lock-closed-outline"
                          size={20}
                          color="#6B7280"
                        />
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
                    />
                  )}
                />

                {/* Confirm Password */}
                <Controller
                  control={control}
                  name="confirmPassword"
                  render={({ field: { onChange, value, onBlur } }) => (
                    <AppInput
                      topLabel="Confirm Password"
                      placeholder="Retype your password"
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
                            name={
                              showConfirmPassword ? "eye-off-outline" : "eye-outline"
                            }
                            size={20}
                            color="#6B7280"
                          />
                        </TouchableOpacity>
                      }
                    />
                  )}
                />
              </View>

              {/* Strength Guide */}
              <View className="w-full gap-2 mt-4">
                <View className="flex-row items-center gap-2 mt-3 mb-1">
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
                <Text className="text-xs text-gray-500 mb-6">
                  Use 8 or more characters with a mix of letters, numbers & symbols
                </Text>
              </View>

              {/* Checkboxes */}
              <View className="flex gap-2">
                <AppCheckbox
                  checked={notRobot}
                  onChange={setNotRobot}
                  label="I am not a robot"
                  error={showRobotError ? "Please confirm you are not a robot" : ""}
                />
                <AppCheckbox
                  checked={termsAccepted}
                  onChange={setTermsAccepted}
                  label={
                    <Text>
                      I accept the <Text className="underline">Terms of Service</Text>{" "}
                      and <Text className="underline">Privacy Policy</Text>
                    </Text>
                  }
                  error={
                    showTermsError ? "Please accept the terms and conditions" : ""
                  }
                />
              </View>

              <View className="w-full mt-auto">
                {/* Submit */}
                <AppButton
                  title="Create Account"
                  onPress={handleSubmit(onSubmit)}
                  loading={isSubmitting}
                  className=""
                />

                {/* Footer */}
                <Text className="text-center text-sm mt-2 text-gray-500">
                  Already have an account?{" "}
                  <Text className="text-black font-semibold">Log in</Text>
                </Text>
              </View>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}