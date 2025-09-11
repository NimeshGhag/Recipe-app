import { useContext, useEffect, useState } from "react";
import { Outlet, useNavigate, useParams } from "react-router-dom";
import { RecipesContext } from "../Context/RecipeContext";
import Fav from "./Fav";

const RecipeDetails = () => {
  const { recipes, setRecipes } = useContext(RecipesContext);
  const params = useParams();
  const data = recipes.find((recipe) => recipe.id == params.id);
  const navigate = useNavigate();
  const [isUpdated, setIsUpdated] = useState(false);
  const [isDeleted, setIsDeleted] = useState(false);

  useEffect(() => {
    if (isDeleted) {
      navigate("/menu");
    }
  }, [isDeleted, navigate]);
  const DeleteHandler = () => {
    const filterData = recipes.filter((recipe) => recipe.id !== params.id);
    setRecipes(filterData);
    localStorage.setItem("recipes", JSON.stringify(filterData));
    localStorage.setItem("favorite", JSON.stringify(filterData));
    setIsDeleted(true);
  };

  useEffect(() => {
    if (isUpdated) {
      navigate(`/recipe/${params.id}/update`);
    } else if (isDeleted) {
      navigate("/menu");
    }
  }, [isUpdated, isDeleted, navigate]);

  const UpdateHandler = () => {
    setIsUpdated(true);
  };

  const [favorite, setfavorite] = useState(
    JSON.parse(localStorage.getItem("favorite")) || []
  );
  const FavHandler = () => {
    setfavorite([...favorite, data]);
    localStorage.setItem("favorite", JSON.stringify([...favorite, data]));
  };

  const UnFavHandler = () => {
    const filterData = favorite.filter((fav) => fav.id !== data.id);
    setfavorite(filterData);
    localStorage.setItem("favorite", JSON.stringify(filterData));
  };

  if (!data) {
    return navigate(-1);
  }
  return (
    <>
      <div className="w-screen mx-auto flex my-20 ">
        <div className=" left w-[55%] relative ">
          <img
            className=" w-[70%]  rounded-r-[40rem]"
            src={data.image}
            alt=""
          />
        </div>

        <div className="right w-[45%] flex flex-col gap-5 mt-5 px-10">
          <div className="flex gap-5 items-center justify-between relative">
            <h1 className="text-5xl capitalize">{data.title}</h1>

            {favorite.find((fav) => fav.id == data?.id) ? (
              <i
                onClick={UnFavHandler}
                className="ri-heart-fill text-4xl text-orange-500 absolute right-[5%] top-0 cursor-pointer"
              ></i>
            ) : (
              <i
                onClick={FavHandler}
                className="ri-heart-line text-orange-500 text-4xl absolute right-[5%] top-0 cursor-pointer"
              ></i>
            )}
          </div>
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
