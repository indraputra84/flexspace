import { View, Text, Pressable } from 'react-native';

type FeatureCardProps = {
  icon: string;
  title: string;
  description: string;
  color: string;
};

/**
 * A feature card component for showcasing app capabilities.
 * Uses Tailwind for styling with a subtle card design.
 */
export function FeatureCard({ icon, title, description, color }: FeatureCardProps) {
  return (
    <Pressable className="bg-surface-700 rounded-2xl p-4 flex-1 min-w-[140px] active:scale-95 transition-transform">
      <View className={`w-10 h-10 rounded-xl items-center justify-center mb-3 ${color}`}>
        <Text className="text-lg">{icon}</Text>
      </View>
      <Text className="text-white font-semibold text-sm mb-1">{title}</Text>
      <Text className="text-surface-300 text-xs leading-4">{description}</Text>
    </Pressable>
  );
}
