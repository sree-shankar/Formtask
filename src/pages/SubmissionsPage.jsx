import React from "react";
import SubmissionTable from "../component/SubmissionTable";
import { Container, Title } from "../styles/styles";

const SubmissionsPage = () => {
  const submissions = JSON.parse(localStorage.getItem("submissions")) || [];

  return (
    <Container>
      <Title>Submissions</Title>
      <SubmissionTable submissions={submissions} />
    </Container>
  );
};

export default SubmissionsPage;
