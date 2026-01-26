'use client'

import SearchBar from "./SearchBar";
import {useRouter, useSearchParams, usePathname } from "next/navigation";

export default function Navbar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const activeTab = searchParams.get('category')||'search';
  
 
  const handleClick = (id:string)=>{
    const params = new URLSearchParams(searchParams.toString());
    if (id === 'rated'){
      params.set('category', 'rated');
      params.delete('query');
    }else{
      params.delete('category');
    }
    params.set('page','1');
    router.push(`${pathname}?${params.toString()}`);
  };

  const activeStyle = 'text-blue-500 border-b-2 border-blue-500';
  const defaultStyle = 'text-gray-500 border-transparent';
  return (
    <>
      <div className=" pb-[34px] pt-[19px] ">
        <div className="flex justify-center gap-3 p-3">
          <button 
          onClick={()=>handleClick('search')}
          className={activeTab==='search'?activeStyle:defaultStyle}
          >Search
          </button>

          <button
          onClick={()=>handleClick('rated')}
          className={activeTab==='rated'?activeStyle:defaultStyle}
          >Rated</button>
        </div>
        <div>
          {activeTab === 'search' && <SearchBar/>}
      </div>
      </div>
      
    </>
  )
}
