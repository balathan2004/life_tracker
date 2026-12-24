import { Activity } from "@/components/interfaces";
import { addDays, subDays } from "date-fns";
import { useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import { View } from "react-native";
import uuid from "react-native-uuid";

import ThemeInput from "@/components/elements/ThemeInput";
import { PrimaryButton } from "@/components/ui/buttons";
import { useAuth } from "@/redux/api/authSlice";
import DateTimePickerModal from "react-native-modal-datetime-picker";
import { useTheme } from "react-native-paper";
type Props = {};

const newActivity = () => {
  return {
    id: uuid.v4(),
    name: "",
    description: "",
    startTime: -1,
    endTime: -1,
  } as Activity;
};

const EditActivity = (props: Props) => {
  const { activityId } = useLocalSearchParams<{ activityId?: string }>();

  const { dailyLog } = useAuth();

  const [activity, setActivity] = useState<Activity | null>(null);

  const [showPicker, setShowPicker] = useState(false);

  const { colors } = useTheme();

  const onChange = (seletedTime: any) => {
    setShowPicker(false);
    if (seletedTime) {
      // updateDailylog({ [fieldKey]: seletedTime.getTime() });
    }
  };

  const handleCurrentTime = () => {
    const newTime = new Date();
    if (newTime) {
    }
  };

  const handleName = (text: string) => {
    setActivity((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        name: text,
      };
    });
  };

  const handleDesc = (text: string) => {
    setActivity((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        description: text,
      };
    });
  };

  useEffect(() => {
    if (!activityId) setActivity(newActivity());
    const activity =
      dailyLog.activities?.find((item) => item.id === activityId) ??
      newActivity();
    setActivity(activity);
  }, [activityId, dailyLog.activities]);

  return (
    <View
      style={{
        marginVertical: 8,
        paddingHorizontal: 24,
        paddingVertical: 16,
        borderRadius: 12,
      }}
    >
      <View style={{ gap: 8 }}>
        <ThemeInput
          value={activity?.name}
          onChangeText={handleName}
          label={"Activity Name"}
        />
        <ThemeInput
          value={activity?.description}
          onChangeText={handleDesc}
          label={"Description"}
        />
      </View>
      <View
        style={{
          flexDirection: "row",
          gap: 16,
          marginTop: 12,
        }}
      >
        <PrimaryButton
          style={{
            flex: 1,
            borderRadius: 10,
          }}
          onPress={handleCurrentTime}
        >
          Current
        </PrimaryButton>

        <PrimaryButton
          style={{
            flex: 1,
            borderRadius: 10,
            backgroundColor: "#5F606A",
          }}
          onPress={() => setShowPicker(true)}
        >
          Pick
        </PrimaryButton>

        {showPicker && (
          <DateTimePickerModal
            isVisible={showPicker}
            mode="datetime"
            date={new Date()}
            design="default"
            onConfirm={onChange}
            minimumDate={subDays(new Date(), 3)}
            maximumDate={addDays(new Date(), 2)}
            onCancel={() => {
              setShowPicker(false);
            }}
            is24Hour={false} // change to true if needed
          />
        )}
      </View>
    </View>
  );
};

export default EditActivity;
