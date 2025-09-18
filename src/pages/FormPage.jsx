import React from "react";
import { useNavigate } from "react-router-dom";
import DynamicForm from "../component/DynamicForm";

const FormPage = () => {
  const navigate = useNavigate();

  const handleFormSubmit = (data) => {
    const submissions = JSON.parse(localStorage.getItem("submissions")) || [];
    const newSubmission = { id: Date.now(), ...data };
    localStorage.setItem(
      "submissions",
      JSON.stringify([...submissions, newSubmission])
    );
    navigate("/submissions");
  };

  return <DynamicForm onSubmit={handleFormSubmit} />;
};

export default FormPage;
