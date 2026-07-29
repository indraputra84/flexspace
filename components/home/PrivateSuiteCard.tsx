import { View, Text, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { MapPin, ArrowRight } from 'lucide-react-native';
import { useRouter } from 'expo-router';

interface PrivateSuiteCardProps {
  hideHeader?: boolean;
  title?: string;
}

export function PrivateSuiteItem({ hideHeader }: { hideHeader?: boolean }) {
  const router = useRouter();

  return (
    <View className={`bg-white rounded-2xl p-4 shadow-sm shadow-black/5 mb-4 ${hideHeader ? 'mx-0' : 'mx-5'}`}>
      {/* Image Container */}
      <View className="w-full h-40 rounded-[20px] overflow-hidden mb-4 relative">
        <Image
          // source={{ uri: 'https://images.unsplash.com/photo-1572025442646-866d16c84a54?q=80&w=800&auto=format&fit=crop' }}
          source={require('../../assets/images/img-home-2.png')}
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
        Private Office
      </Text>

      {/* Title & Location */}
      <View className="px-1 mb-3">
        <Text className="text-gray-900 text-lg font-bold mb-1">
          Private Office A01
        </Text>
        <View className="flex-row items-center">
          <MapPin color="#9ca3af" size={12} />
          <Text className="text-gray-400 text-xs ml-1">FlexSpace Riyadh North, Floor 3</Text>
        </View>
      </View>

      {/* Feature Chips */}
      <View className="flex-row flex-wrap gap-2 px-1 mb-5">
        <View className="bg-gray-100 px-3 py-1.5 rounded-full">
          <Text className="text-gray-600 text-[11px] font-medium">6 people</Text>
        </View>
        <View className="bg-gray-100 px-3 py-1.5 rounded-full">
          <Text className="text-gray-600 text-[11px] font-medium">Fiber Wi-Fi</Text>
        </View>
        <View className="bg-gray-100 px-3 py-1.5 rounded-full">
          <Text className="text-gray-600 text-[11px] font-medium">Private Lounge</Text>
        </View>
      </View>

      {/* Price & Action */}
      <View className="flex-row items-center justify-between px-1">
        <Text className="text-gray-900 text-lg font-bold">
          SAR 4,500<Text className="text-xs font-normal text-gray-400">/month</Text>
        </Text>
        
        <Pressable 
          onPress={() => router.push('/office-space-details-new' as never)}
          className="bg-black rounded-xl py-3 px-4 flex-row items-center active:opacity-80"
        >
          <Text className="text-white font-bold text-xs mr-2">Check Details</Text>
          <ArrowRight color="#fff" size={14} />
        </Pressable>
      </View>
    </View>
  );
}

export function PrivateSuiteCard({ hideHeader = false, title = "Private Suites" }: PrivateSuiteCardProps) {
  const router = useRouter();

  return (
    <View className="mb-8">
      {/* Section Header */}
      {!hideHeader && (
        <>
          <View className="flex-row items-center justify-between px-5 mb-1">
            <Text className="text-[#151C27] text-lg font-bold">{title}</Text>
            <Pressable onPress={() => router.push('/private-suites' as never)}>
              <Text className="text-[#B5950B] font-bold text-xs">View All</Text>
            </Pressable>
          </View>
          <Text className="text-gray-500 text-[11px] px-5 mb-4">42 exclusive offices available in your area</Text>
        </>
      )}

      {/* Card Body */}
      {[...Array(5)].map((_, index) => (
        <PrivateSuiteItem key={index} hideHeader={hideHeader} />
      ))}
    </View>
  );
}
