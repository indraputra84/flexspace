import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, Pressable, ActivityIndicator, Image, TouchableOpacity } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Calendar } from 'react-native-calendars';
import { useRoomStore } from '@/store/roomStore';
import { useAuthStore } from '@/store/authStore';
import { 
  ChevronLeft, 
  MapPin, 
  Users, 
  Wifi, 
  Monitor, 
  Coffee, 
  SquarePen, 
  Snowflake, 
  Printer,
  ChevronRight,
  Clock
} from 'lucide-react-native';

const FACILITIES = [
  { icon: <Wifi color="#374151" size={14} />, label: 'High-speed Wi-Fi' },
  { icon: <Monitor color="#374151" size={14} />, label: '4K Display' },
  { icon: <Coffee color="#374151" size={14} />, label: 'Premium Coffee' },
  { icon: <SquarePen color="#374151" size={14} />, label: 'Glass Whiteboard' },
  { icon: <Snowflake color="#374151" size={14} />, label: 'Climate Control' },
  { icon: <Printer color="#374151" size={14} />, label: 'Secured Printing' },
];

const AVAILABLE_HOURS = [
  { id: '1', time: '08:00 - 09:00' },
  { id: '2', time: '09:00 - 10:00' },
  { id: '3', time: '10:00 - 11:00' },
  { id: '4', time: '11:00 - 12:00' },
  { id: '5', time: '12:00 - 13:00' },
  { id: '6', time: '13:00 - 14:00' },
  { id: '7', time: '14:00 - 15:00' },
  { id: '8', time: '15:00 - 16:00' },
  { id: '9', time: '16:00 - 17:00' },
  { id: '10', time: '17:00 - 18:00' },
  { id: '11', time: '18:00 - 19:00' },
  { id: '12', time: '19:00 - 20:00' },
];

