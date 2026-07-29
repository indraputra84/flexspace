import React, { useState } from 'react';
import { View, Text, Pressable, Modal, TouchableWithoutFeedback, ScrollView } from 'react-native';
import { Building2, Users, Calendar, ChevronDown, Check } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { Calendar as RNCalendar } from 'react-native-calendars';
import { useBuildingStore } from '@/store/buildingStore';
import { useRoomStore } from '@/store/roomStore';
import { useEffect } from 'react';

const SPACE_TYPES = [
  'Full Day Pass',
  'Room Meeting Booking',
  'Office Space'
];

const CAPACITIES = [
  '1-2 People',
  '3-5 People',
  '6-10 People',
  '10+ People'
];

interface SearchCardProps {
  spaceType?: string;
  setSpaceType?: (val: string) => void;
  capacity?: string;
  setCapacity?: (val: string) => void;
}

export function SearchCard({ 
  spaceType = 'Full Day Pass', 
  setSpaceType,  
  capacity = '1-2 People', 
  setCapacity 
}: SearchCardProps) {
  const router = useRouter();
  
  const { buildings, fetchBuildings } = useBuildingStore();
  const { rooms, fetchRooms } = useRoomStore();
  
  useEffect(() => {
    fetchBuildings();
    fetchRooms();
  }, []);
  
  const [showSpaceModal, setShowSpaceModal] = useState(false);
  const [showCapacityModal, setShowCapacityModal] = useState(false);
  const [showWhenModal, setShowWhenModal] = useState(false);
  
  const today = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().split('T')[0];
  const [selectedDate, setSelectedDate] = useState(today);
  const [selectedTime, setSelectedTime] = useState('09:00');

  const formatDisplayDate = () => {
    if (selectedDate === today) return `Today, ${selectedTime}`;
    const dateObj = new Date(selectedDate);
    const dateStr = dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    return `${dateStr}, ${selectedTime}`;
  };

  return (
    <>
      <View className="bg-white mx-5 rounded-3xl py-5 px-6 shadow-black/10 -mt-16 z-20">
        {/* Type of Space */}
        <Pressable 
          onPress={() => setShowSpaceModal(true)}
          className="flex-row items-center py-3 border-b border-gray-100 active:bg-gray-50 rounded-lg px-2 -mx-2"
        >
          <Building2 color="#6b7280" size={22} />
          <View className="ml-4 flex-1">
            <Text className="text-xs text-[#747878] leading-2.5 uppercase tracking-wider">
              Type of Space
            </Text>
            <View className="flex-row items-center mt-1">
              <Text className="text-[#151C27] text-sm font-medium">{spaceType}</Text>
              <ChevronDown color="#6b7280" size={16} className="ml-1" />
            </View>
          </View>
        </Pressable>

        {/* Capacity */}
        <Pressable 
          onPress={() => setShowCapacityModal(true)}
          className="flex-row items-center py-3 border-b border-gray-100 active:bg-gray-50 rounded-lg px-2 -mx-2"
        >
          <Users color="#6b7280" size={22} />
          <View className="ml-4 flex-1">
            <Text className="text-[10px] text-[#747878] leading-2.5 uppercase tracking-wider">
              Capacity
            </Text>
            <View className="flex-row items-center mt-1">
              <Text className="text-[#151C27] text-sm font-medium">{capacity}</Text>
              <ChevronDown color="#6b7280" size={16} className="ml-1" />
            </View>
          </View>
        </Pressable>

        {/* When */}
        <Pressable 
          onPress={() => setShowWhenModal(true)}
          className="flex-row items-center py-3 px-2 -mx-2 active:bg-gray-50 rounded-lg mb-2"
        >
          <Calendar color="#6b7280" size={22} />
          <View className="ml-4 flex-1">
            <Text className="text-[10px] text-[#747878] leading-2.5 uppercase tracking-wider">
              When
            </Text>
            <View className="flex-row items-center mt-1">
              <Text className="text-[#151C27] text-sm font-medium">{formatDisplayDate()}</Text>
              <ChevronDown color="#6b7280" size={16} className="ml-1" />
            </View>
          </View>
        </Pressable>

        {/* CTA Button */}
          <Pressable 
            className="bg-black w-full py-4 rounded-lg items-center shadow-sm shadow-black/10 active:opacity-80"
            onPress={() => {
              if (spaceType === 'Room Meeting Booking') {
                const availableRooms = rooms.length > 0 ? rooms : [{id: '1'}]; // fallback
                const randomRoom = availableRooms[Math.floor(Math.random() * availableRooms.length)];
                router.push(`/specific-room-details?id=${randomRoom.id}` as never);
              } else if (spaceType === 'Office Space') {
                const officeBuildings = buildings.filter(b => b.category === 'Office Spaces');
                const list = officeBuildings.length > 0 ? officeBuildings : buildings;
                const randomBldg = list[Math.floor(Math.random() * list.length)];
                router.push(`/office-space-details-new?id=${randomBldg.id}` as never);
              } else {
                // Full Day Pass
                const fdpBuildings = buildings.filter(b => b.category === 'Full Day Pass');
                const list = fdpBuildings.length > 0 ? fdpBuildings : buildings;
                const randomBldg = list[Math.floor(Math.random() * list.length)];
                router.push(`/details?id=${randomBldg.id}` as never);
              }
            }}
          >
            <Text className="text-white font-semibold text-base leading-5">Find Space</Text>
          </Pressable>
      </View>

      {/* Space Type Dropdown Modal */}
      <Modal visible={showSpaceModal} transparent animationType="fade">
        <Pressable 
          className="flex-1 bg-black/30 justify-end"
          onPress={() => setShowSpaceModal(false)}
        >
          <View className="bg-white rounded-t-3xl p-5 pb-8">
            <Text className="text-lg font-bold text-center mb-4">Select Type of Space</Text>
            {SPACE_TYPES.map((type) => (
              <Pressable
                key={type}
                onPress={() => {
                  setSpaceType?.(type);
                  setShowSpaceModal(false);
                }}
                className={`py-4 flex-row items-center justify-between border-b border-gray-100`}
              >
                <Text className={`text-base ${spaceType === type ? 'text-gold font-bold' : 'text-gray-700'}`}>
                  {type}
                </Text>
                {spaceType === type && <Check color="#B5950B" size={20} />}
              </Pressable>
            ))}
          </View>
        </Pressable>
      </Modal>

      {/* Capacity Dropdown Modal */}
      <Modal visible={showCapacityModal} transparent animationType="fade">
        <Pressable 
          className="flex-1 bg-black/30 justify-end"
          onPress={() => setShowCapacityModal(false)}
        >
          <View className="bg-white rounded-t-3xl p-5 pb-8">
            <Text className="text-lg font-bold text-center mb-4">Select Capacity</Text>
            {CAPACITIES.map((cap) => (
              <Pressable
                key={cap}
                onPress={() => {
                  setCapacity?.(cap);
                  setShowCapacityModal(false);
                }}
                className={`py-4 flex-row items-center justify-between border-b border-gray-100`}
              >
                <Text className={`text-base ${capacity === cap ? 'text-gold font-bold' : 'text-gray-700'}`}>
                  {cap}
                </Text>
                {capacity === cap && <Check color="#B5950B" size={20} />}
              </Pressable>
            ))}
          </View>
        </Pressable>
      </Modal>

      {/* When Dropdown Modal */}
      <Modal visible={showWhenModal} transparent animationType="slide">
        <Pressable 
          className="flex-1 bg-black/30 justify-end"
          onPress={() => setShowWhenModal(false)}
        >
          <Pressable className="bg-white rounded-t-3xl p-5 pb-8" onPress={e => e.stopPropagation()}>
            <Text className="text-lg font-bold text-center mb-4">Select Date & Time</Text>
            
            <RNCalendar
              onDayPress={(day: any) => setSelectedDate(day.dateString)}
              markedDates={{
                [selectedDate]: { selected: true, selectedColor: '#000' }
              }}
              minDate={today}
              theme={{
                todayTextColor: '#B5950B',
                arrowColor: '#000',
              }}
              style={{ marginBottom: 20 }}
            />
            
            <Text className="text-sm font-bold text-gray-900 mb-3">Select Time</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-4">
               {['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'].map(t => (
                 <Pressable 
                   key={t}
                   onPress={() => setSelectedTime(t)}
                   className={`mr-2 px-4 py-2 rounded-xl border ${selectedTime === t ? 'border-black bg-black' : 'border-gray-200 bg-[#F8F9FA]'}`}
                 >
                   <Text className={`${selectedTime === t ? 'text-white font-bold' : 'text-gray-600'}`}>{t}</Text>
                 </Pressable>
               ))}
            </ScrollView>
            
            <Pressable 
              className="mt-2 bg-black py-4 rounded-xl items-center active:opacity-80"
              onPress={() => setShowWhenModal(false)}
            >
              <Text className="text-white font-bold text-sm">Apply Selection</Text>
            </Pressable>
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}
