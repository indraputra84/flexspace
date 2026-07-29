import React from 'react';
import { View, Text, ScrollView, Pressable, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MapPin, PencilLine, MoreHorizontal, Plus } from 'lucide-react-native';
import { useRouter } from 'expo-router';

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <View className="flex-1 bg-[#F9F9F9]">
      <ScrollView 
        showsVerticalScrollIndicator={false} 
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {/* Black Header with User Info */}
        <View 
          className="bg-black px-5 flex-row items-center w-full"
          style={{ 
            height: 265,
            borderBottomLeftRadius: 16, 
            borderBottomRightRadius: 16,
            paddingTop: insets.top,
          }}
        >
          <View className="w-16 h-16 rounded-full border border-gray-800 overflow-hidden mr-4">
            <Image
              source={require('../../assets/images/img-home-1.png')}
              className="w-full h-full"
              contentFit="cover"
            />
          </View>
          <View>
            <Text className="text-[#B5950B] text-[9px] font-bold uppercase tracking-widest mb-1">
              PROFILE USER
            </Text>
            <Text className="text-white text-lg font-normal mb-1">
              Mrs .Julian Walters
            </Text>
            <View className="flex-row items-center">
              <MapPin size={12} color="#9ca3af" />
              <Text className="text-gray-400 text-[11px] ml-1">London, UK</Text>
            </View>
          </View>
        </View>

        {/* Quick Summary Floating Card */}
        <View className="bg-white rounded-[24px] mx-5 p-5 flex-row justify-between shadow-sm shadow-black/5 -mt-10">
          <View className="items-center justify-center flex-1 border-r border-gray-100 py-1">
            <Text className="text-[#151C27] text-2xl font-bold mb-1">12</Text>
            <Text className="text-gray-300 text-[9px] font-bold uppercase tracking-wider">Bookings</Text>
          </View>
          <View className="items-center justify-center flex-1 border-r border-gray-100 py-1">
            <Text className="text-[#151C27] text-2xl font-bold mb-1">84h</Text>
            <Text className="text-gray-300 text-[9px] font-bold uppercase tracking-wider">Total Time</Text>
          </View>
          <View className="items-center justify-center flex-1 py-1">
            <Text className="text-[#151C27] text-2xl font-bold mb-1">1.2k</Text>
            <Text className="text-gray-300 text-[9px] font-bold uppercase tracking-wider">SAR Spend</Text>
          </View>
        </View>

        {/* Personal Information */}
        <View className="bg-white rounded-[24px] mx-5 p-5 mt-4 shadow-sm shadow-black/5">
          <View className="flex-row justify-between items-center mb-6">
            <Text className="text-[#151C27] text-[15px] font-bold">Personal Information</Text>
            <TouchableOpacity className="bg-[#F8F9FA] p-2 rounded-full">
              <PencilLine color="#151C27" size={14} />
            </TouchableOpacity>
          </View>
          
          <View className="mb-4">
            <Text className="text-gray-400 text-[9px] font-bold uppercase tracking-wider mb-1">FULL NAME</Text>
            <Text className="text-[#151C27] text-[13px] font-semibold">Julian Walters</Text>
          </View>
          
          <View className="mb-4">
            <Text className="text-gray-400 text-[9px] font-bold uppercase tracking-wider mb-1">EMAIL ADDRESS</Text>
            <Text className="text-[#151C27] text-[13px] font-semibold">julian.w@example.com</Text>
          </View>

          <View className="mb-4">
            <Text className="text-gray-400 text-[9px] font-bold uppercase tracking-wider mb-1">PHONE NUMBER</Text>
            <Text className="text-[#151C27] text-[13px] font-semibold">+44 7700 900077</Text>
          </View>

          <View>
            <Text className="text-gray-400 text-[9px] font-bold uppercase tracking-wider mb-1">PREFERRED LANGUAGE</Text>
            <Text className="text-[#151C27] text-[13px] font-semibold">English</Text>
          </View>
        </View>

        {/* Payment Methods */}
        <View className="bg-white rounded-[24px] mx-5 p-5 mt-4 shadow-sm shadow-black/5">
          <View className="flex-row justify-between items-center mb-5">
            <Text className="text-[#151C27] text-[15px] font-bold">Payment Methods</Text>
            <TouchableOpacity className="bg-[#F8F9FA] p-1.5 rounded-full">
              <Plus color="#151C27" size={16} />
            </TouchableOpacity>
          </View>

          {/* Visa */}
          <View className="bg-[#F8F9FA] rounded-2xl p-4 flex-row items-center justify-between mb-3">
            <View className="flex-row items-center">
              <View className="bg-[#444748] px-2 py-1.5 rounded-md mr-3">
                <Text className="text-white text-[9px] font-bold tracking-tighter">VISA</Text>
              </View>
              <View>
                <Text className="text-[#151C27] text-[11px] font-bold mb-0.5">Visa ending in 4242</Text>
                <Text className="text-gray-500 text-[10px]">Expires 12/26</Text>
              </View>
            </View>
            <View className="bg-[#FFF8E6] px-2 py-1 rounded">
              <Text className="text-[#B5950B] text-[8px] font-bold tracking-wider">DEFAULT</Text>
            </View>
          </View>

          {/* Amex 1 */}
          <View className="bg-[#F8F9FA] rounded-2xl p-4 flex-row items-center justify-between mb-3">
            <View className="flex-row items-center">
              <View className="bg-black px-2 py-1.5 rounded-md mr-3">
                <Text className="text-white text-[9px] font-bold tracking-tighter">AMEX</Text>
              </View>
              <View>
                <Text className="text-[#151C27] text-[11px] font-bold mb-0.5">Amex ending in 9005</Text>
                <Text className="text-gray-500 text-[10px]">Expires 08/25</Text>
              </View>
            </View>
            <TouchableOpacity className="p-1">
              <MoreHorizontal color="#9ca3af" size={16} />
            </TouchableOpacity>
          </View>

          {/* Amex 2 */}
          <View className="bg-[#F8F9FA] rounded-2xl p-4 flex-row items-center justify-between">
            <View className="flex-row items-center">
              <View className="bg-black px-2 py-1.5 rounded-md mr-3">
                <Text className="text-white text-[9px] font-bold tracking-tighter">AMEX</Text>
              </View>
              <View>
                <Text className="text-[#151C27] text-[11px] font-bold mb-0.5">Amex ending in 9005</Text>
                <Text className="text-gray-500 text-[10px]">Expires 08/25</Text>
              </View>
            </View>
            <TouchableOpacity className="p-1">
              <MoreHorizontal color="#9ca3af" size={16} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Sign Out Account */}
        <View className="bg-white rounded-[24px] mx-5 p-5 mt-4 shadow-sm shadow-black/5">
          <Text className="text-[#151C27] text-[15px] font-bold mb-2">Sign Out Account</Text>
          <Text className="text-gray-400 text-xs leading-[18px] mb-5 pr-4">
            Temporarily Log out your FlexSpace access and all fo data will be log out aswell
          </Text>
          <TouchableOpacity 
            onPress={() => router.replace('/login')}
            className="self-start border border-[#F04438] px-6 py-2.5 rounded-xl active:bg-red-50"
          >
            <Text className="text-[#F04438] font-bold text-[13px]">Sign Out</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </View>
  );
}
