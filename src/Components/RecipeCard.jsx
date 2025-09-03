import { Link } from "react-router-dom";

const RecipeCard = (props) => {
  const { id, image, title, chef } = props.recipe;
  return (
    <Link to={`/recipe/${id}`}>
      <div className=" border  border-gray-300 w-[17rem] h-[23rem] rounded-2xl">
        <div className="p-3">
          <img
            src={image}
            alt={title}
            className="h-[15rem] w-full object-cover  rounded-xl"
          />
        </div>
        <div className="grid place-items-center mb-1">
          <h3 className="text-lg font-semibold capitalize">{title}</h3>
          <p className="text-orange-400 capitalize">{chef}</p>
        </div>
        <button className=" w-full  hover:bg-orange-500 text-white py-3 px-4 rounded-b-2xl cursor-pointer">
          View Recipe
        </button>
      </div>
    </Link>
  );
};

export default RecipeCard;


