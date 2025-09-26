import React, { useState } from "react";
import { View, Text, TouchableOpacity, ScrollView, Alert } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import AppHeading from "@/components/texts/AppHeading";
import AppText from "@/components/texts/AppText";
import AppStepper from "@/components/ui/AppStepper";
import AppButton from "@/components/ui/AppButton";
import { useRegistrationStore } from "@/store/auth";
import { useCustomMutation } from "@/hooks/useCustomMutation";

export default function ConfirmPinScreen(): JSX.Element {
  const [confirmPin, setConfirmPin] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);

  const { updateData, data, getCompleteData, clearData } = useRegistrationStore();

  // API mutation for user registration
  const handleUserSignUp = useCustomMutation<any, any>({
    errorMsg: "Unable to complete registration",
    successMsg: "Registration successful! Welcome aboard!",
    route: "auth/register",
    method: "POST",
    onSuccess: (res) => {
      console.log("Registration response:", res);
      // Clear registration data after successful registration
      clearData();
      // Navigate to success page or dashboard
      // router.push("/dashboard"); // or wherever you want to redirect
      return res.message;
    },
    onError: (error) => {
      console.error("Registration error:", error);
      Alert.alert(
        "Registration Failed", 
        "There was an issue completing your registration. Please try again."
      );
    }
  });

  // API mutation for OTP verification (if needed)
  const handleOTPVerification = useCustomMutation<any, any>({
    errorMsg: "Unable to verify OTP",
    successMsg: "Email verified successfully",
    route: "auth/verify-email-otp",
    method: "POST",
    onSuccess: (res) => {
      console.log("OTP verification response:", res);
      return res.message;
    }
  });

  const handleKeyPress = (key: string) => {
    if (key === "backspace") {
      setConfirmPin((prev) => prev.slice(0, -1));
    } else if (confirmPin.length < 4) {
      const newPin = confirmPin + key;
      setConfirmPin(newPin);
      console.log("Current Confirm PIN:", newPin);

      // Process when PIN is complete
      if (newPin.length === 4) {
        handlePinComplete(newPin);
      }
    }
  };

  const handlePinComplete = async (enteredPin: string) => {
    const storedPin = data.pin;
    
    if (!storedPin) {
      Alert.alert("Error", "No PIN found. Please go back and set your PIN first.");
      router.back();
      return;
    }

    if (enteredPin !== storedPin) {
      Alert.alert(
        "PIN Mismatch", 
        "The PINs don't match. Please try again.",
        [
          {
            text: "Try Again",
            onPress: () => setConfirmPin("")
          }
        ]
      );
      return;
    }

    // Store confirmed PIN
    updateData({ confirmPin: enteredPin });

    // Get complete registration data
    const completeData = getCompleteData();
    
    if (!completeData) {
      Alert.alert("Error", "Registration data is incomplete. Please start over.");
      clearData();
      router.push("/register");
      return;
    }

    // Prepare API payload
    const registrationPayload = {
      email: completeData.email,
      password: completeData.password,
      first_name: completeData.firstName,
      last_name: completeData.lastName,
      phone_number: completeData.phoneNumber,
      pin: completeData.pin,
      referral_code: completeData.referralCode || null,
    };

    try {
      setIsLoading(true);

      // Step 1: Register the user
      await handleUserSignUp.mutateAsync(registrationPayload);

      // Step 2: Verify OTP (if your backend requires it after registration)
      if (completeData.otp) {
        await handleOTPVerification.mutateAsync({
          otp: completeData.otp
        });
      }

    } catch (error) {
      console.error("Registration process failed:", error);
      setConfirmPin(""); // Reset PIN input on error
    } finally {
      setIsLoading(false);
    }
  };

  const renderDots = (): JSX.Element[] => {
    return [...Array(4)].map((_, i) => (
      <View
        key={i}
        className="w-10 h-10 border border-[#ccc] rounded-md mx-2 items-center justify-center"
      >
        {confirmPin[i] && <View className="w-2.5 h-2.5 bg-black rounded-full" />}
      </View>
    ));
  };

  const useBiometrics = () => {
    // Handle biometric confirmation
    console.log("Biometric confirmation initiated");
    // You can add biometric logic here
  };

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
      <View className="flex-1 bg-[#f6f6f6] justify-center p-8">
        {/* Top bar with stepper */}
        <View className="flex items-start justify-between mb-5 w-full">
          <AppStepper steps={4} currentStep={4} className="flex-1" />
        </View>

        <AppHeading text="Confirm your PIN" type="H3" />
        <AppText
          text="Re-enter your PIN to confirm and complete registration"
          className="mt-2 mb-5 max-w-[80%]"
          type="MEDIUM"
        />

        <View className="flex-row justify-center mb-8">{renderDots()}</View>

        {/* Show PIN mismatch message if needed */}
        {confirmPin.length === 4 && confirmPin !== data.pin && (
          <Text className="text-red-500 text-center mb-4">
            PIN doesn't match. Please try again.
          </Text>
        )}

        {/* Number pad */}
        <View className="items-center mb-10">
          {/* Row 1 */}
          <View className="flex-row justify-center">
            {["1", "2", "3"].map((num) => (
              <TouchableOpacity
                key={num}
                className="w-[70px] h-[70px] rounded-full bg-[#eee] justify-center items-center m-2.5"
                onPress={() => handleKeyPress(num)}
                disabled={isLoading}
              >
                <Text className="text-xl">{num}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Row 2 */}
          <View className="flex-row justify-center">
            {["4", "5", "6"].map((num) => (
              <TouchableOpacity
                key={num}
                className="w-[70px] h-[70px] rounded-full bg-[#eee] justify-center items-center m-2.5"
                onPress={() => handleKeyPress(num)}
                disabled={isLoading}
              >
                <Text className="text-xl">{num}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Row 3 */}
          <View className="flex-row justify-center">
            {["7", "8", "9"].map((num) => (
              <TouchableOpacity
                key={num}
                className="w-[70px] h-[70px] rounded-full bg-[#eee] justify-center items-center m-2.5"
                onPress={() => handleKeyPress(num)}
                disabled={isLoading}
              >
                <Text className="text-xl">{num}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Row 4 */}
          <View className="flex-row justify-center">
            <View className="w-[70px] h-[70px] m-2.5" /> {/* Empty placeholder */}
            <TouchableOpacity
              className="w-[70px] h-[70px] rounded-full bg-[#eee] justify-center items-center m-2.5"
              onPress={() => handleKeyPress("0")}
              disabled={isLoading}
            >
              <Text className="text-xl">0</Text>
            </TouchableOpacity>
            <TouchableOpacity
              className="w-[70px] h-[70px] rounded-full bg-[#eee] justify-center items-center m-2.5"
              onPress={() => handleKeyPress("backspace")}
              disabled={isLoading}
            >
              <Ionicons name="backspace-outline" size={24} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Biometrics option */}
        <AppButton
          title="Use Biometrics"
          onPress={useBiometrics}
          className="text-black border-red-500"
          variant="outlineblack"
          disabled={isLoading}
        />

        {/* Loading indicator */}
        {isLoading && (
          <View className="mt-4">
            <Text className="text-center text-gray-600">
              Completing registration...
            </Text>
          </View>
        )}

        {/* Debug info (remove in production) */}
        {__DEV__ && (
          <View className="mt-4 p-2 bg-gray-100 rounded">
            <Text className="text-xs">Debug - Stored PIN: {data.pin}</Text>
            <Text className="text-xs">Debug - Current Input: {confirmPin}</Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
}