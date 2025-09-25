// App.js
import * as React from 'react';
import { View, Text, FlatList, Button, Image, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

// Lista fixa de livros
const livros = [
  { 
    id: '1', 
    titulo: 'O Senhor dos Anéis', 
    autor: 'J.R.R. Tolkien', 
    imagem: 'https://via.placeholder.com/150' 
  },
  { 
    id: '2', 
    titulo: '1984', 
    autor: 'George Orwell', 
    imagem: 'https://via.placeholder.com/150' 
  },
  { 
    id: '3', 
    titulo: 'O Pequeno Príncipe', 
    autor: 'Antoine de Saint-Exupéry', 
    imagem: 'https://via.placeholder.com/150' 
  },
  { 
    id: '4', 
    titulo: 'Dom Quixote', 
    autor: 'Miguel de Cervantes', 
    imagem: 'https://via.placeholder.com/150' 
  },
];

// Tela de lista de livros
function ListaLivrosScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <FlatList
        data={livros}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.titulo}>{item.titulo}</Text>
            <Text style={styles.autor}>{item.autor}</Text>
            <Button
              title="Ver Detalhes"
              onPress={() => navigation.navigate('Detalhes', { livro: item })}
            />
          </View>
        )}
      />
    </View>
  );
}

// Tela de detalhes do livro
function DetalhesLivroScreen({ route, navigation }) {
  const { livro } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>{livro.titulo}</Text>
      <Text style={styles.autor}>{livro.autor}</Text>
      <Image
        source={{ uri: livro.imagem }}
        style={styles.imagem}
      />
      <Button
        title="Voltar"
        onPress={() => navigation.goBack()}
      />
    </View>
  );
}

// Stack Navigator
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Lista de Livros" component={ListaLivrosScreen} />
        <Stack.Screen name="Detalhes" component={DetalhesLivroScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// Estilos
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  item: {
    marginBottom: 16,
    padding: 16,
    backgroundColor: '#f2f2f2',
    borderRadius: 8,
  },
  titulo: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  autor: {
    fontSize: 14,
    marginBottom: 8,
  },
  imagem: {
    width: 150,
    height: 150,
    marginVertical: 16,
  },
});
