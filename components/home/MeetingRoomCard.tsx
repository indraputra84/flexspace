import { View, Text, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';

export function MeetingRoomCard() {
  const router = useRouter();

  return (
    <View className="mb-8">
      <Pressable 
        onPress={() => router.push('/meeting-room-details' as never)}
        className="bg-white rounded-2xl p-4 shadow-sm shadow-black/5 active:bg-gray-50"
      >
        {/* Image container */}
        <View className="w-full h-48 rounded-[20px] overflow-hidden mb-4 relative bg-gray-200">
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop' }} 
            className="w-full h-full"
            style={{ width: '100%', height: '100%' }}
            contentFit="cover"
          />
        </View>

        {/* Price & Availability */}
        <View className="flex-row justify-between items-end mb-2">
          <View className="flex-row items-center mb-1">
            <View className="w-1.5 h-1.5 rounded-full bg-green-500 mr-1.5" />
            <Text className="text-green-600 text-xs font-medium">Available Today</Text>
          </View>
          <View className="items-end">
            <Text className="text-gray-400 text-[9px] font-bold tracking-wider mb-0.5 uppercase">PRICE PER HOUR</Text>
          </View>
        </View>

        {/* Title */}
        <View className="flex-row justify-between items-center mb-4">
          <Text className="text-gray-900 text-xl font-bold flex-1 pr-2">
            Meeting Room 3
          </Text>
          <Text className="text-gray-900 text-lg font-bold">SAR 200</Text>
        </View>

        {/* Stats Grid */}
        <View className="flex-row border-t border-b border-gray-100 py-3 mb-4">
          <View className="flex-1 border-r border-gray-100">
            <Text className="text-gray-500 text-[9px] font-bold mb-1 uppercase tracking-wider">SIZE</Text>
            <Text className="text-[#151C27] text-xs font-bold">28 m²</Text>
          </View>
          <View className="flex-[1.2] px-3 border-r border-gray-100">
            <Text className="text-gray-500 text-[9px] font-bold mb-1 uppercase tracking-wider">OPERATING HOURS</Text>
            <Text className="text-[#151C27] text-xs font-bold">08:00–20:00</Text>
          </View>
          <View className="flex-1 pl-3">
            <Text className="text-gray-500 text-[9px] font-bold mb-1 uppercase tracking-wider">CAPACITY</Text>
            <Text className="text-[#151C27] text-xs font-bold">10 people</Text>
          </View>
        </View>

        {/* Room Facilities */}
        <View className="mb-2">
          <Text className="text-gray-900 text-[10px] font-bold uppercase tracking-wider mb-2">ROOM FACILITIES</Text>
          <View className="flex-row flex-wrap gap-2">
            <View className="bg-gray-100 px-3 py-1.5 rounded-full">
              <Text className="text-gray-600 text-xs">Projector</Text>
            </View>
            <View className="bg-gray-100 px-3 py-1.5 rounded-full">
              <Text className="text-gray-600 text-xs">Whiteboard</Text>
            </View>
            <View className="bg-gray-100 px-3 py-1.5 rounded-full">
              <Text className="text-gray-600 text-xs">Wi-Fi</Text>
            </View>
            <View className="bg-gray-100 px-3 py-1.5 rounded-full">
              <Text className="text-gray-600 text-xs">video Conference</Text>
            </View>
          </View>
        </View>
      </Pressable>
    </View>
  );
}
