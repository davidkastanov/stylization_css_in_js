import styled, { css } from 'styled-components';

const Container = styled.div`
  background: #ffffff;
  padding: 12px 16px;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
  width: 100%;
`;

const Title = styled.span`
  font-weight: 600;
  font-size: 14px;
`;

const Badges = styled.div`
  display: flex;
  gap: 6px;
`;

const Badge = styled.span`
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 11px;
  background-color: #f0f0f0;
  color: #a0a0a0;

  ${({ $active, $level }) =>
    $active &&
    ($level === 0
      ? css`
          background-color: #ff6b6b;
          color: white;
        `
      : $level === 1
      ? css`
          background-color: #e59866;
          color: white;
        `
      : $level === 3
      ? css`
          background-color: #e74c3c;
          color: white;
          font-weight: bold;
        `
      : '')}
`;

export const Difficulty = ({ difficulty }) => {
  return (
    <Container>
      <Title>Difficulty</Title>
      <Badges>
        <Badge $active={difficulty === 0} $level={0}>Easy</Badge>
        <Badge $active={difficulty === 1} $level={1}>Medium</Badge>
        <Badge $active={difficulty === 3} $level={3}>Hard</Badge>
      </Badges>
    </Container>
  );
};