import React, { useState } from 'react';

import {
  View,
  StyleSheet,
  ScrollView
} from 'react-native';

import ProfileCard from '../../components/ProfileCard';

export default function App() {

  const [expandedCard, setExpandedCard] = useState(null);

  const handlePress = (id) => {

    if (expandedCard === id) {
      setExpandedCard(null);
    } else {
      setExpandedCard(id);
    }

  };

  return (

    <ScrollView
      contentContainerStyle={styles.container}
    >

      {[1, 2, 3, 4, 5, 6].map((id) => {

        const expanded = expandedCard === id;

        return (

          <View
            key={id}
            style={[
              styles.cardWrapper,
              expanded && styles.expandedWrapper
            ]}
          >

            <ProfileCard
              expanded={expanded}
              onPress={() => handlePress(id)}
            />

          </View>

        );

      })}

    </ScrollView>

  );
}

const styles = StyleSheet.create({

  container: {
    flexGrow: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    alignContent: 'space-around',
    padding: 10
  },

  cardWrapper: {
    width: '48%',
    height: 240,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20
  },

  expandedWrapper: {
    height: 400
  }

});