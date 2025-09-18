import React from "react";
import { Page, Card, Title, Subtitle, Button, SmallMuted } from "./styles";

export default function EndScreen({ score, highScore, lastResult, onRestart, onRetryLevel }) {
  const { level, passed, levelScore, correctCount, questionsCount } = lastResult || {};

  return (
    <Page>
      <Card>
        <Title>{passed ? "Congratulations! 🎉" : "Level Failed"}</Title>

        {lastResult ? (
          <>
            <Subtitle>
              {passed
                ? `You passed ${level} level.`
                : `You failed at ${level} level.`}
            </Subtitle>

            <div style={{ marginTop: 8 }}>
              <p>Level score: <strong>{levelScore}</strong></p>
              <p>Correct: <strong>{correctCount}/{questionsCount}</strong></p>
              <p>Total score: <strong>{score}</strong></p>
            </div>
          </>
        ) : (
          <Subtitle>Quiz complete.</Subtitle>
        )}

        <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 18 }}>
          {!passed && <Button onClick={onRetryLevel}>Retry Level</Button>}
          <Button onClick={onRestart}>Restart Quiz</Button>
        </div>

        <SmallMuted style={{ marginTop: 16 }}>High Score: {highScore}</SmallMuted>
      </Card>
    </Page>
  );
}
