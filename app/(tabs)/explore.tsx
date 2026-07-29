import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, Platform } from 'react-native';
import { Search } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { FullDayPassCard, OfficeSpaceCard, MeetingRoomCard } from '@/components/cards';

type FilterType = 'MEETING ROOM' | 'FULL DAY' | 'OFFICE';

const headerTitles: Record<FilterType, string> = {
  'MEETING ROOM': 'Explore Meeting Room',
  'FULL DAY': 'Explore Private Office',
  'OFFICE': 'Explore Office Space',
};

const sectionTitles: Record<FilterType, { title: string; subtitle: string }> = {
  'MEETING ROOM': { title: 'Meeting Rooms', subtitle: '18 meeting rooms available in your area' },
  'FULL DAY': { title: 'One Full Day Pass', subtitle: '42 exclusive offices available in your area' },
  'OFFICE': { title: 'Office Spaces', subtitle: '25 private offices available in your area' },
};

export default function ExploreScreen() {
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState<FilterType>('FULL DAY');

  return (
    <View className="flex-1 bg-[#FAFAFA]">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        
        {/* Dark Header Section */}
        <View className="bg-black pt-20 pb-28 px-6 rounded-b-[40px] relative overflow-hidden">
          <Text className="text-white text-[28px] font-bold">{headerTitles[activeFilter]}</Text>
        </View>

        {/* Floating Search Card */}
        <View className="bg-white mx-5 -mt-20 rounded-3xl p-5 shadow-sm shadow-black/5 z-10 border border-gray-50">
          <Text className="text-gray-900 font-bold text-sm mb-3">Search Location</Text>
          
          <View className="bg-[#F8F9FA] rounded-xl flex-row items-center px-4 py-3.5 mb-4 border border-transparent">
            <Search color="#151C27" size={20} className="mr-3" />
            <TextInput 
              placeholder="Search here" 
              placeholderTextColor="#9CA3AF" 
              className="flex-1 text-[#151C27] text-sm outline-none" 
              style={Platform.OS === 'web' ? { outlineStyle: 'none' } as any : {}} 
            />
          </View>
          
          <View className="flex-row justify-between mb-5">
            {(['MEETING ROOM', 'FULL DAY', 'OFFICE'] as FilterType[]).map((filter) => (
              <TouchableOpacity 
                key={filter}
                onPress={() => setActiveFilter(filter)}
                className={`px-3 py-2.5 rounded-lg flex-1 mx-1 items-center justify-center ${activeFilter === filter ? 'bg-black shadow-sm' : 'bg-[#FAFAFA]'}`}
              >
                <Text className={`text-[10px] font-bold tracking-wider ${activeFilter === filter ? 'text-white' : 'text-gray-500'}`}>
                  {filter}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          
          <TouchableOpacity className="bg-black w-full py-4 rounded-xl items-center justify-center shadow-sm">
            <Text className="text-white font-bold text-sm">Search Result</Text>
          </TouchableOpacity>
        </View>

        {/* Section Title */}
        <View className="px-6 mt-8 mb-5">
          <Text className="text-[20px] font-bold text-gray-900 mb-1.5">{sectionTitles[activeFilter].title}</Text>
          <Text className="text-[13px] text-gray-500">{sectionTitles[activeFilter].subtitle}</Text>
        </View>

        {/* Cards by Filter */}
        <View className="px-5" style={{ gap: 20 }}>

          {activeFilter === 'FULL DAY' && (
            <>
              <FullDayPassCard 
                image="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop"
                title="Private Office A01"
                capacity="6 people"
                price="450"
                onPress={() => router.push('/office-space-details-new')}
              />
              <FullDayPassCard 
                image="https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=2070&auto=format&fit=crop"
                title="Private Office A02"
                capacity="8 people"
                price="450"
                onPress={() => router.push('/office-space-details-new')}
              />
              <FullDayPassCard 
                image="https://images.unsplash.com/photo-1527192491265-7e15c55b1ed2?q=80&w=2070&auto=format&fit=crop"
                title="Private Office B01"
                capacity="6 people"
                price="450"
                onPress={() => router.push('/office-space-details-new')}
              />
            </>
          )}

          {activeFilter === 'OFFICE' && (
            <>
              <OfficeSpaceCard 
                image="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop"
                title="Private Office A01"
                price="4,500"
                onPress={() => router.push('/office-space-details-new')}
              />
              <OfficeSpaceCard 
                image="https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=2070&auto=format&fit=crop"
                title="Private Office B02"
                capacity="8 people"
                price="5,200"
                onPress={() => router.push('/office-space-details-new')}
              />
              <OfficeSpaceCard 
                image="https://images.unsplash.com/photo-1556761175-4b46a572b786?q=80&w=1974&auto=format&fit=crop"
                title="Executive Suite C01"
                capacity="12 people"
                amenities={['Fiber Wi-Fi', 'Meeting Room', 'Pantry']}
                price="7,800"
                onPress={() => router.push('/office-space-details-new')}
              />
            </>
          )}

          {activeFilter === 'MEETING ROOM' && (
            <>
              <MeetingRoomCard 
                image="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop"
                title="Meeting Room 3"
                price="200"
                onPress={() => router.push('/meeting-room-details' as never)}
              />
              <MeetingRoomCard 
                image="https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=2070&auto=format&fit=crop"
                title="Meeting Room 5"
                size="35 m²"
                capacity="12 people"
                price="280"
                onPress={() => router.push('/meeting-room-details' as never)}
              />
              <MeetingRoomCard 
                image="https://images.unsplash.com/photo-1527192491265-7e15c55b1ed2?q=80&w=2070&auto=format&fit=crop"
                title="Boardroom A"
                size="50 m²"
                operatingHours="07:00–22:00"
                capacity="20 people"
                facilities={['Projector', 'Whiteboard', 'Wi-Fi', 'Video Conference', 'Sound System']}
                price="350"
                onPress={() => router.push('/meeting-room-details' as never)}
              />
            </>
          )}

        </View>
        
      </ScrollView>
    </View>
  );
}
