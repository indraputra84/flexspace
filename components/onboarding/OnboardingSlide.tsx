import React from "react";
import { View, Text, TouchableOpacity, useWindowDimensions } from "react-native";
import { Image } from "expo-image";
import { ChevronLeft, ChevronRight } from "lucide-react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export interface OnboardingSlideProps {
  image: any;
  subHeader: string;
  title: string;
  description: string;
  showPrev: boolean;
  onNext: () => void;
  onPrev: () => void;
}

export function OnboardingSlide({
  image,
  subHeader,
  title,
  description,
  showPrev,
  onNext,
  onPrev,
}: OnboardingSlideProps) {
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();

  return (
    <View style={{ width, height }} className="bg-black relative">
      {/* Background Image */}
      <View className="absolute inset-0 w-full h-full">
        <Image
          source={image}
          className="w-full h-full"
          contentFit="cover"
        />
        {/* Optional overlay if needed for text readability, though in the design the card covers the bottom part */}
      </View>

      {/* Bottom Card */}
      <View
        className="absolute bottom-0 w-full bg-white rounded-t-[32px] px-8 pt-10"
        style={{ paddingBottom: Math.max(insets.bottom + 40, 60) }}
      >
        <Text className="text-gold font-bold text-sm uppercase tracking-[4px] mb-3">
          {subHeader}
        </Text>
        
        <Text className="text-black text-[32px] font-bold leading-[100%] mb-4 pr-4">
          {title}
        </Text>
        
        <Text className="text-black text-base leading-[180%] mb-8 pr-2">
          {description}
        </Text>

        {/* Navigation Buttons */}
        <View className="flex-row items-center gap-4">
          {showPrev && (
            <TouchableOpacity
              onPress={onPrev}
              className="bg-black w-14 h-14 rounded-2xl items-center justify-center"
              activeOpacity={0.8}
            >
              <ChevronLeft size={24} color="#fff" />
            </TouchableOpacity>
          )}

          <TouchableOpacity
            onPress={onNext}
            className="bg-black w-14 h-14 rounded-2xl items-center justify-center"
            activeOpacity={0.8}
          >
            <ChevronRight size={24} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
