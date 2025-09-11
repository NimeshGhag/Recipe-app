import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  return (
    <div className="w-screen mx-auto my-20 text-center justify-center relative">
      <img className="w-full h-screen overflow-hidden object-cover" src="https://images.unsplash.com/photo-1616319708901-52d9b189d74c?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
      <button onClick={()=>{navigate('/create')}} className="bg-orange-400 text-black text-2xl py-5 px-10 rounded cursor-pointer absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        Create Recipe
      </button>
    </div>
  );
};

export default Home;
