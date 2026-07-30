import {
  CategoryTabs,
  HeroSection,
  SearchCard,
  PrivateSuiteCard,
} from '@/components/home';
import { FullDayPassCard, OfficeSpaceCard, MeetingRoomCard as MeetingRoomCardGlobal } from '@/components/cards';
import { useState, useEffect } from 'react';
import { ScrollView, View, Text, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { useBuildingStore } from '@/store/buildingStore';

const Section = ({ title, onPressViewAll, children }: { title: string, onPressViewAll?: () => void, children: React.ReactNode }) => (
  <View className="mb-4">
    <View className="flex-row items-center justify-between px-5 mb-1">
      <Text className="text-[#151C27] text-[20px] font-semibold leading-[28px]">{title}</Text>
      <Pressable onPress={onPressViewAll}>
        <Text className="text-gold font-semibold text-sm underline">View All</Text>
      </Pressable>
    </View>
    <Text className="text-[#444748] text-xs px-5 mb-4 leading-[20px]">42 exclusive offices available in your area</Text>
    <View className="px-5 mb-1">
      {children}
    </View>
  </View>
);

export default function HomeScreen() {
  const router = useRouter();
  const [spaceType, setSpaceType] = useState('Full Day Pass');
  const [capacityState, setCapacityState] = useState('1-2 People');
  const [selectedCategory, setSelectedCategory] = useState('1'); // 1 = Meeting Rooms, 2 = Office Spaces, 3 = Full-Day Pass
  const { buildings, fetchBuildings } = useBuildingStore();

  useEffect(() => {
    fetchBuildings();
  }, []);

  const meetingRoomsBuildings = buildings.filter(b => b.category === 'Meeting Rooms');
  const officeSpacesBuildings = buildings.filter(b => b.category === 'Office Spaces');
  const fullDayPassBuildings = buildings.filter(b => b.category === 'Full Day Pass');

  return (
    <ScrollView className="flex-1 bg-page-bg" showsVerticalScrollIndicator={false}>
      <HeroSection />
      <SearchCard
        spaceType={spaceType}
        setSpaceType={setSpaceType}
        capacity={capacityState}
        setCapacity={setCapacityState}
      />
      
      <CategoryTabs
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20, gap: 16 }}
        className="mb-6 mt-4"
      >
        {selectedCategory === '1' && (
          <>
            {meetingRoomsBuildings.map((building) => (
              <View className="w-[320px]" key={building.id}>
                <MeetingRoomCardGlobal 
                  image={building.images?.[0] || "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop"}
                  title={building.name}
                  size={building.size || "28 m²"}
                  capacity={building.capacity || "10 people"}
                  operatingHours={building.operatingHours || "08:00–20:00"}
                  facilities={building.facilities || ["Projector", "Whiteboard", "Wi-Fi", "Video Conference"]}
                  price={building.pricePerDay.toString()}
                  onPress={() => router.push({ pathname: '/meeting-room-details', params: { id: building.id } } as never)}
                />
              </View>
            ))}
          </>
        )}
        {selectedCategory === '2' && (
          <>
            {officeSpacesBuildings.map((building) => (
              <View className="w-[320px]" key={building.id}>
                <OfficeSpaceCard
                  image={building.images?.[0] || "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop"}
                  title={building.name}
                  capacity={building.capacity || "8 people"}
                  price={building.pricePerMonth ? building.pricePerMonth.toString() : (building.pricePerDay * 30).toString()}
                  onPress={() => router.push({ pathname: '/office-space-details-new', params: { id: building.id } } as never)}
                />
              </View>
            ))}
          </>
        )}
        {selectedCategory === '3' && (
          <>
            {fullDayPassBuildings.map((building) => (
              <View className="w-[320px]" key={building.id}>
                <FullDayPassCard 
                  onPress={() => router.push({ pathname: '/details', params: { id: building.id } } as never)}
                  image={building.images?.[0] || "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop"}
                  title={building.name}
                  capacity={building.capacity || "8 people"}
                  price={building.pricePerDay.toString()}
                />
              </View>
            ))}
          </>
        )}
      </ScrollView>

      <View className="">
        <Section 
          title="One Full Day Pass"
          onPressViewAll={() => router.push({ pathname: '/(tabs)/explore', params: { filter: 'FULL DAY' } })}
        >
          {fullDayPassBuildings.slice(0, 1).map(building => (
            <FullDayPassCard
              key={building.id}
              image={building.images?.[0] || "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop"}
              title={building.name}
              capacity={building.capacity || "8 people"}
              price={building.pricePerDay.toString()}
              onPress={() => router.push({ pathname: '/details', params: { id: building.id } } as never)}
            />
          ))}
        </Section>
        
        <Section 
          title="Booking Meeting Room"
          onPressViewAll={() => router.push({ pathname: '/(tabs)/explore', params: { filter: 'MEETING ROOM' } })}
        >
          {meetingRoomsBuildings.slice(0, 1).map(building => (
            <MeetingRoomCardGlobal
              key={building.id}
              image={building.images?.[0] || "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=800&auto=format&fit=crop"}
              title={building.name}
              size={building.size || "28 m²"}
              capacity={building.capacity || "10 people"}
              price={building.pricePerDay.toString()}
              onPress={() => router.push({ pathname: '/meeting-room-details', params: { id: building.id } } as never)}
            />
          ))}
        </Section>

        <Section 
          title="Private Office"
          onPressViewAll={() => router.push({ pathname: '/(tabs)/explore', params: { filter: 'OFFICE' } })}
        >
          {officeSpacesBuildings.slice(0, 1).map(building => (
            <OfficeSpaceCard
              key={building.id}
              image={building.images?.[0] || "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop"}
              title={building.name}
              capacity={building.capacity || "8 people"}
              price={building.pricePerMonth ? building.pricePerMonth.toString() : (building.pricePerDay * 30).toString()}
              onPress={() => router.push({ pathname: '/office-space-details-new', params: { id: building.id } } as never)}
            />
          ))}
        </Section>
      </View>
    </ScrollView>
  );
}
