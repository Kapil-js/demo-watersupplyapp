import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';

const ProductDetailScreen = ({ route, navigation }) => {
  const { category } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Product Details for {category}</Text>
      <Button title="Add to Cart" onPress={() => navigation.navigate('Cart')} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
  },
});

export default ProductDetailScreen;
