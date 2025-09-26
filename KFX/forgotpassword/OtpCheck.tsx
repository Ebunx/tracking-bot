import React, { useEffect, useState } from 'react'
import { View, Text, TouchableOpacity, SafeAreaView, Modal } from "react-native";
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { Ionicons } from "@expo/vector-icons";
import AppHeading from "@/components/texts/AppHeading";
import OTPTextInput from "react-native-otp-textinput";
import { router } from 'expo-router';
import AppText from '@/components/texts/AppText';
import AppButton from '@/components/ui/AppButton';
import { useCustomMutation } from "@/hooks/useCustomMutation";
import { usePasswordResetStore } from "@/store/auth";

const OtpVerifyScreen = () => {
  const [otp, setOtp] = useState("");
  const [timer, setTimer] = useState(30);
  const [showErrorModal, setShowErrorModal] = useState(false);

  const { data, updateData, setCurrentStep, getIdentifier } = usePasswordResetStore();

  // Resend OTP mutation
  const resendOTPMutation = useCustomMutation<any, any>({
    route: "auth/password-reset-request",
    method: "POST",
    loadingMsg: "Resending OTP...",
    successMsg: "OTP resent successfully!",
    errorMsg: "Failed to resend OTP.",
    onSuccess: () => {
      setTimer(30); // Reset timer
    },
  });

  useEffect(() => {
    if (timer > 0) {
      const countdown = setTimeout(() => setTimer(timer - 1), 1000);
      return () => clearTimeout(countdown);
    }
  }, [timer]);

  const handleOTPChange = (value: string) => {
    setOtp(value);
    if (value.length === 4) {
      handleOTPSubmit(value);
    }
  };

  const handleOTPSubmit = (otpValue: string) => {
    // For demo purposes, check against "0000" to show error
    if (otpValue === "0000") {
      setShowErrorModal(true);
      setOtp(""); // Clear OTP input
      return;
    }

    // Store OTP and proceed
    updateData({ otp: otpValue });
    setCurrentStep(3);
    router.push("/reset-password/new-password");
  };

  const handleResendOTP = () => {
    const identifier = getIdentifier();
    if (!identifier || !data.resetMethod) return;

    const payload = data.resetMethod === "email" 
      ? { email: identifier }
      : { phone_number: identifier };

    resendOTPMutation.mutate(payload);
  };

  const handleBackPress = () => router.back();

  const isSubmitting = false;

  return (
    <SafeAreaProvider>
      <SafeAreaView className="flex-1 bg-white">
        <View className="flex-1 px-5 py-2">
          {/* Back Arrow */}
          <TouchableOpacity onPress={handleBackPress} className="mb-4 mt-2">
            <Ionicons name="arrow-back" size={24} color="black" />
          </TouchableOpacity>

          <View className="mt-4">
            {/* Title */}
            <AppHeading text="Reset Your Password" type="H2" />
            <AppText
              text={`An OTP has been sent to your ${data.resetMethod === 'email' ? 'email' : 'phone number'}. Please enter it below to continue.`}
              className="mt-2 mb-6 max-w-[90%]"
              type="MEDIUM"
            />
          </View>

          {/* Show identifier */}
          <View className="mb-4">
            <Text className="text-center text-sm text-gray-600">
              Sent to: <Text className="font-semibold">{getIdentifier()}</Text>
            </Text>
          </View>

          {/* OTP Input */}
          <OTPTextInput
            inputCount={4}
            handleTextChange={handleOTPChange}
            value={otp}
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
            {timer > 0 ? (
              <Text className="text-center text-sm text-gray-600">
                Resend OTP in{" "}
                <Text className="font-semibold text-gray-900">{timer}</Text> seconds
              </Text>
            ) : (
              <TouchableOpacity onPress={handleResendOTP} disabled={resendOTPMutation.isPending}>
                <Text className="text-center text-blue-500 font-medium text-base">
                  Resend OTP
                </Text>
              </TouchableOpacity>
            )}
            
            {data.resetMethod === 'email' && (
              <TouchableOpacity className="mt-3">
                <Text className="text-center text-blue-500 font-medium text-base">
                  Send OTP via SMS
                </Text>
              </TouchableOpacity>
            )}
          </View>

          <View className="py-3 mt-auto gap-4">
            {/* Continue Button */}
            <AppButton
              title="Continue"
              onPress={() => handleOTPSubmit(otp)}
              loading={isSubmitting}
              disabled={otp.length !== 4}
            />
            
            {/* Back Button */}
            <AppButton
              title="Back to Login"
              onPress={() => router.push("/login")}
              variant="outlineblack"
            />
          </View>
        </View>

        {/* Error Modal */}
        <Modal
          visible={showErrorModal}
          transparent
          animationType="fade"
          onRequestClose={() => setShowErrorModal(false)}
        >
          <View className="flex-1 bg-black/40 justify-center items-center px-6">
            <View className="bg-white p-6 rounded-lg items-center w-full max-w-sm">
              <Ionicons name="close-circle" size={48} color="#EF4444" />
              <Text className="text-red-500 mt-3 text-lg font-semibold text-center">
                Incorrect OTP
              </Text>
              <Text className="text-gray-600 mt-2 text-center">
                The OTP you entered is incorrect. Please try again.
              </Text>
              <TouchableOpacity
                className="mt-6 bg-indigo-500 px-8 py-3 rounded-full"
                onPress={() => setShowErrorModal(false)}
              >
                <Text className="text-white font-medium">Try Again</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default OtpVerifyScreen;