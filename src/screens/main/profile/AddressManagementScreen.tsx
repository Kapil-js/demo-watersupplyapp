import React from 'react';
import { View, Text, StyleSheet, FlatList, Button } from 'react-native';

const addresses = [
  { id: '1', address: '123 Main St, Anytown, USA' },
  { id: '2', address: '456 Oak Ave, Anytown, USA' },
];

const AddressManagementScreen = () => {
  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <Text style={styles.address}>{item.address}</Text>
      <View style={styles.buttons}>
        <Button title="Edit" onPress={() => {}} />
        <Button title="Delete" onPress={() => {}} />
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={addresses}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
      />
      <Button title="Add New Address" onPress={() => {}} />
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
  },
  address: {
    fontSize: 16,
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 10,
  },
});

export default AddressManagementScreen;
