import React from "react";
import { View, Text, TouchableOpacity } from "react-native";

export default function SuccessScreen({ navigation }) {
  return (
    <View className="flex-1 justify-center items-center px-8 bg-white">
      {/* Green Circle with Check */}
      <View className="bg-green-500 w-20 h-20 rounded-full justify-center items-center mb-8">
        <Text className="text-3xl text-white">✔</Text>
      </View>

      {/* Success Text */}
      <Text className="text-base text-gray-800 text-center mb-10">
        You’ve successfully created a security pin for your account
      </Text>

      {/* Continue Button */}
      <TouchableOpacity
        className="bg-white py-3 px-8 rounded-full border border-black"
        onPress={() => navigation.navigate("Dashboard")}
      >
        <Text className="text-base text-black">
          Continue to Dashboard
        </Text>
      </TouchableOpacity>
    </View>
  );
}
