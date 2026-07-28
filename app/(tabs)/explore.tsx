import { View, Text, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

/**
 * FlexSpace Explore Screen
 * Discover spaces with search and category browsing.
 */

const CATEGORIES = [
  { id: '1', emoji: '🏢', label: 'Office', active: true },
  { id: '2', emoji: '🤝', label: 'Meeting' },
  { id: '3', emoji: '☕', label: 'Café' },
  { id: '4', emoji: '🎨', label: 'Studio' },
  { id: '5', emoji: '📚', label: 'Library' },
];

const SPACES = [
  {
    id: '1',
    name: 'Creative Hub Jakarta',
    location: 'Sudirman, Jakarta',
    price: 'Rp 150k/day',
    rating: '4.9',
    emoji: '🏙️',
  },
  {
    id: '2',
    name: 'Green Space Bali',
    location: 'Canggu, Bali',
    price: 'Rp 120k/day',
    rating: '4.8',
    emoji: '🌴',
  },
  {
    id: '3',
    name: 'Tech Lounge Bandung',
    location: 'Dago, Bandung',
    price: 'Rp 80k/day',
    rating: '4.7',
    emoji: '💻',
  },
  {
    id: '4',
    name: 'Urban Studio Surabaya',
    location: 'Tunjungan, Surabaya',
    price: 'Rp 100k/day',
    rating: '4.6',
    emoji: '🎯',
  },
];

export default function ExploreScreen() {
  return (
    <SafeAreaView className="flex-1 bg-surface-900">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="px-6 pt-4 pb-2">
          <Text className="text-white text-2xl font-bold">Explore</Text>
          <Text className="text-surface-300 text-sm mt-1">Find your ideal workspace</Text>
        </View>

        {/* Search Bar */}
        <View className="px-6 my-4">
          <Pressable className="bg-surface-700 rounded-2xl px-4 py-3.5 flex-row items-center gap-3 active:bg-surface-600">
            <Text className="text-lg">🔍</Text>
            <Text className="text-surface-400 text-sm flex-1">Search spaces, locations...</Text>
            <View className="bg-primary-600 rounded-lg px-2.5 py-1">
              <Text className="text-white text-xs font-medium">Filter</Text>
            </View>
          </Pressable>
        </View>

        {/* Categories */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="px-6 mb-6">
          <View className="flex-row gap-2.5">
            {CATEGORIES.map((cat) => (
              <Pressable
                key={cat.id}
                className={`rounded-full px-4 py-2.5 flex-row items-center gap-2 ${
                  cat.active
                    ? 'bg-primary-600'
                    : 'bg-surface-700'
                }`}
              >
                <Text className="text-base">{cat.emoji}</Text>
                <Text
                  className={`text-sm font-medium ${
                    cat.active ? 'text-white' : 'text-surface-200'
                  }`}
                >
                  {cat.label}
                </Text>
              </Pressable>
            ))}
          </View>
        </ScrollView>

        {/* Popular Spaces */}
        <View className="px-6 mb-4">
          <View className="flex-row items-center justify-between mb-4">
            <Text className="text-white font-semibold text-base">Popular Spaces</Text>
            <Pressable>
              <Text className="text-primary-400 text-sm font-medium">See All</Text>
            </Pressable>
          </View>

          <View className="gap-3">
            {SPACES.map((space) => (
              <Pressable
                key={space.id}
                className="bg-surface-800 rounded-2xl p-4 flex-row items-center gap-4 active:bg-surface-700"
              >
                {/* Emoji Avatar */}
                <View className="w-14 h-14 rounded-xl bg-surface-700 items-center justify-center">
                  <Text className="text-2xl">{space.emoji}</Text>
                </View>

                {/* Info */}
                <View className="flex-1">
                  <Text className="text-white font-semibold text-sm">{space.name}</Text>
                  <Text className="text-surface-300 text-xs mt-0.5">📍 {space.location}</Text>
                  <View className="flex-row items-center gap-3 mt-1.5">
                    <Text className="text-primary-400 text-xs font-semibold">{space.price}</Text>
                    <View className="flex-row items-center gap-1">
                      <Text className="text-xs">⭐</Text>
                      <Text className="text-warning text-xs font-medium">{space.rating}</Text>
                    </View>
                  </View>
                </View>

                {/* Action */}
                <Pressable className="bg-primary-600/20 rounded-xl p-2.5 active:bg-primary-600/40">
                  <Text className="text-primary-400 text-xs font-semibold">Book</Text>
                </Pressable>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Bottom spacer */}
        <View className="h-6" />
      </ScrollView>
    </SafeAreaView>
  );
}
