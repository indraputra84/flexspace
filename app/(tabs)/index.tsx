import {
  CategoryTabs,
  HeroSection,
  PrivateSuiteCard,
  PrivateSuiteItem,
  SearchCard,
} from '@/components/home';
import { FullDayPassCard, OfficeSpaceCard, MeetingRoomCard as MeetingRoomCardGlobal } from '@/components/cards';
import { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const router = useRouter();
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
            <View className="w-[320px]">
              <MeetingRoomCardGlobal 
                image="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop"
                title="Meeting Room 3"
                price="200"
                onPress={() => router.push('/meeting-room-details' as never)}
              />
            </View>
            <View className="w-[320px]">
              <MeetingRoomCardGlobal 
                image="https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=800&auto=format&fit=crop"
                title="Meeting Room 5"
                size="35 m²"
                capacity="12 people"
                price="280"
                onPress={() => router.push('/meeting-room-details' as never)}
              />
            </View>
          </>
        )}
        {selectedCategory === '2' && (
          <>
            <View className="w-[320px]">
              <OfficeSpaceCard
                image="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop"
                title="Private Office A01"
                price="4,500"
                onPress={() => router.push('/office-space-details-new' as never)}
              />
            </View>
            <View className="w-[320px]">
              <OfficeSpaceCard
                image="https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=800&auto=format&fit=crop"
                title="Private Office B02"
                capacity="8 people"
                price="5,200"
                onPress={() => router.push('/office-space-details-new' as never)}
              />
            </View>
          </>
        )}
        {selectedCategory === '3' && (
          <>
            <View className="w-[320px]">
              <FullDayPassCard
                image="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop"
                title="Skyline Executive Suite"
                price="450"
                onPress={() => router.push('/office-space-details-new' as never)}
              />
            </View>
            <View className="w-[320px]">
              <FullDayPassCard
                image="https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=800&auto=format&fit=crop"
                title="Private Office A01"
                capacity="8 people"
                price="450"
                onPress={() => router.push('/office-space-details-new' as never)}
              />
            </View>
          </>
        )}
      </ScrollView>

      {/* Unconditionally show Private Suites at the bottom */}
      <PrivateSuiteCard title="Private Suites" />
    </ScrollView>
  );
}
