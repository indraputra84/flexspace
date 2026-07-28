import { View, Text, ScrollView, Pressable } from 'react-native';
import { Presentation, Briefcase, Monitor } from 'lucide-react-native';

const CATEGORIES = [
  { id: '1', label: 'Meeting Rooms', icon: Presentation, active: true },
  { id: '2', label: 'Office Spaces', icon: Briefcase, active: false },
  { id: '3', label: 'Coworking', icon: Monitor, active: false },
];

export function CategoryTabs() {
  return (
    <View className="mt-8 mb-6">
      <View className="flex-row items-center justify-between px-5 mb-4">
        <Text className="text-gray-900 text-lg font-bold">Browse by Category</Text>
        <Pressable>
          <Text className="text-gold font-semibold text-xs">View All</Text>
        </Pressable>
      </View>

      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false} 
        contentContainerStyle={{ paddingHorizontal: 20, gap: 12 }}
      >
        {CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          return (
            <Pressable
              key={cat.id}
              className={`flex-row items-center px-4 py-3 rounded-full ${
                cat.active ? 'bg-black' : 'bg-white border border-gray-200 shadow-sm shadow-black/5'
              }`}
            >
              <Icon 
                color={cat.active ? '#fff' : '#4b5563'} 
                size={18} 
              />
              <Text
                className={`ml-2 text-sm font-semibold ${
                  cat.active ? 'text-white' : 'text-gray-600'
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
