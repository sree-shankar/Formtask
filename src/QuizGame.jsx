import React, { useState } from "react";
import StartScreen from "./components/StartScreen";
import QuestionScreen from "./components/QuestionScreen";
import EndScreen from "./components/EndScreen";
import questionsData from "./data/questions.json";

const LEVELS = ["easy", "medium", "hard"];
const REQUIRED_CORRECT_PER_LEVEL = 2; // must get 2/3 to pass

export default function QuizGame() {
  const [stage, setStage] = useState("start"); 
  const [levelIndex, setLevelIndex] = useState(0);
  const [totalScore, setTotalScore] = useState(0);
  const [highScore, setHighScore] = useState(() => Number(localStorage.getItem("mlq_highscore") || 0));
  const [lastResult, setLastResult] = useState(null); // { level, passed, levelScore }

  const level = LEVELS[levelIndex];

  function startGame() {
    setTotalScore(0);
    setLevelIndex(0);
    setStage("playing");
    setLastResult(null);
  }

  // Called when a level completes
  function handleLevelFinish(levelScore, correctCount, questionsCount) {
    const passed = correctCount >= REQUIRED_CORRECT_PER_LEVEL;
    const newTotal = totalScore + levelScore;
    setTotalScore(newTotal);

    // update high score on finish of whole game (only if all levels done or failed)
    if (!passed || levelIndex === LEVELS.length - 1) {
      // end game
      setStage("finished");
      setLastResult({ level, passed, levelScore, correctCount, questionsCount });
      if (newTotal > highScore) {
        localStorage.setItem("mlq_highscore", String(newTotal));
        setHighScore(newTotal);
      }
    } else {
      // advance to next level
      setLevelIndex((i) => i + 1);
      // keep playing
    }
  }

  function retryLevel() {
    // re-start same level: do not reset totalScore (or do reset if desired). We'll not reset totalScore.
    setStage("playing");
    setLastResult(null);
  }

  function restartAll() {
    setTotalScore(0);
    setLevelIndex(0);
    setStage("start");
    setLastResult(null);
  }

  return (
    <>
      {stage === "start" && (
        <StartScreen onStart={startGame} highScore={highScore} notes={`You need ${REQUIRED_CORRECT_PER_LEVEL}/3 correct to pass each level.`} />
      )}

      {stage === "playing" && (
        <QuestionScreen
          questions={questionsData[level]}
          level={level}
          onLevelFinish={handleLevelFinish}
          requiredCorrect={REQUIRED_CORRECT_PER_LEVEL}
        />
      )}

      {stage === "finished" && (
        <EndScreen
          score={totalScore}
          highScore={highScore}
          lastResult={lastResult}
          onRestart={restartAll}
          onRetryLevel={() => {
            // if failed, allow retry: reset lastResult and set stage playing
            setLastResult(null);
            setStage("playing");
          }}
        />
      )}
    </>
  );
}
