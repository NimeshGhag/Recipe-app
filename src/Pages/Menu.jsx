import { useContext } from "react";
import { RecipesContext } from "./../Context/RecipeContext";

const Menu = () => {
  const { recipes, setRecipes } = useContext(RecipesContext);
  const renderRecipes = recipes.map((recipe) => (
    <div key={recipe.id} >
      <div className=" border  border-gray-300 w-[17rem] h-[23rem] rounded-2xl">
        <div className="p-3">
          <img
            src={recipe.image}
            alt={recipe.name}
            className="h-[15rem] w-full object-cover  rounded-xl"
          />
        </div>
        <div className="grid place-items-center mb-1">
          <h3 className="text-lg font-semibold capitalize">{recipe.name}</h3>
          <p className="text-gray-600 capitalize">{recipe.chef}</p>
        </div>
        <button className=" w-full  hover:bg-orange-500 text-white py-3 px-4 rounded-b-2xl cursor-pointer">
          View Recipe
        </button>
      </div>
    </div>
  ));
  return (
    <div className="flex flex-wrap  gap-6 mx-20 my-10 ">{renderRecipes}</div>
  );
};

export default Menu;
