import { useContext, useEffect } from "react";
import { Outlet, useNavigate, useParams } from "react-router-dom";
import { RecipesContext } from "../Context/RecipeContext";

const RecipeDetails = () => {
  const { recipes, setRecipes } = useContext(RecipesContext);
  const params = useParams();
  const data = recipes.find((recipe) => recipe.id == params.id);
  const navigate = useNavigate();

  const DeleteHandler = () => {
    const filterData = recipes.filter((recipe) => recipe.id !== params.id);
    setRecipes(filterData);
    localStorage.setItem("recipes", JSON.stringify(filterData));
    navigate("/menu");
  };

  const UpdateHandler = () => {
    navigate(`/recipe/${params.id}/update`);
  };

  if (!data) {
    return navigate(-1);
  }
  return (
    <>
      <div className="w-screen mx-auto flex my-10 ">
        <div className=" left w-[55%]  ">
          <img className=" w-[70%]  rounded-r-[40rem]" src={data.image} alt="" />
        </div>

        <div className="right w-[45%] flex flex-col gap-5 mt-5 px-10">
          <h1 className="text-5xl capitalize">{data.title}</h1>
          <h1 className="text-xl text-orange-400 capitalize">{data.chef}</h1>
          <p className="text-lg">{data.instructions}</p>
          <div className="flex mt-5 justify-center gap-5">
            <button
              onClick={UpdateHandler}
              className="text-white border-1 rounded px-4 py-2 text-xl hover:bg-orange-400 hover:text-black cursor-pointer"
            >
              Update
            </button>
            <button
              onClick={DeleteHandler}
              className="text-white border-1 rounded px-4 py-2 text-xl hover:bg-orange-400 hover:text-black cursor-pointer"
            >
              Delete
            </button>
          </div>   
          <Outlet />
        </div>
      </div>
    </>
  );
};

export default RecipeDetails;
