import { View, Text, Pressable } from 'react-native';

type QuickActionProps = {
  icon: string;
  label: string;
  onPress?: () => void;
};

/**
 * Quick action pill button for the home screen.
 */
export function QuickAction({ icon, label, onPress }: QuickActionProps) {
  return (
    <Pressable
      onPress={onPress}
      className="bg-surface-700 rounded-full px-4 py-2.5 flex-row items-center gap-2 active:bg-surface-600"
    >
      <Text className="text-base">{icon}</Text>
      <Text className="text-surface-100 text-sm font-medium">{label}</Text>
    </Pressable>
  );
}
