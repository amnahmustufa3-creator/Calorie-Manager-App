import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function DailyCaloriePlan() {
  const params = useLocalSearchParams();
  const bmr = Number(params.bmr) || 1600; // same BMR passed from previous page

  // Simple fixed distribution of BMR into meals
  const breakfast = Math.round(bmr * 0.25);
  const lunch = Math.round(bmr * 0.35);
  const dinner = Math.round(bmr * 0.30);
  const snacks = Math.round(bmr * 0.10);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Daily Calorie Plan</Text>
      <Text style={styles.bmrValue}>Total BMR: {bmr} kcal/day</Text>

      <View style={styles.mealCard}>
        <Text style={styles.mealTitle}>🍳 Breakfast</Text>
        <Text style={styles.mealValue}>{breakfast} kcal</Text>
      </View>

      <View style={styles.mealCard}>
        <Text style={styles.mealTitle}>🥗 Lunch</Text>
        <Text style={styles.mealValue}>{lunch} kcal</Text>
      </View>

      <View style={styles.mealCard}>
        <Text style={styles.mealTitle}>🍲 Dinner</Text>
        <Text style={styles.mealValue}>{dinner} kcal</Text>
      </View>

      <View style={styles.mealCard}>
        <Text style={styles.mealTitle}>🍎 Snacks</Text>
        <Text style={styles.mealValue}>{snacks} kcal</Text>
      </View>

      <Text style={styles.info}>
        This plan divides your total BMR into meals for the day.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: '#f5f6fa' },
  title: { fontSize: 24, fontWeight: '700', textAlign: 'center', color: '#2c3e50', marginBottom: 10 },
  bmrValue: { fontSize: 20, fontWeight: '600', color: '#44bd32', textAlign: 'center', marginBottom: 20 },
  mealCard: { backgroundColor: '#fff', borderRadius: 20, padding: 20, marginBottom: 12, flexDirection: 'row', justifyContent: 'space-between', elevation: 3 },
  mealTitle: { fontSize: 16, fontWeight: '600', color: '#2c3e50' },
  mealValue: { fontSize: 16, fontWeight: '600', color: '#44bd32' },
  info: { marginTop: 20, fontSize: 14, color: '#7f8c8d', textAlign: 'center', marginBottom: 40 },
});
