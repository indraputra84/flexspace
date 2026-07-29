import { useLocalSearchParams, useRouter } from "expo-router";
import { ArrowRight, Shield } from "lucide-react-native";
import React, { useRef, useState } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAuthStore } from "../../store/authStore";

export default function VerifyScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const params = useLocalSearchParams();
  const phoneNumber = params.phone as string || "+966 5X XXX XXXX";

  const { verifyOTP, isLoading, error } = useAuthStore();
  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const inputRefs = useRef<Array<TextInput | null>>([]);

  const handleChange = (text: string, index: number) => {
    const newCode = [...code];
    newCode[index] = text;
    setCode(newCode);

    if (text && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = async () => {
    const otp = code.join("");
    if (otp.length < 6) return;

    const success = await verifyOTP(params.phone as string || '000', otp);
    if (success) {
      if (params.redirect) {
        router.replace(params.redirect as never);
      } else {
        router.replace("/(tabs)");
      }
    } else {
      // Small timeout to allow Zustand to update the error state
      setTimeout(() => {
        const currentError = useAuthStore.getState().error;
        alert(currentError || "Invalid OTP");
      }, 100);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1 bg-white"
    >
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          paddingTop: Math.max(insets.top + 40, 60),
          paddingBottom: Math.max(insets.bottom + 20, 40)
        }}
        bounces={false}
      >
        <View className="flex-1 px-8 flex-col justify-between">

          {/* Main Content Area */}
          <View className="items-center w-full">

            {/* Logo */}
            <View className="bg-black w-20 h-20 rounded-[20px] flex-col items-center justify-center relative mb-10 shadow-sm">
              {/* 3 dots in triangle */}
              <View className="flex-row items-center justify-center gap-1.5 absolute top-[45%]">
                <View className="w-3.5 h-3.5 bg-white rounded-full" />
                <View className="w-3.5 h-3.5 bg-white rounded-full" />
              </View>
              <View className="w-3.5 h-3.5 bg-white rounded-full absolute top-[25%]" />
            </View>

            {/* Title & Subtitle */}
            <Text className="text-black text-2xl font-semibold mb-3 text-center" style={{ lineHeight: 43 }}>
              Verify Your Number
            </Text>

            <Text className="text-black/50 text-sm mb-1 text-center">
              We've sent a 6-digit code to
            </Text>
            <Text className="text-black text-sm mb-10 text-center">
              {phoneNumber}
            </Text>

            {/* OTP Boxes */}
            <View className="flex-row justify-center items-center gap-3 w-full mb-8">
              {code.map((digit, index) => (
                <View key={index} className="flex-1 bg-[#F9FAFB] rounded-2xl justify-center items-center" style={{ aspectRatio: 0.8 }}>
                  <TextInput
                    ref={(ref: TextInput | null) => { inputRefs.current[index] = ref; }}
                    value={digit}
                    onChangeText={(text) => handleChange(text, index)}
                    onKeyPress={(e) => handleKeyPress(e, index)}
                    keyboardType="number-pad"
                    maxLength={1}
                    style={{
                      width: '100%',
                      height: '100%',
                      textAlign: 'center',
                      fontSize: 24,
                      fontWeight: 'bold',
                      color: 'black'
                    }}
                  />
                </View>
              ))}
            </View>

            {/* Resend Code */}
            <Text className="text-[#444748] text-sm mb-10 text-center">
              Didn't receive the code?{" "}
              <Text className="text-black font-bold underline">Resend</Text>
            </Text>

            {/* Verify Button */}
            <TouchableOpacity
              onPress={handleVerify}
              disabled={isLoading}
              className="w-full bg-black rounded-[14px] py-3.5 flex-row items-center justify-center mb-8"
              activeOpacity={0.8}
            >
              <Text className="text-white text-base font-semibold mr-2">{isLoading ? "Verifying..." : "Verify & Continue"}</Text>
              {!isLoading && <ArrowRight size={20} color="#fff" />}
            </TouchableOpacity>

          </View>

          {/* Footer Area */}
          <View className="w-full items-center mt-auto">
            <View className="w-full h-[1px] bg-[#F1F3F5] mb-6" />
            <View className="flex-row items-center justify-center">
              <Shield size={18} color="#000" className="mr-3" />
              <Text className="text-black text-[10px] font-semibold uppercase" style={{ letterSpacing: 2 }}>
                SECURE VERIFICATION BY FLEXSPACE
              </Text>
            </View>
          </View>

        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
