import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Calendar } from 'react-native-calendars';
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
  ChevronRight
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
];

export default function SpecificRoomDetailsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  
  const [selectedDate, setSelectedDate] = useState('2026-10-13');
  const [selectedHours, setSelectedHours] = useState<string[]>(['1', '2']); // Multi-select state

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

  return (
    <View className="flex-1 bg-[#F5F5F5]">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>
        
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

        {/* Main Content */}
        <View className="px-5 pt-6">
          
          {/* Title Section */}
          <View className="bg-gray-200 self-start px-3 py-1.5 rounded-full mb-3">
            <Text className="text-[10px] font-bold text-gray-800 uppercase tracking-wider">BOOK MEETING ROOM</Text>
          </View>
          
          <Text className="text-2xl font-bold text-[#151C27] mb-2">Meeting Room 3</Text>
          
          <View className="flex-row items-center mb-6">
            <MapPin color="#6b7280" size={14} />
            <Text className="text-gray-500 text-xs ml-1.5">Road Arabi , FlexSpace Riyadh Central Floor 2</Text>
          </View>

          {/* Stats Grid */}
          <View className="flex-row justify-between mb-8 gap-2">
            <View className="bg-white flex-1 p-3 rounded-2xl items-start shadow-sm shadow-black/5">
              <View className="bg-gray-100 p-2 rounded-lg mb-2">
                <Users color="#374151" size={16} />
              </View>
              <Text className="text-[#151C27] font-bold text-sm mb-0.5">3</Text>
              <Text className="text-gray-400 text-[9px]">Pax of Capacity</Text>
            </View>
            <View className="bg-white flex-1 p-3 rounded-2xl items-start shadow-sm shadow-black/5">
              <View className="bg-gray-100 p-2 rounded-lg mb-2">
                <Users color="#374151" size={16} />
              </View>
              <Text className="text-[#151C27] font-bold text-sm mb-0.5">10 People</Text>
              <Text className="text-gray-400 text-[9px]">Maximum Capacity</Text>
            </View>
            <View className="bg-white flex-1 p-3 rounded-2xl items-start shadow-sm shadow-black/5">
              <View className="bg-gray-100 p-2 rounded-lg mb-2">
                <Users color="#374151" size={16} />
              </View>
              <Text className="text-[#151C27] font-bold text-sm mb-0.5">10 People</Text>
              <Text className="text-gray-400 text-[9px]">Maximum Capacity</Text>
            </View>
          </View>

          {/* About Space */}
          <Text className="text-lg font-bold text-[#151C27] mb-3">About This Space</Text>
          <Text className="text-[#6b7280] text-xs leading-relaxed mb-8">
            Designed for high-stakes decision making and prestige presentations. The Executive Suite offers an unparalleled professional environment. Experience complete privacy with soundproof glass walls and breathtaking views of the city's financial heart.
          </Text>

          {/* Facilities */}
          <Text className="text-lg font-bold text-[#151C27] mb-4">Room Facilities</Text>
          <View className="flex-row flex-wrap gap-2 mb-8">
            {FACILITIES.map((facility, idx) => (
              <View key={idx} className="bg-white px-3 py-2.5 rounded-full flex-row items-center shadow-sm shadow-black/5">
                {facility.icon}
                <Text className="text-gray-800 text-[11px] font-semibold ml-2">{facility.label}</Text>
              </View>
            ))}
          </View>

          {/* Available Room (Calendar & Slots) */}
          <Text className="text-lg font-bold text-[#151C27] mb-4">Available Room</Text>
          <View className="bg-white rounded-3xl p-5 shadow-sm shadow-black/5 mb-6">
            <Text className="text-base font-bold text-[#151C27] mb-4">Select Date</Text>

            {/* Calendar */}
            <View className="mb-6 border-b border-gray-100 pb-4">
              <Calendar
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
                return (
                  <Pressable 
                    key={hour.id}
                    onPress={() => toggleHour(hour.id)}
                    className={`flex-row items-center justify-between p-4 rounded-xl mb-3 ${isSelected ? 'bg-yellow-50/50' : 'bg-[#F8F9FA]'}`}
                  >
                    <Text className="text-[#151C27] font-bold text-sm">{hour.time}</Text>
                    <View className={`w-5 h-5 rounded-full border-[2.5px] items-center justify-center ${isSelected ? 'border-[#8B6E32]' : 'border-gray-300'}`}>
                      {isSelected && <View className="w-2.5 h-2.5 rounded-full bg-[#8B6E32]" />}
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
            SAR 240<Text className="text-gray-500 text-[10px] font-normal"> / 2 Hour</Text>
          </Text>
          <Text className="text-gray-400 text-[10px]">{formattedDate}</Text>
        </View>
        <Pressable 
          onPress={() => router.push('/checkout' as never)}
          className="bg-[#8B6E32] px-6 py-3.5 rounded-xl active:bg-[#725a29]"
        >
          <Text className="text-white font-bold text-sm">Proceed to Checkout</Text>
        </Pressable>
      </View>
    </View>
  );
}
