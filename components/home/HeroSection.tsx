import { Image } from "expo-image";
import { Text, View } from "react-native";

export function HeroSection() {
  return (
    <View
      className="w-full pt-56 h-[370px] px-4 relative overflow-hidden rounded-b-lg"
      style={{ backgroundColor: "rgba(0,0,0,0.9)" }}
    >
      <Image
        source={require("../../assets/images/img-vector-black1.png")}
        style={{
          position: "absolute",
          top: 100,
          right: 10,
          width: "100%",
          height: "100%",
         
        }}
        contentFit="cover"
      />
      <View className="relative z-10">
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
