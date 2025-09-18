import React from "react";
import { Page, Card, Title, Subtitle, Button, SmallMuted } from "./styles";

export default function StartScreen({ onStart, highScore, notes }) {
  return (
    <Page>
      <Card>
        <Title>Multi-Level Quiz</Title>
        <Subtitle>Easy → Medium → Hard. Answer questions to progress.</Subtitle>
        <p>{notes}</p>
        <div style={{ marginTop: 18 }}>
          <Button onClick={onStart}>Start Quiz</Button>
        </div>
        <SmallMuted style={{ marginTop: 18 }}>High Score: {highScore}</SmallMuted>
      </Card>
    </Page>
  );
}
