import React from "react";
import formConfig from "../config/formConfig";
import { Table, Th, Td, NoData } from "../styles/styles";

const SubmissionTable = ({ submissions }) => {
  if (!submissions.length) {
    return <NoData>No submissions yet.</NoData>;
  }

  return (
    <Table>
      <thead>
        <tr>
          <Th>ID</Th>
          {formConfig.map((f) => (
            <Th key={f.id}>{f.label}</Th>
          ))}
        </tr>
      </thead>
      <tbody>
        {submissions.map((sub) => (
          <tr key={sub.id}>
            <Td>{sub.id}</Td>
            {formConfig.map((f) => (
              <Td key={f.id}>
                {Array.isArray(sub[f.id]) ? sub[f.id].join(", ") : sub[f.id]}
              </Td>
            ))}
          </tr>
        ))}
      </tbody>
    </Table>
  );
};

export default SubmissionTable;
