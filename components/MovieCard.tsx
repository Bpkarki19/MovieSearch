import { Rate } from "antd";
import Image from "next/image";

async function getMovies() {
  const options = {
    method:'GET',
    headers:{
      accept:'application/json',
      Authorization:`Bearer ${process.env.TMDB_TOKEN}`
    },
    next:{revalidate:3600}
  };
  try{
  const res = await fetch("https://api.themoviedb.org/3/movie/now_playing?language=en-US&page=1",options);
  const data = await res.json();
  const titles = data.results;
  console.log(titles);
  const title = titles.map((m: { original_title: string }) => m.original_title);
  console.log('titles',title);
 
  if(!res.ok){
    throw new Error(`Failed to fetch movies: ${res.status}`);
  }
  
  return data.results;
  
  }catch(err){
    console.error(err);
  }

}

export default async function MovieCard() {
  const movies = await getMovies();
  return (
    <div className="flex flex-row w-[451px] h-[279px] shadow-md overflow-hidden relative bg-[#FFFFFF]">
      <div className="absolute top-4 right-4 flex items-center justify-center  ">
        <Image
          className=""
          src="/ellipse.png"
          alt={"movie poster"}
          width={30}
          height={30}
        />
        <span className="absolute inset-2 flex item-center justify-center text-[10px] font-bold">
          6.6
        </span>
      </div>
      <div className="w-[183px] flex-shrink-0">
        <Image src="/next.svg" alt="Movie poster" width={183} height={279} />
      </div>
      {/*right part */}
      <div className="flex flex-col px-[20px] gap-1.5">
        <div className="flex flex-col">
          <span className="font-normal text-xl leading-[28px] tracking-normal pb-[7px]">
            The way back
          </span>
          <span className="text-[#827E7E] pb-[4px]">March 5, 2020</span>
        </div>

        <div className="flex flex-row gap-2">
          <button className="text-[#000000A6] bg-[#FAFAFA] flex items-center border border-[#D9D9D9] w-auto h-[20px] px-2 rounded">
            Action
          </button>
          <button className="text-[#000000A6] bg-[#FAFAFA] flex items-center border  border-[#D9D9D9] w-auto h-[20px] px-2 rounded">
            Drama
          </button>
        </div>
        <div className="line-clamp-6 text-[#000000] font-normal text-[12px] pb-[5px]">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Ex a illum,
          eveniet cum sint minima dolorum molestias illo architecto vero
          consectetur nemo sed eos autem quo expedita aperiam ipsa nihil.
        </div>
        <div>
          <Rate count={10} size="small" />
        </div>
      </div>
    </div>
  )
}
