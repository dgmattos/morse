import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { MORSE_CODE_DATA } from '../data/morseData';

const ReferenceScreen: React.FC = () => {
  const renderMorsePattern = (pattern: ('dot' | 'dash')[]) => {
    return pattern.map((symbol, index) => (
      <View
        key={index}
        style={[
          styles.morseSymbol,
          symbol === 'dot' ? styles.dot : styles.dash,
        ]}
      />
    ));
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Text style={styles.title}>Referência do Código Morse</Text>
        <Text style={styles.subtitle}>
          Toque em uma letra para ouvir o padrão
        </Text>
        
        <View style={styles.grid}>
          {MORSE_CODE_DATA.map((item) => (
            <TouchableOpacity
              key={item.letter}
              style={styles.card}
              activeOpacity={0.7}
            >
              <Text style={styles.letter}>{item.letter}</Text>
              <Text style={styles.morse}>{item.morse}</Text>
              <View style={styles.patternContainer}>
                {renderMorsePattern(item.pattern)}
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContainer: {
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
    color: '#333',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 24,
    color: '#666',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    backgroundColor: '#fff',
    width: '48%',
    padding: 16,
    marginBottom: 12,
    borderRadius: 8,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  letter: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2196F3',
    marginBottom: 8,
  },
  morse: {
    fontSize: 18,
    fontFamily: 'monospace',
    color: '#333',
    marginBottom: 12,
  },
  patternContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  morseSymbol: {
    backgroundColor: '#2196F3',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  dash: {
    width: 24,
    height: 8,
    borderRadius: 4,
  },
});

export default ReferenceScreen;