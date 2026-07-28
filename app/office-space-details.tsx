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
  ChevronRight,
  CircleDot,
  Circle
} from 'lucide-react-native';

export default function OfficeSpaceDetailsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [selectedDate, setSelectedDate] = useState('2026-10-13');
  
  // Example state for selected hours
  const [selectedHours, setSelectedHours] = useState<string[]>(['08:00 - 09:00', '09:00 - 10:00 (1)']);

  const formattedDate = new Date(selectedDate).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  const toggleHour = (hour: string) => {
    if (selectedHours.includes(hour)) {
      setSelectedHours(selectedHours.filter(h => h !== hour));
    } else {
      setSelectedHours([...selectedHours, hour]);
    }
  };

  const hoursList = [
    { id: '08:00 - 09:00', label: '08:00 - 09:00' },
    { id: '09:00 - 10:00 (1)', label: '09:00 - 10:00' },
    { id: '09:00 - 10:00 (2)', label: '09:00 - 10:00' },
    { id: '09:00 - 10:00 (3)', label: '09:00 - 10:00' },
  ];

  return (
    <View className="flex-1 bg-[#F5F5F5]">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>
        {/* Header Image */}
        <View className="w-full h-72 relative">
          <Image
            source={require('../assets/images/img-home-2.png')}
            className="w-full h-full"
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
            <Text className="text-[10px] font-bold text-gray-800">BOOK OFFICE SPACES</Text>
          </View>
          
          <Text className="text-2xl font-bold text-gray-900 mb-2">Office A01</Text>
          
          <View className="flex-row items-center mb-6">
            <MapPin color="#6b7280" size={14} />
            <Text className="text-gray-500 text-sm ml-1.5">Road Arabi, FlexSpace Riyadh Central Floor 2</Text>
          </View>

          {/* Stats Grid */}
          <View className="flex-row justify-between mb-8 gap-2">
            {/* Card 1 */}
            <View className="bg-white flex-1 p-3 rounded-2xl items-start shadow-sm shadow-black/5">
              <View className="bg-gray-100 p-2 rounded-lg mb-2">
                <Users color="#374151" size={18} />
              </View>
              <Text className="text-gray-900 font-bold text-sm mb-0.5">Private Office</Text>
              <Text className="text-gray-400 text-[10px]">Maximum Book</Text>
            </View>
            
            {/* Card 2 */}
            <View className="bg-white flex-1 p-3 rounded-2xl items-start shadow-sm shadow-black/5">
              <View className="bg-gray-100 p-2 rounded-lg mb-2">
                <Users color="#374151" size={18} />
              </View>
              <Text className="text-gray-900 font-bold text-sm mb-0.5">1 Hours</Text>
              <Text className="text-gray-400 text-[10px]">Minimum Book</Text>
            </View>

            {/* Card 3 */}
            <View className="bg-white flex-1 p-3 rounded-2xl items-start shadow-sm shadow-black/5">
              <View className="bg-gray-100 p-2 rounded-lg mb-2">
                <Users color="#374151" size={18} />
              </View>
              <Text className="text-gray-900 font-bold text-sm mb-0.5">08:00-20:00</Text>
              <Text className="text-gray-400 text-[10px]">Operating hours</Text>
            </View>
          </View>

          {/* About Space */}
          <Text className="text-lg font-bold text-gray-900 mb-3">About This Space</Text>
          <Text className="text-gray-600 text-sm leading-relaxed mb-8">
            Designed for high-stakes decision making and prestige presentations, The Executive Suite offers an unparalleled professional environment. Experience complete privacy with soundproof glass walls and breathtaking views of the city's financial heart.
          </Text>

          {/* Room Facilities */}
          <Text className="text-lg font-bold text-gray-900 mb-4">Room Facilities</Text>
          <View className="flex-row flex-wrap gap-2 mb-8">
            {[
              { icon: <Wifi color="#374151" size={14} />, label: 'High-speed Wi-Fi' },
              { icon: <Monitor color="#374151" size={14} />, label: '4K Display' },
              { icon: <Coffee color="#374151" size={14} />, label: 'Premium Coffee' },
              { icon: <SquarePen color="#374151" size={14} />, label: 'Glass Whiteboard' },
              { icon: <Snowflake color="#374151" size={14} />, label: 'Climate Control' },
              { icon: <Printer color="#374151" size={14} />, label: 'Secured Printing' },
            ].map((facility, idx) => (
              <View key={idx} className="bg-white px-3 py-2.5 rounded-full flex-row items-center shadow-sm shadow-black/5">
                {facility.icon}
                <Text className="text-gray-800 text-xs font-semibold ml-2">{facility.label}</Text>
              </View>
            ))}
          </View>
          
          <Text className="text-lg font-bold text-gray-900 mb-4">Available Room</Text>

          {/* Select Date & Available Hours Card */}
          <View className="bg-white rounded-3xl p-5 shadow-sm shadow-black/5">
            <Text className="text-base font-bold text-gray-900 mb-4">Select Date</Text>
            
            {/* Calendar */}
            <View className="mb-6">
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
            <Text className="text-base font-bold text-gray-900 mb-4">Available Hours</Text>
            <View className="gap-3">
              {hoursList.map((item) => {
                const isSelected = selectedHours.includes(item.id);
                return (
                  <Pressable 
                    key={item.id}
                    onPress={() => toggleHour(item.id)}
                    className={`flex-row items-center justify-between p-4 rounded-2xl border ${
                      isSelected ? 'bg-yellow-50/50 border-transparent' : 'bg-white border-gray-100'
                    }`}
                  >
                    <Text className="text-gray-900 font-bold text-sm">{item.label}</Text>
                    {isSelected ? (
                      <CircleDot color="#ca8a04" size={20} />
                    ) : (
                      <Circle color="#d1d5db" size={20} />
                    )}
                  </Pressable>
                );
              })}
            </View>
            
          </View>
        </View>
      </ScrollView>

      {/* Fixed Bottom Bar */}
      <View className="absolute bottom-0 left-0 right-0 bg-white px-5 py-4 flex-row items-center justify-between shadow-lg border-t border-gray-100">
        <View>
          <Text className="text-gray-900 font-bold text-lg">
            SAR 120<Text className="text-gray-500 text-xs font-normal">/Day</Text>
          </Text>
          <Text className="text-gray-400 text-[10px]">{formattedDate}</Text>
        </View>
        <Pressable 
          onPress={() => router.push('/checkout' as never)}
          className="bg-gold px-6 py-3.5 rounded-xl active:bg-gold-hover"
        >
          <Text className="text-white font-bold text-sm">Proceed to Checkout</Text>
        </Pressable>
      </View>
    </View>
  );
}
