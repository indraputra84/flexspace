import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, ScrollView, Dimensions, ActivityIndicator } from "react-native";
import { Image } from "expo-image";
import { ChevronLeft, ChevronRight, MapPin, Users, Wifi, Clock, Monitor, Coffee, Snowflake, Printer } from "lucide-react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter, useLocalSearchParams } from "expo-router";
import { Calendar } from "react-native-calendars";
import { useBuildingStore } from '@/store/buildingStore';
import { useAuthStore } from '@/store/authStore';

const { width } = Dimensions.get("window");

export default function DetailsScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { id } = useLocalSearchParams();

  const [selectedDate, setSelectedDate] = useState(new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().split('T')[0]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const { currentBuilding: building, fetchBuildingById, isLoading } = useBuildingStore();
  const { user } = useAuthStore();

  const handleCheckout = () => {
    const checkoutUrl = `/checkout?type=building&date=${selectedDate}`;
    if (!user) {
      router.push({ pathname: '/login', params: { redirect: checkoutUrl } } as never);
    } else {
      router.push(checkoutUrl as never);
    }
  };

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
    : ["https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop"];

  const buildingImage = images[currentImageIndex];

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };
  
  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <View className="flex-1 bg-[#FAFAFA]" style={{ paddingTop: insets.top }}>
      <ScrollView bounces={false} contentContainerStyle={{ paddingBottom: 100 }}>
        
        {/* Top Image & Carousel Area */}
        <View className="px-4 pt-4">
          <View className="relative w-full h-[280px] rounded-[28px] overflow-hidden">
            <Image
              source={{ uri: buildingImage }} 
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
        <View className="px-5 pt-6 pb-6">
          
          {/* Badge */}
          <View className="bg-[#E5E5E5] self-start px-3 py-1.5 rounded-full mb-3">
            <Text className="text-[11px] font-bold text-[#1A1A1A] tracking-widest uppercase">FULL-DAY PASS</Text>
          </View>
          
          {/* Title */}
          <Text className="text-[24px] font-bold text-black mb-2 leading-[32px]">{building.name}</Text>
          
          {/* Location */}
          <View className="flex-row items-center mb-7">
            <MapPin size={14} color="#444748" />
            <Text className="text-[#444748] text-sm ml-1.5">{building.location || 'FlexSpace Riyadh Central'}</Text>
          </View>

          {/* Highlights */}
          <View className="flex-row justify-between mb-6">
            {/* Card 1 */}
            <View className="flex-1 bg-white rounded-[20px] p-4 items-start border border-[#F2F2F2] mr-3 shadow-sm shadow-black/5">
              <View className="bg-[#E5E5E5] p-2.5 rounded-xl mb-5">
                <Users size={18} color="#000" />
              </View>
              <Text className="text-black font-bold text-sm mb-0.5">{building.capacity || '50 People'}</Text>
              <Text className="text-[#444748] text-xs">Daily Capacity</Text>
            </View>

            {/* Card 2 */}
            <View className="flex-1 bg-white rounded-[20px] p-4 items-start border border-[#F2F2F2] mr-3 shadow-sm shadow-black/5">
              <View className="bg-[#E5E5E5] p-2.5 rounded-xl mb-5">
                <Wifi size={18} color="#000" />
              </View>
              <Text className="text-black font-bold text-[13px] mb-0.5">50 Mbps</Text>
              <Text className="text-[#444748] text-xs">High-Speed WiFi</Text>
            </View>

            {/* Card 3 */}
            <View className="flex-1 bg-white rounded-[20px] p-4 items-start border border-[#F2F2F2] shadow-sm shadow-black/5">
              <View className="bg-[#E5E5E5] p-2.5 rounded-xl mb-5">
                <Clock size={18} color="#000" />
              </View>
              <Text className="text-black font-bold text-[13px] mb-0.5">{building.operatingHours ? building.operatingHours : '12 Hours'}</Text>
              <Text className="text-[#444748] text-xs">Access Duration</Text>
            </View>
          </View>

          {/* About Space */}
          <Text className="text-[20px] font-bold text-black mb-4">About Space</Text>
          <Text className="text-[#444748] text-[14px] leading-[24px] mb-6">
            {building.description || "Enjoy full-day access to the FlexSpace shared workspace, with a comfortable and professional environment designed for focused work, meetings, collaboration, and productivity."}
          </Text>

          {/* What We Can Offer */}
          <Text className="text-[20px] font-bold text-black mb-6">What We Can offer</Text>
          
          <View className="w-full h-40 rounded-[20px] overflow-hidden mb-4 relative">
            <Image 
              source={{ uri: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1200&auto=format&fit=crop" }} 
              style={{ width: '100%', height: '100%' }}
              contentFit="cover"
            />
            <View className="absolute inset-0" style={{ backgroundColor: 'rgba(0,0,0,0.4)' }} />
            <View className="absolute bottom-5 left-5 right-5">
              <Text className="text-white font-semibold text-base mb-1">12 Hour Access</Text>
              <Text className="text-white/80 text-sm leading-5 pr-10">Valid from 08:00 AM to 08:00 PM on your selected date.</Text>
            </View>
          </View>

          <View className="w-full h-40 rounded-[20px] overflow-hidden mb-6 relative">
            <Image 
              source={{ uri: "https://images.unsplash.com/photo-1621252179027-94459d278660?q=80&w=1200&auto=format&fit=crop" }} 
              style={{ width: '100%', height: '100%' }}
              contentFit="cover"
            />
            <View className="absolute inset-0" style={{ backgroundColor: 'rgba(0,0,0,0.4)' }} />
            <View className="absolute bottom-5 left-5 right-5">
              <Text className="text-white font-semibold text-base mb-1">Hospitality services</Text>
              <Text className="text-white/80 text-sm leading-5 pr-10">On-site guest relations team, mail handling, and lounge access.</Text>
            </View>
          </View>

          {/* Amenities */}
          <Text className="text-[20px] font-bold text-black mb-6">Amenities</Text>
          <View className="flex-row flex-wrap justify-between mb-6">
            {(building.facilities || [' High-speed Wi-Fi', ' 4K Display', ' Premium Coffee', ' Glass Whiteboard', ' Climate Control', ' Secured Printing']).map((facility: string, idx: number) => {
              let icon = <Wifi size={14} color="#000" className="mr-2.5" />;
              if (facility.includes('Display') || facility.includes('Projector')) icon = <Monitor size={14} color="#000" className="mr-2.5" />;
              if (facility.includes('Coffee')) icon = <Coffee size={14} color="#000" className="mr-2.5" />;
              if (facility.includes('Whiteboard')) icon = <MapPin size={14} color="#000" className="mr-2.5" />;
              if (facility.includes('Climate')) icon = <Snowflake size={14} color="#000" className="mr-2.5" />;
              if (facility.includes('Print')) icon = <Printer size={14} color="#000" className="mr-2.5" />;
              
              return (
                <View key={idx} style={{ width: '48%' }} className="bg-white rounded-full px-4 py-2.5 flex-row items-center mb-3 shadow-sm shadow-black/5">
                  {icon}
                  <Text className="text-black text-[11px] font-semibold flex-1" numberOfLines={1}>{facility}</Text>
                </View>
              );
            })}
          </View>

          {/* Select Date Section */}
          <Text className="text-[18px] font-bold text-black mb-4">Select Date</Text>
          <View className="bg-white rounded-[12px] p-5 mb-6">
            {/* Availability */}
            <View className="flex-row justify-between items-center mb-5 bg-[#FAFAFA] p-4 rounded-2xl">
              <View className="flex-row items-center">
                <View className="w-2 h-2 bg-[#775A19] rounded-full mr-2.5" />
                <Text className="text-black font-semibold text-[15px]">15 Spots Left</Text>
              </View>
              <View className="bg-[#B59A011A] px-3 py-1.5 rounded-md">
                <Text className="text-[#B59A01] text-xs font-semibold uppercase tracking-widest">HIGH DEMAND</Text>
              </View>
            </View>

            {/* Calendar */}
            <View className="bg-[#FAFAFA] p-4 rounded-2xl mb-5">
              <Calendar
                minDate={new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().split('T')[0]}
                current={selectedDate}
                onDayPress={(day: any) => setSelectedDate(day.dateString)}
                markedDates={{
                  [selectedDate]: {selected: true, selectedColor: '#000', selectedTextColor: '#fff'}
                }}
                theme={{
                  backgroundColor: '#FAFAFA',
                  calendarBackground: '#FAFAFA',
                  textSectionTitleColor: '#6C7278',
                  selectedDayBackgroundColor: '#000000',
                  selectedDayTextColor: '#ffffff',
                  todayTextColor: '#000000',
                  dayTextColor: '#1A1A1A',
                  textDisabledColor: '#E5E7EB',
                  arrowColor: 'black',
                  monthTextColor: 'black',
                  textDayFontWeight: '500',
                  textMonthFontWeight: '700',
                  textDayHeaderFontWeight: '500',
                  textDayFontSize: 14,
                  textMonthFontSize: 15,
                  textDayHeaderFontSize: 12,
                  'stylesheet.calendar.header': {
                    header: {
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      paddingHorizontal: 0,
                      marginTop: 10,
                      marginBottom: 10
                    }
                  }
                }}
              />
            </View>



            {/* Quantity */}
            <View className="flex-row justify-between items-center bg-[#FAFAFA] p-5 rounded-2xl">
              <Text className="text-[#050505] font-semibold text-[18px]">Room Quantity</Text>
              <View className="flex-row items-center gap-4">
                <TouchableOpacity 
                  onPress={() => setQuantity(Math.max(1, quantity - 1))}
                  className="bg-black w-8 h-8 rounded-lg items-center justify-center"
                >
                  <View className="w-3 h-[2px] bg-white absolute" />
                </TouchableOpacity>
                <Text className="text-black font-semibold text-[18px] w-4 text-center">{quantity}</Text>
                <TouchableOpacity 
                  onPress={() => setQuantity(quantity + 1)}
                  className="bg-black w-8 h-8 rounded-lg items-center justify-center"
                >
                  <View className="w-3 h-[2px] bg-white absolute" />
                  <View className="w-[2px] h-3 bg-white absolute" />
                </TouchableOpacity>
              </View>
            </View>
          </View>

        </View>
      </ScrollView>

      {/* Sticky Bottom Bar */}
      <View 
        className="absolute bottom-0 w-full bg-white border-t border-[#F2F2F2] px-6 py-4 flex-row justify-between items-center shadow-lg shadow-black/10"
        style={{ paddingBottom: Math.max(insets.bottom + 10, 20) }}
      >
        <View>
          <Text className="text-[#050505] font-semibold text-[20px]">
            SAR {building.pricePerDay}<Text className="text-[#444748] text-xs font-normal"> /Day</Text>
          </Text>
          <Text className="text-[#444748] text-xs mt-0.5">{new Date(selectedDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</Text>
        </View>
        <TouchableOpacity 
          className="bg-black px-6 py-3.5 rounded-xl"
          onPress={handleCheckout}
        >
          <Text className="text-white font-semibold text-[14px]">Proceed to Checkout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
