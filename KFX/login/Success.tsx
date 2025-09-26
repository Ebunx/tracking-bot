import { router } from "expo-router";
import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import AppButton from "@/components/ui/AppButton";


export default function SuccessScreen() {
  return (
    <View className="flex-1 bg-white justify-center items-center px-8">
      {/* Green Circle with Checkmark */}
      <View className="w-20 h-20 rounded-full bg-green-500 justify-center items-center mb-8">
        <Text className="text-white text-3xl">✔</Text>
      </View>

      {/* Message */}
      <Text className="text-base text-gray-800 text-center mb-10">
        You’ve successfully created a security pin for your account
      </Text>

      {/* Continue Button */}
      <TouchableOpacity 
      >
        <AppButton
                      variant="outline"
                      title="Login"
                      onPress={() => setStep(slides.length - 1)}
                    />
        <Text className="text-white text-base font-semibold">
          Continue to Dashboard
        </Text>
      </TouchableOpacity>
    </View>
  );
}
