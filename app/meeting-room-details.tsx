import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ChevronLeft, MapPin, Users } from 'lucide-react-native';

const TABS = ['All Room', '4-6 People', '6-8 People', '10+ People'];

const ROOMS = [
  {
    id: 1,
    title: 'Meeting Room 3',
    price: 'SAR 200',
    size: '28 m²',
    hours: '08:00-20:00',
    capacity: '10 people',
    facilities: ['Projector', 'Whiteboard', 'Wi-Fi', 'Video Conference']
  },
  {
    id: 2,
    title: 'Meeting Room 3', // Repeating the data exactly as shown in screenshot
    price: 'SAR 200',
    size: '28 m²',
    hours: '08:00-20:00',
    capacity: '10 people',
    facilities: ['Projector', 'Whiteboard', 'Wi-Fi', 'Video Conference']
  },
  {
    id: 3,
    title: 'Meeting Room 3',
    price: 'SAR 200',
    size: '28 m²',
    hours: '08:00-20:00',
    capacity: '10 people',
    facilities: ['Projector', 'Whiteboard', 'Wi-Fi', 'Video Conference']
  }
];

export default function MeetingRoomDetailsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState('All Room');

  return (
    <View className="flex-1 bg-[#F5F5F5]">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        
        {/* Header Image */}
        <View className="w-full h-72 relative">
          <Image
            source={require('../assets/images/img-home-1.png')}
            className="w-full h-full rounded-b-[40px]"
            style={{ width: '100%', height: '100%' }}
            contentFit="cover"
          />
          <View 
            className="absolute top-0 left-0 right-0 px-5" 
            style={{ paddingTop: Math.max(insets.top, 16) + 16 }}
          >
            <Pressable 
              onPress={() => router.back()}
              className="w-10 h-10 bg-white rounded-full items-center justify-center shadow-sm active:bg-gray-100"
            >
              <ChevronLeft color="#374151" size={20} />
            </Pressable>
          </View>
        </View>

        {/* Content Container */}
        <View className="px-5 pt-6">
          
          {/* Badge & Title */}
          <View className="bg-gray-200 self-start px-3 py-1.5 rounded-full mb-3">
            <Text className="text-[10px] font-bold text-gray-800">ROOM MEETING ROOM</Text>
          </View>
          <Text className="text-2xl font-bold text-[#151C27] mb-2">Al Ikhlas Building</Text>
          <View className="flex-row items-center mb-6">
            <MapPin color="#6b7280" size={14} />
            <Text className="text-gray-500 text-xs ml-1.5">Road Arabi , FlexSpace Riyadh Central Floor 2</Text>
          </View>

          {/* Info Grid */}
          <View className="flex-row justify-between mb-8 gap-2">
            <View className="bg-white flex-1 p-3 rounded-2xl items-start shadow-sm shadow-black/5">
              <View className="bg-gray-100 p-2 rounded-lg mb-2">
                <Users color="#374151" size={16} />
              </View>
              <Text className="text-[#151C27] font-bold text-xs mb-0.5">6 Hours</Text>
              <Text className="text-gray-400 text-[9px]">Maximum Book</Text>
            </View>
            <View className="bg-white flex-1 p-3 rounded-2xl items-start shadow-sm shadow-black/5">
              <View className="bg-gray-100 p-2 rounded-lg mb-2">
                <Users color="#374151" size={16} />
              </View>
              <Text className="text-[#151C27] font-bold text-xs mb-0.5">1 Hours</Text>
              <Text className="text-gray-400 text-[9px]">Minimum Book</Text>
            </View>
            <View className="bg-white flex-1 p-3 rounded-2xl items-start shadow-sm shadow-black/5">
              <View className="bg-gray-100 p-2 rounded-lg mb-2">
                <Users color="#374151" size={16} />
              </View>
              <Text className="text-[#151C27] font-bold text-xs mb-0.5">08:00-20:00</Text>
              <Text className="text-gray-400 text-[9px]">Operating Hours</Text>
            </View>
          </View>

          {/* About This Space */}
          <Text className="text-lg font-bold text-[#151C27] mb-3">About This Space</Text>
          <Text className="text-[#6b7280] text-xs leading-relaxed mb-8">
            Designed for high-stakes decision making and prestige presentations. The Executive Suite offers an unparalleled professional environment. Experience complete privacy with soundproof glass walls and breathtaking views of the city's financial heart.
          </Text>

          {/* Available Room */}
          <Text className="text-lg font-bold text-[#151C27] mb-4">Available Room</Text>
        </View>

        {/* Filter Chips (Horizontal Scroll) */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 20 }}
          className="mb-6"
        >
          {TABS.map((tab) => (
            <Pressable 
              key={tab}
              onPress={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-full mr-2 ${activeTab === tab ? 'bg-black' : 'bg-white'}`}
            >
              <Text className={`text-xs font-bold ${activeTab === tab ? 'text-white' : 'text-gray-600'}`}>
                {tab}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* Room List */}
        <View className="px-5">
          {ROOMS.map((room) => (
            <Pressable 
              key={room.id} 
              onPress={() => router.push('/specific-room-details' as never)}
              className="bg-white rounded-3xl p-4 shadow-sm shadow-black/5 mb-4 active:bg-gray-50"
            >
              
              {/* Image */}
              <View className="w-full h-32 rounded-2xl mb-4 overflow-hidden">
                <Image
                  source={require('../assets/images/img-home-1.png')}
                  className="w-full h-full"
                  style={{ width: '100%', height: '100%' }}
                  contentFit="cover"
                />
              </View>

              {/* Price & Availability */}
              <View className="flex-row justify-between items-end mb-2">
                <View className="flex-row items-center mb-1">
                  <View className="w-1.5 h-1.5 rounded-full bg-green-500 mr-1.5" />
                  <Text className="text-green-600 text-[10px]">Available Today</Text>
                </View>
                <View className="items-end">
                  <Text className="text-gray-400 text-[9px] font-bold tracking-wider mb-0.5">PRICE PER HOUR</Text>
                  <Text className="text-[#151C27] text-sm">SAR <Text className="font-bold">{room.price.split(' ')[1]}</Text></Text>
                </View>
              </View>

              {/* Title */}
              <Text className="text-lg font-bold text-[#151C27] mb-4">{room.title}</Text>

              {/* Stats Grid */}
              <View className="flex-row border-t border-b border-gray-100 py-3 mb-4">
                <View className="flex-1 border-r border-gray-100">
                  <Text className="text-gray-500 text-[9px] font-bold mb-1">SIZE</Text>
                  <Text className="text-[#151C27] text-[11px] font-bold">{room.size}</Text>
                </View>
                <View className="flex-1 px-3 border-r border-gray-100">
                  <Text className="text-gray-500 text-[9px] font-bold mb-1">OPERATING HOURS</Text>
                  <Text className="text-[#151C27] text-[11px] font-bold">{room.hours}</Text>
                </View>
                <View className="flex-1 pl-3">
                  <Text className="text-gray-500 text-[9px] font-bold mb-1">CAPACITY</Text>
                  <Text className="text-[#151C27] text-[11px] font-bold">{room.capacity}</Text>
                </View>
              </View>

              {/* Facilities */}
              <Text className="text-gray-500 text-[9px] font-bold mb-2">ROOM FACILITIES</Text>
              <View className="flex-row flex-wrap gap-2">
                {room.facilities.map((fac, idx) => (
                  <View key={idx} className="bg-gray-100 px-3 py-1.5 rounded-full">
                    <Text className="text-gray-600 text-[10px]">{fac}</Text>
                  </View>
                ))}
              </View>

            </Pressable>
          ))}
        </View>

      </ScrollView>
    </View>
  );
}
