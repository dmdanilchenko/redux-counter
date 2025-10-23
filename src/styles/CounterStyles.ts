import styled from "styled-components";

export const Wrapper = styled.div`
  background: white;
  padding: 2rem 3rem;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
  text-align: center;
  width: 320px;
`;

export const Value = styled.h1`
  font-size: 3rem;
  color: #0077ff;
  margin: 1rem 0;
`;

export const ButtonGroup = styled.div`
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 1rem;

  button {
    background: #0077ff;
    color: white;
    border: none;
    border-radius: 6px;
    padding: 0.5rem 1.5rem;
    font-size: 1rem;
    cursor: pointer;
    transition: background 0.2s;

    &:hover {
      background: #005fcc;
    }

    &:last-child {
      background: #ff4d4d;
      &:hover {
        background: #cc3a3a;
      }
    }
  }
`;

export const History = styled.div`
  margin-top: 1rem;
  font-size: 0.9rem;
  color: #555;

  span {
    display: inline-block;
    margin: 0 0.25rem;
  }
`;