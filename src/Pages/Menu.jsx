import { useContext } from "react";
import { RecipesContext } from "./../Context/RecipeContext";
import RecipeCard from "../Components/RecipeCard";

const Menu = () => {
  const { recipes, setRecipes } = useContext(RecipesContext);
  const renderRecipes = recipes.map((recipe) => (
    <RecipeCard key={recipe.id} recipe={recipe} />
  ));
  return (
    <div className="flex flex-wrap  gap-6 mx-20 my-10 "> {recipes.length > 0 ? renderRecipes : "No recipes found!"}</div>
  );
};

export default Menu;
