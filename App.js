import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, Button, Alert, ScrollView } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { useState } from 'react';

export default function App() {
  // Store user answers
  const [answers, setAnswers] = useState(['', '', '']);

  // Correct answers for checking
  const correctAnswers = ['Cat', 'Dog', 'Rabbit'];

  // Handle picker changes
  const handleAnswerChange = (value, index) => {
    const newAnswers = [...answers];
    newAnswers[index] = value;
    setAnswers(newAnswers);
  };

  // Check answers on submit
  const handleSubmit = () => {
    let score = 0;
    answers.forEach((answer, i) => {
      if (answer === correctAnswers[i]) score++;
    });
    Alert.alert('Quiz Result', `You got ${score} out of 3 correct!`);
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.container}>
        <Text style={styles.header}>🐾 Animal Quiz 🐾</Text>

        {/* Question 1 */}
        <View style={styles.question}>
          <Image source={require('./img/kitten.jpeg')} style={styles.image} />
          <Text>What animal is this?</Text>
          <Picker
            selectedValue={answers[0]}
            onValueChange={(value) => handleAnswerChange(value, 0)}
            style={styles.picker}
          >
            <Picker.Item label="Select an answer..." value="" />
            <Picker.Item label="Cat" value="Cat" />
            <Picker.Item label="Dog" value="Dog" />
            <Picker.Item label="Rabbit" value="Rabbit" />
          </Picker>
        </View>

        {/* Question 2 */}
        <View style={styles.question}>
          <Image source={require('./img/dog.jpg')} style={styles.image} />
          <Text>What animal is this?</Text>
          <Picker
            selectedValue={answers[1]}
            onValueChange={(value) => handleAnswerChange(value, 1)}
            style={styles.picker}
          >
            <Picker.Item label="Select an answer..." value="" />
            <Picker.Item label="Cat" value="Cat" />
            <Picker.Item label="Dog" value="Dog" />
            <Picker.Item label="Rabbit" value="Rabbit" />
          </Picker>
        </View>

        {/* Question 3 */}
        <View style={styles.question}>
          <Image source={require('./img/rabbit.jpeg')} style={styles.image} />
          <Text>What animal is this?</Text>
          <Picker
            selectedValue={answers[2]} // ✅ Corrected to index 2
            onValueChange={(value) => handleAnswerChange(value, 2)}
            style={styles.picker}
          >
            <Picker.Item label="Select an answer..." value="" />
            <Picker.Item label="Cat" value="Cat" />
            <Picker.Item label="Dog" value="Dog" />
            <Picker.Item label="Rabbit" value="Rabbit" />
          </Picker>
        </View>

        <Button title="Submit Answers" onPress={handleSubmit} />
        <StatusBar style="auto" />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
  },
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  question: {
    alignItems: 'center',
    marginVertical: 15,
  },
  image: {
    width: 200,
    height: 200,
    borderRadius: 10,
    marginBottom: 10,
  },
  picker: {
    height: 50,
    width: 200,
  },
});
