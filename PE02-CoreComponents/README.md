# Input

The application allows users to enter their favorite MSCS course through a TextInput component. For example, users can enter CS624 or CS628. The application also contains predefined course information, including eight core courses, two depth of study courses, and one capstone course.

# Process

The application uses a functional component created with an arrow function. It uses React Native components such as View, Text, ScrollView, Image, TextInput, and StyleSheet. The useState Hook stores the user's input and updates the displayed information when the input changes. The map() method is used to display the course lists. StyleSheet controls the background colors, font sizes, spacing, and layout of the application.

# Output

The application displays all eleven MSCS courses under three categories: Core Requirements, Depth of Study, and Capstone. The category headings have yellow backgrounds. The application also displays an image and the user's favorite course. Users can scroll down to view all the information on their mobile devices.