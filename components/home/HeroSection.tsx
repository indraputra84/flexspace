import { Image } from "expo-image";
import { Text, View } from "react-native";
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export function HeroSection() {
  const insets = useSafeAreaInsets();

  return (
    <View 
      className="px-5 w-full relative overflow-hidden"
      style={{ 
        height: 285,
        borderBottomLeftRadius: 16, 
        borderBottomRightRadius: 16,
        paddingTop: insets.top,
        backgroundColor: "rgba(0,0,0,0.9)",
      }}
    >
      <Image
        source={require("../../assets/images/img-vector-black1.png")}
        style={{
          position: "absolute",
          top: 50,
          right: 10,
          width: "100%",
          height: "100%",
        }}
        contentFit="cover"
      />
      <View className="relative z-10 flex-col justify-center w-full h-full">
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
