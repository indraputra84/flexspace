import { useAuthStore } from "@/store/authStore";
import { useTransactionStore } from "@/store/transactionStore";
import { ChevronDown, Clock, MapPin, QrCode } from "lucide-react-native";
import React, { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  RefreshControl,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const filterTabs = ["All", "Active", "Past", "Cancelled"];

export default function BookingsScreen() {
  const { user } = useAuthStore();
  const { transactions, fetchUserTransactions, isLoading } =
    useTransactionStore();

  const [activeTab, setActiveTab] = useState("All");
  const [refreshing, setRefreshing] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All Units");
  const [showCategoryMenu, setShowCategoryMenu] = useState(false);
  const categoryOptions = [
    "All Units",
    "Meeting Rooms",
    "Office Spaces",
    "Full-Day Pass",
  ];

  const loadTransactions = useCallback(async () => {
    if (user?.id) {
      await fetchUserTransactions(user.id);
    }
  }, [user, fetchUserTransactions]);

  useEffect(() => {
    loadTransactions();
  }, [loadTransactions]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await loadTransactions();
    setRefreshing(false);
  }, [loadTransactions]);

  const filteredBookings = transactions.filter((booking) => {
    // Tab Filter
    if (
      activeTab !== "All" &&
      booking.status.toLowerCase() !== activeTab.toLowerCase()
    ) {
      return false;
    }

    // Category Filter
    if (activeCategory !== "All Units") {
      const isRoom = !!booking.roomId;

      if (activeCategory === "Meeting Rooms") {
        if (!isRoom) return false;
      } else if (activeCategory === "Office Spaces") {
        if (isRoom) return false;
        if (booking.building?.category === "Full-Day Pass") return false;
      } else if (activeCategory === "Full-Day Pass") {
        if (isRoom) return false;
        if (booking.building?.category !== "Full-Day Pass") return false;
      }
    }

    return true;
  });

  return (
    <View className="flex-1 bg-[#FAFAFA] pt-12">
      {/* Header */}
      <View className="px-6 py-4 bg-white border-b border-gray-100">
        <Text className="text-xl font-bold text-center text-gray-900 mt-2">
          My Bookings
        </Text>
      </View>

      {/* Tabs */}
      <View className="bg-white flex-row border-b border-gray-100">
        {filterTabs.map((tab) => (
          <TouchableOpacity
            key={tab}
            onPress={() => setActiveTab(tab)}
            className="flex-1 items-center py-4 relative"
          >
            <Text
              className={`font-semibold ${activeTab === tab ? "text-black" : "text-gray-400"}`}
            >
              {tab}
            </Text>
            {activeTab === tab && (
              <View className="absolute bottom-0 w-8 h-1 bg-black rounded-t-full" />
            )}
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#000"
          />
        }
      >
        {/* Title and Filter */}
        <View className="flex-row items-center justify-between mb-6 z-50">
          <Text className="text-xl font-bold text-gray-900">
            {activeTab === "All" ? "All" : activeTab} Bookings
          </Text>
          <View className="relative">
            <TouchableOpacity
              onPress={() => setShowCategoryMenu(!showCategoryMenu)}
              className="flex-row items-center bg-white px-3 py-1.5 rounded-lg border border-gray-200"
            >
              <Text className="text-gray-700 text-sm font-medium mr-2">
                {activeCategory}
              </Text>
              <ChevronDown size={16} color="#374151" />
            </TouchableOpacity>

            {showCategoryMenu && (
              <View className="absolute top-10 right-0 bg-white shadow-md rounded-xl border border-gray-100 overflow-hidden w-40 z-50">
                {categoryOptions.map((option) => (
                  <TouchableOpacity
                    key={option}
                    onPress={() => {
                      setActiveCategory(option);
                      setShowCategoryMenu(false);
                    }}
                    className={`px-4 py-3 border-b border-gray-50 ${activeCategory === option ? "bg-gray-50" : ""}`}
                  >
                    <Text
                      className={`text-sm ${activeCategory === option ? "font-bold text-black" : "text-gray-600"}`}
                    >
                      {option}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>
        </View>

        {/* Loading State */}
        {isLoading && (
          <View className="py-10 items-center justify-center">
            <ActivityIndicator size="large" color="#000" />
          </View>
        )}

        {/* Empty State */}
        {!isLoading && filteredBookings.length === 0 && (
          <View className="py-10 items-center justify-center">
            <Text className="text-gray-400 text-sm font-medium">
              No bookings found.
            </Text>
          </View>
        )}

        {/* Cards */}
        {!isLoading &&
          filteredBookings.map((booking) => {
            const isRoom = !!booking.roomId;
            const name = isRoom ? booking.room?.name : booking.building?.name;
            const location = isRoom
              ? booking.room?.building?.location || "FlexSpace Riyadh North"
              : booking.building?.location || "FlexSpace Riyadh North";
            const image = isRoom
              ? booking.room?.images?.[0]
              : booking.building?.images?.[0];

            const startDate = new Date(booking.startDate);
            const endDate = new Date(booking.endDate);
            let dateStr = startDate.toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            });
            let timeStr = `${startDate.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: false })} - ${endDate.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: false })}`;

            if (booking.type === "inquiry") {
              const endStr = endDate.toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              });
              dateStr = dateStr === endStr ? dateStr : `${dateStr} - ${endStr}`;
              timeStr = "";
            }

            return (
              <BookingCard
                key={booking.id}
                rawId={booking.id}
                status={booking.status}
                type={booking.type}
                roomName={name}
                location={location}
                bookingId={`#${booking.id.substring(0, 8).toUpperCase()}`}
                date={dateStr}
                time={isRoom ? timeStr : (booking.type === 'inquiry' ? '' : 'Full Day')}
                image={
                  image ||
                  "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop"
                }
              />
            );
          })}
      </ScrollView>
    </View>
  );
}

import { useRouter } from "expo-router";

// Subcomponents
function BookingCard({
  rawId,
  status,
  type,
  roomName,
  location,
  bookingId,
  date,
  time,
  image,
  paymentValidUntil,
}: any) {
  const router = useRouter();
  const isUnpaid = status === "unpaid" || !!paymentValidUntil;
  const isActive = status === "active";
  const isCancelled = status === "cancelled" || status === "canceled";
  const isInquiry = type === "inquiry";
  const isPast = status === "past";

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={() => router.push(`/booking/${rawId}` as never)}
      className="bg-white rounded-[24px] p-4 mb-4 overflow-hidden border border-gray-50"
    >
      {/* Top Section */}
      <View className="flex-row mb-4">
        <Image
          source={{ uri: image }}
          className="w-20 h-20 rounded-xl"
          resizeMode="cover"
        />
        <View className="ml-4 flex-1 justify-center">
          {/* Badge */}
          <View
            className={`self-start px-2 py-1 rounded-md mb-2 flex-row items-center ${
              isActive
                ? "bg-[#FFF9E6]"
                : isCancelled || isPast
                  ? "bg-gray-100"
                  : "bg-red-50"
            }`}
          >
            <View
              className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
                isActive
                  ? "bg-[#BFA100]"
                  : isCancelled || isPast
                    ? "bg-gray-400"
                    : "bg-red-500"
              }`}
            />
            <Text
              className={`text-[10px] font-bold uppercase tracking-wider ${
                isActive
                  ? "text-[#BFA100]"
                  : isCancelled || isPast
                    ? "text-gray-400"
                    : "text-red-500"
              }`}
            >
              {isInquiry
                ? "INQUIRY SENT"
                : isActive
                  ? "ACTIVE BOOKING"
                  : isCancelled || isPast
                    ? "INACTIVE BOOKING"
                    : "UNPAID BOOKING"}
            </Text>
          </View>

          <Text className="text-base font-bold text-gray-900 mb-1">
            {roomName || "Unknown Unit"}
          </Text>
          <View className="flex-row items-center">
            <MapPin size={12} color="#9CA3AF" />
            <Text className="text-gray-400 ml-1 text-xs">{location}</Text>
          </View>
        </View>
      </View>

      {/* Divider */}
      <View className="h-[1px] bg-gray-100 w-full mb-4" />

      {/* Bottom Section */}
      <View className="flex-row items-end justify-between">
        <View>
          <Text className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">
            Booking ID
          </Text>
          <Text className="font-bold text-gray-900 mb-3">{bookingId}</Text>

          <Text className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">
            Date & Time
          </Text>
          <Text className="font-bold text-gray-900">
            {time ? `${date} | ${time}` : date}
          </Text>
        </View>

        {/* Action Button */}
        {isUnpaid ? (
          <TouchableOpacity className="bg-black px-4 py-3 rounded-xl items-center justify-center">
            <Text className="text-white font-bold text-sm">
              Complete Payment
            </Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            className={`w-[72px] h-[72px] rounded-2xl items-center justify-center ${isActive ? "bg-black" : "bg-gray-200"}`}
            disabled={!isActive}
            onPress={() => router.push(`/booking/${rawId}` as never)}
          >
            <QrCode
              size={28}
              color={isActive ? "#fff" : "#fff"}
              strokeWidth={1.5}
            />
            <Text className={`font-bold text-[10px] mt-1 text-white`}>
              Show QR
            </Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Unpaid Warning Bar */}
      {isUnpaid && paymentValidUntil && (
        <View className="mt-5 -mx-4 -mb-4 bg-red-50 px-4 py-3 flex-row items-center justify-between">
          <Text className="text-[10px] font-bold text-red-500 uppercase tracking-wider">
            Payment Valid Until
          </Text>
          <View className="flex-row items-center">
            <Clock size={12} color="#EF4444" className="mr-1" />
            <Text className="text-red-500 font-bold text-sm">
              {paymentValidUntil}
            </Text>
          </View>
        </View>
      )}
    </TouchableOpacity>
  );
}
