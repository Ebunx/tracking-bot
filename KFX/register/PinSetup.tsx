import React, { useState } from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import AppHeading from "@/components/texts/AppHeading";
import AppText from "@/components/texts/AppText";
import AppStepper from "@/components/ui/AppStepper";
import AppButton from "@/components/ui/AppButton";
import { useRegistrationStore } from "@/store/auth";

export default function PinSetupScreen(): JSX.Element {
  const [pin, setPin] = useState<string>("");
  const { updateData, setCurrentStep } = useRegistrationStore();

  const handleKeyPress = (key: string) => {
    if (key === "backspace") {
      setPin((prev) => prev.slice(0, -1));
    } else if (pin.length < 4) {
      const newPin = pin + key;
      setPin(newPin);
      console.log("Current PIN:", newPin);

      // Navigate when PIN is complete
      if (newPin.length === 4) {
        // Store the PIN
        updateData({ pin: newPin });
        
        router.push("/register/ConfirmPin");
      }
    }
  };

  const renderDots = (): JSX.Element[] => {
    return [...Array(4)].map((_, i) => (
      <View
        key={i}
        className="w-10 h-10 border border-[#ccc] rounded-md mx-2 items-center justify-center"
      >
        {pin[i] && <View className="w-2.5 h-2.5 bg-black rounded-full" />}
      </View>
    ));
  };

  const useBiometrics = () => {
    // Placeholder function for biometric setup
    console.log("Biometric setup initiated");
    // You can add biometric logic here and then navigate
    // router.push("/register/confirm-pin");
  };

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
      <View className="flex-1 bg-[#f6f6f6] justify-center p-8">
        {/* Top bar with stepper */}
        <View className="flex items-start justify-between mb-5 w-full">
          <AppStepper steps={4} currentStep={3} className="flex-1" />
        </View>

        <AppHeading text="Setup your PIN" type="H3" />
        <AppText
          text="This is a fast, safe and easy way of entering your account"
          className="mt-2 mb-5 max-w-[80%]"
          type="MEDIUM"
        />

        <View className="flex-row justify-center mb-8">{renderDots()}</View>

        {/* Number pad */}
        <View className="items-center mb-10">
          {/* Row 1 */}
          <View className="flex-row justify-center">
            {["1", "2", "3"].map((num) => (
              <TouchableOpacity
                key={num}
                className="w-[70px] h-[70px] rounded-full bg-[#eee] justify-center items-center m-2.5"
                onPress={() => handleKeyPress(num)}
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
            >
              <Text className="text-xl">0</Text>
            </TouchableOpacity>
            <TouchableOpacity
              className="w-[70px] h-[70px] rounded-full bg-[#eee] justify-center items-center m-2.5"
              onPress={() => handleKeyPress("backspace")}
            >
              <Ionicons name="backspace-outline" size={24} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Biometrics option */}
        <AppButton
          title="Use Biometrics"
          onPress={useBiometrics}
          className="text-black"
          variant="outlineblack"
        />
      </View>
    </ScrollView>
  );
}