import React, { useState } from "react";
import formConfig from "../config/formConfig";
import {
  Container, Title, FormGroup, Label, Input, Select, ErrorMsg, Button
} from "../styles/styles";

const DynamicForm = ({ onSubmit }) => {
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});

  const validateField = (id, value, field) => {
    let error = "";
    if (field.required && !value) {
      error = `${field.label} is required`;
    } else if (field.type === "email" && value) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) error = "Invalid email format";
    } else if (field.type === "number" && field.min && value < field.min) {
      error = `${field.label} must be at least ${field.min}`;
    }
    return error;
  };

  const handleChange = (e, field) => {
    const { id, value, type, checked } = e.target;
    let newValue = value;

    if (type === "checkbox") {
      const prevValues = formData[id] || [];
      newValue = checked
        ? [...prevValues, value]
        : prevValues.filter((v) => v !== value);
    }

    setFormData({ ...formData, [id]: newValue });
    setErrors({ ...errors, [id]: validateField(id, newValue, field) });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    formConfig.forEach((field) => {
      const value = formData[field.id];
      newErrors[field.id] = validateField(field.id, value, field);
    });

    if (Object.values(newErrors).some((err) => err)) {
      setErrors(newErrors);
    } else {
      onSubmit(formData);
      setFormData({});
    }
  };

  return (
    <Container>
      <Title>Data Form</Title>
      <form onSubmit={handleSubmit}>
        {formConfig.map((field) => (
          <FormGroup key={field.id}>
            <Label>{field.label}</Label>
            {field.type === "select" ? (
              <Select
                id={field.id}
                value={formData[field.id] || ""}
                onChange={(e) => handleChange(e, field)}
                error={errors[field.id]}
              >
                <option value="">Select {field.label}</option>
                {field.options.map((opt, i) => (
                  <option key={i} value={opt}>
                    {opt}
                  </option>
                ))}
              </Select>
            ) : field.type === "radio" ? (
              field.options.map((opt, i) => (
                <div key={i}>
                  <input
                    type="radio"
                    id={field.id}
                    name={field.id}
                    value={opt}
                    checked={formData[field.id] === opt}
                    onChange={(e) => handleChange(e, field)}
                  />
                  {opt}
                </div>
              ))
            ) : field.type === "checkbox" ? (
              field.options.map((opt, i) => (
                <div key={i}>
                  <input
                    type="checkbox"
                    id={field.id}
                    value={opt}
                    checked={formData[field.id]?.includes(opt) || false}
                    onChange={(e) => handleChange(e, field)}
                  />
                  {opt}
                </div>
              ))
            ) : (
              <Input
                id={field.id}
                type={field.type}
                value={formData[field.id] || ""}
                onChange={(e) => handleChange(e, field)}
                error={errors[field.id]}
              />
            )}
            {errors[field.id] && <ErrorMsg>{errors[field.id]}</ErrorMsg>}
          </FormGroup>
        ))}
        <Button type="submit" disabled={Object.values(errors).some((e) => e)}>
          Submit
        </Button>
      </form>
    </Container>
  );
};

export default DynamicForm;
