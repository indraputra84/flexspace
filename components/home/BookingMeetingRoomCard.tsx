import { View, Text, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { ArrowRight } from 'lucide-react-native';
import { useRouter } from 'expo-router';

interface BookingMeetingRoomCardProps {
  hideHeader?: boolean;
  title?: string;
}

export function BookingMeetingRoomItem({ hideHeader }: { hideHeader?: boolean }) {
  const router = useRouter();

  return (
    <View className={`bg-white rounded-2xl p-4 shadow-sm shadow-black/5 mb-4 ${hideHeader ? 'mx-0' : 'mx-5'}`}>
      {/* Image Container */}
      <View className="w-full h-40 rounded-[20px] overflow-hidden mb-4 relative">
        <Image
          source={{ uri: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=800&auto=format&fit=crop' }}
          className="w-full h-full"
          style={{ width: '100%', height: '100%' }}
          contentFit="cover"
        />
        
        {/* Availability Badge */}
        <View className="absolute bottom-3 left-3 bg-white px-3 py-1.5 rounded-full flex-row items-center shadow-sm">
          <View className="w-1.5 h-1.5 rounded-full bg-green-500 mr-2" />
          <Text className="text-[10px] font-bold text-gray-900 tracking-wider">AVAILABLE</Text>
        </View>
      </View>

      {/* Category text */}
      <Text className="text-[#B5950B] text-[10px] font-bold tracking-wider mb-1 px-1 uppercase">
        Meeting Room
      </Text>

      {/* Title */}
      <View className="px-1 mb-4">
        <Text className="text-gray-900 text-lg font-bold mb-1">
          Meeting Room 3
        </Text>
      </View>

      {/* Stats Grid */}
      <View className="flex-row items-center justify-between px-1 mb-4 border-b border-gray-100 pb-4">
        <View className="items-center flex-1">
          <Text className="text-gray-500 text-[9px] font-bold mb-1 uppercase tracking-wider">Size</Text>
          <Text className="text-gray-900 text-[11px] font-bold">28 m²</Text>
        </View>
        <View className="w-[1px] h-6 bg-gray-100" />
        <View className="items-center flex-1">
          <Text className="text-gray-500 text-[9px] font-bold mb-1 uppercase tracking-wider">Operating Hours</Text>
          <Text className="text-gray-900 text-[11px] font-bold">08:00 - 20:00</Text>
        </View>
        <View className="w-[1px] h-6 bg-gray-100" />
        <View className="items-center flex-1">
          <Text className="text-gray-500 text-[9px] font-bold mb-1 uppercase tracking-wider">Capacity</Text>
          <Text className="text-gray-900 text-[11px] font-bold">10 people</Text>
        </View>
      </View>

      {/* Facilities */}
      <View className="px-1 mb-5">
        <Text className="text-gray-900 text-xs font-bold mb-3 uppercase tracking-wider">Room Facilities</Text>
        <View className="flex-row flex-wrap gap-2">
          <View className="bg-gray-100 px-3 py-1.5 rounded-full">
            <Text className="text-gray-600 text-[11px] font-medium">Projector</Text>
          </View>
          <View className="bg-gray-100 px-3 py-1.5 rounded-full">
            <Text className="text-gray-600 text-[11px] font-medium">Whiteboard</Text>
          </View>
          <View className="bg-gray-100 px-3 py-1.5 rounded-full">
            <Text className="text-gray-600 text-[11px] font-medium">Wi-Fi</Text>
          </View>
          <View className="bg-gray-100 px-3 py-1.5 rounded-full mt-1">
            <Text className="text-gray-600 text-[11px] font-medium">Video Conference</Text>
          </View>
        </View>
      </View>

      {/* Price & Action */}
      <View className="flex-row items-center justify-between px-1">
        <Text className="text-gray-900 text-lg font-bold">
          SAR 200<Text className="text-xs font-normal text-gray-400">/hr</Text>
        </Text>
        
        <Pressable 
          onPress={() => router.push('/meeting-room-details' as never)}
          className="bg-black rounded-xl py-3 px-4 flex-row items-center active:opacity-80"
        >
          <Text className="text-white font-bold text-xs mr-2">Check Details</Text>
          <ArrowRight color="#fff" size={14} />
        </Pressable>
      </View>
    </View>
  );
}

export function BookingMeetingRoomCard({ hideHeader = false, title = "Booking Meeting Room" }: BookingMeetingRoomCardProps) {
  const router = useRouter();

  return (
    <View className="mb-4 mt-2">
      {/* Section Header */}
      {!hideHeader && (
        <>
          <View className="flex-row items-center justify-between px-5 mb-1">
            <Text className="text-[#151C27] text-lg font-bold">{title}</Text>
            <Pressable onPress={() => {}}>
              <Text className="text-[#B5950B] font-bold text-xs">View All</Text>
            </Pressable>
          </View>
          <Text className="text-gray-500 text-[11px] px-5 mb-4">42 exclusive offices available in your area</Text>
        </>
      )}

      {/* Card Body */}
      <BookingMeetingRoomItem hideHeader={hideHeader} />
    </View>
  );
}
