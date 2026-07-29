import React, { useState } from 'react';
import { View, Text, Pressable, Modal, TouchableWithoutFeedback, ScrollView } from 'react-native';
import { Building2, Users, Calendar, ChevronDown, Check } from 'lucide-react-native';
import { useRouter } from 'expo-router';

const SPACE_TYPES = [
  'Full Day Pass',
  'Room Meeting Booking',
  'Office Space',
  'Coworking Desk'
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
  spaceType = 'Coworking Desk', 
  setSpaceType, 
  capacity = '1-2 People', 
  setCapacity 
}: SearchCardProps) {
  const router = useRouter();
  
  const [showSpaceModal, setShowSpaceModal] = useState(false);
  const [showCapacityModal, setShowCapacityModal] = useState(false);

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
        <View className="flex-row items-center py-3 px-2 -mx-2">
          <Calendar color="#6b7280" size={22} />
          <View className="ml-4 flex-1">
            <Text className="text-[10px] text-[#747878] leading-2.5 uppercase tracking-wider">
              When
            </Text>
            <View className="flex-row items-center mt-1">
              <Text className="text-[#151C27] text-sm font-medium">Today, 09:00</Text>
            </View>
          </View>
        </View>

        {/* CTA Button */}
          <Pressable 
            className="bg-black w-full py-4 rounded-lg items-center shadow-sm shadow-black/10 active:opacity-80"
            onPress={() => {
              if (spaceType === 'Room Meeting Booking') {
                router.push('/meeting-room-details' as never);
              } else {
                router.push('/workspace-details' as never);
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
    </>
  );
}
