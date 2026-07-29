import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Check } from 'lucide-react-native';
import { Stack, useRouter } from 'expo-router';

export default function BookingConfirmed() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View className="flex-1 bg-white" style={{ paddingTop: insets.top, paddingBottom: insets.bottom }}>
      <Stack.Screen options={{ headerShown: false }} />
      
      {/* Centered Content */}
      <View className="flex-1 items-center justify-center px-6">
        
        {/* Icon Circle */}
        <View className="w-[100px] h-[100px] bg-[#F6F4EF] rounded-full items-center justify-center mb-6">
          <View className="w-[50px] h-[50px] bg-[#8B6B23] rounded-full items-center justify-center">
            <Check size={28} color="#fff" strokeWidth={3} />
          </View>
        </View>

        {/* Text */}
        <Text className="text-2xl font-bold text-gray-900 mb-4 text-center">
          Booking Confirmed!
        </Text>
        <Text className="text-[15px] text-gray-400 text-center leading-6 px-6">
          Your premium workspace is ready for you. We've sent a copy of your receipt to your email.
        </Text>
        
      </View>

      {/* Bottom Action Button */}
      <View className="px-6 pb-8 pt-4">
        <TouchableOpacity 
          onPress={() => router.push('/')}
          className="bg-black w-full py-4 rounded-xl items-center justify-center"
        >
          <Text className="text-white font-bold text-base">Continue Process</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
