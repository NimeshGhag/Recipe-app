import  { useContext, useEffect } from 'react'
import { RecipesContext } from '../Context/RecipeContext';
import RecipeCard from './../Components/RecipeCard';

const Fav = () => {
 
   const favorite = (JSON.parse(localStorage.getItem("favorite"))||[]);

  const renderRecipes = favorite.map((recipe) => (
    <RecipeCard key={recipe.id} recipe={recipe} />
  ));
  return (
    <div className="flex flex-wrap  gap-6 mx-20 my-10 "> {favorite.length > 0 ? renderRecipes : "No recipes found!"}</div>
  );
}

export default Fav