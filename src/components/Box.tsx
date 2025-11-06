import { StyleSheet, Text, View } from 'react-native';

type BoxProps = {
  flexDirection: 'row' | 'column';
  justifyContent: 'flex-start' | 'flex-end' | 'center' | 'space-between' | 'space-around';
  alignItems: 'flex-start' | 'flex-end' | 'center' | 'stretch';
};

const Box = ({ flexDirection, justifyContent, alignItems }: BoxProps) => {
  return (
    <View style={[styles.container, { flexDirection, justifyContent, alignItems }]}>
      <View style={styles.boxOne}></View>
      <View style={styles.boxTwo}></View>
      <View style={styles.boxThree}></View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 300,
    height: 300,
    borderWidth: 1,
    borderColor: 'gray',
  },
  boxOne: {
    backgroundColor: 'red',
    padding: 20,
  },
  boxTwo: {
    backgroundColor: 'blue',
    padding: 20,
  },
  boxThree: {
    backgroundColor: 'green',
    padding: 20,
  },
});

export default Box;
