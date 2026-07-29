import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, SafeAreaView, TextInput, Platform, Dimensions } from 'react-native';
import { MapPin, Search, ArrowRight } from 'lucide-react-native';
import { Stack, useRouter } from 'expo-router';

const { width } = Dimensions.get('window');

export default function ExploreScreen() {
  const router = useRouter();

  return (
    <View className="flex-1 bg-[#FAFAFA]">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        
        {/* Dark Header Section */}
        <View className="bg-black pt-20 pb-28 px-6 rounded-b-[40px] relative overflow-hidden">
          {/* Decorative Waves could go here, for now solid black */}
          <Text className="text-white text-[28px] font-bold">Explore Private Office</Text>
        </View>

        {/* Floating Search Card */}
        <View className="bg-white mx-5 -mt-20 rounded-3xl p-5 shadow-sm shadow-black/5 z-10 border border-gray-50">
          <Text className="text-gray-900 font-bold text-sm mb-3">Search Location</Text>
          
          <View className="bg-[#F8F9FA] rounded-xl flex-row items-center px-4 py-3.5 mb-4 border border-transparent focus-within:border-black">
            <Search color="#151C27" size={20} className="mr-3" />
            <TextInput 
              placeholder="Search here" 
              placeholderTextColor="#9CA3AF" 
              className="flex-1 text-[#151C27] text-sm outline-none focus:outline-none" 
              style={Platform.OS === 'web' ? { outlineStyle: 'none' } as any : {}} 
            />
          </View>
          
          <View className="flex-row justify-between mb-5">
            <FilterPill label="MEETING ROOM" />
            <FilterPill label="FULL DAY" active />
            <FilterPill label="OFFICE" />
          </View>
          
          <TouchableOpacity className="bg-black w-full py-4 rounded-xl items-center justify-center shadow-sm">
            <Text className="text-white font-bold text-sm">Search Result</Text>
          </TouchableOpacity>
        </View>

        {/* Section Title */}
        <View className="px-6 mt-8 mb-5">
          <Text className="text-[20px] font-bold text-gray-900 mb-1.5">One Full Day Pass</Text>
          <Text className="text-[13px] text-gray-500">42 exclusive offices available in your area</Text>
        </View>

        {/* Cards */}
        <View className="px-5">
          <WorkspaceCard 
            image="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop"
            title="Private Office A01"
            capacity="6 people"
            amenity1="Fiber Wi-Fi"
            amenity2="Private Lounge"
            price="450"
            onPress={() => router.push('/office-space-details-new')}
          />
          
          <WorkspaceCard 
            image="https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=2070&auto=format&fit=crop"
            title="Private Office A02"
            capacity="8 people"
            amenity1="Fiber Wi-Fi"
            amenity2="Private Lounge"
            price="450"
            onPress={() => router.push('/office-space-details-new')}
          />
          
          <WorkspaceCard 
            image="https://images.unsplash.com/photo-1527192491265-7e15c55b1ed2?q=80&w=2070&auto=format&fit=crop"
            title="Private Office B01"
            capacity="6 people"
            amenity1="Fiber Wi-Fi"
            amenity2="Private Lounge"
            price="450"
            onPress={() => router.push('/office-space-details-new')}
          />
        </View>
        
      </ScrollView>
    </View>
  );
}

// Subcomponents
function FilterPill({ label, active }: { label: string, active?: boolean }) {
  return (
    <TouchableOpacity className={`px-3 py-2.5 rounded-lg flex-1 mx-1 items-center justify-center ${active ? 'bg-black shadow-sm' : 'bg-[#FAFAFA]'}`}>
      <Text className={`text-[10px] font-bold tracking-wider ${active ? 'text-white' : 'text-gray-500'}`}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

function WorkspaceCard({ image, title, capacity, amenity1, amenity2, price, onPress }: any) {
  return (
    <View className="bg-white rounded-[24px] mb-5 overflow-hidden shadow-sm shadow-black/5 border border-gray-50">
      
      {/* Image Container with Badge */}
      <View className="relative w-full h-[200px]">
        <Image 
          source={{ uri: image }} 
          className="w-full h-full"
          resizeMode="cover"
        />
        {/* Available Badge inside image */}
        <View className="absolute bottom-4 left-4 bg-white px-3 py-1.5 rounded-md flex-row items-center shadow-sm">
          <View className="w-1.5 h-1.5 rounded-full bg-black mr-1.5" />
          <Text className="text-[10px] font-bold text-black uppercase tracking-wider">AVAILABLE</Text>
        </View>
      </View>
      
      {/* Content Section */}
      <View className="p-5">
        <Text className="text-[#BFA100] text-[10px] font-bold uppercase tracking-widest mb-2">FULL DAY PASS</Text>
        <Text className="text-xl font-bold text-gray-900 mb-2">{title}</Text>
        
        <View className="flex-row items-center mb-4">
          <MapPin size={12} color="#9ca3af" />
          <Text className="text-gray-400 text-xs ml-1">FlexSpace Riyadh North, Floor 3</Text>
        </View>

        {/* Feature Pills */}
        <View className="flex-row flex-wrap gap-2 mb-6">
          <View className="bg-[#F8F9FA] px-3 py-1.5 rounded-full">
            <Text className="text-gray-600 text-[11px]">{capacity}</Text>
          </View>
          <View className="bg-[#F8F9FA] px-3 py-1.5 rounded-full">
            <Text className="text-gray-600 text-[11px]">{amenity1}</Text>
          </View>
          <View className="bg-[#F8F9FA] px-3 py-1.5 rounded-full">
            <Text className="text-gray-600 text-[11px]">{amenity2}</Text>
          </View>
        </View>

        {/* Price and Action Row */}
        <View className="flex-row items-center justify-between mt-2">
          <View className="flex-row items-baseline">
            <Text className="text-lg font-bold text-gray-900">SAR {price}</Text>
            <Text className="text-gray-500 text-[11px] ml-1">/hr</Text>
          </View>
          
          <TouchableOpacity 
            onPress={onPress}
            className="bg-black flex-row items-center px-4 py-3 rounded-xl shadow-sm"
          >
            <Text className="text-white font-bold text-[13px] mr-2">Check Details</Text>
            <ArrowRight size={16} color="#fff" />
          </TouchableOpacity>
        </View>

      </View>
    </View>
  );
}
