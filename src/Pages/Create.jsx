import { nanoid } from "nanoid/non-secure";
import { useContext, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { RecipesContext } from "../Context/RecipeContext";
import { useNavigate } from "react-router-dom";

const Create = () => {
  const { recipes, setRecipes } = useContext(RecipesContext);
  const navigate = useNavigate();
  const [isUpdated, setIsUpdated] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  useEffect(() => {
    if (isUpdated) {
      navigate("/menu");
    }
  }, [isUpdated, navigate]);

  const submitHandler = (data) => {
    data.id = nanoid();
    setRecipes([...recipes, data]);
    localStorage.setItem("recipes", JSON.stringify([...recipes, data]));
    reset();
    setIsUpdated(true);
  };
  return (
    <div className="flex flex-col items-center gap-8 mt-25">
      <form
        className="flex flex-col flex-1 gap-4 w-[25%]"
        onSubmit={handleSubmit(submitHandler)}
      >
        <input
          className="border border-gray-300 p-2 rounded outline-0"
          type="url"
          placeholder="Recipe Image"
          {...register("image")}
        />
        <input
          className="border border-gray-300 p-2 rounded outline-0"
          type="text"
          placeholder="Recipe Name"
          {...register("title")}
        />
        <textarea
          className="border border-gray-300 p-2 rounded outline-0"
          placeholder="Recipe Instructions"
          {...register("instructions")}
        ></textarea>
        <input
          className="border border-gray-300 p-2 rounded outline-0"
          type="text"
          placeholder="Chef Name"
          {...register("chef")}
        />
        <button
          className="bg-orange-400 text-white py-2 px-4 rounded cursor-pointer"
          type="submit"
        >
          Create Recipe
        </button>
      </form>
    </div>
  );
};

export default Create;
