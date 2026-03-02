import React from 'react';
import { View, Text, StyleSheet, FlatList, Button } from 'react-native';

const plans = [
  { id: '1', name: 'Basic', price: '$9.99/month' },
  { id: '2', name: 'Standard', price: '$19.99/month' },
  { id: '3', name: 'Premium', price: '$29.99/month' },
];

const SubscriptionPlansScreen = () => {
  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.price}>{item.price}</Text>
      <Button title="Select Plan" onPress={() => {}} />
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={plans}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 20,
  },
  item: {
    backgroundColor: '#f9c2ff',
    padding: 20,
    marginVertical: 8,
    marginHorizontal: 16,
  },
  name: {
    fontSize: 24,
  },
  price: {
    fontSize: 18,
    marginTop: 10,
  },
});

export default SubscriptionPlansScreen;
