import React, { useEffect } from 'react';
import { View, Text, ScrollView, Pressable, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Image } from 'expo-image';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MapPin, PencilLine, MoreHorizontal, Plus } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { useAuthStore } from '../../store/authStore';
import { useTransactionStore } from '../../store/transactionStore';

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  
  const { user, fetchProfile, isLoading, logout } = useAuthStore();
  const { transactions, fetchUserTransactions } = useTransactionStore();

  useEffect(() => {
    fetchProfile();
  }, []);

  useEffect(() => {
    if (user?.id) {
      fetchUserTransactions(user.id);
    }
  }, [user?.id, fetchUserTransactions]);

  const totalBookings = transactions.length;
  const totalSpend = transactions.reduce((acc, t) => acc + (t.totalPrice || 0), 0);
  const totalTimeHours = Math.round(transactions.reduce((acc, t) => {
    const diff = new Date(t.endDate).getTime() - new Date(t.startDate).getTime();
    return acc + (diff > 0 ? diff / 3600000 : 0);
  }, 0));

  if (isLoading && !user) {
    return (
      <View className="flex-1 justify-center items-center bg-[#F9F9F9]">
        <ActivityIndicator size="large" color="#000" />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-[#F9F9F9]">
      <ScrollView 
        showsVerticalScrollIndicator={false} 
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {/* Black Header with User Info */}
        <View 
          className="px-5 w-full relative overflow-hidden"
          style={{ 
            height: 285,
            borderBottomLeftRadius: 16, 
            borderBottomRightRadius: 16,
            paddingTop: insets.top,
            backgroundColor: "rgba(0,0,0,0.9)",
          }}
        >
          <Image
            source={require("../../assets/images/img-vector-black1.png")}
            style={{
              position: "absolute",
              top: 50,
              right: 10,
              width: "100%",
              height: "100%",
            }}
            contentFit="cover"
          />
          <View className="relative z-10 flex-row items-center w-full h-full">
            <View className="w-16 h-16 rounded-full border border-gray-800 overflow-hidden mr-4">
              <Image
                source={require('../../assets/images/img-home-1.png')}
                style={{ width: "100%", height: "100%" }}
                contentFit="cover"
              />
            </View>
            <View>
              <Text className="text-[#B5950B] text-[9px] font-bold uppercase tracking-widest mb-1">
                PROFILE USER
              </Text>
              <Text className="text-white text-lg font-normal mb-1">
                {user?.name || 'Guest User'}
              </Text>
              <View className="flex-row items-center">
                <MapPin size={12} color="#9ca3af" />
                <Text className="text-gray-400 text-[11px] ml-1">{user?.location || 'Not set'}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Quick Summary Floating Card */}
        <View className="bg-white rounded-[24px] mx-5 p-5 flex-row justify-between shadow-sm shadow-black/5 -mt-10">
          <View className="items-center justify-center flex-1 border-r border-gray-100 py-1">
            <Text className="text-[#151C27] text-2xl font-bold mb-1">{totalBookings}</Text>
            <Text className="text-gray-300 text-[9px] font-bold uppercase tracking-wider">Bookings</Text>
          </View>
          <View className="items-center justify-center flex-1 border-r border-gray-100 py-1">
            <Text className="text-[#151C27] text-2xl font-bold mb-1">{totalTimeHours}h</Text>
            <Text className="text-gray-300 text-[9px] font-bold uppercase tracking-wider">Total Time</Text>
          </View>
          <View className="items-center justify-center flex-1 py-1">
            <Text className="text-[#151C27] text-2xl font-bold mb-1">{totalSpend}</Text>
            <Text className="text-gray-300 text-[9px] font-bold uppercase tracking-wider">SAR Spend</Text>
          </View>
        </View>

        {/* Personal Information */}
        {user && (
          <View className="bg-white rounded-[24px] mx-5 p-5 mt-4 shadow-sm shadow-black/5">
            <View className="flex-row justify-between items-center mb-6">
              <Text className="text-[#151C27] text-[15px] font-bold">Personal Information</Text>
              <TouchableOpacity onPress={() => router.push('/edit-profile')} className="bg-[#F8F9FA] p-2 rounded-full">
                <PencilLine color="#151C27" size={14} />
              </TouchableOpacity>
            </View>
            
            <View className="mb-4">
              <Text className="text-gray-400 text-[9px] font-bold uppercase tracking-wider mb-1">FULL NAME</Text>
              <Text className="text-[#151C27] text-[13px] font-semibold">{user?.name || '-'}</Text>
            </View>
            
            <View className="mb-4">
              <Text className="text-gray-400 text-[9px] font-bold uppercase tracking-wider mb-1">EMAIL ADDRESS</Text>
              <Text className="text-[#151C27] text-[13px] font-semibold">{user?.email || '-'}</Text>
            </View>

            <View className="mb-4">
              <Text className="text-gray-400 text-[9px] font-bold uppercase tracking-wider mb-1">PHONE NUMBER</Text>
              <Text className="text-[#151C27] text-[13px] font-semibold">{user?.phoneNumber || '-'}</Text>
            </View>

            <View>
              <Text className="text-gray-400 text-[9px] font-bold uppercase tracking-wider mb-1">PREFERRED LANGUAGE</Text>
              <Text className="text-[#151C27] text-[13px] font-semibold">{user?.preferredLanguage || 'English'}</Text>
            </View>
          </View>
        )}

        {/* Payment Methods */}
        {user && (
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
          </View>
        )}

        {/* Account Action */}
        <View className="bg-white rounded-[24px] mx-5 p-5 mt-4 shadow-sm shadow-black/5">
          <Text className="text-[#151C27] text-[15px] font-bold mb-2">
            {user ? 'Sign Out Account' : 'Login or Register'}
          </Text>
          <Text className="text-gray-400 text-xs leading-[18px] mb-5 pr-4">
            {user 
              ? 'Temporarily Log out your FlexSpace access and all fo data will be log out aswell'
              : 'Sign in to access your profile, payment methods, and bookings history.'}
          </Text>
          <TouchableOpacity 
            onPress={async () => {
              if (user) {
                await logout();
              }
              router.replace('/login');
            }}
            className={`self-start border px-6 py-2.5 rounded-xl ${user ? 'border-[#F04438] active:bg-red-50' : 'border-black bg-black active:opacity-80'}`}
          >
            <Text className={`font-bold text-[13px] ${user ? 'text-[#F04438]' : 'text-white'}`}>
              {user ? 'Sign Out' : 'Login'}
            </Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </View>
  );
}
