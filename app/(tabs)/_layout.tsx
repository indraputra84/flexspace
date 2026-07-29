import { Tabs } from 'expo-router';
import React from 'react';
import { Home, Calendar, User, Compass } from 'lucide-react-native';
import { HapticTab } from '@/components/ui/haptic-tab';

/**
 * Tab navigator layout for FlexSpace.
 * Three tabs: Homepage, My Bookings, My Account.
 */
export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#B5950B', // Gold
        tabBarInactiveTintColor: '#9ca3af', // Gray-400
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarStyle: {
          backgroundColor: '#ffffff',
          borderTopColor: '#f3f4f6', // Gray-100
          borderTopWidth: 1,
          height: 60,
          paddingBottom: 8,
          
        },
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '500',
        }
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Homepage',
          tabBarIcon: ({ color }) => <Home size={22} color={color} strokeWidth={2} />,
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Exploration',
          tabBarIcon: ({ color }) => <Compass size={22} color={color} strokeWidth={2} />,
        }}
      />
      <Tabs.Screen
        name="my-booking"
        options={{
          title: 'My Bookings',
          tabBarIcon: ({ color }) => <Calendar size={22} color={color} strokeWidth={2} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Account',
          tabBarIcon: ({ color }) => <User size={22} color={color} strokeWidth={2} />,
        }}
      />
    </Tabs>
  );
}
