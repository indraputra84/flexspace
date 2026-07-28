import { View, Text, Pressable } from 'react-native';
import { Link } from 'expo-router';

/**
 * Modal screen example using Tailwind CSS.
 */
export default function ModalScreen() {
  return (
    <View className="flex-1 bg-surface-800 items-center justify-center px-6">
      <View className="bg-surface-700 rounded-3xl p-8 items-center w-full max-w-sm">
        <Text className="text-4xl mb-4">🎉</Text>
        <Text className="text-white text-xl font-bold mb-2">Modal Screen</Text>
        <Text className="text-surface-300 text-sm text-center mb-6 leading-5">
          This is a modal screen. You can use it for quick actions, confirmations, or forms.
        </Text>
        <Link href="/" dismissTo asChild>
          <Pressable className="bg-primary-600 rounded-xl py-3 px-8 active:bg-primary-700">
            <Text className="text-white font-semibold text-sm">Back to Home</Text>
          </Pressable>
        </Link>
      </View>
    </View>
  );
}
