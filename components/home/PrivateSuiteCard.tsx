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
        <View className="absolute top-3 left-3 bg-white px-3 py-1.5 rounded-full flex-row items-center shadow-sm">
          <View className="w-1.5 h-1.5 rounded-full bg-green-500 mr-2" />
          <Text className="text-xs font-medium text-gray-900">Available Now</Text>
        </View>
      </View>

      {/* Location & Title */}
      <View className="px-1 mb-3">
        <View className="flex-row items-center mb-1">
          <MapPin color="#9ca3af" size={12} />
          <Text className="text-gray-400 text-xs ml-1">Mayfair, London</Text>
        </View>
        <Text className="text-gray-900 text-lg font-bold">
          Foundry House Studio
        </Text>
      </View>

      {/* Feature Chips */}
      <View className="flex-row flex-wrap gap-2 px-1 mb-5">
        <View className="bg-gray-100 px-3 py-1.5 rounded-full">
          <Text className="text-gray-600 text-xs">25 Seats</Text>
        </View>
        <View className="bg-gray-100 px-3 py-1.5 rounded-full">
          <Text className="text-gray-600 text-xs">Fiber Wi-Fi</Text>
        </View>
        <View className="bg-gray-100 px-3 py-1.5 rounded-full">
          <Text className="text-gray-600 text-xs">Private Lounge</Text>
        </View>
      </View>

      {/* Price & Action */}
      <View className="flex-row items-center justify-between px-1">
        <Text className="text-gray-900 text-lg font-bold">
          SAR 1,850<Text className="text-xs font-normal text-gray-400">/mo</Text>
        </Text>
        
        <Pressable 
          onPress={() => router.push('/office-space-details-new' as never)}
          className="bg-gold rounded-xl py-3 px-5 flex-row items-center active:bg-gold-hover"
        >
          <Text className="text-white font-bold text-sm mr-2">Check the Unit</Text>
          <ArrowRight color="#fff" size={16} />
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
            <Text className="text-[#151C27] text-xl font-semibold">{title}</Text>
            <Pressable onPress={() => router.push('/private-suites' as never)}>
              <Text className="text-gold font-semibold text-sm underline">View All</Text>
            </Pressable>
          </View>
          <Text className="text-[#444748] text-sm px-5 mb-4">42 exclusive offices available in your area</Text>
        </>
      )}

      {/* Card Body */}
      {[...Array(5)].map((_, index) => (
        <PrivateSuiteItem key={index} hideHeader={hideHeader} />
      ))}
    </View>
  );
}
