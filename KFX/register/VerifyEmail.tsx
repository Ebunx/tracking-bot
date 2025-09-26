import AppStepper from '@/components/ui/AppStepper'
import React, { useEffect, useState } from 'react'
import { View, Text, TouchableOpacity, SafeAreaView } from "react-native";
import { SafeAreaProvider } from 'react-native-safe-area-context'
import AppHeading from "@/components/texts/AppHeading";
import OTPTextInput from "react-native-otp-textinput";
import { router } from 'expo-router';
import AppText from '@/components/texts/AppText';
import { useRegistrationStore } from "@/store/auth";

const VerifyEmail = () => {
  const [otp, setOtp] = useState("");
  const [timer, setTimer] = useState(30);
  
  const { updateData, setCurrentStep, data } = useRegistrationStore();

  useEffect(() => {
    if (timer > 0) {
      const countdown = setTimeout(() => setTimer(timer - 1), 1000);
      return () => clearTimeout(countdown);
    }
  }, [timer]);

  const handleOTPChange = (value: string) => {
    setOtp(value);
    if (value.length === 4) {
      // Store OTP data
      updateData({ otp: value });
      setCurrentStep(3);
      
      router.push("/register/GetStarted"); // or whatever your next page route is
    }
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView className="flex-1 bg-primary-black-50">
        <View className="flex-1 px-5 py-2 ">
          {/* Stepper */}
          <View className="mb-5">
            <AppStepper steps={4} currentStep={2} />
          </View>

          <View className=" flex flex-col align-items mt-8 justify-center">
            {/* Title */}
            <AppHeading text="Verify Email" type="H2" />
            <AppText
              text={`We have sent a 4-digit code to ${data.email || 'your email'}`}
              className="mt-0 mb-3 max-w-[80%]"
              type="SMALL"
            />
          </View>

          {/* OTP Input */}
          <OTPTextInput
            inputCount={4}
            handleTextChange={handleOTPChange}
            containerStyle={{ marginTop: 20 }}
            textInputStyle={{
              width: 55,
              height: 55,
              borderRadius: 10,
              backgroundColor: "#fff", // pure white background
              textAlign: "center",
              fontSize: 20,
              borderWidth: 2,
              borderColor: "#d1d5db", // gray-300 (default)
            }}
            tintColor="#2563eb" // blue-600 when active
            offTintColor="#d1d5db" // gray-300 when inactive
          />

          {/* Resend Timer */}
          <View className="mt-8 mx-auto">
            <Text className="text-center text-sm text-gray-600">
              Resend OTP in{" "}
              <Text className="font-semibold text-gray-900">{timer}</Text> seconds
            </Text>
            <TouchableOpacity>
              <Text className="text-center text-blue-500 font-medium text-base mt-5">
                Send OTP via SMS
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default VerifyEmail;