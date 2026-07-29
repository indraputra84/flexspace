import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { MapPin, ArrowRight } from 'lucide-react-native';

/**
 * OfficeSpaceCard
 * 
 * A reusable card component for "Private Office" / "Office Space" listings.
 * Shows a large image with availability badge, "PRIVATE OFFICE" category label,
 * room name, location, feature pills, monthly price, and CTA button.
 */

export interface OfficeSpaceCardProps {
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

export function OfficeSpaceCard({
  image,
  title,
  location = 'FlexSpace Riyadh North, Floor 3',
  capacity = '6 people',
  amenities = ['Fiber Wi-Fi', 'Private Lounge'],
  price,
  priceUnit = '/Month',
  available = true,
  onPress,
}: OfficeSpaceCardProps) {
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
            <View className="w-1.5 h-1.5 rounded-full bg-[#BFA100] mr-1.5" />
            <Text className="text-[10px] font-bold text-black uppercase tracking-wider">AVAILABLE</Text>
          </View>
        )}
      </View>

      {/* Content */}
      <View className="p-5">
        <Text className="text-gray-400 text-[10px] font-bold uppercase tracking-widest mb-2">PRIVATE OFFICE</Text>
        <Text className="text-xl font-bold text-gray-900 mb-2">{title}</Text>

        <View className="flex-row items-center mb-4">
          <MapPin size={12} color="#9ca3af" />
          <Text className="text-gray-400 text-xs ml-1">{location}</Text>
        </View>

        {/* Feature Pills */}
        <View className="flex-row flex-wrap gap-2 mb-6">
          <View className="bg-[#F8F9FA] px-3 py-1.5 rounded-full">
            <Text className="text-gray-600 text-[11px]">{capacity}</Text>
          </View>
          {amenities.map((amenity, idx) => (
            <View key={idx} className="bg-[#F8F9FA] px-3 py-1.5 rounded-full">
              <Text className="text-gray-600 text-[11px]">{amenity}</Text>
            </View>
          ))}
        </View>

        {/* Price & CTA */}
        <View className="flex-row items-center justify-between">
          <View className="flex-row items-baseline">
            <Text className="text-lg font-bold text-gray-900">SAR {price}</Text>
            <Text className="text-gray-500 text-[11px] ml-1">{priceUnit}</Text>
          </View>

          <TouchableOpacity
            onPress={onPress}
            className="bg-black flex-row items-center px-4 py-3 rounded-xl"
          >
            <Text className="text-white font-bold text-[13px] mr-2">Check Details</Text>
            <ArrowRight size={16} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
