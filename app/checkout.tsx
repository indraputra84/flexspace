import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, Pressable, TextInput } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ChevronLeft, MapPin, CreditCard, Calendar } from 'lucide-react-native';
import { Image } from 'expo-image';
import { useRoomStore } from '@/store/roomStore';
import { useBuildingStore } from '@/store/buildingStore';
import { useAuthStore } from '@/store/authStore';
import api from '@/lib/api';

const AVAILABLE_HOURS = [
  { id: '1', time: '08:00 - 09:00' },
  { id: '2', time: '09:00 - 10:00' },
  { id: '3', time: '10:00 - 11:00' },
  { id: '4', time: '11:00 - 12:00' },
  { id: '5', time: '12:00 - 13:00' },
  { id: '6', time: '13:00 - 14:00' },
  { id: '7', time: '14:00 - 15:00' },
  { id: '8', time: '15:00 - 16:00' },
  { id: '9', time: '16:00 - 17:00' },
  { id: '10', time: '17:00 - 18:00' },
  { id: '11', time: '18:00 - 19:00' },
  { id: '12', time: '19:00 - 20:00' },
];

export default function CheckoutScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams();
  
  const { currentRoom } = useRoomStore();
  const { currentBuilding } = useBuildingStore();
  const { user } = useAuthStore();
  
  const [useMyInfo, setUseMyInfo] = useState(!!user);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleExpiryDateChange = (text: string) => {
    let formatted = text.replace(/[^0-9]/g, '');
    if (formatted.length >= 2) {
      formatted = formatted.substring(0, 2) + '/' + formatted.substring(2, 4);
    }
    setExpiryDate(formatted);
  };

  const type = params.type as string;
  const dateStr = params.date as string || new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().split('T')[0];
  const hoursIds = (params.hours as string || '').split(',').filter(Boolean);

  const data = type === 'room' ? currentRoom : currentBuilding;
  const buildingData = type === 'room' ? currentRoom?.building : currentBuilding;

  useEffect(() => {
    if (useMyInfo && user) {
      setFullName(user.name || '');
      setPhoneNumber(user.phoneNumber || '');
    } else {
      setFullName('');
      setPhoneNumber('');
    }
  }, [useMyInfo, user]);

  if (!data) return null;

  const selectedDateFormatted = new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  
  const quantity = type === 'room' ? (hoursIds.length || 1) : 1;
  const priceLabel = type === 'room' ? 'PRICE PER HOUR' : 'PRICE PER DAY';
  const unitLabel = type === 'room' ? 'HOUR(S)' : 'DAY(S)';
  
  // Convert price PerDay to price per hour for rooms (as a mock calculation) 
  // or if there's a pricePerHour use it. We'll just use pricePerDay directly 
  // as the base unit for this example.
  const basePrice = data.pricePerDay || 0;
  
  const subtotal = basePrice * quantity;
  const serviceFee = Math.round(subtotal * 0.1); // 10%
  const total = subtotal + serviceFee;

  const handleCompleteBooking = async () => {
    if (!user) return;
    setIsSubmitting(true);
    
    // For calculating end date based on type
    const startDate = new Date(dateStr);
    let endDate = new Date(dateStr);
    
    if (type === 'room') {
      if (hoursIds.length > 0) {
        const startHourStr = AVAILABLE_HOURS.find(h => h.id === hoursIds[0])?.time.split(' - ')[0];
        if (startHourStr) {
          const [hour, minute] = startHourStr.split(':').map(Number);
          startDate.setHours(hour, minute, 0, 0);
          endDate = new Date(startDate);
        }
      }
      endDate.setHours(startDate.getHours() + quantity);
    } else {
      endDate.setDate(startDate.getDate() + 1);
    }

    try {
      await api.post('/transactions', {
        userId: user.id,
        buildingId: type === 'building' ? data.id : (buildingData?.id || undefined),
        roomId: type === 'room' ? data.id : undefined,
        startDate: startDate.toISOString(),
        endDate: endDate.toISOString(),
        totalPrice: total,
        type: 'booking'
      });
      router.push('/booking-confirmed' as never);
    } catch (err: any) {
      console.error("Booking error:", err.response?.data || err.message);
      const errorMessage = err.response?.data?.error || "Failed to complete booking. Please try again.";
      alert(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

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
                  source={{ uri: data.images && data.images.length > 0 ? data.images[0] : "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop" }}
                  className="w-full h-full"
                  style={{ width: '100%', height: '100%', position: 'absolute' }}
                  contentFit="cover"
                />
            </View>
            <View className="flex-1">
              <View className="bg-gray-200 self-start px-2 py-1 rounded-full mb-1.5">
                <Text className="text-[9px] font-bold text-gray-800 uppercase tracking-wider">{type === 'room' ? 'MEETING ROOM' : 'FULL-DAY PASS'}</Text>
              </View>
              <Text className="text-[#151C27] font-bold text-sm mb-1.5">{data.name}</Text>
              <View className="flex-row items-center mb-1.5">
                <MapPin color="#9ca3af" size={12} />
                <Text className="text-gray-400 text-[10px] ml-1">{buildingData?.location || 'FlexSpace Riyadh'}</Text>
              </View>
              <Text className="text-[#8B6E32] font-bold text-[13px]">SAR {basePrice}</Text>
            </View>
          </View>
        </View>

        {/* Price Details */}
        <View className="bg-white mx-5 mb-4 rounded-3xl p-5 shadow-sm shadow-black/5">
          <View className="flex-row items-center justify-between mb-4">
            <View>
              <Text className="text-gray-400 text-[10px] font-bold tracking-wider mb-1 uppercase">{priceLabel}</Text>
              <Text className="text-xl font-bold text-[#151C27]">SAR {basePrice}</Text>
            </View>
            <View className="flex-row items-center">
              <View className="w-1.5 h-1.5 rounded-full bg-green-500 mr-1.5" />
              <Text className="text-green-700 text-[10px]">Available {dateStr === new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().split('T')[0] ? 'today' : ''}</Text>
            </View>
          </View>

          {/* Date & Time Grid */}
          <View className="bg-[#F8F9FA] rounded-2xl flex-row mb-5 overflow-hidden">
            <View className="flex-1 p-3 border-r border-gray-100">
              <Text className="text-gray-600 text-[9px] font-bold mb-1 uppercase tracking-wider">DATE</Text>
              <Text className="text-[#151C27] text-xs font-bold">{selectedDateFormatted}</Text>
              {type === 'room' && hoursIds.length > 0 && (
                <Text className="text-[#151C27] text-xs mt-1">
                  {AVAILABLE_HOURS.find(h => h.id === hoursIds[0])?.time.split(' - ')[0]} 
                  {hoursIds.length > 1 ? ` - ${AVAILABLE_HOURS.find(h => h.id === hoursIds[hoursIds.length-1])?.time.split(' - ')[1]}` : ` - ${AVAILABLE_HOURS.find(h => h.id === hoursIds[0])?.time.split(' - ')[1]}`}
                </Text>
              )}
            </View>
            <View className="flex-1 p-3">
              <Text className="text-gray-600 text-[9px] font-bold mb-1 uppercase tracking-wider">QUANTITY</Text>
              <Text className="text-[#151C27] text-xs font-bold">{quantity} {unitLabel}</Text>
            </View>
          </View>

          {/* Calculation */}
          <View className="flex-row justify-between mb-2">
            <Text className="text-gray-500 text-[13px]">SAR {basePrice} × {quantity} {unitLabel}</Text>
            <Text className="text-gray-500 text-[13px]">SAR {subtotal}</Text>
          </View>
          <View className="flex-row justify-between mb-5">
            <Text className="text-gray-500 text-[13px]">Service Fee</Text>
            <Text className="text-gray-500 text-[13px]">SAR {serviceFee}</Text>
          </View>

          {/* Total */}
          <View className="border-t border-dashed border-gray-300 pt-5 flex-row justify-between items-center">
            <Text className="text-gray-500 font-bold text-sm">Total</Text>
            <Text className="text-[#151C27] font-bold text-[22px]">SAR {total}</Text>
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
            value={fullName}
            onChangeText={setFullName}
          />

          <Text className="text-gray-600 text-[11px] mb-1.5">Phone Number</Text>
          <TextInput 
            className="bg-[#F8F9FA] px-4 py-3.5 rounded-xl text-sm text-[#151C27]"
            placeholder="Enter here"
            placeholderTextColor="#d1d5db"
            keyboardType="phone-pad"
            value={phoneNumber}
            onChangeText={setPhoneNumber}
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
                <View style={{ position: 'absolute', right: 16 }}>
                  <CreditCard color="#000" size={20} />
                </View>
              </View>

              <View className="flex-row gap-3">
                <View className="flex-1">
                  <Text className="text-gray-600 text-[11px] mb-1.5">Expiry Date</Text>
                  <View className="relative justify-center">
                    <TextInput 
                      className="bg-[#F8F9FA] pl-4 pr-10 py-3.5 rounded-xl text-sm text-[#151C27]"
                      placeholder="MM/YY"
                      placeholderTextColor="#d1d5db"
                      keyboardType="number-pad"
                      maxLength={5}
                      value={expiryDate}
                      onChangeText={handleExpiryDateChange}
                    />
                    <View style={{ position: 'absolute', right: 16 }}>
                      <Calendar color="#000" size={18} />
                    </View>
                  </View>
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
          onPress={handleCompleteBooking}
          disabled={isSubmitting}
          className={`w-full py-4 rounded-xl items-center shadow-sm shadow-black/5 active:bg-gray-800 ${isSubmitting ? 'bg-gray-400' : 'bg-black'}`}
        >
          <Text className="text-white font-bold text-sm">{isSubmitting ? 'Processing...' : 'Complete Booking'}</Text>
        </Pressable>
      </View>
      
    </View>
  );
}
