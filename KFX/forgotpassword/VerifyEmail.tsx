import AppStepper from '@/components/ui/AppStepper'
import React, { useEffect, useState } from 'react'
import { View, Text, TouchableOpacity, SafeAreaView } from "react-native";
import { SafeAreaProvider } from 'react-native-safe-area-context'
import AppHeading from "@/components/texts/AppHeading";
import OTPTextInput from "react-native-otp-textinput";
import { router } from 'expo-router';
import AppText from '@/components/texts/AppText';
import AppButton from '@/components/ui/AppButton';

const VerifyEmail = () => {
  const [otp, setOtp] = useState("");
  const [timer, setTimer] = useState(30);

  useEffect(() => {
    if (timer > 0) {
      const countdown = setTimeout(() => setTimer(timer - 1), 1000);
      return () => clearTimeout(countdown);
    }
  }, [timer]);

  const handleOTPChange = (value: string) => {
    setOtp(value);
    if (value.length === 4) {
      // Normally you should validate OTP here before routing
      router.push("/register/GetStarted");
    }
  };

  const handleSubmit = () => {
    // Do OTP verification before creating account
    console.log("Submitting OTP:", otp);
  };

  const isSubmitting = false;

  return (
    <SafeAreaProvider>
      <SafeAreaView className="flex-1 bg-primary-black-50">
        <View className="flex-1 px-5 py-2 ">

          <View className="mt-8">
            {/* Title */}
            <AppHeading text="Verify Email" type="H2"  />
            <AppText
              text="We have sent a 4-digit code to your email"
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
              backgroundColor: "#fff",
              textAlign: "center",
              fontSize: 20,
              borderWidth: 2,
              borderColor: "#d1d5db",
            }}
            tintColor="#2563eb"
            offTintColor="#d1d5db"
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

        <View className="  py-3 mt-auto">
          {/* Submit */}
          <AppButton
            title="Create Account"
            onPress={handleSubmit}
            loading={isSubmitting}
             style={{ width: '70%' }} 
          />
          <AppButton
            title="Create Account"
            onPress={handleSubmit}
            loading={isSubmitting}
              variant="outlineblack"
             className={"w-[70%]"}
          />

           
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default VerifyEmail;
