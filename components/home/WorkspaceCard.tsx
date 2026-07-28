import { View, Text, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { Users, Wifi, Star } from 'lucide-react-native';
import { useRouter } from 'expo-router';

export function WorkspaceCard() {
  const router = useRouter();

  return (
    <View className="bg-white mb-8 rounded-2xl p-4 shadow-sm shadow-black/5">
      {/* Image container */}
      <View className="w-full h-48 rounded-[20px] overflow-hidden mb-4 relative">
        <Image
          // source={{ uri: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop' }}
          source={require('../../assets/images/img-home-1.png')} 
          className="w-full h-full"
          style={{ width: '100%', height: '100%' }}
          contentFit="cover"
        />
        
        {/* Rating Badge */}
        <View className="absolute top-3 right-3 bg-white px-2.5 py-1 rounded-full flex-row items-center shadow-sm">
          <Star color="#fbbf24" fill="#fbbf24" size={12} />
          <Text className="text-xs font-bold ml-1 text-gray-800">4.9</Text>
        </View>

        {/* Availability Badge */}
        <View className="absolute bottom-3 left-3 bg-white px-3 py-1.5 rounded-lg shadow-sm">
          <Text className="text-[10px] font-bold uppercase tracking-wider text-gray-900">
            Available
          </Text>
        </View>
      </View>

      {/* Info Header */}
      <View className="flex-row justify-between items-start mb-2 px-1">
        <Text className="text-gray-900 text-lg font-bold flex-1 pr-2">
          Skyline Executive Suite
        </Text>
        <Text className="text-gray-900 text-base font-bold">
          SAR 450<Text className="text-xs font-normal text-gray-500">/hr</Text>
        </Text>
      </View>

      {/* Features Row */}
      <View className="flex-row items-center mb-4 px-1">
        <View className="flex-row items-center mr-4">
          <Users color="#6b7280" size={14} />
          <Text className="text-gray-500 text-xs ml-1.5">8-10 Capacity</Text>
        </View>
        <View className="flex-row items-center">
          <Wifi color="#6b7280" size={14} />
          <Text className="text-gray-500 text-xs ml-1.5">Fiber Optic</Text>
        </View>
      </View>

      {/* Action Button */}
      <Pressable 
        onPress={() => router.push('/workspace-details' as never)}
        className="bg-gold w-full rounded-xl py-3.5 items-center active:bg-gold-hover"
      >
        <Text className="text-white font-bold text-sm">View Details</Text>
      </Pressable>
    </View>
  );
}
