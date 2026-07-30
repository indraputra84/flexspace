import React, { useState, useEffect } from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity, Dimensions, ActivityIndicator } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { 
  ChevronLeft, 
  ChevronRight, 
  MapPin, 
  Building2, 
  Clock, 
  Maximize2, 
  Wifi, 
  Monitor, 
  Coffee, 
  PenTool, 
  ThermometerSnowflake, 
  Printer,
  Users,
  Snowflake
} from 'lucide-react-native';
import { Stack, useRouter, useLocalSearchParams } from 'expo-router';
import { useBuildingStore } from '@/store/buildingStore';

const { width } = Dimensions.get('window');

export default function OfficeSpaceDetailsNew() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const insets = useSafeAreaInsets();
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

  const images = building.images && building.images.length > 0 
    ? building.images 
    : [
        'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=2070&auto=format&fit=crop'
      ];

  const handlePrevImage = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <View className="flex-1 bg-[#FAFAFA]" style={{ paddingTop: insets.top }}>
      <Stack.Screen options={{ headerShown: false }} />
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 + insets.bottom }}>
        
        {/* Header Image Section */}
        <View className="px-4 pt-4">
          <View className="relative w-full h-[280px] rounded-[28px] overflow-hidden">
            <Image 
              source={{ uri: images[currentImageIndex] }} 
              className="w-full h-full"
              resizeMode="cover"
            />
            
            {/* Back Button */}
            <TouchableOpacity 
              onPress={() => router.back()}
              className="absolute top-4 left-4 w-12 h-12 bg-white rounded-full items-center justify-center shadow-sm"
            >
              <ChevronLeft size={24} color="#000" />
            </TouchableOpacity>

            {/* Navigation Arrows */}
            <View className="absolute bottom-4 right-4 flex-row gap-2">
              <TouchableOpacity 
                onPress={handlePrevImage}
                className="w-10 h-10 bg-white/40 rounded-full items-center justify-center backdrop-blur-md"
              >
                <ChevronLeft size={20} color="#fff" />
              </TouchableOpacity>
              <TouchableOpacity 
                onPress={handleNextImage}
                className="w-10 h-10 bg-white/40 rounded-full items-center justify-center backdrop-blur-md"
              >
                <ChevronRight size={20} color="#fff" />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Content Section */}
        <View className="px-4 mt-6">
          
          {/* Badge */}
          <View className="bg-gray-200 self-start px-3 py-1 rounded-full mb-3">
            <Text className="text-[11px] font-normal text-black uppercase tracking-wider leading-4">Office Space</Text>
          </View>

          {/* Title & Location */}
          <Text className="text-2xl font-bold text-gray-900 leading-9">{building.name}</Text>
          <View className="flex-row items-center mb-6">
            <MapPin size={16} color="#000000" />
            <Text className="text-[#000000] ml-1 text-sm">{building.location || 'FlexSpace Riyadh North, Floor 3'}</Text>
          </View>

          {/* Metrics Cards */}
          <View className="flex-row justify-between mb-8 gap-2">
            <View className="flex-1 bg-white p-3 rounded-lg">
              <View className="w-10 h-10 bg-gray-100 rounded-xl items-center justify-center mb-3">
                <Building2 size={18} color="#374151" />
              </View>
              <Text className="font-bold text-black mb-1 text-sm">Private</Text>
              <Text className="text-xs text-[#444748]">Office Type</Text>
            </View>
            
            <View className="flex-1 bg-white p-3 rounded-lg">
              <View className="w-10 h-10 bg-gray-100 rounded-xl items-center justify-center mb-3">
                <Clock size={18} color="#374151" />
              </View>
              <Text className="font-bold text-black mb-1 text-sm">{building.contractPeriod || '6 Month'}</Text>
              <Text className="text-xs text-[#444748]">Contract Period</Text>
            </View>

            <View className="flex-1 bg-white p-3 rounded-lg">
              <View className="w-10 h-10 bg-gray-100 rounded-xl items-center justify-center mb-3">
                <Maximize2 size={20} color="#374151" />
              </View>
              <Text className="font-bold text-black mb-1 text-sm">{building.size || '65 m²'}</Text>
              <Text className="text-xs text-[#444748]">Office Size</Text>
            </View>
          </View>

          {/* About This Space 1 */}
          <View className="mb-8">
            <Text className="text-[20px] font-bold text-black mb-3">About This Space</Text>
            <Text className="text-black text-sm leading-6">
              {building.description || 'A fully furnished private office designed for small teams, offering a comfortable, professional, and secure workspace with essential furniture, high-speed internet, and access to shared facilities.'}
            </Text>
          </View>

          {/* Room Facilities */}
          <View className="mb-8">
            <Text className="text-[20px] font-bold text-black mb-4">Room Facilities</Text>
            <View className="flex-row flex-wrap gap-3">
              <FacilityPill icon={<Wifi size={14} color="#374151" />} label="High-speed Wi-Fi" />
              <FacilityPill icon={<Monitor size={14} color="#374151" />} label="4K Display" />
              <FacilityPill icon={<Coffee size={14} color="#374151" />} label="Premium Coffee" />
              <FacilityPill icon={<PenTool size={14} color="#374151" />} label="Glass Whiteboard" />
              <FacilityPill icon={<Snowflake size={14} color="#374151" />} label="Climate Control" />
              <FacilityPill icon={<Printer size={14} color="#374151" />} label="Secured Printing" />
            </View>
          </View>

          {/* About This Space 2 (Availability & Capacity) */}
          <View className="mb-8">
            <Text className="text-[20px] font-bold text-black mb-4">About This Space</Text>
            <View className="flex-row gap-4">
              <View className="flex-1 bg-white p-4 rounded-2xl">
                <View className="w-10 h-10 bg-gray-100 rounded-xl items-center justify-center mb-3">
                  <Clock size={20} color="#374151" />
                </View>
                <Text className="font-bold text-black mb-1 text-sm leading-[150%]">Available now</Text>
                <Text className="text-xs text-[#444748]">Availability</Text>
              </View>
              
              <View className="flex-1 bg-white p-4 rounded-2xl ">
                <View className="w-10 h-10 bg-gray-100 rounded-xl items-center justify-center mb-3">
                  <Users size={20} color="#374151" />
                </View>
                <Text className="font-bold text-black mb-1 text-sm leading-[150%]">{building.capacity || '8–10 People'}</Text>
                <Text className="text-xs text-[#444748]">Recommended capacity</Text>
              </View>
            </View>
          </View>

          {/* Services */}
          <View className="mb-8">
            <Text className="text-[20px] font-bold text-black mb-4 leading-[150%]">Services</Text>
            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false} 
              contentContainerStyle={{ paddingRight: 16 }}
            >
              <ServiceCard 
                image="https://images.unsplash.com/photo-1556761175-4b46a572b786?q=80&w=1974&auto=format&fit=crop" 
                title="Reception Services" 
              />
              <ServiceCard 
                image="https://images.unsplash.com/photo-1556761175-4b46a572b786?q=80&w=1974&auto=format&fit=crop" 
                title="Security Services" 
              />
              <ServiceCard 
                image="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop" 
                title="Cleaning Services" 
              />
              <ServiceCard 
                image="https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=2070&auto=format&fit=crop" 
                title="IT Support" 
              />
            </ScrollView>
          </View>

        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View 
        className="absolute bottom-0 left-0 right-0 bg-white px-6 py-4 flex-row items-center justify-between border-t border-gray-100"
        style={{ paddingBottom: Math.max(insets.bottom, 16) }}
      >
        <View>
          <Text className="text-[20px] font-bold text-black leading-[150%]">SAR {building.pricePerMonth || (building.pricePerDay * 30)}</Text>
          <Text className="text-xs text-[#444748] mt-1">Monthly Payment</Text>
        </View>
        <TouchableOpacity 
          onPress={() => router.push('/checkout-booking')}
          className="bg-black px-8 py-4 rounded-xl"
        >
          <Text className="text-white font-bold">Request Inquiries</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// Subcomponents
function FacilityPill({ icon, label }: { icon: React.ReactNode, label: string }) {
  return (
    <View className="flex-row items-center bg-white px-4 py-2.5 rounded-full border border-gray-50">
      {icon}
      <Text className="ml-2 text-sm text-gray-700 font-medium">{label}</Text>
    </View>
  );
}

function ServiceCard({ image, title }: { image: string, title: string }) {
  return (
    <View className="w-[175px] h-[143px] mr-4 rounded-2xl overflow-hidden relative">
      <Image source={{ uri: image }} className="w-full h-full" resizeMode="cover" />
      <View className="absolute inset-0 bg-black/30" />
      <Text className="absolute bottom-3 left-3 right-3 text-white font-medium text-sm">
        {title}
      </Text>
    </View>
  );
}
