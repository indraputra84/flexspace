import { ScrollView } from 'react-native';
import { useState } from 'react';
import { 
  HeroSection, 
  SearchCard, 
  CategoryTabs, 
  WorkspaceCard, 
  PrivateSuiteCard 
} from '@/components/home';

export default function HomeScreen() {
  const [spaceType, setSpaceType] = useState('Coworking Desk');
  const [capacity, setCapacity] = useState('1-2 People');

  // Determine section title dynamically
  const suiteTitle = spaceType === 'Full Day Pass' ? 'Office Space List' : 'Private Suites';

  return (
    <ScrollView className="flex-1 bg-page-bg" showsVerticalScrollIndicator={false}>
      <HeroSection />
      <SearchCard 
        spaceType={spaceType} 
        setSpaceType={setSpaceType}
        capacity={capacity}
        setCapacity={setCapacity}
      />
      <CategoryTabs />
      <WorkspaceCard />
      <PrivateSuiteCard title={suiteTitle} />
    </ScrollView>
  );
}
