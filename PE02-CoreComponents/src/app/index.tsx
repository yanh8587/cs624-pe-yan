
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TextInput,
  StyleSheet,
} from 'react-native';

// 8 Core courses
const coreCourses = [
  'CS 504 Software Engineering',
  'CS 506 Programming for Computing',
  'CS 519 Cloud Computing Overview',
  'CS 533 Computer Architecture',
  'CS 547 Secure Systems and Programs',
  'CS 622 Discrete Math and Algorithms for Computing',
  'DS 510 Artificial Intelligence for Data Science',
  'DS 620 Machine Learning & Deep Learning',
];

// 2 Depth of Study courses
const depthCourses = [
  'CS 624 Full-Stack Development - Mobile App',
  'CS 628 Full-Stack Development - Web App',
];

// 1 Capstone course
const capstoneCourses = [
  'CS 687 Computer Science Capstone',
];

// Main functional component using arrow function
const App = () => {
  const [favoriteCourse, setFavoriteCourse] = useState('');

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      {/* App icon */}
      <View style={styles.imageContainer}>
        <Image
          source={require('../../assets/images/icon.png')}
          style={styles.icon}
        />
      </View>

      {/* User input */}
      <View style={styles.inputContainer}>
        <Text style={styles.label}>
          Which course did you like?
        </Text>

        <TextInput
          style={styles.input}
          placeholder="ex. CS624"
          value={favoriteCourse}
          onChangeText={setFavoriteCourse}
          autoCapitalize="characters"
        />

        {favoriteCourse.trim() !== '' && (
          <Text style={styles.favoriteText}>
            Your favorite course: {favoriteCourse}
          </Text>
        )}
      </View>

      {/* Core Requirements */}
      <View style={styles.section}>
        <Text style={styles.heading}>
          Core Requirements (24 credits)
        </Text>

        {coreCourses.map((course) => (
          <Text key={course} style={styles.courseText}>
            {course}
          </Text>
        ))}
      </View>

      {/* Depth of Study */}
      <View style={styles.section}>
        <Text style={styles.heading}>
          Depth of Study (6 credits)
        </Text>

        {depthCourses.map((course) => (
          <Text key={course} style={styles.courseText}>
            {course}
          </Text>
        ))}
      </View>

      {/* Capstone */}
      <View style={styles.section}>
        <Text style={styles.heading}>
          Capstone (3 credits)
        </Text>

        {capstoneCourses.map((course) => (
          <Text key={course} style={styles.courseText}>
            {course}
          </Text>
        ))}
      </View>
    </ScrollView>
  );
};

// Internal styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },

  content: {
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 60,
  },

  imageContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },

  icon: {
    width: 180,
    height: 180,
    resizeMode: 'contain',
  },

  inputContainer: {
    marginBottom: 30,
  },

  label: {
    fontSize: 16,
    marginBottom: 6,
    color: 'black',
  },

  input: {
    height: 45,
    borderColor: 'gray',
    borderWidth: 1,
    paddingHorizontal: 10,
    fontSize: 16,
    color: 'black',
    backgroundColor: 'white',
  },

  favoriteText: {
    fontSize: 14,
    marginTop: 10,
    color: 'blue',
  },

  section: {
    marginBottom: 30,
  },

  heading: {
    fontSize: 26,
    fontWeight: 'bold',
    backgroundColor: 'yellow',
    color: 'black',
    padding: 5,
    marginBottom: 6,
  },

  courseText: {
    fontSize: 15,
    lineHeight: 23,
    color: 'black',
  },
});

export default App;
