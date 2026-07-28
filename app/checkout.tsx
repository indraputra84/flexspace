import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, TextInput } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ChevronLeft, MapPin, CreditCard } from 'lucide-react-native';
import { Image } from 'expo-image';

export default function CheckoutScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  
  const [useMyInfo, setUseMyInfo] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('card'); // 'apple_pay' | 'card'

  return (
    <View className="flex-1 bg-[#F5F5F5]">
      
      {/* Header */}
      <View 
        className="bg-white flex-row items-center px-5 pb-4"
        style={{ paddingTop: Math.max(insets.top, 16) + 16 }}
      >
        <Pressable 
          onPress={() => router.back()}
          className="w-10 h-10 rounded-full items-center justify-center active:bg-gray-100 -ml-2"
        >
          <ChevronLeft color="#151C27" size={24} />
        </Pressable>
        <View className="flex-1 items-center mr-8">
          <Text className="text-[#151C27] text-lg font-bold">Checkout Booking</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        
        {/* Room Details */}
        <View className="bg-white mx-5 mt-6 mb-4 rounded-3xl p-5 shadow-sm shadow-black/5">
          <Text className="text-[#151C27] font-bold text-base mb-4">Room Details</Text>
          <View className="flex-row">
            <View className="w-20 h-20 bg-gray-200 rounded-xl overflow-hidden mr-4">
               <Image
                  source={require('../assets/images/img-home-1.png')}
                  className="w-full h-full"
                  style={{ width: '100%', height: '100%' }}
                  contentFit="cover"
                />
            </View>
            <View className="flex-1">
              <View className="bg-gray-200 self-start px-2 py-1 rounded-full mb-1.5">
                <Text className="text-[9px] font-bold text-gray-800 uppercase tracking-wider">BOOKING MEETING ROOM</Text>
              </View>
              <Text className="text-[#151C27] font-bold text-sm mb-1.5">Meeting Room 3</Text>
              <View className="flex-row items-center mb-1.5">
                <MapPin color="#9ca3af" size={12} />
                <Text className="text-gray-400 text-[10px] ml-1">FlexSpace Riyadh Central</Text>
              </View>
              <Text className="text-[#8B6E32] font-bold text-[13px]">SAR 120</Text>
            </View>
          </View>
        </View>

        {/* Price Details */}
        <View className="bg-white mx-5 mb-4 rounded-3xl p-5 shadow-sm shadow-black/5">
          <View className="flex-row items-center justify-between mb-4">
            <View>
              <Text className="text-gray-400 text-[10px] font-bold tracking-wider mb-1 uppercase">PRICE PER HOUR</Text>
              <Text className="text-xl font-bold text-[#151C27]">SAR 120</Text>
            </View>
            <View className="flex-row items-center">
              <View className="w-1.5 h-1.5 rounded-full bg-green-500 mr-1.5" />
              <Text className="text-green-700 text-[10px]">Available today</Text>
            </View>
          </View>

          {/* Date & Time Grid */}
          <View className="bg-[#F8F9FA] rounded-2xl flex-row mb-5 overflow-hidden">
            <View className="flex-1 p-3 border-r border-gray-100">
              <Text className="text-gray-600 text-[9px] font-bold mb-1 uppercase tracking-wider">DATE</Text>
              <Text className="text-[#151C27] text-xs font-bold">Oct 24, 2023</Text>
            </View>
            <View className="flex-1 p-3 border-r border-gray-100">
              <Text className="text-gray-600 text-[9px] font-bold mb-1 uppercase tracking-wider">START TIME</Text>
              <Text className="text-[#151C27] text-xs font-bold">08:00 AM</Text>
            </View>
            <View className="flex-1 p-3">
              <Text className="text-gray-600 text-[9px] font-bold mb-1 uppercase tracking-wider">END TIME</Text>
              <Text className="text-[#151C27] text-xs font-bold">10:00 AM</Text>
            </View>
          </View>

          {/* Calculation */}
          <View className="flex-row justify-between mb-2">
            <Text className="text-gray-500 text-[13px]">SAR 120 × 2 hours</Text>
            <Text className="text-gray-500 text-[13px]">SAR 240</Text>
          </View>
          <View className="flex-row justify-between mb-5">
            <Text className="text-gray-500 text-[13px]">Service Fee</Text>
            <Text className="text-gray-500 text-[13px]">SAR 40</Text>
          </View>

          {/* Total */}
          <View className="border-t border-dashed border-gray-300 pt-5 flex-row justify-between items-center">
            <Text className="text-gray-500 font-bold text-sm">Total</Text>
            <Text className="text-[#151C27] font-bold text-[22px]">SAR 280</Text>
          </View>
        </View>

        {/* Booking Details */}
        <View className="bg-white mx-5 mb-4 rounded-3xl p-5 shadow-sm shadow-black/5">
          <View className="flex-row justify-between items-center mb-5">
            <Text className="text-[#151C27] font-bold text-base">Booking Details</Text>
            <Pressable 
              className="flex-row items-center"
              onPress={() => setUseMyInfo(!useMyInfo)}
            >
              <View className={`w-4 h-4 rounded-[4px] border ${useMyInfo ? 'bg-gray-300 border-gray-300' : 'bg-gray-200 border-gray-200'} items-center justify-center mr-2`}>
                {useMyInfo && <View className="w-2.5 h-2.5 bg-gray-400 rounded-[2px]" />}
              </View>
              <Text className="text-gray-500 text-[11px]">Use My Information</Text>
            </Pressable>
          </View>

          <Text className="text-gray-600 text-[11px] mb-1.5">Full Name</Text>
          <TextInput 
            className="bg-[#F8F9FA] px-4 py-3.5 rounded-xl mb-3 text-sm text-[#151C27]"
            placeholder="Enter here"
            placeholderTextColor="#d1d5db"
          />

          <Text className="text-gray-600 text-[11px] mb-1.5">Phone Number</Text>
          <TextInput 
            className="bg-[#F8F9FA] px-4 py-3.5 rounded-xl text-sm text-[#151C27]"
            placeholder="Enter here"
            placeholderTextColor="#d1d5db"
            keyboardType="phone-pad"
          />
        </View>

        {/* Payment Method */}
        <View className="bg-white mx-5 mb-6 rounded-3xl p-5 shadow-sm shadow-black/5">
          <Text className="text-[#151C27] font-bold text-base mb-5">Payment Method</Text>

          {/* Apple Pay Option */}
          <Pressable 
            onPress={() => setPaymentMethod('apple_pay')}
            className={`flex-row items-center justify-between p-4 rounded-xl mb-3 ${paymentMethod === 'apple_pay' ? 'bg-[#F8F9FA]' : 'bg-[#F8F9FA]'}`}
          >
            <View className="flex-row items-center">
              <View className="w-6 h-6 rounded-full border-[1.5px] border-black items-center justify-center mr-3">
                {/* Simulated Apple Pay logo icon */}
                <Text className="font-bold text-[9px] text-black tracking-tighter">Pay</Text>
              </View>
              <Text className="text-[#151C27] text-sm font-medium">Apple Pay</Text>
            </View>
            <View className={`w-4 h-4 rounded-full border-[2px] ${paymentMethod === 'apple_pay' ? 'border-gray-800' : 'border-gray-300'} items-center justify-center`}>
              {paymentMethod === 'apple_pay' && <View className="w-2 h-2 rounded-full bg-gray-800" />}
            </View>
          </Pressable>

          {/* Credit Card Option */}
          <Pressable 
            onPress={() => setPaymentMethod('card')}
            className={`flex-row items-center justify-between p-4 rounded-xl mb-5 ${paymentMethod === 'card' ? 'bg-[#F8F9FA]' : 'bg-[#F8F9FA]'}`}
          >
            <View className="flex-row items-center">
              <CreditCard color="#151C27" size={20} className="mr-3" />
              <Text className="text-[#151C27] text-sm font-medium">Credit / Debit Card</Text>
            </View>
            <View className={`w-4 h-4 rounded-full border-[2px] ${paymentMethod === 'card' ? 'border-black' : 'border-gray-300'} items-center justify-center`}>
              {paymentMethod === 'card' && <View className="w-2 h-2 rounded-full bg-black" />}
            </View>
          </Pressable>

          {/* Credit Card Details Form */}
          {paymentMethod === 'card' && (
            <View>
              <Text className="text-gray-600 text-[11px] mb-1.5">Cardholder Name</Text>
              <TextInput 
                className="bg-[#F8F9FA] px-4 py-3.5 rounded-xl mb-3 text-sm text-[#151C27]"
                placeholder="Enter here"
                placeholderTextColor="#d1d5db"
              />

              <Text className="text-gray-600 text-[11px] mb-1.5">Card Number</Text>
              <View className="relative justify-center mb-3">
                <TextInput 
                  className="bg-[#F8F9FA] pl-4 pr-10 py-3.5 rounded-xl text-sm text-[#151C27]"
                  placeholder="Enter here"
                  placeholderTextColor="#d1d5db"
                  keyboardType="number-pad"
                />
                <CreditCard color="#9ca3af" size={18} className="absolute right-4" />
              </View>

              <View className="flex-row gap-3">
                <View className="flex-1">
                  <Text className="text-gray-600 text-[11px] mb-1.5">Expiry Date</Text>
                  <TextInput 
                    className="bg-[#F8F9FA] px-4 py-3.5 rounded-xl text-sm text-[#151C27]"
                    placeholder="Enter here"
                    placeholderTextColor="#d1d5db"
                  />
                </View>
                <View className="flex-1">
                  <Text className="text-gray-600 text-[11px] mb-1.5">CVV</Text>
                  <TextInput 
                    className="bg-[#F8F9FA] px-4 py-3.5 rounded-xl text-sm text-[#151C27]"
                    placeholder="Enter here"
                    placeholderTextColor="#d1d5db"
                    keyboardType="number-pad"
                    secureTextEntry
                  />
                </View>
              </View>
            </View>
          )}

        </View>
      </ScrollView>

      {/* Fixed Bottom Bar */}
      <View className="absolute bottom-0 left-0 right-0 bg-[#F5F5F5] px-5 py-4 pb-8 border-t border-gray-100">
        <Pressable 
          onPress={() => router.push('/booking-confirmed' as never)}
          className="bg-[#8B6E32] w-full py-4 rounded-xl items-center shadow-sm shadow-black/5 active:bg-[#725a29]"
        >
          <Text className="text-white font-bold text-sm">Complete Booking</Text>
        </Pressable>
      </View>
      
    </View>
  );
}
