import styled from "styled-components";

export const Container = styled.div`
  max-width: 600px;
  margin: auto;
  padding: 20px;
`;

export const Title = styled.h2`
  text-align: center;
  margin-bottom: 20px;
`;

export const FormGroup = styled.div`
  margin-bottom: 15px;
`;

export const Label = styled.label`
  display: block;
  font-weight: bold;
  margin-bottom: 5px;
`;

export const Input = styled.input`
  width: 100%;
  padding: 8px;
  border: 1px solid ${({ error }) => (error ? "red" : "#ccc")};
  border-radius: 4px;
`;

export const Select = styled.select`
  width: 100%;
  padding: 8px;
  border: 1px solid ${({ error }) => (error ? "red" : "#ccc")};
  border-radius: 4px;
`;

export const ErrorMsg = styled.span`
  color: red;
  font-size: 0.9em;
`;

export const Button = styled.button`
  background: ${({ disabled }) => (disabled ? "#ccc" : "#007bff")};
  color: white;
  padding: 10px 15px;
  border: none;
  cursor: ${({ disabled }) => (disabled ? "not-allowed" : "pointer")};
  border-radius: 4px;
  width: 100%;
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  margin-top: 20px;
`;

export const Th = styled.th`
  border: 1px solid #ddd;
  padding: 10px;
  background: #f4f4f4;
`;

export const Td = styled.td`
  border: 1px solid #ddd;
  padding: 10px;
  text-align: center;
`;

export const NoData = styled.p`
  text-align: center;
  color: gray;
`;
