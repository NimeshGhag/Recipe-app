import React, { createContext, useState } from "react";

export const RecipesContext = createContext(null);
const RecipeProvider = (props) => {
  const [recipes, setRecipes] = useState([]);
  return (
    <RecipesContext.Provider value={{ recipes, setRecipes }}>
      {props.children}
    </RecipesContext.Provider>
  );
};

export default RecipeProvider;
    //  {
    //         id: 1,
    //         title: "Classic Margherita Pizza",
    //         image: "https://cdn.dummyjson.com/recipe-images/1.webp",
    //         chef: "Nimesh ghag ",
    //         instructions: "Roll out the pizza dough and spread tomato sauce evenly.Bake in the preheated oven for 12-15 minutes or until the crust is golden brown.Slice and serve hot.",
    //     },