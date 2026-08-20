import styled from 'styled-components';
import { GlobalStyle } from './GlobalStyle';
import { RecipeCard } from './RecipeCard';


const recipesData = [
  {
    id: '1',
    title: 'Smoked salmon burger',
    time: 20,
    servings: 6,
    calories: 210,
    difficulty: 0, 
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500',
  },
  {
    id: '2',
    title: 'Tomatoes With Creamy Feta',
    time: 15,
    servings: 3,
    calories: 600,
    difficulty: 0, 
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500',
  },
  {
    id: '3',
    title: 'Spicy potato salad',
    time: 30,
    servings: 2,
    calories: 320,
    difficulty: 1, 
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500',
  },
  {
    id: '4',
    title: 'Chicken Biryani',
    time: 40,
    servings: 4,
    calories: 700,
    difficulty: 3, 
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500',
  },
];


const Container = styled.main`
  max-width: 1200px;
  margin: 0 auto;
`;

const Title = styled.h1`
  text-align: center;
  margin-bottom: 30px;
  color: #333;
`;

const RecipeGrid = styled.div`
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  justify-content: center;
  align-items: flex-start;
`;

export default function App() {
  return (
    <>
      {}
      <GlobalStyle />

      <Container>
        <Title>Recipe List</Title>
        <RecipeGrid>
          {recipesData.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </RecipeGrid>
      </Container>
    </>
  );
}