export default function SpecificRoomDetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const insets = useSafeAreaInsets();
  
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  const { currentRoom: room, fetchRoomById, isLoading } = useRoomStore();
  const { user } = useAuthStore();

  const handleCheckout = () => {
    if (selectedHours.length === 0) {
      alert("Please select at least one hour block to proceed.");
      return;
    }
    const checkoutUrl = `/checkout?type=room&date=${selectedDate}&hours=${selectedHours.join(',')}`;
    if (!user) {
      router.push({ pathname: '/login', params: { redirect: checkoutUrl } });
    } else {
      router.push(checkoutUrl as any);
    }
  };

  useEffect(() => {
    if (id) {
      fetchRoomById(id as string);
    }
  }, [id]);

  const [selectedDate, setSelectedDate] = useState(new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().split('T')[0]);
  const [selectedHours, setSelectedHours] = useState<string[]>([]); // Default empty

  const toggleHour = (id: string) => {
    setSelectedHours(prev => 
      prev.includes(id) ? prev.filter(h => h !== id) : [...prev, id]
    );
  };

  const formattedDate = new Date(selectedDate).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  if (isLoading || !room) {
    return (
      <View className="flex-1 items-center justify-center bg-[#F5F5F5]">
        <ActivityIndicator size="large" color="#000" />
      </View>
    );
  }

  const building = room.building || {};

  const images = room.images && room.images.length > 0 
    ? room.images 
    : ['https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80'];

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <View className="flex-1 bg-[#F5F5F5]" style={{ paddingTop: insets.top }}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>
        
        {/* Header Image */}
        <View className="px-4 pt-4">
          <View className="relative w-full h-[280px] rounded-[28px] overflow-hidden">
            <Image
              source={{ uri: images[currentImageIndex] }}
              style={{ width: '100%', height: '100%' }}
              resizeMode="cover"
            />
            
            {/* Back Button */}
            <TouchableOpacity 
              onPress={() => router.back()}
              className="absolute top-4 left-4 w-12 h-12 bg-white rounded-full items-center justify-center shadow-sm"
            >
              <ChevronLeft color="#000" size={24} />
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


        {/* Main Content */}
        <View className="px-5 pt-6">
          
          {/* Title Section */}
          <View className="bg-[#E5E5E5] self-start px-3 py-1.5 rounded-full mb-3">
            <Text className="text-[11px] text-[#1A1A1A] tracking-widest uppercase">{building.category || 'BOOK MEETING ROOM'}</Text>
          </View>
          
          <Text className="text-[24px] font-bold text-black mb-2 leading-[32px]">{room.name}</Text>
          
          <View className="flex-row items-center mb-7">
            <MapPin color="#444748" size={14} />
            <Text className="text-[#444748] text-sm ml-1.5">{building.location || 'Road Arabi, FlexSpace Riyadh Central Floor 2'}</Text>
          </View>

          {/* Stats Grid */}
          <View className="flex-row justify-between mb-8 gap-2">
            <View className="bg-white flex-1 p-3 rounded-2xl items-start border border-[#F2F2F2] shadow-sm shadow-black/5">
              <View className="bg-[#E5E5E5] p-2.5 rounded-xl mb-5">
                <Clock color="#000" size={16} />
              </View>
              <Text className="text-[#151C27] font-bold text-sm mb-0.5">{room.capacity} People</Text>
              <Text className="text-[#444748] text-xs">Capacity</Text>
            </View>
            <View className="bg-white flex-1 p-3 rounded-2xl items-start border border-[#F2F2F2] shadow-sm shadow-black/5">
              <View className="bg-[#E5E5E5] p-2.5 rounded-xl mb-5">
                <Clock color="#000" size={16} />
              </View>
              <Text className="text-[#151C27] font-bold text-sm mb-0.5">{room.minBookHours || 1} Hours</Text>
              <Text className="text-[#444748] text-xs">Minimum Book</Text>
            </View>
            <View className="bg-white flex-1 p-3 rounded-2xl items-start border border-[#F2F2F2] shadow-sm shadow-black/5">
              <View className="bg-[#E5E5E5] p-2.5 rounded-xl mb-5">
                <Clock color="#000" size={16} />
              </View>
              <Text className="text-[#151C27] font-bold text-sm mb-0.5">{room.maxBookHours || 8} Hours</Text>
              <Text className="text-[#444748] text-xs">Maximum Book</Text>
            </View>
          </View>

          {/* About Space */}
          <Text className="text-[20px] font-bold text-[#151C27] mb-4">About This Space</Text>
          <Text className="text-[#050505] text-[14px] leading-[24px] mb-8">
            {room.description || "Designed for high-stakes decision making and prestige presentations. The Executive Suite offers an unparalleled professional environment. Experience complete privacy with soundproof glass walls and breathtaking views of the city's financial heart."}
          </Text>

          {/* Facilities */}
          <Text className="text-[20px] font-bold text-[#151C27] mb-4">Room Facilities</Text>
          <View className="flex-row flex-wrap gap-2 mb-8">
            {(room.facilities || []).map((facility: string, idx: number) => {
              const facIcon = FACILITIES.find(f => f.label === facility) || FACILITIES[0];
              return (
                <View key={idx} className="bg-white px-3 py-2.5 rounded-full flex-row items-center shadow-sm shadow-black/5">
                  {facIcon.icon}
                  <Text className="text-gray-800 text-[11px] font-semibold ml-2">{facility}</Text>
                </View>
              );
            })}
          </View>

          {/* Available Room (Calendar & Slots) */}
          <Text className="text-[20px] font-bold text-[#151C27] mb-4">Available Room</Text>
          <View className="bg-white rounded-3xl p-5 shadow-sm shadow-black/5 mb-6">
            <Text className="text-base font-bold text-[#151C27] mb-4">Select Date</Text>

            {/* Calendar */}
            <View className="mb-6 border-b border-gray-100 pb-4">
              <Calendar
                minDate={new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().split('T')[0]}
                current={selectedDate}
                onDayPress={(day: any) => setSelectedDate(day.dateString)}
                markedDates={{
                  [selectedDate]: { selected: true }
                }}
                renderArrow={(direction: string) => (
                  direction === 'left' ? <ChevronLeft color="#374151" size={16} /> : <ChevronRight color="#374151" size={16} />
                )}
                theme={{
                  backgroundColor: 'transparent',
                  calendarBackground: 'transparent',
                  textSectionTitleColor: '#9ca3af',
                  selectedDayBackgroundColor: '#000000',
                  selectedDayTextColor: '#ffffff',
                  todayTextColor: '#111827',
                  dayTextColor: '#111827',
                  textDisabledColor: '#d1d5db',
                  arrowColor: '#374151',
                  monthTextColor: '#111827',
                  indicatorColor: 'black',
                  textDayFontWeight: 'bold',
                  textMonthFontWeight: 'bold',
                  textDayHeaderFontWeight: 'normal',
                  textDayFontSize: 12,
                  textMonthFontSize: 14,
                  textDayHeaderFontSize: 12,
                  'stylesheet.calendar.header': {
                    header: {
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      paddingLeft: 10,
                      paddingRight: 10,
                      marginTop: 6,
                      alignItems: 'center',
                      marginBottom: 10
                    }
                  }
                }}
              />
            </View>

            {/* Available Hours */}
            <Text className="text-base font-bold text-[#151C27] mb-4">Available Hours</Text>
            <View>
              {AVAILABLE_HOURS.map((hour) => {
                const isSelected = selectedHours.includes(hour.id);
                const isToday = selectedDate === new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().split('T')[0];
                const startHour = parseInt(hour.time.split(':')[0], 10);
                const currentHour = new Date().getHours();
                const isPastHour = isToday && startHour <= currentHour;

                return (
                  <Pressable 
                    key={hour.id}
                    onPress={() => {
                      if (!isPastHour) toggleHour(hour.id);
                    }}
                    className={`flex-row items-center justify-between p-4 rounded-xl mb-3 ${isPastHour ? 'bg-gray-100 opacity-50' : isSelected ? 'bg-yellow-50/50' : 'bg-[#F8F9FA]'}`}
                  >
                    <Text className={`${isPastHour ? 'text-gray-400' : 'text-[#151C27]'} font-bold text-sm`}>{hour.time}</Text>
                    <View className={`w-5 h-5 rounded-full border-[2.5px] items-center justify-center ${isPastHour ? 'border-gray-200' : isSelected ? 'border-[#8B6E32]' : 'border-gray-300'}`}>
                      {isSelected && !isPastHour && <View className="w-2.5 h-2.5 rounded-full bg-[#8B6E32]" />}
                    </View>
                  </Pressable>
                );
              })}
            </View>

          </View>

        </View>
      </ScrollView>

      {/* Fixed Bottom Bar */}
      <View className="absolute bottom-0 left-0 right-0 bg-white px-5 py-4 flex-row items-center justify-between shadow-[0_-4px_10px_rgba(0,0,0,0.05)] border-t border-gray-50">
        <View>
          <Text className="text-[#151C27] font-bold text-lg">
            SAR {room.pricePerDay}<Text className="text-gray-500 text-[10px] font-normal"> / Day</Text>
          </Text>
          <Text className="text-gray-400 text-[10px]">{formattedDate}</Text>
        </View>
        <Pressable 
          onPress={handleCheckout}
          className="bg-black px-6 py-3.5 rounded-xl active:bg-black"
        >
          <Text className="text-white font-bold text-sm">Proceed to Checkout</Text>
        </Pressable>
      </View>
    </View>
  );
}
