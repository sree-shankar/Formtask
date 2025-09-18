import React, { useEffect, useMemo, useState } from "react";
import QuestionCard from "./QuestionCard";
import {
  Page,
  Card,
  ProgressBar,
  Title,
  Subtitle,
  SmallMuted,
  Row,
  Button,
} from "./styles";

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function QuestionScreen({
  questions: levelQuestions,
  level,
  onLevelFinish,
  requiredCorrect,
}) {
  const questions = useMemo(
    () => shuffle(levelQuestions).slice(0, 3),
    [levelQuestions]
  );

  const [index, setIndex] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [levelScore, setLevelScore] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [locked, setLocked] = useState(false);
  const [selected, setSelected] = useState("");

  const points = { easy: 10, medium: 20, hard: 30 }[level] || 10;

  useEffect(() => {
    setIndex(0);
    setCorrectCount(0);
    setLevelScore(0);
    setFeedback(null);
    setLocked(false);
    setSelected("");
  }, [level]);

  function handleSubmit() {
    if (locked) return;

    const currentQ = questions[index];
    if (!selected) return;

    let isCorrect = false;
    if (currentQ.type === "text-input") {
      isCorrect =
        selected.trim().toLowerCase() ===
        String(currentQ.correctAnswer).trim().toLowerCase();
    } else {
      isCorrect =
        String(selected).trim().toLowerCase() ===
        String(currentQ.correctAnswer).trim().toLowerCase();
    }

    setLocked(true);
    setFeedback(isCorrect);

    if (isCorrect) {
      setCorrectCount((c) => c + 1);
      setLevelScore((s) => s + points);
    }

    setTimeout(() => {
      const next = index + 1;
      if (next < questions.length) {
        setIndex(next);
        setFeedback(null);
        setLocked(false);
        setSelected("");
      } else {
        onLevelFinish(
          levelScore + (isCorrect ? points : 0),
          correctCount + (isCorrect ? 1 : 0),
          questions.length
        );
      }
    }, 900);
  }

  const progress = ((index + 1) / questions.length) * 100;

  return (
    <Page>
      <Card>
        <ProgressBar>
          <div style={{ width: `${progress}%` }} />
        </ProgressBar>

        <Row
          style={{
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 8,
          }}
        >
          <SmallMuted>
            Level:{" "}
            <strong style={{ textTransform: "capitalize" }}>{level}</strong>
          </SmallMuted>
          <SmallMuted>Score this level: {levelScore}</SmallMuted>
        </Row>

        <Title>Question {index + 1}</Title>
        <Subtitle>{questions[index].question}</Subtitle>

        <QuestionCard
          question={questions[index]}
          disabled={locked}
          onSelect={setSelected}
        />

        {feedback !== null && (
          <div
            style={{
              marginTop: 14,
              fontWeight: 700,
              color: feedback ? "#16a34a" : "#dc2626",
            }}
          >
            {feedback
              ? "✅ Correct"
              : `❌ Incorrect — Answer: ${questions[index].correctAnswer}`}
          </div>
        )}

        <div
          style={{
            marginTop: 24,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          {/* Left: End Level */}
          <Button
            onClick={() => {
              onLevelFinish(levelScore, correctCount, questions.length);
            }}
          >
            End Level
          </Button>

          {/* Right: Submit */}
          <Button onClick={handleSubmit} disabled={locked || !selected}>
            Submit
          </Button>
        </div>
      </Card>
    </Page>
  );
}
