import pngwing from '../../assets/pngwing 1.png'
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  return (
   <div className='bg-stone-300 shadow-lg rounded-3xl w-[1170px]  h-[554px] mx-auto '>
     <div className="   pl-20  mx-auto mt-20 flex items-center justify-between">

      {/* Left Side */}
      <div className="space-y-6  pl-20 mt-8">
        <h1 className="text-6xl text-[#131313] font-bold ">
          Books to freshen up <br />your bookshelf
        </h1>

       <div className='pt-10'>
         <button
          onClick={() => navigate("/listed-books")}
          className="btn bg-green-500 text-white border-none text-2xl px-6   "
        >
          View The List
        </button>
       </div>
      </div>

      {/* Right Side */}
      <div className="pr-28 flex pt-10 ">
        <img
          src={pngwing}
          alt="Bookshelf"
          className="h-[394px] w-[318px] object-contain"
        />
      </div>

    </div>
   </div>
  );
};

export default Home;
