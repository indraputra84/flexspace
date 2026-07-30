import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ChevronLeft, MapPin, Calendar, Clock, CreditCard } from 'lucide-react-native';
import QRCode from 'react-native-qrcode-svg';
import api from '@/lib/api';
import { Image } from 'expo-image';
import { useTransactionStore } from '@/store/transactionStore';

export default function BookingDetailsScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  
  const [transaction, setTransaction] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { cancelUserTransaction } = useTransactionStore();

  useEffect(() => {
    const fetchTransaction = async () => {
      try {
        const response = await api.get(`/transactions/${id}`);
        setTransaction(response.data);
      } catch (err) {
        console.error('Failed to fetch transaction details:', err);
      } finally {
        setIsLoading(false);
      }
    };
    if (id) fetchTransaction();
  }, [id]);

  if (isLoading) {
    return (
      <View className="flex-1 bg-[#F5F5F5] justify-center items-center">
        <ActivityIndicator size="large" color="#000" />
      </View>
    );
  }

  if (!transaction) {
    return (
      <View className="flex-1 bg-[#F5F5F5] pt-12 items-center">
        <Text className="text-gray-500">Booking not found.</Text>
        <TouchableOpacity onPress={() => router.back()} className="mt-4 bg-black px-6 py-3 rounded-xl">
          <Text className="text-white font-bold">Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const isRoom = !!transaction.roomId;
  const name = isRoom ? transaction.room?.name : transaction.building?.name;
  const location = isRoom ? (transaction.room?.building?.location || 'FlexSpace Riyadh North') : (transaction.building?.location || 'FlexSpace Riyadh North');
  const image = isRoom ? transaction.room?.images?.[0] : transaction.building?.images?.[0];
  
  const startDate = new Date(transaction.startDate);
  const endDate = new Date(transaction.endDate);
  
  const dateStr = startDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  const timeStr = `${startDate.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })} - ${endDate.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })}`;
  
  const isActive = transaction.status === 'active';
  
  const handleCancelBooking = () => {
    Alert.alert(
      transaction.type === 'inquiry' ? "Cancel Inquiry" : "Cancel Booking",
      transaction.type === 'inquiry' 
        ? "Are you sure you want to cancel this inquiry?" 
        : "Are you sure you want to cancel this booking? This action cannot be undone.",
      [
        { text: "No", style: "cancel" },
        { 
          text: "Yes, Cancel", 
          style: "destructive",
          onPress: async () => {
            const success = await cancelUserTransaction(transaction.id);
            if (success) {
              setTransaction({ ...transaction, status: 'cancelled' });
            } else {
              Alert.alert("Error", "Failed to cancel booking. Please try again.");
            }
          }
        }
      ]
    );
  };

  return (
    <View className="flex-1 bg-[#F5F5F5]" style={{ paddingTop: insets.top }}>
      
      {/* Header */}
      <View className="flex-row items-center px-5 py-4 bg-white border-b border-gray-100 z-10 relative shadow-sm shadow-black/5">
        <TouchableOpacity 
          onPress={() => router.back()}
          className="w-10 h-10 bg-gray-50 rounded-full items-center justify-center border border-gray-100"
        >
          <ChevronLeft color="#151C27" size={24} />
        </TouchableOpacity>
        <View className="flex-1 items-center pr-10">
          <Text className="text-[#151C27] font-bold text-lg">
            {transaction.type === 'inquiry' ? 'Inquiry Details' : 'Booking Details'}
          </Text>
        </View>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        
        {/* QR Code Section */}
        <View className="bg-white mx-5 mt-6 mb-4 rounded-3xl p-6 items-center shadow-sm shadow-black/5">
          <Text className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-4">Scan at Reception</Text>
          <View className={`p-4 rounded-2xl bg-white border ${isActive ? 'border-gray-200' : 'border-gray-100 opacity-50'}`}>
            <QRCode
              value={transaction.id}
              size={180}
              color={isActive ? "#000" : "#9CA3AF"}
              backgroundColor="transparent"
            />
          </View>
          <Text className="text-gray-900 font-bold text-base mt-5 mb-1 tracking-widest uppercase">#{transaction.id.substring(0, 8)}</Text>
          <View className={`px-3 py-1 rounded-full mt-2 ${isActive ? 'bg-green-100' : 'bg-gray-100'}`}>
            <Text className={`text-xs font-bold uppercase tracking-widest ${isActive ? 'text-green-700' : 'text-gray-500'}`}>
              {transaction.status}
            </Text>
          </View>
        </View>

        {/* Additional Inquiry Information */}
        {transaction.type === 'inquiry' && (
          <View className="bg-white mx-5 mb-4 rounded-3xl p-5 shadow-sm shadow-black/5">
            <Text className="text-gray-900 font-bold text-base mb-4">Request Information</Text>
            
            {transaction.companyName && (
              <View className="mb-3">
                <Text className="text-gray-400 text-[10px] font-bold uppercase tracking-wider mb-1">Company Name</Text>
                <Text className="text-gray-900 text-sm">{transaction.companyName}</Text>
              </View>
            )}
            
            {transaction.employeeCount && (
              <View className="mb-3">
                <Text className="text-gray-400 text-[10px] font-bold uppercase tracking-wider mb-1">Employee Count</Text>
                <Text className="text-gray-900 text-sm">{transaction.employeeCount}</Text>
              </View>
            )}
            
            {transaction.requestType && (
              <View className="mb-3">
                <Text className="text-gray-400 text-[10px] font-bold uppercase tracking-wider mb-1">Request Type</Text>
                <Text className="text-gray-900 text-sm">{transaction.requestType}</Text>
              </View>
            )}
            
            {transaction.additionalNotes && (
              <View className="mb-1">
                <Text className="text-gray-400 text-[10px] font-bold uppercase tracking-wider mb-1">Additional Notes</Text>
                <Text className="text-gray-900 text-sm">{transaction.additionalNotes}</Text>
              </View>
            )}
          </View>
        )}

        {/* Space Details */}
        <View className="bg-white mx-5 mb-4 rounded-3xl p-5 shadow-sm shadow-black/5">
          <View className="flex-row mb-5">
            <Image 
              source={{ uri: image || 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop' }} 
              className="w-20 h-20 rounded-2xl"
              contentFit="cover"
            />
            <View className="ml-4 flex-1 justify-center">
              <View className="bg-gray-100 self-start px-2 py-1 rounded-md mb-2">
                <Text className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">
                  {isRoom ? 'Meeting Room' : transaction.building?.category || 'Workspace'}
                </Text>
              </View>
              <Text className="text-gray-900 font-bold text-base mb-1">{name || 'Unknown Unit'}</Text>
              <View className="flex-row items-center">
                <MapPin size={12} color="#9CA3AF" />
                <Text className="text-gray-400 text-xs ml-1">{location}</Text>
              </View>
            </View>
          </View>

          <View className="h-[1px] bg-gray-100 w-full mb-5" />

          <View className="flex-row mb-4">
            <View className="w-10 h-10 rounded-full bg-gray-50 items-center justify-center mr-4">
              <Calendar size={18} color="#151C27" />
            </View>
            <View>
              <Text className="text-gray-400 text-[10px] font-bold uppercase tracking-wider mb-1">Date</Text>
              <Text className="text-gray-900 font-bold text-sm">{dateStr}</Text>
            </View>
          </View>

          {transaction.type !== 'inquiry' && (
            <View className="flex-row">
              <View className="w-10 h-10 rounded-full bg-gray-50 items-center justify-center mr-4">
                <Clock size={18} color="#151C27" />
              </View>
              <View>
                <Text className="text-gray-400 text-[10px] font-bold uppercase tracking-wider mb-1">Time</Text>
                <Text className="text-gray-900 font-bold text-sm">{isRoom ? timeStr : 'Full Day'}</Text>
              </View>
            </View>
          )}
        </View>

        {/* Payment Summary */}
        <View className="bg-white mx-5 mb-8 rounded-3xl p-5 shadow-sm shadow-black/5">
          <Text className="text-gray-900 font-bold text-base mb-4">Payment Summary</Text>
          
          <View className="flex-row justify-between items-center mb-3">
            <Text className="text-gray-500 text-sm">Total Paid</Text>
            <Text className="text-gray-900 font-bold text-base">SAR {transaction.totalPrice}</Text>
          </View>

          <View className="flex-row justify-between items-center pt-3 border-t border-dashed border-gray-200">
            <View className="flex-row items-center">
              <CreditCard size={14} color="#9CA3AF" className="mr-2" />
              <Text className="text-gray-500 text-xs">Payment Method</Text>
            </View>
            <Text className="text-gray-700 font-medium text-xs">Credit Card</Text>
          </View>
        </View>

        {/* Cancel Button */}
        {isActive && (
          <TouchableOpacity 
            onPress={handleCancelBooking}
            className="mx-5 mb-10 bg-red-50 py-4 rounded-xl items-center border border-red-100"
          >
            <Text className="text-red-500 font-bold text-sm">
              {transaction.type === 'inquiry' ? 'Cancel Inquiry' : 'Cancel Booking'}
            </Text>
          </TouchableOpacity>
        )}

      </ScrollView>
    </View>
  );
}
