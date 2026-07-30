import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, Pressable, ActivityIndicator, Image } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ChevronLeft, MapPin, Users, Clock } from 'lucide-react-native';
import { useBuildingStore } from '@/store/buildingStore';

const TABS = ['All Room', '2-4 People', '4-6 People', '6-8 People', '10+ People'];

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
  const { id } = useLocalSearchParams();
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState('All Room');
  
  const { currentBuilding: building, fetchBuildingById, isLoading } = useBuildingStore();

  useEffect(() => {
    if (id) {
      fetchBuildingById(id as string);
    }
  }, [id]);

  if (isLoading || !building) {
    return (
      <View className="flex-1 items-center justify-center bg-[#F5F5F5]">
        <ActivityIndicator size="large" color="#000" />
      </View>
    );
  }

  // Filter rooms based on activeTab
  let filteredRooms = building.rooms || [];
  if (activeTab !== 'All Room') {
    filteredRooms = filteredRooms.filter(room => {
      if (activeTab === '2-4 People') return room.capacity >= 2 && room.capacity <= 4;
      if (activeTab === '4-6 People') return room.capacity > 4 && room.capacity <= 6;
      if (activeTab === '6-8 People') return room.capacity > 6 && room.capacity <= 8;
      if (activeTab === '10+ People') return room.capacity >= 10;
      return true;
    });
  }

  return (
    <View className="flex-1 bg-[#F5F5F5]">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        
        {/* Header Image */}
        <View className="w-full h-72 relative">
          <Image
            source={{ uri: building.images?.[0] || 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80' }}
            className="w-full h-full rounded-b-[40px]"
            style={{ width: '100%', height: '100%' }}
            resizeMode="cover"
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
            <Text className="text-[10px] font-bold text-gray-800">{building.category?.toUpperCase() || 'MEETING ROOM'}</Text>
          </View>
          <Text className="text-2xl font-bold text-[#151C27] mb-2">{building.name}</Text>
          <View className="flex-row items-center mb-6">
            <MapPin color="#6b7280" size={14} />
            <Text className="text-gray-500 text-xs ml-1.5">{building.location}</Text>
          </View>

          {/* Info Grid */}
          <View className="flex-row justify-between mb-8 gap-2">
            <View className="bg-white flex-1 p-3 rounded-2xl items-start shadow-sm shadow-black/5">
              <View className="bg-gray-100 p-2 rounded-lg mb-2">
                <Clock color="#374151" size={16} />
              </View>
              <Text className="text-[#151C27] font-bold text-xs mb-0.5">8 Hours</Text>
              <Text className="text-gray-400 text-[9px]">Maximum Book</Text>
            </View>
            <View className="bg-white flex-1 p-3 rounded-2xl items-start shadow-sm shadow-black/5">
              <View className="bg-gray-100 p-2 rounded-lg mb-2">
                <Clock color="#374151" size={16} />
              </View>
              <Text className="text-[#151C27] font-bold text-xs mb-0.5">1 Hours</Text>
              <Text className="text-gray-400 text-[9px]">Minimum Book</Text>
            </View>
            <View className="bg-white flex-1 p-3 rounded-2xl items-start shadow-sm shadow-black/5">
              <View className="bg-gray-100 p-2 rounded-lg mb-2">
                <Clock color="#374151" size={16} />
              </View>
              <Text className="text-[#151C27] font-bold text-xs mb-0.5">{building.operatingHours || '08:00-20:00'}</Text>
              <Text className="text-gray-400 text-[9px]">Operating Hours</Text>
            </View>
          </View>

          {/* About This Space */}
          <Text className="text-lg font-bold text-[#151C27] mb-3">About This Space</Text>
          <Text className="text-[#6b7280] text-xs leading-relaxed mb-8">
            {building.description || "Designed for high-stakes decision making and prestige presentations. The Executive Suite offers an unparalleled professional environment."}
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
          {filteredRooms.map((room: any) => (
            <Pressable 
              key={room.id} 
              onPress={() => router.push({ pathname: '/specific-room-details', params: { id: room.id } } as never)}
              className="bg-white rounded-3xl p-4 shadow-sm shadow-black/5 mb-4 active:bg-gray-50"
            >
              
              {/* Image */}
              <View className="w-full h-32 rounded-2xl mb-4 overflow-hidden">
                <Image
                  source={{ uri: room.images && room.images.length > 0 ? room.images[0] : 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80' }}
                  className="w-full h-full"
                  style={{ width: '100%', height: '100%' }}
                  resizeMode="cover"
                />
              </View>

              {/* Price & Availability */}
              <View className="flex-row justify-between items-end mb-2">
                <View className="flex-row items-center mb-1">
                  <View className="w-1.5 h-1.5 rounded-full bg-green-500 mr-1.5" />
                  <Text className="text-green-600 text-[10px]">Available Today</Text>
                </View>
                <View className="items-end">
                  <Text className="text-gray-400 text-[9px] font-bold tracking-wider mb-0.5">PRICE PER DAY</Text>
                  <Text className="text-[#151C27] text-sm">SAR <Text className="font-bold">{room.pricePerDay}</Text></Text>
                </View>
              </View>

              {/* Title */}
              <Text className="text-lg font-bold text-[#151C27] mb-4">{room.name}</Text>

              {/* Stats Grid */}
              <View className="flex-row border-t border-b border-gray-100 py-3 mb-4">
                <View className="flex-1 border-r border-gray-100">
                  <Text className="text-gray-500 text-[9px] font-bold mb-1">CAPACITY</Text>
                  <Text className="text-[#151C27] text-[11px] font-bold">{room.capacity} people</Text>
                </View>
                <View className="flex-1 px-3 border-r border-gray-100">
                  <Text className="text-gray-500 text-[9px] font-bold mb-1">OPERATING HOURS</Text>
                  <Text className="text-[#151C27] text-[11px] font-bold">{room.operatingHours || '08:00-20:00'}</Text>
                </View>
                <View className="flex-1 pl-3">
                  <Text className="text-gray-500 text-[9px] font-bold mb-1">MIN BOOK</Text>
                  <Text className="text-[#151C27] text-[11px] font-bold">{room.minBookHours || 1} hrs</Text>
                </View>
              </View>

              {/* Facilities */}
              <Text className="text-gray-500 text-[9px] font-bold mb-2">ROOM FACILITIES</Text>
              <View className="flex-row flex-wrap gap-2">
                {(room.facilities || []).map((fac: string, idx: number) => (
                  <View key={idx} className="bg-gray-100 px-3 py-1.5 rounded-full">
                    <Text className="text-gray-600 text-[10px]">{fac}</Text>
                  </View>
                ))}
              </View>

            </Pressable>
          ))}
          {filteredRooms.length === 0 && (
            <View className="py-10 items-center justify-center">
              <Text className="text-gray-400">No rooms found for this criteria.</Text>
            </View>
          )}
        </View>

      </ScrollView>
    </View>
  );
}
