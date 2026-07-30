import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Image } from 'expo-image';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ChevronLeft, ChevronRight, MapPin, Clock } from 'lucide-react-native';
import { useBuildingStore } from '@/store/buildingStore';
import { MeetingRoomCard } from '@/components/cards/MeetingRoomCard';

const TABS = ['All Room', '4-6 People', '6-8 People', '10+ People'];

export default function MeetingRoomDetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const insets = useSafeAreaInsets();
  
  const [activeTab, setActiveTab] = useState('All Room');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  const { currentBuilding: building, fetchBuildingById, isLoading } = useBuildingStore();

  useEffect(() => {
    if (id) {
      fetchBuildingById(id as string);
    }
  }, [id]);

  if (isLoading || !building) {
    return (
      <View className="flex-1 items-center justify-center bg-[#FAFAFA]">
        <ActivityIndicator size="large" color="#000" />
      </View>
    );
  }

  // Filter rooms based on activeTab
  let filteredRooms = building.rooms || [];
  if (activeTab !== 'All Room') {
    filteredRooms = filteredRooms.filter(room => {
      if (activeTab === '4-6 People') return room.capacity >= 4 && room.capacity <= 6;
      if (activeTab === '6-8 People') return room.capacity > 6 && room.capacity <= 8;
      if (activeTab === '10+ People') return room.capacity >= 10;
      return true;
    });
  }

  const images = building.images && building.images.length > 0 
    ? building.images 
    : ['https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80'];

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <View className="flex-1 bg-[#FAFAFA]" style={{ paddingTop: insets.top }}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        
        {/* Top Image & Carousel Area */}
        <View className="px-4 pt-4">
          <View className="relative w-full h-[280px] rounded-[28px] overflow-hidden">
            <Image
              source={{ uri: images[currentImageIndex] }} 
              style={{ width: '100%', height: '100%' }}
              contentFit="cover"
            />
            
            {/* Back Button */}
            <TouchableOpacity
              onPress={() => router.back()}
              className="absolute top-4 left-4 w-12 h-12 bg-white rounded-full items-center justify-center shadow-sm"
            >
              <ChevronLeft size={24} color="#000" />
            </TouchableOpacity>

            {/* Carousel Arrows */}
            <View className="absolute bottom-4 right-4 flex-row gap-2">
              <TouchableOpacity onPress={prevImage} className="w-10 h-10 bg-white/40 rounded-full items-center justify-center backdrop-blur-md">
                <ChevronLeft size={20} color="#fff" />
              </TouchableOpacity>
              <TouchableOpacity onPress={nextImage} className="w-10 h-10 bg-white/40 rounded-full items-center justify-center backdrop-blur-md">
                <ChevronRight size={20} color="#fff" />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Content Container */}
        <View className="px-5 pt-6">
          
          {/* Badge */}
          <View className="bg-[#E5E5E5] self-start px-3 py-1.5 rounded-full mb-3">
            <Text className="text-[11px] text-[#1A1A1A] tracking-widest uppercase">
              BOOK {building.category?.toUpperCase() || 'MEETING ROOM'}
            </Text>
          </View>
          
          {/* Title */}
          <Text className="text-[24px] font-bold text-black mb-2 leading-[32px]">{building.name}</Text>
          
          {/* Location */}
          <View className="flex-row items-center mb-7">
            <MapPin color="#444748" size={14} />
            <Text className="text-[#444748] text-sm ml-1.5">{building.location || 'Road Arabi, FlexSpace Riyadh Central Floor 2'}</Text>
          </View>

          {/* Info Grid */}
          <View className="flex-row justify-between mb-8 gap-2">
            <View className="bg-white flex-1 p-3 rounded-2xl items-start border border-[#F2F2F2] shadow-sm shadow-black/5">
              <View className="bg-[#E5E5E5] p-2.5 rounded-xl mb-5">
                <Clock color="#000" size={16} />
              </View>
              <Text className="text-[#151C27] font-bold text-sm mb-0.5">6 Hours</Text>
              <Text className="text-[#444748] text-xs">Maximum Book</Text>
            </View>
            <View className="bg-white flex-1 p-3 rounded-2xl items-start border border-[#F2F2F2] shadow-sm shadow-black/5">
              <View className="bg-[#E5E5E5] p-2.5 rounded-xl mb-5">
                <Clock color="#000" size={16} />
              </View>
              <Text className="text-[#151C27] font-bold text-sm mb-0.5">1 Hours</Text>
              <Text className="text-[#444748] text-xs">Minimum Book</Text>
            </View>
            <View className="bg-white flex-1 p-3 rounded-2xl items-start border border-[#F2F2F2] shadow-sm shadow-black/5">
              <View className="bg-[#E5E5E5] p-2.5 rounded-xl mb-5">
                <Clock color="#000" size={16} />
              </View>
              <Text className="text-[#151C27] font-bold text-sm mb-0.5">{building.operatingHours || '08:00-20:00'}</Text>
              <Text className="text-[#444748] text-xs">Operating hours</Text>
            </View>
          </View>

          {/* About This Space */}
          <Text className="text-[20px] font-bold text-[#151C27] mb-4">About This Space</Text>
          <Text className="text-[#050505] text-[14px] leading-[24px] mb-8">
            {building.description || "Designed for high-stakes decision making and prestige presentations, The Executive Suite offers an unparalleled professional environment. Experience complete privacy with soundproof glass walls and breathtaking views of the city's financial heart."}
          </Text>

          {/* Available Room */}
          <Text className="text-[20px] font-bold text-[#151C27] mb-4">Available Room</Text>
        </View>

        {/* Filter Chips (Horizontal Scroll) */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 20 }}
          className="mb-6"
        >
          {TABS.map((tab) => (
            <TouchableOpacity 
              key={tab}
              onPress={() => setActiveTab(tab)}
              className={`px-4 py-2.5 rounded-full mr-2 border ${activeTab === tab ? 'bg-[#050505] border-black' : 'bg-white border-[#F2F2F2] shadow-sm shadow-black/5'}`}
            >
              <Text className={`text-[12px] font-semibold ${activeTab === tab ? 'text-white' : 'text-[#444748]'}`}>
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Room List */}
        <View className="px-5">
          {filteredRooms.map((room: any) => (
            <View key={room.id} className="mb-4 shadow-sm shadow-black/5">
              <MeetingRoomCard
                image={room.images && room.images.length > 0 ? room.images[0] : 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80'}
                title={room.name}
                size={`${room.size || 28} m²`}
                operatingHours={room.operatingHours || '08:00-20:00'}
                capacity={`${room.capacity} people`}
                facilities={room.facilities || ['Projector', 'Whiteboard', 'Wi-Fi', 'Video Conference']}
                price={room.pricePerDay || '200'}
                priceUnit="/Hours"
                available={true}
                onPress={() => router.push({ pathname: '/specific-room-details', params: { id: room.id } } as never)}
              />
            </View>
          ))}
          {filteredRooms.length === 0 && (
            <View className="py-10 items-center justify-center">
              <Text className="text-[#444748]">No rooms found for this criteria.</Text>
            </View>
          )}
        </View>

      </ScrollView>
    </View>
  );
}
