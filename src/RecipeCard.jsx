import styled, { css } from 'styled-components';
import { Difficulty } from './Difficulty';

const Card = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 260px;
  border-radius: 16px;
  padding: 12px;
  background: transparent;
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  /* Візуальне виділення складного рецепта (проп 3) */
  ${({ $isHard }) =>
    $isHard &&
    css`
      border: 2px solid #e74c3c;
      background-color: rgba(231, 76, 60, 0.05);
      transform: scale(1.03);
      box-shadow: 0 8px 20px rgba(231, 76, 60, 0.15);
    `}
`;

const RecipeImage = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 16px;
`;

const RecipeTitle = styled.h3`
  margin: 12px 0;
  font-size: 15px;
  font-weight: 700;
  text-align: center;
`;

const InfoBar = styled.div`
  display: flex;
  justify-content: space-between;
  width: 100%;
  background: #ffffff;
  padding: 8px 10px;
  border-radius: 20px;
  font-size: 11px;
  margin-bottom: 12px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
`;

export const RecipeCard = ({ recipe }) => {
  const isHard = recipe.difficulty === 3;

  return (
    <Card $isHard={isHard}>
      <RecipeImage src={recipe.image} alt={recipe.title} />
      <RecipeTitle>{recipe.title}</RecipeTitle>

      <InfoBar>
        <span>⏱ {recipe.time} min</span>
        <span>🍽 {recipe.servings} servings</span>
        <span>🔥 {recipe.calories} calories</span>
      </InfoBar>

      <Difficulty difficulty={recipe.difficulty} />
    </Card>
  );
};