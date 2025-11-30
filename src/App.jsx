import React from 'react';
import '../src/index.css';
import { languages } from '../languages.js';
import clsx from 'clsx';
import { getFarewellText, getRandomWord } from '../utils';
import Confetti from 'react-confetti';

export default function AssemblyEndgame() {
  // -------------------------------
  // State
  // -------------------------------
  const [currentWord, setCurrentWord] = React.useState(getRandomWord());
  const [guessedLetters, setGuessedLetters] = React.useState([]);

  // -------------------------------
  // Game Logic
  // -------------------------------
  const alphabet = 'abcdefghijklmnopqrstuvwxyz';
  const numGuessesLeft = languages.length - 1;

  const wrongGuessCount = guessedLetters.filter(
    (letter) => !currentWord.includes(letter)
  ).length;

  const isGameWon = currentWord
    .split("")
    .every((letter) => guessedLetters.includes(letter));

  const isGameLost = wrongGuessCount >= numGuessesLeft;
  const isGameOver = isGameWon || isGameLost;

  const lastGuessedLetter = guessedLetters[guessedLetters.length - 1];
  const isLastGuessIncorrect =
    lastGuessedLetter && !currentWord.includes(lastGuessedLetter);

  // -------------------------------
  // Handlers
  // -------------------------------
  function addGuessedLetter(letter) {
    setGuessedLetters((prev) =>
      prev.includes(letter) ? prev : [...prev, letter]
    );
  }

  function startNewGame() {
    setGuessedLetters([]);
    setCurrentWord(getRandomWord());
  }

  // -------------------------------
  // UI Elements
  // -------------------------------
  const languageElements = languages.map((lang, index) => {
    const isLanguageLost = index < wrongGuessCount;

    return (
      <span
        key={lang.name}
        className={clsx("chip", { lost: isLanguageLost })}
        style={{
          backgroundColor: lang.backgroundColor,
          color: lang.color,
        }}
      >
        {lang.name}
      </span>
    );
  });

  const letterElements = currentWord.split("").map((letter, index) => {
    const shouldReveal = isGameLost || guessedLetters.includes(letter);
    const className = clsx(
      isGameLost && !guessedLetters.includes(letter) && "missed-letter"
    );

    return (
      <span key={index} className={className}>
        {shouldReveal ? letter.toUpperCase() : ""}
      </span>
    );
  });

  const keyboardElements = alphabet.split("").map((letter) => {
    const isGuessed = guessedLetters.includes(letter);
    const isCorrect = isGuessed && currentWord.includes(letter);
    const isWrong = isGuessed && !currentWord.includes(letter);

    return (
      <button
        key={letter}
        className={clsx({
          correct: isCorrect,
          wrong: isWrong,
        })}
        disabled={isGameOver}
        aria-disabled={isGuessed}
        aria-label={`Letter ${letter}`}
        onClick={() => addGuessedLetter(letter)}
      >
        {letter.toUpperCase()}
      </button>
    );
  });

  // -------------------------------
  // Status Message Renderer
  // -------------------------------
  function renderGameStatus() {
    if (!isGameOver && isLastGuessIncorrect) {
      return (
        <p className="farewell-message">
          {getFarewellText(languages[wrongGuessCount - 1].name)}
        </p>
      );
    }

    if (isGameWon) {
      return (
        <>
          <h2>You Win!</h2>
          <p>Well done!</p>
        </>
      );
    }

    if (isGameLost) {
      return (
        <>
          <h2>Game Over!</h2>
          <p>You Lose! Better start learning Assembly</p>
        </>
      );
    }

    return null;
  }

  // -------------------------------
  // JSX
  // -------------------------------
  return (
    <main>
      {/* Confetti on Win */}
      {isGameWon && (
        <Confetti recycle={false} numberOfPieces={1000} />
      )}

      <header>
        <h1>Assembly: Endgame</h1>
        <p>
          Guess the word to keep the programming
          world safe from Assembly!
        </p>
      </header>

      <section
        aria-live="polite"
        role="status"
        className={clsx("game-status", {
          won: isGameWon,
          lost: isGameLost,
          farewell: !isGameOver && isLastGuessIncorrect,
        })}
      >
        {renderGameStatus()}
      </section>

      <section className="language-chips">{languageElements}</section>
      <section className="word">{letterElements}</section>

      {/* Hidden ARIA status updates for screen readers */}
      <section className="sr-only" aria-live="polite" role="status">
        <p>
          {currentWord.includes(lastGuessedLetter)
            ? `Correct! The letter ${lastGuessedLetter} is in the word.`
            : `Wrong! The letter ${lastGuessedLetter} is not in the word.`}
          You have {numGuessesLeft} attempts left.
        </p>

        <p>
          Current word:{" "}
          {currentWord
            .split("")
            .map((letter) =>
              guessedLetters.includes(letter)
                ? letter + "."
                : "blank."
            )
            .join(" ")}
        </p>
      </section>

      <section className="keyboard">{keyboardElements}</section>

      <section className="game">
        {isGameOver && (
          <button onClick={startNewGame}>New Game</button>
        )}
      </section>
    </main>
  );
}
