import { useContext } from "react";
import { useForm } from "react-hook-form";
import { RecipesContext } from "../Context/RecipeContext";
import { useNavigate, useParams } from "react-router-dom";

const UpdateDetails = () => {
  const { recipes, setRecipes } = useContext(RecipesContext);
  const params = useParams();
  const navigate = useNavigate();
  const recipeToUpdate = recipes.find((recipe) => recipe.id == params.id);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {
      chef: recipeToUpdate ? recipeToUpdate?.chef : "",
      instructions: recipeToUpdate ? recipeToUpdate?.instructions : "",
    },
  });

  const submitHandler = (data) => {
    const UpdatedRecipe = recipes.findIndex((recipe) => recipe.id == params.id);
    const copydata = [...recipes];
    copydata[UpdatedRecipe] = { ...copydata[UpdatedRecipe], ...data };
    setRecipes(copydata);
    localStorage.setItem("recipes", JSON.stringify(copydata));
    useEffect(() => {
      navigate(`/recipe/${params.id}`);
    }, []);
  };
  return (
    <div className="grid items-center w-full gap-8 mt-8">
      <form
        className="flex flex-col flex-1 gap-4"
        onSubmit={handleSubmit(submitHandler)}
      >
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
          Update
        </button>
      </form>
    </div>
  );
};

export default UpdateDetails;
