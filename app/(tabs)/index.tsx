import {
  CategoryTabs,
  HeroSection,
  MeetingRoomCard,
  PrivateSuiteCard,
  PrivateSuiteItem,
  SearchCard,
  WorkspaceCard
} from '@/components/home';
import { useState } from 'react';
import { ScrollView, View } from 'react-native';

export default function HomeScreen() {
  const [spaceType, setSpaceType] = useState('Coworking Desk');
  const [capacity, setCapacity] = useState('1-2 People');
  const [selectedCategory, setSelectedCategory] = useState('1'); // 1 = Meeting Rooms, 2 = Office Spaces, 3 = Full-Day Pass

  return (
    <ScrollView className="flex-1 bg-page-bg" showsVerticalScrollIndicator={false}>
      <HeroSection />
      <SearchCard
        spaceType={spaceType}
        setSpaceType={setSpaceType}
        capacity={capacity}
        setCapacity={setCapacity}
      />
      <CategoryTabs
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20, gap: 16 }}
        className="mb-6"
      >
        {selectedCategory === '1' && (
          <>
            <View className="w-[320px]"><MeetingRoomCard /></View>
            <View className="w-[320px]"><MeetingRoomCard /></View>
          </>
        )}
        {selectedCategory === '2' && (
          <>
            <View className="w-[320px]"><PrivateSuiteItem hideHeader={true} /></View>
            <View className="w-[320px]"><PrivateSuiteItem hideHeader={true} /></View>
          </>
        )}
        {selectedCategory === '3' && (
          <>
            <View className="w-[320px]"><WorkspaceCard /></View>
            <View className="w-[320px]"><WorkspaceCard /></View>
          </>
        )}
      </ScrollView>

      {/* Unconditionally show Private Suites at the bottom */}
      <PrivateSuiteCard title="Private Suites" />
    </ScrollView>
  );
}
