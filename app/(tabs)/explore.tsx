import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, Platform, ActivityIndicator } from 'react-native';
import { Image } from 'expo-image';
import { Search } from 'lucide-react-native';
import { useRouter, useGlobalSearchParams } from 'expo-router';
import { FullDayPassCard, OfficeSpaceCard, MeetingRoomCard } from '@/components/cards';
import { useBuildingStore } from '@/store/buildingStore';
import { useRoomStore } from '@/store/roomStore';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type FilterType = 'MEETING ROOM' | 'FULL DAY' | 'OFFICE';

const headerTitles: Record<FilterType, string> = {
  'MEETING ROOM': 'Explore Meeting Room',
  'FULL DAY': 'Explore Private Office',
  'OFFICE': 'Explore Office Space',
};

const sectionTitles: Record<FilterType, { title: string }> = {
  'MEETING ROOM': { title: 'Meeting Rooms' },
  'FULL DAY': { title: 'One Full Day Pass' },
  'OFFICE': { title: 'Office Spaces' },
};

export default function ExploreScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const params = useGlobalSearchParams();
  const [activeFilter, setActiveFilter] = useState<FilterType>((params.filter as FilterType) || 'FULL DAY');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (params.filter && ['MEETING ROOM', 'FULL DAY', 'OFFICE'].includes(params.filter as string)) {
      setActiveFilter(params.filter as FilterType);
    }
  }, [params.filter]);
  const [tabLoading, setTabLoading] = useState(false);

  const handleFilterChange = (filter: FilterType) => {
    if (filter === activeFilter) return;
    setActiveFilter(filter);
    setTabLoading(true);
    setTimeout(() => {
      setTabLoading(false);
    }, 400);
  };

  const { buildings, fetchBuildings, isLoading: isLoadingBuildings } = useBuildingStore();
  const { rooms, fetchRooms, isLoading: isLoadingRooms } = useRoomStore();

  useEffect(() => {
    fetchBuildings();
    fetchRooms();
  }, []);

  const filteredBuildings = buildings.filter(b => {
    const matchesSearch = b.name.toLowerCase().includes(searchQuery.toLowerCase());
    if (activeFilter === 'FULL DAY') {
      return matchesSearch && (!b.category || b.category.includes('Full Day Pass'));
    }
    if (activeFilter === 'OFFICE') {
      return matchesSearch && (b.category && b.category.includes('Office Spaces'));
    }
    return matchesSearch;
  });

  const filteredRooms = rooms.filter(r => {
    return r.name.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const isLoading = isLoadingBuildings || isLoadingRooms || tabLoading;

  return (
    <View className="flex-1 bg-[#FAFAFA]">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        
        {/* Dark Header Section */}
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
            <Text className="text-white text-[24px] font-normal leading-[32px]">{headerTitles[activeFilter]}</Text>
          </View>
        </View>

        {/* Floating Search Card */}
        <View className="bg-white mx-5 -mt-20 rounded-3xl p-5 shadow-sm shadow-black/5 z-10 border border-gray-50">
          <Text className="text-black font-semibold text-[15px] leading-5.5 mb-3">Search Location</Text>
          
          <View className="bg-[#F8F9FA] rounded-xl flex-row items-center px-4 py-3.5 mb-4 border border-transparent">
            <Search color="#151C27" size={20} className="mr-4" />
            <TextInput 
              placeholder="Search here" 
              placeholderTextColor="#9CA3AF" 
              className="flex-1 text-[#151C27] text-sm outline-none ml-4" 
              style={Platform.OS === 'web' ? { outlineStyle: 'none' } as any : {}}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
          
          <View className="flex-row justify-between mb-5">
            {(['MEETING ROOM', 'FULL DAY', 'OFFICE'] as FilterType[]).map((filter) => (
              <TouchableOpacity 
                key={filter}
                onPress={() => handleFilterChange(filter)}
                className={`px-4 py-3 rounded-lg flex-1 mx-1 items-center justify-center ${activeFilter === filter ? 'bg-[#050505]' : 'bg-[#FAFAFA]'}`}
              >
                <Text className={`text-xs font-normal ${activeFilter === filter ? 'text-white' : 'text-gray-500'}`}>
                  {filter}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          
          <TouchableOpacity className="bg-black w-full py-4 rounded-xl items-center justify-center shadow-sm">
            <Text className="text-white font-medium text-base leading-6">Search Result</Text>
          </TouchableOpacity>
        </View>

        {/* Section Title */}
        <View className="px-6 mt-8 mb-5">
          <Text className="text-[20px] font-bold text-gray-900 mb-1.5">{sectionTitles[activeFilter].title}</Text>
          <Text className="text-[13px] text-gray-500">
            {activeFilter === 'MEETING ROOM' ? `${filteredRooms.length} meeting rooms available in your area` : 
             activeFilter === 'FULL DAY' ? `${filteredBuildings.length} exclusive offices available in your area` : 
             `${filteredBuildings.length} private offices available in your area`}
          </Text>
        </View>

        {/* Cards by Filter */}
        <View className="px-5" style={{ gap: 20 }}>

          {isLoading ? (
            <View className="py-10 items-center justify-center">
              <ActivityIndicator size="large" color="#000" />
            </View>
          ) : (
            <>
              {activeFilter === 'FULL DAY' && filteredBuildings.length > 0 && filteredBuildings.map((building) => (
                <FullDayPassCard 
                  key={building.id}
                  image={building.images && building.images.length > 0 ? building.images[0] : "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop"}
                  title={building.name}
                  capacity={building.capacity || "N/A"}
                  price={(building.pricePerDay || 0).toLocaleString()}
                  onPress={() => router.push(`/details?id=${building.id}` as never)}
                />
              ))}

              {activeFilter === 'OFFICE' && filteredBuildings.length > 0 && filteredBuildings.map((building) => (
                <OfficeSpaceCard 
                  key={building.id}
                  image={building.images && building.images.length > 0 ? building.images[0] : "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop"}
                  title={building.name}
                  capacity={building.capacity || "N/A"}
                  price={(building.pricePerMonth || (building.pricePerDay * 30) || 0).toLocaleString()}
                  onPress={() => router.push(`/office-space-details-new?id=${building.id}` as never)}
                />
              ))}

              {activeFilter === 'MEETING ROOM' && filteredRooms.length > 0 && filteredRooms.map((room) => (
                <MeetingRoomCard 
                  key={room.id}
                  image={room.images && room.images.length > 0 ? room.images[0] : "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop"}
                  title={room.name}
                  size={room.capacity ? `${room.capacity * 2} m²` : "N/A"}
                  capacity={`${room.capacity || 0} people`}
                  price={(room.pricePerDay || 0).toLocaleString()}
                  onPress={() => router.push(`/specific-room-details?id=${room.id}` as never)}
                />
              ))}

              {((activeFilter === 'FULL DAY' || activeFilter === 'OFFICE') && filteredBuildings.length === 0) || (activeFilter === 'MEETING ROOM' && filteredRooms.length === 0) ? (
                <View className="py-10 items-center justify-center">
                  <Text className="text-gray-400 text-sm font-medium">No results found.</Text>
                </View>
              ) : null}
            </>
          )}

        </View>
        
      </ScrollView>
    </View>
  );
}
