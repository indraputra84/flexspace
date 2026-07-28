import React from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { 
  MapPin, 
  PencilLine, 
  MoreVertical
} from 'lucide-react-native';

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View className="flex-1 bg-[#F5F5F5]">
      <ScrollView 
        showsVerticalScrollIndicator={false} 
        contentContainerStyle={{ paddingBottom: 100, paddingTop: Math.max(insets.top, 16) }}
      >
        
        {/* Header Section */}
        <View className="items-center px-5 mb-6">
          <View className="relative mb-3 mt-6">
            <View className="w-24 h-24 rounded-full border-4 border-white shadow-sm shadow-black/5 overflow-hidden">
              <Image
                source={require('../../assets/images/img-home-1.png')}
                className="w-full h-full"
                style={{ width: '100%', height: '100%' }}
                contentFit="cover"
              />
            </View>
            {/* Gold Member Badge */}
            <View className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-[#F2C94C] flex-row items-center px-3 py-1 rounded-full border-2 border-white shadow-sm">
              <View className="w-3 h-3 rounded-full border border-black items-center justify-center mr-1.5">
                 <View className="w-1 h-1 bg-black rounded-full" />
              </View>
              <Text className="text-black text-[10px] font-bold">Gold Member</Text>
            </View>
          </View>
          
          <Text className="text-xl font-bold text-[#151C27] mt-3">Julian Walters</Text>
          <View className="flex-row items-center mt-1 mb-6">
            <MapPin color="#6b7280" size={12} />
            <Text className="text-gray-500 text-xs ml-1">London, UK</Text>
          </View>

          {/* Action Buttons */}
          <View className="flex-row w-full gap-3">
            <Pressable className="flex-1 bg-white border border-gray-200 py-3.5 rounded-xl items-center active:bg-gray-50">
              <Text className="text-[#151C27] text-sm font-semibold">Edit Profile</Text>
            </Pressable>
            <Pressable className="flex-1 bg-[#151C27] py-3.5 rounded-xl items-center active:bg-black">
              <Text className="text-white text-sm font-semibold">Sign Out</Text>
            </Pressable>
          </View>
        </View>

        {/* Personal Information */}
        <View className="bg-white mx-5 mb-5 rounded-3xl p-5 shadow-sm shadow-black/5">
          <View className="flex-row justify-between items-center mb-5">
            <Text className="text-[#151C27] font-bold text-base">Personal Information</Text>
            <PencilLine color="#151C27" size={18} />
          </View>
          
          <View className="mb-4">
            <Text className="text-gray-500 text-[9px] font-bold uppercase tracking-wider mb-1">FULL NAME</Text>
            <Text className="text-[#151C27] text-xs font-semibold">Julian Walters</Text>
          </View>
          
          <View className="mb-4">
            <Text className="text-gray-500 text-[9px] font-bold uppercase tracking-wider mb-1">EMAIL ADDRESS</Text>
            <Text className="text-[#151C27] text-xs font-semibold">julian.w@example.com</Text>
          </View>

          <View className="mb-4">
            <Text className="text-gray-500 text-[9px] font-bold uppercase tracking-wider mb-1">PHONE NUMBER</Text>
            <Text className="text-[#151C27] text-xs font-semibold">+44 7700 900077</Text>
          </View>

          <View>
            <Text className="text-gray-500 text-[9px] font-bold uppercase tracking-wider mb-1">PREFERRED LANGUAGE</Text>
            <Text className="text-[#151C27] text-xs font-semibold">English (UK)</Text>
          </View>
        </View>

        {/* Membership Details */}
        <View className="bg-[#1C1C1E] mx-5 mb-5 rounded-3xl p-5 shadow-sm shadow-black/5">
          <Text className="text-white font-bold text-base mb-1">Membership Details</Text>
          <Text className="text-gray-400 text-xs mb-5">Active since Jan 2023</Text>
          
          {/* Progress Box */}
          <View className="bg-[#2C2C2E] rounded-2xl p-4 mb-5 border border-white/5">
            <View className="flex-row justify-between mb-3">
              <Text className="text-[#F2C94C] text-[10px] font-bold uppercase tracking-wider">GOLD STATUS</Text>
              <Text className="text-gray-300 text-[10px]">250 to Platinum</Text>
            </View>
            <View className="h-1.5 w-full bg-gray-600 rounded-full overflow-hidden flex-row">
              <View className="h-full bg-[#F2C94C]" style={{ width: '70%' }} />
            </View>
          </View>

          {/* Upgrade Button */}
          <Pressable className="bg-[#F2C94C] w-full py-4 rounded-xl items-center active:bg-[#d4b040]">
            <Text className="text-[#1C1C1E] font-bold text-sm">Upgrade Membership</Text>
          </Pressable>
        </View>

        {/* Payment Methods */}
        <View className="bg-white mx-5 mb-5 rounded-3xl p-5 shadow-sm shadow-black/5">
          <View className="flex-row justify-between items-center mb-5">
            <Text className="text-[#151C27] font-bold text-base">Payment Methods</Text>
            <Pressable>
              <Text className="text-[#8B6E32] text-xs font-bold">+ Add New</Text>
            </Pressable>
          </View>

          {/* Visa */}
          <View className="bg-[#F8F9FA] rounded-2xl p-4 flex-row items-center mb-3">
            <View className="bg-[#151C27] px-2 py-1.5 rounded mr-4">
              <Text className="text-white text-[10px] font-bold italic tracking-tighter">VISA</Text>
            </View>
            <View className="flex-1">
              <Text className="text-[#151C27] text-xs font-bold mb-0.5">Visa ending in 4242</Text>
              <Text className="text-gray-400 text-[10px]">Expires 12/28</Text>
            </View>
            <View className="bg-gray-200 px-2 py-1 rounded">
              <Text className="text-gray-600 text-[8px] font-bold tracking-wider">DEFAULT</Text>
            </View>
          </View>

          {/* Amex */}
          <View className="bg-white border border-gray-100 rounded-2xl p-4 flex-row items-center">
            <View className="bg-[#151C27] px-2 py-1.5 rounded mr-4">
              <Text className="text-white text-[10px] font-bold italic tracking-tighter">AMEX</Text>
            </View>
            <View className="flex-1">
              <Text className="text-[#151C27] text-xs font-bold mb-0.5">Amex ending in 9005</Text>
              <Text className="text-gray-400 text-[10px]">Expires 06/25</Text>
            </View>
            <Pressable className="p-1 -mr-1">
              <MoreVertical color="#9ca3af" size={18} />
            </Pressable>
          </View>
        </View>

        {/* Quick Summary */}
        <View className="bg-white mx-5 mb-6 rounded-3xl p-5 shadow-sm shadow-black/5">
          <Text className="text-[#151C27] font-bold text-base mb-5">Quick Summary</Text>
          
          <View className="flex-row gap-3 mb-3">
            <View className="flex-1 bg-[#F5F5F5] py-4 rounded-2xl items-center">
              <Text className="text-[#151C27] text-lg font-bold mb-0.5">12</Text>
              <Text className="text-[#151C27] text-[9px] uppercase tracking-wider font-semibold">BOOKINGS</Text>
            </View>
            <View className="flex-1 bg-[#F5F5F5] py-4 rounded-2xl items-center">
              <Text className="text-[#151C27] text-lg font-bold mb-0.5">84h</Text>
              <Text className="text-[#151C27] text-[9px] uppercase tracking-wider font-semibold">TOTAL TIME</Text>
            </View>
          </View>
          
          <View className="flex-row gap-3">
            <View className="flex-1 bg-[#F5F5F5] py-4 rounded-2xl items-center">
              <Text className="text-[#151C27] text-lg font-bold mb-0.5">SAR 1.2k</Text>
              <Text className="text-[#151C27] text-[9px] uppercase tracking-wider font-semibold">SPEND</Text>
            </View>
            <View className="flex-1 bg-[#F5F5F5] py-4 rounded-2xl items-center">
              <Text className="text-[#151C27] text-lg font-bold mb-0.5">4.9</Text>
              <Text className="text-[#151C27] text-[9px] uppercase tracking-wider font-semibold">RATING</Text>
            </View>
          </View>
        </View>

        {/* Deactivate Account */}
        <View className="mx-5 border-t border-gray-200 pt-6">
          <Text className="text-[#151C27] font-bold text-sm mb-1.5">Deactivate Account</Text>
          <Text className="text-gray-500 text-[11px] leading-relaxed mb-4">
            Temporarily disable your FlexSpace access and memberships.
          </Text>
          <Pressable className="self-start border border-red-500 px-5 py-2.5 rounded-lg active:bg-red-50">
            <Text className="text-red-500 text-[11px] font-bold">Deactivate</Text>
          </Pressable>
        </View>

      </ScrollView>
    </View>
  );
}
