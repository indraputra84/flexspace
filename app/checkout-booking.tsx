import React, { useState } from 'react';
import { 
  View, 
  Text, 
  Image, 
  ScrollView, 
  TouchableOpacity, 
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Modal,
  FlatList
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { 
  ChevronLeft, 
  MapPin, 
  ChevronDown, 
  Calendar as CalendarIcon,
  Check,
  X
} from 'lucide-react-native';
import { Stack, useRouter, useLocalSearchParams } from 'expo-router';
import { Calendar } from 'react-native-calendars';
import { useBuildingStore } from '@/store/buildingStore';
import { useAuthStore } from '@/store/authStore';
import api from '@/lib/api';

const requestTypeOptions = [
  "Request more information",
  "Schedule a workspace tour",
  "Discuss pricing and contract",
  "Check future availability"
];

export default function CheckoutBooking() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams();

  const { currentBuilding } = useBuildingStore();
  const { user } = useAuthStore();
  
  const [useMyInfo, setUseMyInfo] = useState(!!user);

  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form States
  const [requestType, setRequestType] = useState('');
  const [moveInDate, setMoveInDate] = useState(new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().split('T')[0]);
  const [tourDate, setTourDate] = useState(new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().split('T')[0]);
  const [companyName, setCompanyName] = useState('');
  const [employeeCount, setEmployeeCount] = useState('');
  const [additionalNotes, setAdditionalNotes] = useState('');

  React.useEffect(() => {
    if (useMyInfo && user) {
      setFullName(user.name || '');
      setPhoneNumber(user.phoneNumber || '');
    } else {
      setFullName('');
      setPhoneNumber('');
    }
  }, [useMyInfo, user]);

  // Modal States
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [showCalendarModal, setShowCalendarModal] = useState(false);
  const [activeDateField, setActiveDateField] = useState<'moveIn' | 'tour' | null>(null);

  const handleDateSelect = (day: any) => {
    if (activeDateField === 'moveIn') setMoveInDate(day.dateString);
    if (activeDateField === 'tour') setTourDate(day.dateString);
    setShowCalendarModal(false);
    setActiveDateField(null);
  };

  const openCalendar = (field: 'moveIn' | 'tour') => {
    setActiveDateField(field);
    setShowCalendarModal(true);
  };

  const handleCompleteBooking = async () => {
    if (!user) return;
    setIsSubmitting(true);
    
    // For Office Spaces, we'll assume a 1 month period from moveInDate if present, or today if not.
    const startDate = moveInDate ? new Date(moveInDate) : new Date();
    let endDate = new Date(startDate);
    endDate.setMonth(startDate.getMonth() + 1);

    const price = currentBuilding?.pricePerMonth || (currentBuilding?.pricePerDay ? currentBuilding.pricePerDay * 30 : 10000);

    try {
      await api.post('/transactions', {
        userId: user.id,
        buildingId: currentBuilding?.id,
        startDate: startDate.toISOString(),
        endDate: endDate.toISOString(),
        totalPrice: price,
        type: 'inquiry',
        companyName,
        employeeCount,
        requestType,
        additionalNotes
      });
      router.push('/booking-confirmed' as never);
    } catch (err) {
      console.error("Booking error:", err);
      alert("Failed to complete booking. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <View className="flex-1 bg-[#F8F9FA]" style={{ paddingTop: insets.top }}>
      <Stack.Screen options={{ headerShown: false }} />
      
      {/* Header */}
      <View className="flex-row items-center px-4 py-4 bg-[#F8F9FA] z-10">
        <TouchableOpacity 
          onPress={() => router.back()} 
          className="w-10 h-10 items-center justify-center -ml-2"
        >
          <ChevronLeft size={24} color="#000" />
        </TouchableOpacity>
        <Text className="flex-1 text-center text-lg font-bold text-gray-900 pr-8">
          Checkout Booking
        </Text>
      </View>

      <KeyboardAvoidingView 
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1"
      >
        <ScrollView className="flex-1" showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
          
          <View className="px-4 mt-2">
            
            {/* Room Details Card */}
            <Text className="text-base font-bold text-gray-900 mb-3 ml-1">Room Details</Text>
            <View className="bg-white p-4 rounded-2xl shadow-sm mb-6 flex-row">
              <Image 
                source={{ uri: currentBuilding?.images?.[0] || 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop' }} 
                className="w-24 h-24 rounded-xl"
                resizeMode="cover"
              />
              <View className="ml-4 flex-1 justify-between py-1">
                <View>
                  <View className="bg-gray-100 self-start px-2 py-1 rounded-md mb-1.5">
                    <Text className="text-[10px] font-bold text-gray-700 uppercase tracking-wider">Office Space</Text>
                  </View>
                  <Text className="text-base font-bold text-gray-900 mb-1">{currentBuilding?.name || 'Private Office A01'}</Text>
                  <View className="flex-row items-center mb-1">
                    <MapPin size={12} color="#9CA3AF" />
                    <Text className="text-gray-400 ml-1 text-xs">{currentBuilding?.location || 'FlexSpace Riyadh North, Floor 3'}</Text>
                  </View>
                </View>
                <Text className="text-[#BFA100] font-bold">SAR {currentBuilding?.pricePerMonth || (currentBuilding?.pricePerDay ? currentBuilding.pricePerDay * 30 : 10000)} / Month</Text>
              </View>
            </View>

            {/* Booking Details Card */}
            <View className="bg-white p-5 rounded-2xl shadow-sm mb-6">
              
              {/* Header */}
              <View className="flex-row items-center justify-between mb-6">
                <Text className="text-lg font-bold text-gray-900">Booking Details</Text>
                
                {/* Custom Checkbox */}
                <TouchableOpacity 
                  activeOpacity={0.7}
                  onPress={() => setUseMyInfo(!useMyInfo)}
                  className="flex-row items-center"
                >
                  <View className={`w-5 h-5 rounded border ${useMyInfo ? 'bg-gray-800 border-gray-800' : 'bg-gray-100 border-gray-200'} items-center justify-center mr-2`}>
                    {useMyInfo && <Check size={14} color="#fff" />}
                  </View>
                  <Text className="text-sm text-gray-500 text-xs">Use My Information</Text>
                </TouchableOpacity>
              </View>

              {/* Form Fields */}
              <CustomInput 
                label="Full Name" 
                required 
                placeholder="Enter here" 
                value={fullName}
                onChangeText={setFullName}
              />
              
              <CustomInput 
                label="Phone Number" 
                required 
                placeholder="Enter here" 
                keyboardType="phone-pad" 
                value={phoneNumber}
                onChangeText={setPhoneNumber}
              />
              
              <CustomInput 
                label="Company Name" 
                placeholder="Enter here" 
                value={companyName}
                onChangeText={setCompanyName}
              />
              
              <CustomInput 
                label="Employee Count" 
                required 
                placeholder="Enter here" 
                keyboardType="numeric" 
                value={employeeCount}
                onChangeText={setEmployeeCount}
              />
              
              <CustomInput 
                label="Request Type" 
                required 
                placeholder="Enter here" 
                value={requestType}
                icon={<ChevronDown size={20} color="#000" />}
                isDropdown
                onPress={() => setShowRequestModal(true)}
              />
              
              <CustomInput 
                label="Preferred Move-in Period" 
                placeholder="Select here" 
                value={moveInDate}
                icon={<CalendarIcon size={20} color="#9CA3AF" />}
                isDropdown
                onPress={() => openCalendar('moveIn')}
              />
              
              <CustomInput 
                label="Preferred Tour Date" 
                placeholder="Select here" 
                value={tourDate}
                icon={<CalendarIcon size={20} color="#9CA3AF" />}
                isDropdown
                onPress={() => openCalendar('tour')}
              />
              
              <CustomInput 
                label="Additional notes" 
                placeholder="Enter here" 
                multiline 
                value={additionalNotes}
                onChangeText={setAdditionalNotes}
              />

            </View>

          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Bottom Navigation */}
      <View 
        className="absolute bottom-0 left-0 right-0 bg-white px-6 py-4 border-t border-gray-100"
        style={{ paddingBottom: Math.max(insets.bottom, 16) }}
      >
        <TouchableOpacity 
          onPress={handleCompleteBooking}
          disabled={isSubmitting}
          className={`w-full py-4 rounded-xl items-center justify-center ${isSubmitting ? 'bg-gray-400' : 'bg-black'}`}
        >
          <Text className="text-white font-bold text-base">{isSubmitting ? 'Processing...' : 'Complete Booking'}</Text>
        </TouchableOpacity>
      </View>

      {/* Request Type Modal */}
      <Modal visible={showRequestModal} transparent animationType="fade">
        <View className="flex-1 bg-black/50 justify-end">
          <View className="bg-white rounded-t-3xl p-6 pb-10">
            <View className="flex-row justify-between items-center mb-6">
              <Text className="text-xl font-bold text-gray-900">Select Request Type</Text>
              <TouchableOpacity onPress={() => setShowRequestModal(false)}>
                <X size={24} color="#000" />
              </TouchableOpacity>
            </View>
            
            <FlatList 
              data={requestTypeOptions}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <TouchableOpacity 
                  className="py-4 border-b border-gray-100 flex-row items-center justify-between"
                  onPress={() => {
                    setRequestType(item);
                    setShowRequestModal(false);
                  }}
                >
                  <Text className={`text-base ${requestType === item ? 'text-[#BFA100] font-bold' : 'text-gray-700'}`}>
                    {item}
                  </Text>
                  {requestType === item && <Check size={20} color="#BFA100" />}
                </TouchableOpacity>
              )}
            />
          </View>
        </View>
      </Modal>

      {/* Calendar Modal */}
      <Modal visible={showCalendarModal} transparent animationType="fade">
        <View className="flex-1 bg-black/50 justify-center px-4">
          <View className="bg-white rounded-3xl p-4">
            <View className="flex-row justify-between items-center mb-4 px-2">
              <Text className="text-lg font-bold text-gray-900">
                {activeDateField === 'moveIn' ? 'Select Move-in Date' : 'Select Tour Date'}
              </Text>
              <TouchableOpacity onPress={() => setShowCalendarModal(false)}>
                <X size={24} color="#000" />
              </TouchableOpacity>
            </View>
            <Calendar
              minDate={new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().split('T')[0]}
              onDayPress={handleDateSelect}
              markedDates={{
                [(activeDateField === 'moveIn' ? moveInDate : tourDate)]: { selected: true, selectedColor: '#BFA100' }
              }}
              theme={{
                todayTextColor: '#BFA100',
                arrowColor: '#000',
              }}
            />
          </View>
        </View>
      </Modal>

    </View>
  );
}

// Subcomponents
function CustomInput({ label, required, placeholder, value, onChangeText, icon, multiline, keyboardType, isDropdown, onPress }: any) {
  const [isFocused, React_useState] = React.useState(false);

  return (
    <View className="mb-3">
      <Text className="text-gray-600 text-sm mb-1.5">
        {label}{required && <Text className="text-red-500">*</Text>}
      </Text>
      
      {isDropdown ? (
        <TouchableOpacity 
          activeOpacity={0.7}
          onPress={onPress}
          className="bg-[#F8F9FA] rounded-xl px-4 py-3.5 flex-row items-center border border-transparent"
        >
          <Text className={`flex-1 text-sm ${value ? 'text-[#151C27]' : 'text-[#d1d5db]'}`}>
            {value || placeholder}
          </Text>
          {icon}
        </TouchableOpacity>
      ) : (
        <View className={`bg-[#F8F9FA] rounded-xl px-4 flex-row items-center border ${isFocused ? 'border-black' : 'border-transparent'} ${multiline ? 'py-3 h-24 items-start' : 'py-3.5'}`}>
          <TextInput
            placeholder={placeholder}
            placeholderTextColor="#d1d5db"
            value={value}
            onChangeText={onChangeText}
            onFocus={() => React_useState(true)}
            onBlur={() => React_useState(false)}
            className="flex-1 text-[#151C27] text-sm outline-none"
            style={Platform.OS === 'web' ? { outlineStyle: 'none' } as any : {}}
            multiline={multiline}
            keyboardType={keyboardType}
            textAlignVertical={multiline ? 'top' : 'center'}
          />
          {icon && <View className="ml-2">{icon}</View>}
        </View>
      )}
    </View>
  );
}
