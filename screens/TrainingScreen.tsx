import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Vibration,
} from 'react-native';
import { getRandomMorseCode, MorseCode } from '../data/morseData';

const TrainingScreen: React.FC = () => {
  const [currentCode, setCurrentCode] = useState<MorseCode | null>(null);
  const [userPattern, setUserPattern] = useState<('dot' | 'dash')[]>([]);
  const [score, setScore] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [isPressed, setIsPressed] = useState(false);
  const [pressStartTime, setPressStartTime] = useState<number | null>(null);

  useEffect(() => {
    generateNewCode();
  }, []);

  const generateNewCode = () => {
    setCurrentCode(getRandomMorseCode());
    setUserPattern([]);
  };

  const handlePressIn = () => {
    setIsPressed(true);
    setPressStartTime(Date.now());
    Vibration.vibrate(50);
  };

  const handlePressOut = () => {
    if (pressStartTime) {
      const pressDuration = Date.now() - pressStartTime;
      const symbol: 'dot' | 'dash' = pressDuration < 300 ? 'dot' : 'dash';
      
      setUserPattern(prev => [...prev, symbol]);
      setIsPressed(false);
      setPressStartTime(null);
    }
  };

  const checkPattern = () => {
    if (!currentCode) return;

    const isCorrect = 
      userPattern.length === currentCode.pattern.length &&
      userPattern.every((symbol, index) => symbol === currentCode.pattern[index]);

    setAttempts(prev => prev + 1);

    if (isCorrect) {
      setScore(prev => prev + 1);
      Alert.alert(
        'Correto! 🎉',
        `Você acertou o padrão para "${currentCode.letter}"!`,
        [
          { text: 'Próximo', onPress: generateNewCode }
        ]
      );
    } else {
      Alert.alert(
        'Incorreto 😞',
        `O padrão correto para "${currentCode.letter}" é: ${currentCode.morse}\nTente novamente!`,
        [
          { text: 'Tentar novamente', onPress: () => setUserPattern([]) },
          { text: 'Próximo', onPress: generateNewCode }
        ]
      );
    }
  };

  const resetPattern = () => {
    setUserPattern([]);
  };

  const renderUserPattern = () => {
    return userPattern.map((symbol, index) => (
      <View
        key={index}
        style={[
          styles.morseSymbol,
          symbol === 'dot' ? styles.dot : styles.dash,
        ]}
      />
    ));
  };

  const renderTargetPattern = () => {
    if (!currentCode) return null;
    
    return currentCode.pattern.map((symbol, index) => (
      <View
        key={index}
        style={[
          styles.morseSymbol,
          styles.targetSymbol,
          symbol === 'dot' ? styles.dot : styles.dash,
        ]}
      />
    ));
  };

  if (!currentCode) {
    return (
      <View style={styles.container}>
        <Text>Carregando...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.score}>
          Pontuação: {score} / {attempts}
        </Text>
        {attempts > 0 && (
          <Text style={styles.accuracy}>
            Precisão: {((score / attempts) * 100).toFixed(1)}%
          </Text>
        )}
      </View>

      <View style={styles.challengeContainer}>
        <Text style={styles.instruction}>Replique o padrão para:</Text>
        <Text style={styles.letter}>{currentCode.letter}</Text>
        <Text style={styles.morse}>{currentCode.morse}</Text>
        
        <View style={styles.patternContainer}>
          <Text style={styles.patternLabel}>Padrão alvo:</Text>
          <View style={styles.patternRow}>
            {renderTargetPattern()}
          </View>
        </View>

        <View style={styles.patternContainer}>
          <Text style={styles.patternLabel}>Seu padrão:</Text>
          <View style={styles.patternRow}>
            {userPattern.length > 0 ? renderUserPattern() : (
              <Text style={styles.emptyPattern}>Toque para começar</Text>
            )}
          </View>
        </View>
      </View>

      <View style={styles.controlsContainer}>
        <TouchableOpacity
          style={[styles.tapArea, isPressed && styles.tapAreaPressed]}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          activeOpacity={1}
        >
          <Text style={styles.tapText}>
            {isPressed ? 'Solte!' : 'Toque e segure'}
          </Text>
          <Text style={styles.tapSubtext}>
            Toque rápido = ponto • | Toque longo = traço —
          </Text>
        </TouchableOpacity>

        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={[styles.button, styles.resetButton]}
            onPress={resetPattern}
          >
            <Text style={styles.buttonText}>Limpar</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.checkButton]}
            onPress={checkPattern}
            disabled={userPattern.length === 0}
          >
            <Text style={styles.buttonText}>Verificar</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.skipButton]}
            onPress={generateNewCode}
          >
            <Text style={styles.buttonText}>Pular</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 16,
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
  },
  score: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  accuracy: {
    fontSize: 16,
    color: '#666',
    marginTop: 4,
  },
  challengeContainer: {
    backgroundColor: '#fff',
    padding: 24,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 24,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  instruction: {
    fontSize: 18,
    color: '#666',
    marginBottom: 12,
  },
  letter: {
    fontSize: 72,
    fontWeight: 'bold',
    color: '#2196F3',
    marginBottom: 8,
  },
  morse: {
    fontSize: 24,
    fontFamily: 'monospace',
    color: '#333',
    marginBottom: 20,
  },
  patternContainer: {
    width: '100%',
    marginBottom: 16,
  },
  patternLabel: {
    fontSize: 16,
    color: '#666',
    marginBottom: 8,
    textAlign: 'center',
  },
  patternRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    minHeight: 20,
  },
  morseSymbol: {
    backgroundColor: '#2196F3',
  },
  targetSymbol: {
    backgroundColor: '#4CAF50',
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  dash: {
    width: 32,
    height: 12,
    borderRadius: 6,
  },
  emptyPattern: {
    fontSize: 14,
    color: '#999',
    fontStyle: 'italic',
  },
  controlsContainer: {
    flex: 1,
  },
  tapArea: {
    flex: 1,
    backgroundColor: '#2196F3',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    minHeight: 120,
  },
  tapAreaPressed: {
    backgroundColor: '#1976D2',
  },
  tapText: {
    fontSize: 24,
    color: '#fff',
    fontWeight: 'bold',
    marginBottom: 8,
  },
  tapSubtext: {
    fontSize: 14,
    color: '#E3F2FD',
    textAlign: 'center',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  button: {
    flex: 1,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  resetButton: {
    backgroundColor: '#FF9800',
  },
  checkButton: {
    backgroundColor: '#4CAF50',
  },
  skipButton: {
    backgroundColor: '#9E9E9E',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default TrainingScreen;