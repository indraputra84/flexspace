import { View, Text } from 'react-native';
import { Image } from 'expo-image';

export function HeroSection() {
  return (
    <View className="bg-black w-full pt-20 pb-20 px-4 relative overflow-hidden">
      <Image
        source={{ uri: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=800&auto=format&fit=crop' }}
        className="absolute inset-0 opacity-20"
        contentFit="cover"
      />
      <View className="relative z-10 mt-4">
        {/* <View className="bg-white/20 self-start px-3 py-1.5 rounded-full mb-4">
          <Text className="text-white text-[10px] font-bold uppercase tracking-wider">
            Member Favorite
          </Text>
        </View> */}
        <Text className="text-white text-[24px] font-normal mb-3 leading-6">
          The Ultimate Work Day
        </Text>
        <Text className="text-white text-sm leading-[150%] pr-4">
          Enjoy full access to our premium lounge, high-speed fiber internet, and unlimited artisan coffee. Your best work starts here.
        </Text>
      </View>
    </View>
  );
}
