import React from 'react';

import {
  Text,
  Image,
  StyleSheet,
  Pressable
} from 'react-native';

export default function ProfileCard({
  expanded,
  onPress
}) {

  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.card,
        expanded && styles.expandedCard
      ]}
    >

      <Image
        source={{
          uri: 'https://cdn-icons-png.flaticon.com/512/149/149071.png'
        }}
        style={[
          styles.avatar,
          expanded && styles.expandedAvatar
        ]}
      />

      <Text
        style={[
          styles.name,
          expanded && styles.expandedName
        ]}
      >
        John Doe
      </Text>

      <Text style={styles.occupation}>
        React Native Developer
      </Text>

      <Text
        style={[
          styles.description,
          expanded && styles.expandedDescription
        ]}
      >
        John is a really great JavaScript developer.
        He loves using JS to build React Native
        applications for iOS and Android.
      </Text>

    </Pressable>
  );
}

const styles = StyleSheet.create({

  card: {
    width: '90%',
    height: '90%',
    backgroundColor: '#2196F3',
    borderWidth: 2,
    borderColor: 'black',
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
    elevation: 5
  },

  expandedCard: {
    width: '100%',
    height: '100%'
  },

  avatar: {
    width: 45,
    height: 45,
    borderRadius: 25,
    marginBottom: 8
  },

  expandedAvatar: {
    width: 75,
    height: 75,
    borderRadius: 40
  },

  name: {
    fontSize: 12,
    fontWeight: 'bold',
    color: 'white'
  },

  expandedName: {
    fontSize: 20
  },

  occupation: {
    fontSize: 9,
    fontWeight: 'bold',
    borderBottomWidth: 1,
    marginBottom: 5
  },

  description: {
    fontSize: 9,
    fontStyle: 'italic'
  },

  expandedDescription: {
    fontSize: 15,
    lineHeight: 20
  }

});