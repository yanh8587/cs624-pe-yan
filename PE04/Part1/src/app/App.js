import React from 'react';

import {
  View,
  StyleSheet
} from 'react-native';

import ProfileCard from '../../components/ProfileCard';

export default function App() {

  return (
    <View style={styles.container}>

      <ProfileCard />

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white'
  }

});