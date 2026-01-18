export interface MorseCode {
  letter: string;
  morse: string;
  pattern: ('dot' | 'dash')[];
}

export const MORSE_CODE_DATA: MorseCode[] = [
  { letter: 'A', morse: '.-', pattern: ['dot', 'dash'] },
  { letter: 'B', morse: '-...', pattern: ['dash', 'dot', 'dot', 'dot'] },
  { letter: 'C', morse: '-.-.', pattern: ['dash', 'dot', 'dash', 'dot'] },
  { letter: 'D', morse: '-..', pattern: ['dash', 'dot', 'dot'] },
  { letter: 'E', morse: '.', pattern: ['dot'] },
  { letter: 'F', morse: '..-.', pattern: ['dot', 'dot', 'dash', 'dot'] },
  { letter: 'G', morse: '--.', pattern: ['dash', 'dash', 'dot'] },
  { letter: 'H', morse: '....', pattern: ['dot', 'dot', 'dot', 'dot'] },
  { letter: 'I', morse: '..', pattern: ['dot', 'dot'] },
  { letter: 'J', morse: '.---', pattern: ['dot', 'dash', 'dash', 'dash'] },
  { letter: 'K', morse: '-.-', pattern: ['dash', 'dot', 'dash'] },
  { letter: 'L', morse: '.-..', pattern: ['dot', 'dash', 'dot', 'dot'] },
  { letter: 'M', morse: '--', pattern: ['dash', 'dash'] },
  { letter: 'N', morse: '-.', pattern: ['dash', 'dot'] },
  { letter: 'O', morse: '---', pattern: ['dash', 'dash', 'dash'] },
  { letter: 'P', morse: '.--.', pattern: ['dot', 'dash', 'dash', 'dot'] },
  { letter: 'Q', morse: '--.-', pattern: ['dash', 'dash', 'dot', 'dash'] },
  { letter: 'R', morse: '.-.', pattern: ['dot', 'dash', 'dot'] },
  { letter: 'S', morse: '...', pattern: ['dot', 'dot', 'dot'] },
  { letter: 'T', morse: '-', pattern: ['dash'] },
  { letter: 'U', morse: '..-', pattern: ['dot', 'dot', 'dash'] },
  { letter: 'V', morse: '...-', pattern: ['dot', 'dot', 'dot', 'dash'] },
  { letter: 'W', morse: '.--', pattern: ['dot', 'dash', 'dash'] },
  { letter: 'X', morse: '-..-', pattern: ['dash', 'dot', 'dot', 'dash'] },
  { letter: 'Y', morse: '-.--', pattern: ['dash', 'dot', 'dash', 'dash'] },
  { letter: 'Z', morse: '--..', pattern: ['dash', 'dash', 'dot', 'dot'] },
  { letter: '1', morse: '.----', pattern: ['dot', 'dash', 'dash', 'dash', 'dash'] },
  { letter: '2', morse: '..---', pattern: ['dot', 'dot', 'dash', 'dash', 'dash'] },
  { letter: '3', morse: '...--', pattern: ['dot', 'dot', 'dot', 'dash', 'dash'] },
  { letter: '4', morse: '....-', pattern: ['dot', 'dot', 'dot', 'dot', 'dash'] },
  { letter: '5', morse: '.....', pattern: ['dot', 'dot', 'dot', 'dot', 'dot'] },
  { letter: '6', morse: '-....', pattern: ['dash', 'dot', 'dot', 'dot', 'dot'] },
  { letter: '7', morse: '--...', pattern: ['dash', 'dash', 'dot', 'dot', 'dot'] },
  { letter: '8', morse: '---..', pattern: ['dash', 'dash', 'dash', 'dot', 'dot'] },
  { letter: '9', morse: '----.', pattern: ['dash', 'dash', 'dash', 'dash', 'dot'] },
  { letter: '0', morse: '-----', pattern: ['dash', 'dash', 'dash', 'dash', 'dash'] },
];

export const getRandomMorseCode = (): MorseCode => {
  const randomIndex = Math.floor(Math.random() * MORSE_CODE_DATA.length);
  return MORSE_CODE_DATA[randomIndex];
};