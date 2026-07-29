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
  Clock, 
  Briefcase, 
  Coffee, 
  SquarePen, 
  Snowflake, 
  Printer,
  ChevronRight,
  Plus,
  Minus
} from 'lucide-react-native';

export default function WorkspaceDetailsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [selectedDate, setSelectedDate] = useState('2026-10-13');

  // Format date for the bottom bar (e.g. October 13 2026)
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
            <Text className="text-[10px] font-bold text-gray-800">FULL-DAY PASS</Text>
          </View>
          
          <Text className="text-2xl font-bold text-gray-900 mb-2">FlexSpace Premium Room</Text>
          
          <View className="flex-row items-center mb-6">
            <MapPin color="#6b7280" size={14} />
            <Text className="text-gray-500 text-sm ml-1.5">FlexSpace Riyadh Central</Text>
          </View>

          {/* Stats Grid */}
          <View className="flex-row justify-between mb-8 gap-2">
            {/* Card 1 */}
            <View className="bg-white flex-1 p-3 rounded-2xl items-start shadow-sm shadow-black/5">
              <View className="bg-gray-100 p-2 rounded-lg mb-2">
                <Users color="#374151" size={18} />
              </View>
              <Text className="text-gray-900 font-bold text-sm mb-0.5">50 People</Text>
              <Text className="text-gray-400 text-[10px]">Daily Capacity</Text>
            </View>
            
            {/* Card 2 */}
            <View className="bg-white flex-1 p-3 rounded-2xl items-start shadow-sm shadow-black/5">
              <View className="bg-gray-100 p-2 rounded-lg mb-2">
                <Users color="#374151" size={18} />
              </View>
              <Text className="text-gray-900 font-bold text-sm mb-0.5">50 Mbps</Text>
              <Text className="text-gray-400 text-[10px]">High-Speed WiFi</Text>
            </View>

            {/* Card 3 */}
            <View className="bg-white flex-1 p-3 rounded-2xl items-start shadow-sm shadow-black/5">
              <View className="bg-gray-100 p-2 rounded-lg mb-2">
                <Monitor color="#374151" size={18} />
              </View>
              <Text className="text-gray-900 font-bold text-sm mb-0.5">12 Hours</Text>
              <Text className="text-gray-400 text-[10px]">Access duration</Text>
            </View>
          </View>

          {/* About Space */}
          <Text className="text-lg font-bold text-gray-900 mb-3">About Space</Text>
          <Text className="text-gray-600 text-sm leading-relaxed mb-8">
            Enjoy full-day access to the FlexSpace shared workspace, with a comfortable and professional environment designed for focused work, meetings, collaboration, and productivity.
          </Text>

          {/* What We Can Offer */}
          <Text className="text-lg font-bold text-gray-900 mb-4">What We Can offer</Text>
          <View className="bg-white rounded-2xl p-4 mb-3 shadow-sm shadow-black/5 flex-row items-start">
            <View className="bg-black p-3 rounded-xl mr-4">
              <Clock color="#fff" size={20} />
            </View>
            <View className="flex-1">
              <Text className="text-gray-900 font-bold mb-1">12 Hour access</Text>
              <Text className="text-gray-500 text-xs leading-relaxed">
                Valid from 08:00 AM to 08:00 PM on your selected date.
              </Text>
            </View>
          </View>
          <View className="bg-white rounded-2xl p-4 mb-8 shadow-sm shadow-black/5 flex-row items-start">
            <View className="bg-[#8B6E32] p-3 rounded-xl mr-4">
              <Briefcase color="#fff" size={20} />
            </View>
            <View className="flex-1">
              <Text className="text-gray-900 font-bold mb-1">Hospitality services</Text>
              <Text className="text-gray-500 text-xs leading-relaxed">
                On-site guest relations team, mail handling, and lounge access.
              </Text>
            </View>
          </View>

          {/* Amenities */}
          <Text className="text-lg font-bold text-gray-900 mb-4">Amenities</Text>
          <View className="flex-row flex-wrap gap-2 mb-8">
            {[
              { icon: <Wifi color="#374151" size={14} />, label: 'High-speed Wi-Fi' },
              { icon: <Monitor color="#374151" size={14} />, label: '4K Display' },
              { icon: <Coffee color="#374151" size={14} />, label: 'Premium Coffee' },
              { icon: <SquarePen color="#374151" size={14} />, label: 'Glass Whiteboard' },
              { icon: <Snowflake color="#374151" size={14} />, label: 'Climate Control' },
              { icon: <Printer color="#374151" size={14} />, label: 'Secured Printing' },
            ].map((amenity, idx) => (
              <View key={idx} className="bg-white px-3 py-2.5 rounded-full flex-row items-center shadow-sm shadow-black/5">
                {amenity.icon}
                <Text className="text-gray-800 text-xs font-semibold ml-2">{amenity.label}</Text>
              </View>
            ))}
          </View>

          {/* Select Date Card */}
          <View className="bg-white rounded-3xl p-5 shadow-sm shadow-black/5">
            <Text className="text-lg font-bold text-gray-900 mb-4">Select Date</Text>
            
            <View className="bg-yellow-50/50 p-4 rounded-xl flex-row items-center justify-between mb-6">
              <View className="flex-row items-center">
                <View className="w-2 h-2 rounded-full bg-[#8B6E32] mr-2" />
                <Text className="text-gray-900 font-bold text-sm">15 Spots Left</Text>
              </View>
              <View className="bg-yellow-100/80 px-2 py-1 rounded">
                <Text className="text-[#8B6E32] text-[10px] font-bold">HIGH DEMAND</Text>
              </View>
            </View>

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
                  textSectionTitleColor: '#9ca3af', // text-gray-400
                  selectedDayBackgroundColor: '#000000',
                  selectedDayTextColor: '#ffffff',
                  todayTextColor: '#111827', // text-gray-900
                  dayTextColor: '#111827',
                  textDisabledColor: '#d1d5db', // text-gray-300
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

            {/* Room Quantity */}
            <View className="flex-row items-center justify-between border-t border-gray-100 pt-5">
              <Text className="text-gray-900 font-bold text-base">Room Quantity</Text>
              <View className="flex-row items-center gap-4">
                <Pressable className="bg-black w-8 h-8 rounded items-center justify-center">
                  <Plus color="#fff" size={16} />
                </Pressable>
                <Text className="text-gray-900 font-bold text-base">1</Text>
                <Pressable className="bg-black w-8 h-8 rounded items-center justify-center">
                  <Minus color="#fff" size={16} />
                </Pressable>
              </View>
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
          className="bg-black px-6 py-3.5 rounded-xl active:opacity-80"
        >
          <Text className="text-white font-bold text-sm">Proceed to Checkout</Text>
        </Pressable>
      </View>
    </View>
  );
}
