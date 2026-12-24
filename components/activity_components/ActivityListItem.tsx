import { useAuth } from "@/redux/api/authSlice";
import Feather from "@expo/vector-icons/Feather";
import { format } from "date-fns";
import React from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { Text, useTheme } from "react-native-paper";
import { Activity } from "../interfaces";

type Props = {
  data: Activity;
  onPress: () => void;
};

const formatDuration = (minutes: number): string => {
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  if (hours === 0) return `${minutes} mins`;
  if (remainingMinutes === 0) return `${hours} hr`;

  return `${hours} hr ${remainingMinutes} mins`;
};

const ActivityListItem = ({ data, onPress }: Props) => {
  const { colors } = useTheme();

  const { dailyLog } = useAuth();

  const duration = (data.endTime - data.startTime) / 60000; // minutes

  const startHour = format(data.startTime, "hh:mm a");
  const endHour = format(data.endTime, "hh:mm a");

  return (
    <View
      style={[styles.container, { backgroundColor: colors.primaryContainer }]}
    >
      <View style={styles.left}>
        <Feather name="clock" size={22} color={colors.primary} />
      </View>
      <View style={styles.content}>
        <View style={styles.top_content}>
          <View style={styles.top_inner}>
            <Text variant="bodySmall" style={{ color: colors.onSurface }}>
              {data.name}
            </Text>
            {data.description && (
              <Text
                variant="labelLarge"
                style={{ color: colors.onSurfaceVariant }}
              >
                {data.description}
              </Text>
            )}
          </View>
          <Pressable onPress={onPress}>
            <Feather name="edit" size={22} color={colors.onSurfaceVariant} />
          </Pressable>
        </View>

        <View style={styles.bottom_content}>
          <Text variant="labelMedium" style={{ color: colors.onSurface }}>
            {startHour} - {endHour}
          </Text>

          <Text
            variant="labelSmall"
            style={{ color: colors.onSecondaryContainer }}
          >
            {formatDuration(duration)}
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 12,
    borderRadius: 12,
  },
  left: {
    padding: 12,
  },
  content: {
    // alignItems: "center",
    justifyContent: "center",
    gap: 8,
    flex: 1,
  },

  top_content: { flexDirection: "row", justifyContent: "space-between" },
  top_inner: {
    flexShrink: 1,
  },
  bottom_content: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
});

export default ActivityListItem;
