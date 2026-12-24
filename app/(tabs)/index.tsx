import {
  ActivityCard,
  FoodIconsCard,
  JournalCard,
  WellnessCard,
} from "@/components/home_components/homeSummaryCards";
import MoodCard from "@/components/home_components/MoodCard";
import QuoteBar from "@/components/home_components/QuoteBar";
import TimeCard from "@/components/home_components/TimeCard";
import { PrimaryButton } from "@/components/ui/buttons";
import { CenterText } from "@/components/ui/TextElements";
import { useAuth } from "@/redux/api/authSlice";
import { useUpdateMutation } from "@/redux/api/crudApi";
import NotificationManager from "@/utils/NotificationManager";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { isBefore, parseISO, startOfDay } from "date-fns";
import { ScrollView, View } from "react-native";
import { useTheme } from "react-native-paper";
import Toast from "react-native-toast-message";

export default function Home() {
  const { dailyLog, user, resetDailylog } = useAuth();
  const { colors } = useTheme();

  const [updateDoc] = useUpdateMutation();

  const handleSubmit = async () => {
    if (!user || !dailyLog) {
      return;
    }

    const res = await updateDoc({
      data: dailyLog,
    }).unwrap();
    Toast.show({
      type: "success",
      text1: res.message,
    });
  };

  const dayCompare = () => {
    if (!dailyLog?.date) return false;

    const savedDate = startOfDay(parseISO(dailyLog.date));
    const today = startOfDay(new Date());

    return isBefore(savedDate, today);
  };

  const handleDateChange = async () => {
    await handleSubmit();
    resetDailylog();
  };

  const createNewDoc = () => {
    resetDailylog();
  };

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      style={{
        backgroundColor: colors.background,
      }}
    >
      <NotificationManager />
      <View
        style={{
          margin: 16,
          flex: 1,
        }}
      >
        <CenterText variant="bodyMedium" style={{ marginVertical: 8 }}>
          {dailyLog?.date}
        </CenterText>
        <QuoteBar />
        <View
          style={{
            gap: 16,
          }}
        >
          <TimeCard
            icon={(color) => (
              <FontAwesome name="sun-o" size={28} color={color} />
            )}
            label="Wake Up time"
            fieldKey="wakeUpTime"
          />
          <TimeCard
            icon={(color) => (
              <FontAwesome name="moon-o" size={28} color={color} />
            )}
            label="Sleep Time"
            fieldKey="sleepTime"
          />

          <FoodIconsCard />
          <JournalCard />

          <WellnessCard />

          <ActivityCard />

          <MoodCard />

          <View
            style={{
              gap: 16,
              marginVertical: 12,
            }}
          >
            <PrimaryButton onPress={handleSubmit}>Submit</PrimaryButton>
            {dayCompare() && (
              <>
                <PrimaryButton
                  style={{
                    backgroundColor: "#5F606A",
                  }}
                  onPress={handleDateChange}
                >
                  Save and create
                </PrimaryButton>
                <PrimaryButton onPress={createNewDoc}>
                  Start new day
                </PrimaryButton>
              </>
            )}
          </View>
        </View>
      </View>
    </ScrollView>
  );
}
