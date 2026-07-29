import React, { useRef, useState } from "react";
import { View, FlatList, ViewToken, useWindowDimensions } from "react-native";
import { useRouter } from "expo-router";
import { OnboardingSlide } from "../../components/onboarding/OnboardingSlide";

const ONBOARDING_DATA = [
  {
    id: "1",
    image: require("../../assets/images/onboarding-1.jpg"),
    subHeader: "WORK YOUR WAY",
    title: "Find Your Ideal\nWorkspace",
    description:
      "Explore day passes, work hours, meeting rooms, and private offices that fit your needs and team.",
  },
  {
    id: "2",
    image: require("../../assets/images/onboarding-2.png"),
    subHeader: "BOOK WITH EASE.",
    title: "Book in Just a Few\nSteps",
    description:
      "Choose your date, time, and service, then lets complete your booking securely with ours.",
  },
  {
    id: "3",
    image: require("../../assets/images/onboarding-3.jpg"),
    subHeader: "ACCESS ANYTIME.",
    title: "Access Everything in One Place",
    description:
      "Manage bookings, view payment details, and open your QR pass anytime.",
  },
];

export default function OnboardingScreen() {
  const { width } = useWindowDimensions();
  const router = useRouter();
  const flatListRef = useRef<FlatList>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const viewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems.length > 0 && viewableItems[0].index !== null) {
        setCurrentIndex(viewableItems[0].index);
      }
    }
  ).current;

  const viewConfig = useRef({ viewAreaCoveragePercentThreshold: 50 }).current;

  const handleNext = () => {
    if (currentIndex < ONBOARDING_DATA.length - 1) {
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1, animated: true });
    } else {
      // Go to login screen
      router.replace("/login" as any);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      flatListRef.current?.scrollToIndex({ index: currentIndex - 1, animated: true });
    }
  };

  return (
    <View className="flex-1 bg-black">
      <FlatList
        ref={flatListRef}
        data={ONBOARDING_DATA}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        bounces={false}
        onViewableItemsChanged={viewableItemsChanged}
        viewabilityConfig={viewConfig}
        getItemLayout={(_, index) => ({
          length: width,
          offset: width * index,
          index,
        })}
        renderItem={({ item, index }) => (
          <OnboardingSlide
            image={item.image}
            subHeader={item.subHeader}
            title={item.title}
            description={item.description}
            showPrev={index > 0}
            onNext={handleNext}
            onPrev={handlePrev}
          />
        )}
      />
    </View>
  );
}
