import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import QRCode from 'react-native-qrcode-svg';
import { CheckCircle2, FileText, Share2 } from 'lucide-react-native';
import { useRouter } from 'expo-router';

export default function BookingConfirmedScreen() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top', 'bottom']}>
      
      <View className="flex-1 items-center justify-center px-8">
        
        {/* QR Code Section */}
        <View className="mb-10 items-center justify-center relative">
          <QRCode
            value="https://youtube.com"
            size={200}
            color="black"
            backgroundColor="white"
          />
          {/* Custom Center Logo Overlay */}
          <View className="absolute bg-white p-3 rounded-full shadow-sm shadow-black/10">
            <View className="bg-[#e4d5bc] w-12 h-12 rounded-full items-center justify-center">
              <CheckCircle2 color="#8B6E32" size={24} fill="#8B6E32" stroke="white" />
            </View>
          </View>
        </View>

        {/* Text Section */}
        <Pressable onPress={() => router.replace("/")}>
          <Text className="text-[#151C27] text-2xl font-bold mb-4">
            Booking Confirmed!
          </Text>
        </Pressable>
        
        <Text className="text-[#6b7280] text-sm text-center leading-relaxed">
          Your premium workspace is ready for you. {"We've"} sent a copy of your receipt to your email.
        </Text>

      </View>

      {/* Bottom Actions */}
      <View className="px-5 pb-8">
        
        <Pressable className="bg-[#8B6E32] flex-row items-center justify-center py-4 rounded-xl mb-4 active:bg-[#725a29]">
          <FileText color="white" size={18} className="mr-2" />
          <Text className="text-white font-bold text-sm">See Booking Details</Text>
        </Pressable>

        <Pressable className="bg-white border-2 border-[#8B6E32] flex-row items-center justify-center py-4 rounded-xl mb-6 active:bg-gray-50">
          <Share2 color="#8B6E32" size={18} className="mr-2" />
          <Text className="text-[#8B6E32] font-bold text-sm">Share Booking Details</Text>
        </Pressable>

        <Pressable className="items-center mb-2">
          <Text className="text-[#6b7280] text-sm underline">
            View Cancellation Policy
          </Text>
        </Pressable>

      </View>

    </SafeAreaView>
  );
}
