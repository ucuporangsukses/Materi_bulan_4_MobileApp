import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Box from './src/components/Box.tsx';
import { useState } from 'react';

const flexDirectionOptions: ('row' | 'column')[] = ['row', 'column'];
const justifyContentOptions: (
  | 'flex-start'
  | 'flex-end'
  | 'center'
  | 'space-between'
  | 'space-around'
)[] = ['flex-start', 'flex-end', 'center', 'space-between', 'space-around'];
const alignItemsOptions = ['flex-start', 'flex-end', 'center', 'stretch'];

export default function App() {
  const [flexDirection, setFlexDirection] = useState(0);
  const [justifyContent, setJustifyContent] = useState(0);
  const [alignItems, setAlignItems] = useState(0);

  const changeFlexDirection = () => {
    setFlexDirection((flexDirection + 1) % flexDirectionOptions.length);
  };

  const changeJustifyContent = () => {
    setJustifyContent((justifyContent + 1) % justifyContentOptions.length);
  };

  const changeAlignItems = () => {
    setAlignItems((alignItems + 1) % alignItemsOptions.length);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.containerText}>Tugas 1</Text>
      <Box
        flexDirection={flexDirectionOptions[flexDirection]}
        justifyContent={justifyContentOptions[justifyContent]}
        alignItems={
          alignItemsOptions[alignItems] as
            | 'flex-start'
            | 'flex-end'
            | 'center'
            | 'stretch'
        }
      />
      <Text style={styles.containerText}>Tugas 2</Text>
      <Pressable style={styles.button} onPress={changeFlexDirection}>
        <Text style={styles.buttonText}>Change Direction</Text>
      </Pressable>
      <Text style={styles.containerText}>Tugas 3</Text>
      <Pressable style={styles.button} onPress={changeJustifyContent}>
        <Text style={styles.buttonText}>Change JustifyContent</Text>
      </Pressable>
      <Text style={styles.containerText}>Tugas 4</Text>
      <Pressable style={styles.button} onPress={changeAlignItems}>
        <Text style={styles.buttonText}>Change Align Item</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    alignItems: 'center',
    paddingTop: 50,
  },
  containerText: {
    color: 'orange',
    fontSize: 20,
    marginTop: 20,
  },
  button: {
    backgroundColor: 'lightblue',
    padding: 10,
    borderRadius: 5,
    marginTop: 20,
  },
  buttonText: {
    color: 'black',
    fontSize: 16,
  },
});
