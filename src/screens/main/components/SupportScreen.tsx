import React from 'react';
import { View, Text, StyleSheet, Button, TextInput } from 'react-native';

const SupportScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Contact Support</Text>
      <TextInput
        style={styles.input}
        placeholder="Your Name"
      />
      <TextInput
        style={styles.input}
        placeholder="Your Email"
      />
      <TextInput
        style={[styles.input, { height: 100 }]}
        placeholder="Message"
        multiline
      />
      <Button title="Submit" onPress={() => {}} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    width: '100%',
    marginBottom: 20,
  },
});

export default SupportScreen;
