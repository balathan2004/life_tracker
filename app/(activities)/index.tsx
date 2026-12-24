import ActivityListItem from "@/components/activity_components/ActivityListItem";
import { Activity } from "@/components/interfaces";
import { PrimaryButton } from "@/components/ui/buttons";
import { useAuth } from "@/redux/api/authSlice";
import Entypo from "@expo/vector-icons/Entypo";
import { router } from "expo-router";
import React from "react";
import { FlatList, View } from "react-native";
import { Text, useTheme } from "react-native-paper";
type Props = {};

const ActivityListScreen = (props: Props) => {
  const { colors } = useTheme();
  const { dailyLog } = useAuth();

  const activities = dailyLog?.activities || [];

  const today = new Date();

  const at = (hour: number, minute = 0) => {
    const date = new Date(today);
    date.setHours(hour, minute, 0, 0);
    return date.getTime();
  };

  const dummyData: Activity[] = [
    {
      id: "activity-001",
      name: "Morning Walking",
      description: "Walked around the neighbourhood.",
      startTime: at(6, 30),
      endTime: at(7, 15),
    },
    {
      id: "activity-002",
      name: "Coding",
      description: "Worked on Life Tracker mobile application.",
      startTime: at(9, 0),
      endTime: at(11, 30),
    },
    {
      id: "activity-003",
      name: "Cycling",
      description: "Evening cycling session.",
      startTime: at(17, 0),
      endTime: at(17, 45),
    },
    {
      id: "activity-004",
      name: "Reading",
      description: "Read a programming book.",
      startTime: at(19, 0),
      endTime: at(19, 30),
    },
    {
      id: "activity-005",
      name: "Stretching",
      description: "",
      startTime: at(20, 30),
      endTime: at(20, 45),
    },
  ];

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <FlatList
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 16 }}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              paddingBottom: 12,
              paddingTop: 8,
            }}
          >
            <View style={{ gap: 8 }}>
              <Text variant="bodyMedium">{"Today's Activity"}</Text>
              <Text>{dailyLog?.date || 0}</Text>
            </View>
            <Entypo name="bar-graph" size={24} color={colors.onPrimary} />
          </View>
        }
        ItemSeparatorComponent={() => <View style={{ height: 12 }}></View>}
        renderItem={({ item }) => (
          <ActivityListItem
            data={item}
            onPress={() => {
              router.push({
                pathname: "/(activities)/EditActivity",
                params: { activityId: item.id },
              });
            }}
          />
        )}
        data={dummyData}
      />
      <PrimaryButton
        onPress={() =>
          router.push({
            pathname: "/(activities)/EditActivity",
            params: { activityId: undefined },
          })
        }
      >
        Add New Activity
      </PrimaryButton>
    </View>
  );
};

export default ActivityListScreen;
