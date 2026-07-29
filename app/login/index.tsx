import React from "react";
import { View, Text, TextInput, TouchableOpacity, useWindowDimensions, KeyboardAvoidingView, Platform, ScrollView } from "react-native";
import { Image } from "expo-image";
import { ChevronDown, ArrowRight, User } from "lucide-react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useAuthStore } from "../../store/authStore";

export default function LoginScreen() {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const params = useLocalSearchParams();
  const [phoneNumber, setPhoneNumber] = React.useState("");
  
  const { requestOTP, isLoading } = useAuthStore();

  const handleSendOTP = async () => {
    if (!phoneNumber) return;
    const success = await requestOTP(phoneNumber);
    
    const verifyParams: any = { phone: phoneNumber };
    if (params.redirect) {
      verifyParams.redirect = params.redirect;
    }

    if (success) {
      router.replace({ pathname: "/verify", params: verifyParams });
    } else {
      // Allow moving to verify screen for testing even if backend fails
      alert("Note: Proceeding to verify screen for testing despite backend failure.");
      router.replace({ pathname: "/verify", params: verifyParams });
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === "ios" ? "padding" : "height"} 
      className="flex-1 bg-black"
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} bounces={false} showsVerticalScrollIndicator={false}>
        <View style={{ height }} className="relative bg-black">
          
          {/* Top Background Image */}
          <View className="absolute inset-0 w-full h-[50%]">
            <Image
              source={require("../../assets/images/onboarding-3.jpg")}
              className="w-full h-full"
              contentFit="cover"
            />
            {/* Dark Overlay */}
            <View className="absolute inset-0 bg-black/60" />
          </View>

          {/* Bottom Card */}
          <View
            className="absolute bottom-0 w-full bg-white rounded-t-[32px] px-8 pt-0 flex-col items-center"
            style={{ paddingBottom: Math.max(insets.bottom + 20, 40), minHeight: height * 0.65 }}
          >
            {/* Logo (Overlapping) */}
              <View className="bg-black w-20 h-20 rounded-[24px] flex-col items-center justify-center relative mb-6 -mt-10 shadow-sm">
                {/* 3 dots in triangle */}
                <View className="flex-row items-center justify-center gap-1.5 absolute top-[45%]">
                  <View className="w-3.5 h-3.5 bg-white rounded-full" />
                  <View className="w-3.5 h-3.5 bg-white rounded-full" />
                </View>
                <View className="w-3.5 h-3.5 bg-white rounded-full absolute top-[25%]" />
              </View>

              {/* Title */}
              <Text className="text-black text-2xl font-semibold mb-2">
                Welcome to <Text className="text-[#BFA100]">FlexSpace</Text>
              </Text>
              <Text className="text-[#8E9398] text-sm mb-8" style={{ lineHeight: 21 }}>
                Enter your phone number to continue
              </Text>

              {/* Form */}
              <View className="w-full mb-6">
                <Text className="text-[#393C41] text-sm mb-2">
                  Phone Number<Text className="text-red-500">*</Text>
                </Text>
                
                <View className="flex-row rounded-2xl overflow-hidden bg-[#F6F7F9] h-[56px]">
                  {/* Country Code */}
                  <TouchableOpacity className="flex-row items-center px-4 h-full" activeOpacity={0.7}>
                    <Text className="text-sm mr-2 text-black">🇸🇦 +966</Text>
                    <ChevronDown size={20} color="#000" />
                  </TouchableOpacity>

                  {/* Input */}
                  <View className="flex-1 px-2 justify-center h-full">
                    <TextInput
                      placeholder="Enter here"
                      placeholderTextColor="#A1A6AB"
                      className="text-base text-black font-inter flex-1 py-0 outline-none"
                      style={Platform.OS === 'web' ? { outlineStyle: 'none' } as any : {}}
                      keyboardType="phone-pad"
                      value={phoneNumber}
                      onChangeText={setPhoneNumber}
                    />
                  </View>
                </View>
              </View>

              {/* Send OTP Button */}
              <TouchableOpacity
                onPress={handleSendOTP}
                disabled={isLoading}
                className="w-full bg-black rounded-[14px] py-4 flex-row items-center justify-center mb-8"
                activeOpacity={0.8}
              >
                <Text className="text-white text-base font-bold mr-2">{isLoading ? "Sending..." : "Send OTP"}</Text>
                {!isLoading && <ArrowRight size={20} color="#fff" />}
              </TouchableOpacity>

              {/* OR Separator */}
              <View className="w-full flex-row items-center mb-8">
                <View className="flex-1 h-[1px] bg-[#EAECEF]" />
                <Text className="text-[#444748] text-[11px] font-bold tracking-widest px-4">
                  OR CONTINUE WITH
                </Text>
                <View className="flex-1 h-[1px] bg-[#EAECEF]" />
              </View>

              {/* Continue as Guest Button */}
              <TouchableOpacity
                onPress={() => router.replace("/(tabs)")}
                className="w-full bg-[#FAFAFA] rounded-xl py-4 flex-row items-center justify-center mb-8 border border-gray-100"
                activeOpacity={0.7}
              >
                <View className="w-6 h-6 items-center justify-center mr-3">
                  <User size={20} color="#000" />
                </View>
                <Text className="text-black text-[15px] font-semibold">Continue As Guest</Text>
              </TouchableOpacity>

              {/* Footer */}
              <Text className="text-center text-[#444748] text-xs leading-5 w-full font-medium">
                By continuing, you agree to our <Text className="font-bold text-black">Terms of Service</Text> and{"\n"}
                <Text className="font-bold text-black">Privacy Policy</Text>.
              </Text>

          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
