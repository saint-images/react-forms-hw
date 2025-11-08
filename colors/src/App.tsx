import { useState } from 'react'
import './App.css'

const DEFAULT_COLOR = '#FFFFFF';
const ERROR_COLOR = '#BF092F';

enum AppState {
  'NOT_READY' = 0,
  'VALID' = 1,
  'INVALID' = -1,
}

function isValidHexColor(color: string): boolean {
  return /^#([0-9a-f]{6})$/i.test(color);
}

function convertHexToRGB(hex: string): string {
  const r = parseInt(hex.substring(1, 3), 16);
  const g = parseInt(hex.substring(3, 5), 16);
  const b = parseInt(hex.substring(5, 7), 16);

  return `rgb(${r}, ${g}, ${b})`;
}

function App() {
  const [appState, setAppState] = useState<AppState>(AppState.NOT_READY);
  const [inputColor, setInputColor] = useState<string>('');

  const onInputChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const inputValue = event.target.value;
    setInputColor(inputValue);

    if (inputValue.length < 7) {
      setAppState(AppState.NOT_READY);

      return;
    }

    if (isValidHexColor(inputValue)) {
      setAppState(AppState.VALID);
    } else {
      setAppState(AppState.INVALID);
    }
  };

  let backgroundColor = DEFAULT_COLOR;
  if (appState === AppState.VALID)
  {
    backgroundColor = inputColor;
  } else if (appState === AppState.INVALID) {
    backgroundColor = ERROR_COLOR;
  }

  let outputText = '';
  if (appState === AppState.VALID) {
    outputText = convertHexToRGB(inputColor);
  } else if (appState === AppState.INVALID) {
    outputText = 'Ошибка!';
  }

  return (
    <div
      className="converter__background"
      style={{
        backgroundColor: backgroundColor,
      }}
    >
      <div className="converter__content">
        <input maxLength={7} type="text" className="converter__input" value={inputColor} onChange={onInputChange} autoFocus />
        <div className="converter__output">
          <p className="converter__output-text">{outputText}</p>
        </div>
      </div>
    </div>
  );
}

export default App;
