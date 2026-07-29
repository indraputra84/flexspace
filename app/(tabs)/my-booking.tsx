import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, SafeAreaView } from 'react-native';
import { MapPin, ChevronDown, QrCode, Clock } from 'lucide-react-native';

const filterTabs = ['All', 'Active', 'Unpaid', 'Cancelled'];

const bookingsData = [
  // Active
  { id: '1', status: 'active', roomName: 'Private Office A01', bookingId: '#ROOM122RTY', date: 'Oct 24, 2023', time: '09:00 - 11:00', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop' },
  { id: '2', status: 'active', roomName: 'Dedicated Desk 4B', bookingId: '#DESK404GHJ', date: 'Oct 25, 2023', time: '10:00 - 18:00', image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=2070&auto=format&fit=crop' },
  { id: '3', status: 'active', roomName: 'Meeting Room 05', bookingId: '#MEET050KLP', date: 'Oct 26, 2023', time: '13:00 - 15:00', image: 'https://images.unsplash.com/photo-1527192491265-7e15c55b1ed2?q=80&w=2070&auto=format&fit=crop' },
  // Unpaid
  { id: '4', status: 'unpaid', roomName: 'Conference Hall B', bookingId: '#CONF999XYZ', date: 'Nov 01, 2023', time: '10:00 - 18:00', image: 'https://images.unsplash.com/photo-1556761175-4b46a572b786?q=80&w=1974&auto=format&fit=crop', paymentValidUntil: '12:45:59' },
  { id: '5', status: 'unpaid', roomName: 'Private Suite 7C', bookingId: '#SUIT777BNM', date: 'Nov 03, 2023', time: '08:00 - 12:00', image: 'https://images.unsplash.com/photo-1621252179027-9d7fb84b2e59?q=80&w=2070&auto=format&fit=crop', paymentValidUntil: '04:20:10' },
  { id: '6', status: 'unpaid', roomName: 'Event Space Main', bookingId: '#EVNT111QWE', date: 'Nov 10, 2023', time: '09:00 - 21:00', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop', paymentValidUntil: '22:10:00' },
  // Cancelled
  { id: '7', status: 'cancelled', roomName: 'Meeting Room 123', bookingId: '#MEET555ABC', date: 'Oct 12, 2023', time: '14:00 - 16:00', image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=2070&auto=format&fit=crop' },
  { id: '8', status: 'cancelled', roomName: 'Hot Desk Area 1', bookingId: '#HOTD222ZXC', date: 'Sep 20, 2023', time: '09:00 - 17:00', image: 'https://images.unsplash.com/photo-1527192491265-7e15c55b1ed2?q=80&w=2070&auto=format&fit=crop' },
  { id: '9', status: 'cancelled', roomName: 'Podcast Studio A', bookingId: '#PODS888VBN', date: 'Aug 05, 2023', time: '15:00 - 18:00', image: 'https://images.unsplash.com/photo-1556761175-4b46a572b786?q=80&w=1974&auto=format&fit=crop' },
];

export default function BookingsScreen() {
  const [activeTab, setActiveTab] = useState('All');

  const filteredBookings = bookingsData.filter(booking => {
    if (activeTab === 'All') return true;
    return booking.status.toLowerCase() === activeTab.toLowerCase();
  });

  return (
    <SafeAreaView className="flex-1 bg-[#FAFAFA]">
      
      {/* Header */}
      <View className="px-6 py-4 bg-white border-b border-gray-100">
        <Text className="text-xl font-bold text-center text-gray-900 mt-2">My Bookings</Text>
      </View>

      {/* Tabs */}
      <View className="bg-white flex-row border-b border-gray-100">
        {filterTabs.map((tab) => (
          <TouchableOpacity 
            key={tab}
            onPress={() => setActiveTab(tab)}
            className="flex-1 items-center py-4 relative"
          >
            <Text className={`font-semibold ${activeTab === tab ? 'text-black' : 'text-gray-400'}`}>
              {tab}
            </Text>
            {activeTab === tab && (
              <View className="absolute bottom-0 w-8 h-1 bg-black rounded-t-full" />
            )}
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 16, paddingBottom: 100 }}>
        
        {/* Title and Filter */}
        <View className="flex-row items-center justify-between mb-6">
          <Text className="text-xl font-bold text-gray-900">All Bookings</Text>
          <TouchableOpacity className="flex-row items-center bg-white px-3 py-1.5 rounded-lg border border-gray-200">
            <Text className="text-gray-700 text-sm font-medium mr-2">All Units</Text>
            <ChevronDown size={16} color="#374151" />
          </TouchableOpacity>
        </View>

        {/* Cards */}
        {filteredBookings.map((booking) => (
          <BookingCard key={booking.id} {...booking} />
        ))}

      </ScrollView>
    </SafeAreaView>
  );
}

// Subcomponents
function BookingCard({ status, roomName, bookingId, date, time, image, paymentValidUntil }: any) {
  const isUnpaid = status === 'unpaid';
  const isActive = status === 'active';
  const isCancelled = status === 'cancelled';

  return (
    <View className="bg-white rounded-[24px] p-4 mb-4 overflow-hidden border border-gray-50">
      
      {/* Top Section */}
      <View className="flex-row mb-4">
        <Image 
          source={{ uri: image }} 
          className="w-20 h-20 rounded-xl"
          resizeMode="cover"
        />
        <View className="ml-4 flex-1 justify-center">
          
          {/* Badge */}
          <View className={`self-start px-2 py-1 rounded-md mb-2 flex-row items-center ${
            isActive ? 'bg-[#FFF9E6]' : 
            isCancelled ? 'bg-gray-100' : 
            'bg-red-50'
          }`}>
            <View className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
              isActive ? 'bg-[#BFA100]' : 
              isCancelled ? 'bg-gray-400' : 
              'bg-red-500'
            }`} />
            <Text className={`text-[10px] font-bold uppercase tracking-wider ${
              isActive ? 'text-[#BFA100]' : 
              isCancelled ? 'text-gray-400' : 
              'text-red-500'
            }`}>
              {isActive ? 'ACTIVE BOOKING' : isCancelled ? 'CANCELLED BOOKING' : 'UNPAID BOOKING'}
            </Text>
          </View>

          <Text className="text-base font-bold text-gray-900 mb-1">{roomName}</Text>
          <View className="flex-row items-center">
            <MapPin size={12} color="#9CA3AF" />
            <Text className="text-gray-400 ml-1 text-xs">FlexSpace Riyadh North, Floor 3</Text>
          </View>
        </View>
      </View>

      {/* Divider */}
      <View className="h-[1px] bg-gray-100 w-full mb-4" />

      {/* Bottom Section */}
      <View className="flex-row items-end justify-between">
        <View>
          <Text className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Booking ID</Text>
          <Text className="font-bold text-gray-900 mb-3">{bookingId}</Text>
          
          <Text className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Date & Time</Text>
          <Text className="font-bold text-gray-900">{date} | {time}</Text>
        </View>

        {/* Action Button */}
        {isUnpaid ? (
          <TouchableOpacity className="bg-black px-4 py-3 rounded-xl items-center justify-center">
            <Text className="text-white font-bold text-sm">Complete Payment</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity 
            className={`w-[72px] h-[72px] rounded-2xl items-center justify-center ${isActive ? 'bg-black' : 'bg-gray-100'}`}
            disabled={!isActive}
          >
            <QrCode size={28} color={isActive ? "#fff" : "#fff"} strokeWidth={1.5} />
            <Text className="text-white font-bold text-[10px] mt-1">Show QR</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Unpaid Warning Bar */}
      {isUnpaid && paymentValidUntil && (
        <View className="mt-5 -mx-4 -mb-4 bg-red-50 px-4 py-3 flex-row items-center justify-between">
          <Text className="text-[10px] font-bold text-red-500 uppercase tracking-wider">Payment Valid Until</Text>
          <View className="flex-row items-center">
            <Clock size={12} color="#EF4444" className="mr-1" />
            <Text className="text-red-500 font-bold text-sm">{paymentValidUntil}</Text>
          </View>
        </View>
      )}

    </View>
  );
}
