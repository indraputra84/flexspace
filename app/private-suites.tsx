import { PrivateSuiteCard } from '@/components/home';
import { useRouter } from 'expo-router';
import { ChevronDown, ChevronLeft, Navigation, Users } from 'lucide-react-native';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function PrivateSuitesScreen() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-[#F5F5F5]" style={{ backgroundColor: '#F5F5F5' }} edges={['top']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        {/* Header */}
        <View className="px-5 pt-4 pb-2">
          <Pressable
            onPress={() => router.back()}
            className="w-10 h-10 rounded-full bg-gray-200 items-center justify-center mb-4 active:bg-gray-300"
          >
            <ChevronLeft color="#374151" size={20} />
          </Pressable>

          <Text className="text-[#151C27] text-2xl font-bold mb-1">Private Suites</Text>
          <Text className="text-[#444748] text-sm mb-6">42 exclusive offices available in your area</Text>
        </View>

        {/* Filter Card */}
        <View className="bg-white mx-5 rounded-3xl p-5 shadow-sm shadow-black/5 mb-6 z-10">
          {/* Location */}
          <View className="mb-4">
            <Text className="text-[11px] text-gray-500 font-bold mb-2">Location</Text>
            <View className="flex-row items-center bg-gray-50/50 p-3 rounded-xl border border-gray-100">
              <Navigation color="#9ca3af" size={18} />
              <Text className="ml-3 text-gray-600 text-sm flex-1">London, United Kingdom</Text>
            </View>
          </View>

          {/* Team Capacity */}
          <View className="mb-6">
            <Text className="text-[11px] text-gray-500 font-bold mb-2">Team Capacity</Text>
            <View className="flex-row items-center bg-gray-50/50 p-3 rounded-xl border border-gray-100">
              <Users color="#9ca3af" size={18} />
              <Text className="ml-3 text-gray-600 text-sm flex-1">London, United Kingdom</Text>
              <ChevronDown color="#9ca3af" size={16} />
            </View>
          </View>

          {/* Filter Button */}
          <Pressable className="bg-gold w-full rounded-xl py-3.5 items-center active:bg-gold-hover">
            <Text className="text-white font-bold text-sm">Filter Results</Text>
          </Pressable>
        </View>

        {/* List of Suites */}
        <View className="px-5">
          <PrivateSuiteCard hideHeader={true} />
          {/* <PrivateSuiteCard hideHeader={true} />
          <PrivateSuiteCard hideHeader={true} /> */}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
