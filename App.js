import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Button, Image, ActivityIndicator, Keyboard } from 'react-native';


const fetchClimaFicticio = (cidade) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const cidadeLower = cidade.toLowerCase();
      
      const dadosDisponiveis = {
        'são paulo': {
          name: 'São Paulo',
          main: { temp: 22 },
          weather: [{ description: 'nublado', icon: '04d' }],
        },
        'rio de janeiro': {
          name: 'Rio de Janeiro',
          main: { temp: 28 },
          weather: [{ description: 'céu limpo', icon: '01d' }],
        },
        'curitiba': {
          name: 'Curitiba',
          main: { temp: 15 },
          weather: [{ description: 'chuva leve', icon: '10d' }],
        },
      };

      if (dadosDisponiveis[cidadeLower]) {
        resolve(dadosDisponiveis[cidadeLower]); 
      } else {
        reject(new Error('Cidade não encontrada na API fictícia.')); 
      }
    }, 1500);
  });
};


export default function App() {
  const [cidade, setCidade] = useState('');
  const [clima, setClima] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const buscarClima = async () => {
    if (cidade.trim() === '') {
      setError('Por favor, digite o nome de uma cidade.');
      return;
    }

    setLoading(true);
    setClima(null);
    setError('');
    Keyboard.dismiss();

    try {
      const data = await fetchClimaFicticio(cidade);
      setClima(data);
    } catch (e) {
      setError(e.message || 'Ocorreu um erro ao buscar o clima.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Previsão do Tempo</Text>
      <Text style={styles.subtitle}>Teste com: São Paulo, Rio de Janeiro, Curitiba</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite uma cidade..."
        value={cidade}
        onChangeText={setCidade}
      />
      <Button title="Buscar" onPress={buscarClima} />

      {loading && <ActivityIndicator style={styles.info} size="large" color="#0000ff" />}
      
      {error && <Text style={[styles.info, styles.errorText]}>{error}</Text>}

      {clima && (
        <View style={styles.climaContainer}>
          <Text style={styles.cidadeNome}>{clima.name}</Text>
          <Image
            style={styles.weatherIcon}
            source={{ uri: `https://openweathermap.org/img/wn/${clima.weather[0].icon}@2x.png` }}
          />
          <Text style={styles.temperatura}>{Math.round(clima.main.temp)}°C</Text>
          <Text style={styles.condicao}>{clima.weather[0].description}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f0f4f8',
        alignItems: 'center',
        paddingTop: 80,
        paddingHorizontal: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    subtitle: {
        fontSize: 14,
        color: '#666',
        marginBottom: 20,
    },
    input: {
        width: '100%',
        height: 50,
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        paddingHorizontal: 15,
        marginBottom: 20,
        fontSize: 16,
    },
    info: {
        marginTop: 30,
    },
    errorText: {
        color: 'red',
        fontSize: 16,
    },
    climaContainer: {
        marginTop: 30,
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 10,
        padding: 20,
        width: '100%',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 3,
    },
    cidadeNome: {
        fontSize: 24,
        fontWeight: 'bold',
    },
    weatherIcon: {
        width: 100,
        height: 100,
    },
    temperatura: {
        fontSize: 48,
        fontWeight: 'bold',
        marginVertical: 10,
    },
    condicao: {
        fontSize: 18,
        textTransform: 'capitalize',
    },
});