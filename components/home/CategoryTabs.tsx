import { useRouter } from 'expo-router';
import { Briefcase, Monitor, Presentation } from 'lucide-react-native';
import { Pressable, ScrollView, Text, View } from 'react-native';

const CATEGORIES = [
  { id: '1', label: 'Meeting Rooms', icon: Presentation },
  { id: '2', label: 'Office Spaces', icon: Briefcase },
  { id: '3', label: 'Full-Day Pass', icon: Monitor },
];

interface CategoryTabsProps {
  selectedCategory: string;
  onSelectCategory: (id: string) => void;
}

export function CategoryTabs({ selectedCategory, onSelectCategory }: CategoryTabsProps) {
  const router = useRouter();

  return (
    <View className="mt-8 mb-6">
      <View className="flex-row items-center justify-between px-5 mb-4">
        <Text className="text-[#151C27] text-[20px] font-semibold">Browse by Category</Text>
        <Pressable 
          onPress={() => {
            let filter = 'FULL DAY';
            if (selectedCategory === '1') filter = 'MEETING ROOM';
            else if (selectedCategory === '2') filter = 'OFFICE';
            
            router.push({ pathname: '/(tabs)/explore', params: { filter } });
          }}
        >
          <Text className="text-gold font-semibold text-sm underline">View All</Text>
        </Pressable>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20, gap: 12 }}
      >
        {CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          const isActive = selectedCategory === cat.id;
          return (
            <Pressable
              key={cat.id}
              onPress={() => onSelectCategory(cat.id)}
              className={`flex-row items-center px-4 py-3 rounded-full ${isActive ? 'bg-black' : 'bg-white border border-gray-200 shadow-sm shadow-black/5'
                }`}
            >
              <Icon
                color={isActive ? '#fff' : '#4b5563'}
                size={18}
              />
              <Text
                className={`ml-2 text-sm font-semibold ${isActive ? 'text-white' : 'text-gray-600'
                  }`}
              >
                {cat.label}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}
