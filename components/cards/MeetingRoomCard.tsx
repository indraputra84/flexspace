import { ArrowRight } from "lucide-react-native";
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";

/**
 * MeetingRoomCard
 *
 * A reusable card component for "Meeting Room" listings.
 * Differs from other cards with a stats grid (size, operating hours, capacity),
 * a room facilities section, and hourly pricing.
 */

export interface MeetingRoomCardProps {
  image: string;
  title: string;
  size?: string;
  operatingHours?: string;
  capacity?: string;
  facilities?: string[];
  price: string;
  priceUnit?: string;
  available?: boolean;
  onPress?: () => void;
}

export function MeetingRoomCard({
  image,
  title,
  size = "28 m²",
  operatingHours = "08:00–20:00",
  capacity = "10 people",
  facilities = ["Projector", "Whiteboard", "Wi-Fi", "Video Conference"],
  price,
  priceUnit = "/Hours",
  available = true,
  onPress,
}: MeetingRoomCardProps) {
  return (
    <View className="bg-white rounded-2xl overflow-hidden border border-gray-50">
      {/* Image */}
      <View className="relative w-full h-[200px]">
        <Image
          source={{ uri: image }}
          className="w-full h-full"
          style={{ width: '100%', height: '100%' }}
          resizeMode="cover"
        />
        {available && (
          <View className="absolute top-4 left-4 bg-white px-3 py-1.5 rounded-md flex-row items-center shadow-sm">
            <View className="w-1.5 h-1.5 rounded-full bg-black mr-1.5" />
            <Text className="text-[10px] font-bold text-black uppercase tracking-wider">
              AVAILABLE
            </Text>
          </View>
        )}
      </View>

      {/* Content */}
      <View className="p-5">
        <Text className="text-gray-400 text-[10px] font-bold uppercase tracking-widest mb-2">
          MEETING ROOM
        </Text>
        <Text className="text-xl font-bold text-gray-900 mb-4">{title}</Text>

        {/* Stats Grid */}
        <View className="flex-row mb-4 px-4">
          <View className="flex-1 border-r border-gray-100 py-3 pr-2">
            <Text className="text-[#444748] text-[10px] font-bold mb-1 uppercase tracking-wider leading-4">
              SIZE
            </Text>
            <Text className="text-black text-[10px] font-semibold leading-4">{size}</Text>
          </View>
          <View className="flex-[1.2] px-3 py-3 border-r border-gray-100">
            <Text className="text-[#444748] text-[10px] font-bold mb-1 uppercase tracking-wider leading-4">
              OPERATING HOURS
            </Text>
            <Text className="text-black text-[10px] font-semibold leading-4">
              {operatingHours}
            </Text>
          </View>
          <View className="flex-1 pl-3 py-3">
            <Text className="text-[#444748] text-[10px] font-bold mb-1 uppercase tracking-wider leading-4">
              CAPACITY
            </Text>
            <Text className="text-black text-[10px] font-semibold leading-4">{capacity}</Text>
          </View>
        </View>

        {/* Room Facilities */}
        <View className="mb-5">
          <Text className="text-[#444748] text-xs font-bold uppercase tracking-wider mb-2 leading-5">
            ROOM FACILITIES
          </Text>
          <View className="flex-row flex-wrap gap-2">
            {facilities.map((facility, idx) => (
              <View key={idx} className="bg-[#F1F1F1] px-3 py-1.5 rounded-full">
                <Text className="text-[#3A3A3A] text-xs leading-4">{facility}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Price & CTA */}
        <View className="flex-row items-center justify-between">
          <View className="flex-row items-baseline">
            <Text className="text-lg font-bold text-black leading-5">SAR {price}</Text>
            <Text className="text-[#444748] text-xs ml-1 leading-4">{priceUnit}</Text>
          </View>

          <TouchableOpacity
            onPress={onPress}
            className="bg-black flex-row items-center px-4 py-3 rounded-xl"
          >
            <Text className="text-white font-bold text-sm mr-2 leading-6">
              Check Details
            </Text>
            <ArrowRight size={16} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
