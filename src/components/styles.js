import styled, { css } from "styled-components";

export const Page = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #3b82f6 ;
  background-size: 400% 400%;
  animation: gradientShift 12s ease infinite;
  padding: 20px;

  @keyframes gradientShift {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }
`;

export const Card = styled.div`
  width: 100%;
  max-width: 720px;
  background: rgba(255,255,255,0.96);
  padding: 36px;
  border-radius: 18px;
  box-shadow: 0 18px 50px rgba(2,6,23,0.18);
  text-align: center;
  backdrop-filter: blur(6px);
`;

export const Title = styled.h2`
  margin: 0 0 8px;
  font-size: 26px;
  font-weight: 700;
  color: #0f172a;
`;

export const Subtitle = styled.p`
  margin: 0 0 18px;
  color: #475569;
  font-size: 16px;
`;

export const SmallMuted = styled.div`
  color: #6b7280;
  font-size: 14px;
`;

export const Row = styled.div`
  display:flex;
  align-items:center;
`;

export const Button = styled.button`
  background: linear-gradient(135deg, #3b82f6, #9333ea);
  color: white;
  border: none;
  padding: 12px 18px;
  border-radius: 10px;
  cursor: pointer;
  font-weight: 700;
  font-size: 15px;
  transition: transform .18s ease, box-shadow .18s ease;
  outline: none;

  &:hover { transform: translateY(-4px); box-shadow: 0 8px 26px rgba(59,130,246,0.28); }
  &:disabled { opacity: 0.6; transform: none; box-shadow: none; cursor: not-allowed; }
`;

export const Option = styled.label`
  display: block;
  margin: 10px 0;
  padding: 14px 16px;
  border-radius: 12px;
  background: #f8fafc;
  border: 2px solid transparent;
  cursor: pointer;
  font-weight: 600;
  transition: all .18s ease;
  text-align: center;

  input { display: none; }

  &:hover {
    background: #e0f2fe;
    border-color: #3b82f6;
    transform: translateY(-2px);
  }

  ${props => props.selected && css`
    background: linear-gradient(135deg,#3b82f6,#9333ea);
    color: white;
    border-color: transparent;
    transform: translateY(-2px);
  `}
`;

export const ProgressBar = styled.div`
  width: 100%;
  height: 10px;
  border-radius: 8px;
  background: rgba(2,6,23,0.06);
  margin-bottom: 18px;
  overflow: hidden;

  div {
    height: 100%;
    width: 0%;
    background: linear-gradient(90deg,#06b6d4,#3b82f6,#9333ea);
    transition: width .4s ease;
  }
`;

export const Inline = styled.div`
  display:flex;
  justify-content:center;
`;
