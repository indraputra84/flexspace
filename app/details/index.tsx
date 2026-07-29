import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, ScrollView, Dimensions, Platform } from "react-native";
import { Image } from "expo-image";
import { ChevronLeft, ChevronRight, MapPin, Users, Wifi, Clock, Monitor, Coffee, Snowflake, Printer } from "lucide-react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter, useLocalSearchParams } from "expo-router";
import { Calendar } from "react-native-calendars";
import { useBuildingStore } from '@/store/buildingStore';
import { useAuthStore } from '@/store/authStore';
import { ActivityIndicator } from "react-native";

const { width } = Dimensions.get("window");

export default function DetailsScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { id } = useLocalSearchParams();

  const [selectedDate, setSelectedDate] = useState(new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().split('T')[0]);
  const { currentBuilding: building, fetchBuildingById, isLoading } = useBuildingStore();
  const { user } = useAuthStore();

  const handleCheckout = () => {
    const checkoutUrl = `/checkout?type=building&date=${selectedDate}`;
    if (!user) {
      router.push({ pathname: '/login', params: { redirect: checkoutUrl } });
    } else {
      router.push(checkoutUrl as any);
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

  const buildingImage = building.images && building.images.length > 0 
    ? building.images[0] 
    : "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop";

  return (
    <View className="flex-1 bg-[#FAFAFA]">
      <ScrollView bounces={false} contentContainerStyle={{ paddingBottom: 100 }}>
        
        {/* Top Image & Carousel Area */}
        <View className="relative w-full h-[320px]">
          <Image
            source={{ uri: buildingImage }} 
            className="w-full h-full"
            style={{ width: '100%', height: '100%' }}
            contentFit="cover"
          />
          
          {/* Back Button */}
          <TouchableOpacity
            onPress={() => router.back()}
            className="absolute top-12 left-6 w-10 h-10 bg-white rounded-full items-center justify-center shadow-sm"
          >
            <ChevronLeft size={24} color="#000" />
          </TouchableOpacity>

          {/* Carousel Arrows */}
          <View className="absolute bottom-10 right-6 flex-row gap-3">
            <TouchableOpacity className="w-10 h-10 bg-white/30 backdrop-blur-md rounded-full items-center justify-center">
              <ChevronLeft size={20} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity className="w-10 h-10 bg-white/30 backdrop-blur-md rounded-full items-center justify-center">
              <ChevronRight size={20} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Content Container (Rounded Top pulled up slightly) */}
        <View className="bg-[#FAFAFA] rounded-t-[32px] -mt-6 pt-6 px-6 pb-6">
          
          {/* Removed Header Info */}
          
          <Text className="text-2xl font-bold text-black mb-3 leading-[30px]">{building.name}</Text>
          
          <View className="flex-row items-center mb-8">
            <MapPin size={16} color="#6C7278" />
            <Text className="text-[#6C7278] text-sm ml-2">{building.location || 'FlexSpace Riyadh Central'}</Text>
          </View>

          {/* Highlights */}
          <View className="flex-row justify-between mb-8 gap-3">
            {/* Card 1 */}
            <View className="flex-1 bg-white rounded-2xl p-4 shadow-sm items-start">
              <View className="bg-[#F6F7F9] p-2 rounded-lg mb-3">
                <Users size={18} color="#000" />
              </View>
              <Text className="text-black font-bold text-sm mb-1">{building.capacity || '50 People'}</Text>
              <Text className="text-[#A1A6AB] text-[11px]">Daily Capacity</Text>
            </View>

            {/* Card 2 */}
            <View className="flex-1 bg-white rounded-2xl p-4 shadow-sm items-start">
              <View className="bg-[#F6F7F9] p-2 rounded-lg mb-3">
                <Wifi size={18} color="#000" />
              </View>
              <Text className="text-black font-bold text-sm mb-1">50 Mbps</Text>
              <Text className="text-[#A1A6AB] text-[11px]">High-Speed WiFi</Text>
            </View>

            {/* Card 3 */}
            <View className="flex-1 bg-white rounded-2xl p-4 shadow-sm items-start">
              <View className="bg-[#F6F7F9] p-2 rounded-lg mb-3">
                <Clock size={18} color="#000" />
              </View>
              <Text className="text-black font-bold text-sm mb-1">{building.operatingHours ? building.operatingHours : '12 Hours'}</Text>
              <Text className="text-[#A1A6AB] text-[11px]">Access Duration</Text>
            </View>
          </View>

          {/* About Space */}
          <Text className="text-lg font-bold text-black mb-3">About Space</Text>
          <Text className="text-[#6C7278] text-[13px] leading-[22px] mb-8">
            {building.description || "Enjoy full-day access to the FlexSpace shared workspace, with a comfortable and professional environment designed for focused work, meetings, collaboration, and productivity."}
          </Text>

          {/* What We Can Offer */}
          <Text className="text-lg font-bold text-black mb-4">What We Can offer</Text>
          
          <View className="w-full h-36 rounded-2xl overflow-hidden mb-4 relative">
            <Image 
              source={{ uri: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1200&auto=format&fit=crop" }} 
              className="w-full h-full"
              style={{ width: '100%', height: '100%' }}
              contentFit="cover"
            />
            <View className="absolute inset-0 bg-black/30" />
            <View className="absolute bottom-4 left-4 right-4">
              <Text className="text-white font-bold text-base mb-1">12 Hour Access</Text>
              <Text className="text-white/80 text-xs leading-5">Valid from 08:00 AM to 08:00 PM on your selected date.</Text>
            </View>
          </View>

          <View className="w-full h-36 rounded-2xl overflow-hidden mb-8 relative">
            <Image 
              source={{ uri: "https://images.unsplash.com/photo-1621252179027-94459d278660?q=80&w=1200&auto=format&fit=crop" }} 
              className="w-full h-full"
              style={{ width: '100%', height: '100%' }}
              contentFit="cover"
            />
            <View className="absolute inset-0 bg-black/40" />
            <View className="absolute bottom-4 left-4 right-4">
              <Text className="text-white font-bold text-base mb-1">Hospitality services</Text>
              <Text className="text-white/80 text-xs leading-5">On-site guest relations team, mail handling, and lounge access.</Text>
            </View>
          </View>

          {/* Amenities */}
          <Text className="text-lg font-bold text-black mb-4">Amenities</Text>
          <View className="flex-row flex-wrap gap-2 mb-8">
            {(building.facilities || []).map((facility: string, idx: number) => {
              let icon = <Wifi size={14} color="#000" className="mr-2" />;
              if (facility.includes('Display')) icon = <Monitor size={14} color="#000" className="mr-2" />;
              if (facility.includes('Coffee')) icon = <Coffee size={14} color="#000" className="mr-2" />;
              if (facility.includes('Whiteboard')) icon = <MapPin size={14} color="#000" className="mr-2" />;
              if (facility.includes('Climate')) icon = <Snowflake size={14} color="#000" className="mr-2" />;
              if (facility.includes('Print')) icon = <Printer size={14} color="#000" className="mr-2" />;
              
              return (
                <View key={idx} className="bg-white border border-[#F1F3F5] rounded-full px-4 py-2 flex-row items-center">
                  {icon}
                  <Text className="text-black text-xs font-semibold">{facility}</Text>
                </View>
              );
            })}
          </View>

          {/* Select Date Section */}
          <View className="bg-white p-4 rounded-2xl mb-8">
            <Text className="text-xl font-bold text-black mb-4 mt-2">Select Date</Text>
            {/* Availability */}
            <View className="flex-row justify-between items-center bg-[#FAFAFA] rounded-2xl p-4 mb-4">
              <View className="flex-row items-center">
                <View className="w-2.5 h-2.5 bg-[#9B6A31] rounded-full mr-3" />
                <Text className="text-black font-bold text-[15px]">15 Spots Left</Text>
              </View>
              <View className="bg-[#F4EFE6] px-3 py-1.5 rounded-md">
                <Text className="text-[#A78B38] text-[11px] font-bold uppercase tracking-widest">HIGH DEMAND</Text>
              </View>
            </View>

            {/* Calendar Component */}
            <View className="bg-[#FAFAFA] rounded-2xl p-2 mb-4">
              <Calendar
                minDate={new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().split('T')[0]}
                current={selectedDate}
                onDayPress={(day: any) => setSelectedDate(day.dateString)}
                markedDates={{
                  [selectedDate]: {selected: true, selectedColor: 'black', selectedTextColor: 'white'}
                }}
                theme={{
                  backgroundColor: 'transparent',
                  calendarBackground: 'transparent',
                  textSectionTitleColor: '#1A1A1A',
                  selectedDayBackgroundColor: '#000000',
                  selectedDayTextColor: '#ffffff',
                  todayTextColor: '#000000',
                  dayTextColor: '#000000',
                  textDisabledColor: '#D1D5DB',
                  arrowColor: 'black',
                  monthTextColor: 'black',
                  textDayFontWeight: '500',
                  textMonthFontWeight: 'bold',
                  textDayHeaderFontWeight: '500',
                  textDayFontSize: 15,
                  textMonthFontSize: 16,
                  textDayHeaderFontSize: 13,
                  'stylesheet.calendar.header': {
                    header: {
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      paddingHorizontal: 10,
                      marginTop: 10,
                      marginBottom: 10
                    },
                    monthText: {
                      fontSize: 16,
                      fontWeight: 'bold',
                      color: 'black',
                      margin: 0,
                    }
                  }
                }}
              />
            </View>

            {/* Quantity */}
            <View className="flex-row justify-between items-center bg-[#FAFAFA] rounded-2xl p-5">
              <Text className="text-black font-bold text-[17px]">Room Quantity</Text>
              <View className="flex-row items-center gap-4">
                <TouchableOpacity className="bg-black w-9 h-9 rounded-lg items-center justify-center">
                  <View className="w-3.5 h-[2px] bg-white absolute" />
                  <View className="w-[2px] h-3.5 bg-white absolute" />
                </TouchableOpacity>
                <Text className="text-black font-bold text-lg w-6 text-center">1</Text>
                <TouchableOpacity className="bg-black w-9 h-9 rounded-lg items-center justify-center">
                  <View className="w-3.5 h-[2px] bg-white absolute" />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Sticky Bottom Bar */}
      <View 
        className="absolute bottom-0 w-full bg-white border-t border-[#F1F3F5] px-6 py-4 flex-row justify-between items-center"
        style={{ paddingBottom: Math.max(insets.bottom + 10, 20) }}
      >
        <View>
          <Text className="text-black font-bold text-lg">
            SAR {building.pricePerDay}<Text className="text-[#6C7278] text-xs font-normal">/Day</Text>
          </Text>
          <Text className="text-[#A1A6AB] text-[11px] mt-1">{new Date(selectedDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</Text>
        </View>
        <TouchableOpacity 
          className="bg-black px-6 py-3.5 rounded-xl"
          onPress={handleCheckout}
        >
          <Text className="text-white font-semibold text-sm">Proceed to Checkout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
