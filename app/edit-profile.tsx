import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView, ActivityIndicator } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ChevronLeft } from 'lucide-react-native';
import { useAuthStore } from '../store/authStore';

export default function EditProfileScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const { user, updateProfile, isLoading } = useAuthStore();
  const [saving, setSaving] = useState(false);
  
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    location: user?.location || '',
    preferredLanguage: user?.preferredLanguage || 'English'
  });

  const handleSave = async () => {
    setSaving(true);
    const success = await updateProfile(form);
    setSaving(false);
    
    if (success) {
      router.back();
    } else {
      alert('Failed to save profile');
    }
  };

  if (isLoading && !user) {
    return (
      <View className="flex-1 justify-center items-center bg-white">
        <ActivityIndicator size="large" color="#000" />
      </View>
    );
  }

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
      className="flex-1 bg-white"
    >
      <View className="flex-row items-center px-5 pb-4 border-b border-gray-100" style={{ paddingTop: Math.max(insets.top + 10, 20) }}>
        <TouchableOpacity onPress={() => router.back()} className="p-2 -ml-2 rounded-full active:bg-gray-100">
          <ChevronLeft size={24} color="#000" />
        </TouchableOpacity>
        <Text className="text-black text-lg font-bold ml-2">Edit Profile</Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 20 }} bounces={false}>
        
        <View className="mb-5">
          <Text className="text-gray-500 text-xs font-semibold mb-2">Full Name</Text>
          <TextInput
            className="w-full bg-[#F6F7F9] rounded-xl px-4 py-3.5 text-black font-inter outline-none"
            style={Platform.OS === 'web' ? { outlineStyle: 'none' } as any : {}}
            value={form.name}
            onChangeText={(text) => setForm({ ...form, name: text })}
            placeholder="John Doe"
            placeholderTextColor="#A1A6AB"
          />
        </View>

        <View className="mb-5">
          <Text className="text-gray-500 text-xs font-semibold mb-2">Email Address</Text>
          <TextInput
            className="w-full bg-[#F6F7F9] rounded-xl px-4 py-3.5 text-black font-inter outline-none"
            style={Platform.OS === 'web' ? { outlineStyle: 'none' } as any : {}}
            value={form.email}
            onChangeText={(text) => setForm({ ...form, email: text })}
            placeholder="john@example.com"
            placeholderTextColor="#A1A6AB"
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        <View className="mb-5">
          <Text className="text-gray-500 text-xs font-semibold mb-2">Location</Text>
          <TextInput
            className="w-full bg-[#F6F7F9] rounded-xl px-4 py-3.5 text-black font-inter outline-none"
            style={Platform.OS === 'web' ? { outlineStyle: 'none' } as any : {}}
            value={form.location}
            onChangeText={(text) => setForm({ ...form, location: text })}
            placeholder="London, UK"
            placeholderTextColor="#A1A6AB"
          />
        </View>

        <View className="mb-8">
          <Text className="text-gray-500 text-xs font-semibold mb-2">Preferred Language</Text>
          <TextInput
            className="w-full bg-[#F6F7F9] rounded-xl px-4 py-3.5 text-black font-inter outline-none"
            style={Platform.OS === 'web' ? { outlineStyle: 'none' } as any : {}}
            value={form.preferredLanguage}
            onChangeText={(text) => setForm({ ...form, preferredLanguage: text })}
            placeholder="English"
            placeholderTextColor="#A1A6AB"
          />
        </View>

        <TouchableOpacity
          onPress={handleSave}
          disabled={saving}
          className="w-full bg-black rounded-[14px] py-4 flex-row items-center justify-center"
          activeOpacity={0.8}
        >
          <Text className="text-white text-base font-bold">{saving ? 'Saving...' : 'Save Changes'}</Text>
        </TouchableOpacity>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}
