import { Stack } from "expo-router";

export default function ActivityLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: "Activity List",
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="EditActivity"
        options={{
          title: "Edit Activity",
          headerShown: false,
        }}
      />
    </Stack>
  );
}
