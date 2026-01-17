import { Stack } from 'expo-router';

export default function Layout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Home' }} />
      <Stack.Screen name="BMI" options={{ title: 'BMI Calculator' }} />
      <Stack.Screen name="BMR" options={{ title: 'BMR Calculator' }} />
    </Stack>
  );
}
