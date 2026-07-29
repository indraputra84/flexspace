import { Image } from "expo-image";
import { Text, View } from "react-native";

export function HeroSection() {
  return (
    <View className="bg-black w-full pt-20 pb-20 px-4 relative overflow-hidden rounded-b-lg">
      <Image
        source={require("../../assets/images/img-vector-black.png")}
        className="absolute top-0 right-0 w-full h-full"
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
          Enjoy full access to our premium lounge, high-speed fiber internet,
          and unlimited artisan coffee. Your best work starts here.
        </Text>
      </View>
    </View>
  );
}
