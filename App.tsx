import { StatusBar } from 'expo-status-bar';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Hello World!</Text>
      <Text style={styles.nome}>Matheus Lopes</Text>
      <Button title='Clique aqui' onPress={() => alert('Botão Clicado!')}></Button>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f3f3',
    alignItems: 'center',
    justifyContent: 'center',
  },
  titulo: {
    padding: 2,
    fontSize: 30,
    color: '#0000FF',
    backgroundColor: 'white',
    borderWidth: 2, 
    borderColor: 'blue', 
    borderRadius: 10,  
  },
  nome: {
    fontSize: 15,
    fontFamily: "Georgia",
    paddingBottom: 5,
    paddingTop: 5,
  },
});
