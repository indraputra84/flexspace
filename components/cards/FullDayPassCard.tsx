import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { MapPin, ArrowRight } from 'lucide-react-native';

/**
 * FullDayPassCard
 * 
 * A reusable card component for "Full Day Pass" workspace listings.
 * Shows a large image with availability badge, category label, 
 * room name, location, feature pills, price per hour, and CTA button.
 */

export interface FullDayPassCardProps {
  image: string;
  title: string;
  location?: string;
  capacity?: string;
  amenities?: string[];
  price: string;
  priceUnit?: string;
  available?: boolean;
  onPress?: () => void;
}

export function FullDayPassCard({
  image,
  title,
  location = 'FlexSpace Riyadh North, Floor 3',
  capacity = '6 people',
  amenities = ['Fiber Wi-Fi', 'Private Lounge'],
  price,
  priceUnit = '/hr',
  available = true,
  onPress,
}: FullDayPassCardProps) {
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
          <View className="absolute bottom-4 left-4 bg-white px-3 py-1.5 rounded-md flex-row items-center shadow-sm">
            <View className="w-1.5 h-1.5 rounded-full bg-black mr-1.5" />
            <Text className="text-[10px] font-bold text-black uppercase tracking-[1px] leading-3.75">AVAILABLE</Text>
          </View>
        )}
      </View>

      {/* Content */}
      <View className="p-5">
        <Text className="text-gold text-[10px] font-bold uppercase tracking-[0.6px] mb-2 leading-4">FULL DAY PASS</Text>
        <Text className="text-xl font-semibold text-black mb-2 leading-[22px]">{title}</Text>

        <View className="flex-row items-center mb-4">
          <MapPin size={12} color="#9ca3af" />
          <Text className="text-[#BEBEBE] text-sm ml-1 leading-[18px]">{location}</Text>
        </View>

        {/* Feature Pills */}
        <View className="flex-row flex-wrap gap-2 mb-6">
          <View className="bg-[#F1F1F1] px-3 py-1 rounded-full">
            <Text className="text-[#3A3A3A] text-xs leading-4">{capacity}</Text>
          </View>
          {amenities.map((amenity, idx) => (
            <View key={idx} className="bg-[#F1F1F1] px-3 py-1 rounded-full">
              <Text className="text-[#3A3A3A] text-xs leading-4">{amenity}</Text>
            </View>
          ))}
        </View>

        {/* Price & CTA */}
        <View className="flex-row items-center justify-between">
          <View className="flex-row items-baseline">
            <Text className="text-base font-semibold text-gray-900 leading-6">SAR {price}</Text>
            <Text className="text-[#444748] text-sm ml-1 leading-5">{priceUnit}</Text>
          </View>

          <TouchableOpacity
            onPress={onPress}
            className="bg-black flex-row items-center px-4 py-3 rounded-lg"
          >
            <Text className="text-white font-bold text-sm mr-2 leading-4.5">Check Details</Text>
            <ArrowRight size={16} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
