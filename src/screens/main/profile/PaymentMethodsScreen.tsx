import React from 'react';
import { View, Text, StyleSheet, FlatList, Button } from 'react-native';

const paymentMethods = [
  { id: '1', card: '**** **** **** 1234' },
  { id: '2', card: '**** **** **** 5678' },
];

const PaymentMethodsScreen = () => {
  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <Text style={styles.card}>{item.card}</Text>
      <Button title="Delete" onPress={() => {}} />
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={paymentMethods}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
      />
      <Button title="Add New Payment Method" onPress={() => {}} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  item: {
    backgroundColor: '#f9c2ff',
    padding: 20,
    marginVertical: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  card: {
    fontSize: 16,
  },
});

export default PaymentMethodsScreen;
