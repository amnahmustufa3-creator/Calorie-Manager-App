import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, {
  Defs,
  G,
  LinearGradient,
  Path,
  Stop,
  Text as SvgText,
} from 'react-native-svg';

export default function BMIResult() {
  const params = useLocalSearchParams();

  // ✅ Properly get values from previous screen
  const bmi = params.bmi ? Number(params.bmi) : 0;

  // ✅ Category logic (FIXED)
  let category = '';
  if (bmi < 18.5) category = 'Underweight';
  else if (bmi < 25) category = 'Normal';
  else if (bmi < 30) category = 'Overweight';
  else category = 'Obese';

  return (
    <View style={styles.container}>
      {/* GRAPH */}
      <View style={styles.graphContainer}>
        <Svg height="280" width="320" viewBox="-160 -130 320 260">
          <Defs>
            <LinearGradient id="grad" x1="0" y1="0" x2="1" y2="0">
              <Stop offset="0%" stopColor="#3498db" />
              <Stop offset="30%" stopColor="#2ecc71" />
              <Stop offset="60%" stopColor="#f1c40f" />
              <Stop offset="100%" stopColor="#e74c3c" />
            </LinearGradient>
          </Defs>

          <G>
            {/* Semi Circle */}
            <Path
              d="M -120 0 A 120 120 0 0 1 120 0"
              stroke="url(#grad)"
              strokeWidth="20"
              fill="none"
              strokeLinecap="round"
            />

            {/* RANGE LABELS */}
            <SvgText x="-125" y="22" fontSize="12" fill="#3498db" textAnchor="middle">
              Underweight
            </SvgText>

            <SvgText x="-45" y="-140" fontSize="12" fill="#2ecc71" textAnchor="middle">
              Normal
            </SvgText>

            <SvgText x="45" y="-140" fontSize="12" fill="#f1c40f" textAnchor="middle">
              Overweight
            </SvgText>

            <SvgText x="125" y="22" fontSize="12" fill="#e74c3c" textAnchor="middle">
              Obese
            </SvgText>
          </G>
        </Svg>
      </View>

      {/* RESULT */}
      <View style={styles.outputCard}>
        <Text style={styles.bmiValue}>BMI: {bmi.toFixed(1)}</Text>
        <Text style={styles.category}>{category}</Text>

        <Text style={styles.rangeTitle}>BMI Weight Ranges:</Text>

        <Text style={styles.ranges}>
          • Underweight: Less than 18.5{'\n'}
          • Normal: 18.5 – 24.9{'\n'}
          • Overweight: 25 – 29.9{'\n'}
          • Obesity: 30 and above
        </Text>

        <Text style={styles.info}>
          Your BMI falls in the <Text style={styles.bold}>{category}</Text> range.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f6fa',
    alignItems: 'center',
    padding: 20,
  },
  graphContainer: {
    marginTop: 25,
    alignItems: 'center',
  },
  outputCard: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 25,
    marginTop: 35,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10,
    elevation: 5,
  },
  bmiValue: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  category: {
    fontSize: 22,
    fontWeight: '600',
    color: '#34495e',
    marginVertical: 8,
  },
  rangeTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 10,
    color: '#2c3e50',
  },
  ranges: {
    fontSize: 14,
    color: '#34495e',
    marginTop: 6,
    textAlign: 'left',
  },
  info: {
    fontSize: 14,
    textAlign: 'center',
    color: '#7f8c8d',
    marginTop: 10,
  },
  bold: {
    fontWeight: '600',
  },
});
