import React, { useState } from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { router } from "expo-router";
import { z } from "zod";

import AppButton from "@/components/ui/AppButton";
import AppStepper from "@/components/ui/AppStepper";
import AppInput from "@/components/inputs/AppInput";
import AppHeading from "@/components/texts/AppHeading";
import AppText from "@/components/texts/AppText";
import AppCheckbox from "@/components/inputs/AppCheckbox";
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { useRegistrationStore } from "@/store/auth";

// Schema for personal information
const PersonalInfoSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  phoneNumber: z.string().min(10, "Please enter a valid phone number"),
  referralCode: z.string().optional(),
});

type PersonalInfoValues = z.infer<typeof PersonalInfoSchema>;

export default function PersonalInfoPage() {
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [showTermsError, setShowTermsError] = useState(false);

  const { updateData, setCurrentStep, data } = useRegistrationStore();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<PersonalInfoValues>({
    resolver: zodResolver(PersonalInfoSchema),
    defaultValues: { 
      firstName: data.firstName || "",
      lastName: data.lastName || "",
      phoneNumber: data.phoneNumber || "",
      referralCode: data.referralCode || "",
    },
  });

  const onSubmit = async (formData: PersonalInfoValues) => {
    if (!termsAccepted) {
      setShowTermsError(true);
      return;
    }
    setShowTermsError(false);

    // Store the personal information
    updateData({
      firstName: formData.firstName,
      lastName: formData.lastName,
      phoneNumber: formData.phoneNumber,
      referralCode: formData.referralCode,
    });

    setCurrentStep(4);
    
    // Navigate to PIN setup page
    router.push("/register/PinSetup");
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <ScrollView>
          <View className="flex-1 bg-primary-black-50 px-5 py-2 items-start justify-center">
            <View className="flex flex-col w-full h-[100%] mt-[5%]">
              {/* Top bar with stepper */}
              <View className="flex items-start justify-between mb-5 w-full">
                <AppStepper steps={4} currentStep={3} className="flex-1" />
              </View>

              {/* Title */}
              <AppHeading text="Let's get started!!" type="H3" />
              <AppText
                text="Let us know more about you"
                className="mt-0 mb-3 max-w-[80%]"
                type="SMALL"
              />

              <View className="w-full flex flex-col gap-5 mt-2">
                {/* First Name */}
                <Controller
                  control={control}
                  name="firstName"
                  render={({ field: { onChange, value, onBlur } }) => (
                    <AppInput
                      topLabel="First Name"
                      placeholder="Your Name"
                      value={value}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      error={errors.firstName?.message}
                    />
                  )}
                />

                {/* Last Name */}
                <Controller
                  control={control}
                  name="lastName"
                  render={({ field: { onChange, value, onBlur } }) => (
                    <AppInput
                      topLabel="Last Name"
                      placeholder="Your Last Name"
                      value={value}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      error={errors.lastName?.message}
                    />
                  )}
                />

                {/* Phone Number*/}
                <Controller
                  control={control}
                  name="phoneNumber"
                  render={({ field: { onChange, value, onBlur } }) => (
                    <AppInput
                      topLabel="Phone Number"
                      placeholder="Your Phone Number"
                      value={value}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      error={errors.phoneNumber?.message}
                    />
                  )}
                />
                
                {/* Referral Code */}
                <Controller
                  control={control}
                  name="referralCode"
                  render={({ field: { onChange, value, onBlur } }) => (
                    <View>
                      <AppInput
                        topLabel="Referral Code (Optional)"
                        placeholder="Input Referral Code"
                        value={value}
                        onChangeText={onChange}
                        onBlur={onBlur}
                        error={errors.referralCode?.message}
                        rightIcon={<Text className="text-blue-600 font-bold">Verify</Text>}
                      />
                    </View>
                  )}
                />
              </View>
             
              {/* Checkboxes */}
              <View className="flex gap-2 mt-2">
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
                  title="Continue"
                  onPress={handleSubmit(onSubmit)}
                  loading={isSubmitting}
                  className=""
                />

                {/* Footer */}
                <Text className="text-center text-sm mt-0 text-gray-500">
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